/**
 * Phase 0 Security Specification Test Suite (Dirty Dozen Verification)
 * Verifies all 12 adversarial payloads against firestore.rules when run
 * with @firebase/rules-unit-testing against the Firestore emulator.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expectedResult: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_PAYLOADS: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated read on user sermon',
    operation: 'get',
    path: '/users/alice/sermons/sermon-1',
    auth: null,
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Unverified email user creating profile',
    operation: 'create',
    path: '/users/alice',
    auth: { uid: 'alice', email_verified: false },
    payload: {
      ownerId: 'alice',
      displayName: 'Pastor Alice',
      churchName: 'Grace Chapel',
      defaultTargetMinutes: 30,
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Cross-tenant PII get on another user profile',
    operation: 'get',
    path: '/users/alice',
    auth: { uid: 'bob', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Cross-tenant list query on another user sermons',
    operation: 'list',
    path: '/users/alice/sermons',
    auth: { uid: 'bob', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'OwnerId spoofing during sermon creation',
    operation: 'create',
    path: '/users/alice/sermons/sermon-spoof',
    auth: { uid: 'alice', email_verified: true },
    payload: {
      ownerId: 'bob',
      title: 'Spoofed Owner',
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Orphaned illustration write without parent user doc',
    operation: 'create',
    path: '/users/ghostUser/illustrations/ill-1',
    auth: { uid: 'ghostUser', email_verified: true },
    payload: {
      ownerId: 'ghostUser',
      title: 'Orphaned Story',
      category: 'Story',
      content: 'Missing parent user profile.',
      source: '',
      scriptureRef: 'Romans 8:1',
      tags: ['grace'],
      usedIn: '',
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Shadow ghost field injection (isAdmin: true)',
    operation: 'create',
    path: '/users/alice',
    auth: { uid: 'alice', email_verified: true },
    payload: {
      ownerId: 'alice',
      displayName: 'Alice',
      churchName: '',
      defaultTargetMinutes: 30,
      isAdmin: true,
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Path variable ID poisoning with invalid characters',
    operation: 'create',
    path: '/users/alice/bookmarks/bad..id$poison',
    auth: { uid: 'alice', email_verified: true },
    payload: {
      ownerId: 'alice',
      book: 'Romans',
      chapter: 8,
      verseStart: 1,
      verseEnd: 1,
      version: 'WEB',
      reference: 'Romans 8:1',
      excerpt: 'There is therefore now no condemnation...',
      note: '',
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Value poisoning: oversized title and invalid array element type',
    operation: 'create',
    path: '/users/alice/illustrations/ill-bad',
    auth: { uid: 'alice', email_verified: true },
    payload: {
      ownerId: 'alice',
      title: 'A'.repeat(250),
      category: 'Story',
      content: 'Valid content',
      source: '',
      scriptureRef: '',
      tags: [12345],
      usedIn: '',
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Immutable ownerId mutation on update',
    operation: 'update',
    path: '/users/alice/sermons/sermon-1',
    auth: { uid: 'alice', email_verified: true },
    payload: {
      ownerId: 'bob',
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Client-forged timestamp on create',
    operation: 'create',
    path: '/users/alice/verseNotes/Romans_8_1',
    auth: { uid: 'alice', email_verified: true },
    payload: {
      ownerId: 'alice',
      verseKey: 'Romans 8:1',
      content: 'Great verse',
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2020-01-01T00:00:00Z',
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Terminal state violation changing preached calendar entry back to planned',
    operation: 'update',
    path: '/users/alice/calendarEntries/cal-1',
    auth: { uid: 'alice', email_verified: true },
    payload: {
      status: 'planned',
    },
    expectedResult: 'PERMISSION_DENIED',
  },
];
