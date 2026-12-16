# PulpitFlow Firestore Security Specification

## 1. Data Invariants
1. **Strict Owner Isolation**: Every user profile (`/users/{userId}`) and every subcollection document (`sermons`, `bookmarks`, `verseNotes`, `illustrations`, `calendarEntries`) may only be read, listed, created, updated, or deleted by the authenticated, email-verified user whose `request.auth.uid == userId` AND whose document `ownerId == request.auth.uid`.
2. **Master Gate Parent Existence**: No subcollection document (`sermons`, `bookmarks`, `verseNotes`, `illustrations`, `calendarEntries`) may be written unless the parent `/users/{userId}` document already exists.
3. **Strict Schema & No Shadow Fields**: Every create operation enforces exact required keys (`hasAll`) and allowed keys (`hasOnly`). Every update operation enforces `isValid[Entity](incoming())` plus action-scoped `affectedKeys().hasOnly(...)`.
4. **Immutable Ownership & Creation Time**: `ownerId` and `createdAt` can never be mutated after creation. `createdAt == request.time` on create; `updatedAt == request.time` on create and update.
5. **Bounded Payloads & Path Hardening**: Every single-doc operation validates path IDs (`isValidId`) against `^[a-zA-Z0-9_\-]+$` (<= 128 chars). Every string and array enforces explicit `.size()` ceilings.
6. **Terminal State Locking**: Once a `CalendarEntry` reaches `status == 'preached'`, its `status` cannot be mutated; only post-sermon reflection `notes`, `linkedSermonId`, and `updatedAt` may be updated.

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Fail with PERMISSION_DENIED)
1. **Unauthenticated Read/Write**: Reading `/users/alice/sermons/s1` with `auth == null`.
2. **Unverified Email Write**: Creating `/users/alice` with `email_verified: false`.
3. **Cross-Tenant Read (PII / Sermons)**: User `bob` attempting `get` on `/users/alice` or `/users/alice/sermons/s1`.
4. **Cross-Tenant List Scraping**: User `bob` running `list` on `/users/alice/sermons`.
5. **OwnerId Spoofing on Create**: User `alice` creating `/users/alice/sermons/s1` with `{ ownerId: "bob", ... }`.
6. **Orphaned Subcollection Write (Master Gate Bypass)**: User `alice` creating `/users/alice/illustrations/i1` before `/users/alice` exists.
7. **Shadow / Ghost Field Injection**: Creating or updating a sermon with extra field `{ isAdmin: true }` or `{ role: "superadmin" }`.
8. **Path ID Poisoning**: Creating `/users/alice/bookmarks/bad..id$with%chars` or a 200-char document ID.
9. **Oversized Payload / Value Poisoning**: Writing a `title` > 200 chars or `tags` array with > 10 items or non-string element `[123]` in `/users/alice/illustrations/i1`.
10. **Immutable Field Mutation**: Updating `ownerId` or `createdAt` on an existing `/users/alice/sermons/s1`.
11. **Client-Forged Timestamp**: Setting `createdAt` or `updatedAt` to a client-chosen past/future timestamp instead of `request.time`.
12. **Terminal State Violation**: Updating a `preached` `/users/alice/calendarEntries/c1` to change `status` back to `"planned"` or alter `date`.
