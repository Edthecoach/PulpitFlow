import type { CommentaryExcerpt, VerseItem } from "./bibleData";

export type StudyDepthMode = "plain" | "deep";

export interface BookOverview {
  book: string;
  testament: "Old Testament" | "New Testament";
  genre: string;
  author: string;
  setting: string;
  bigPicture: string;
  christThread: string;
  keyVerse: string;
  outlineMovements: string[];
}

export interface BibleWordEntry {
  id: string;
  term: string;
  matchWords: string[];
  plainMeaning: string;
  originalWord: string;
  language: "Greek" | "Hebrew" | "Hebrew / Greek";
  deepNuance: string;
  keyRefs: string[];
}

export type StudyFrameworkId = "soap" | "inductive" | "lectio";

export interface StudyFrameworkDef {
  id: StudyFrameworkId;
  shortLabel: string;
  name: string;
  audience: string;
  description: string;
}

export interface ReadingPlanStep {
  id: string;
  label: string;
  book: string;
  chapter: number;
  summary: string;
}

export interface ReadingPlanDef {
  id: string;
  title: string;
  badge: string;
  audience: string;
  description: string;
  steps: ReadingPlanStep[];
}

// ============================================================
// 1. ALL 66 BIBLE BOOK OVERVIEWS (Beginner-Clear + Preacher-Deep)
// ============================================================
const BOOK_OVERVIEW_ENTRIES: BookOverview[] = [
  // Pentateuch
  {
    book: "Genesis",
    testament: "Old Testament",
    genre: "Law & Narrative",
    author: "Moses (traditional)",
    setting: "Origins through Egypt (~1400s BC)",
    bigPicture: "God creates a good world, humanity breaks trust through sin, and God begins a rescue plan through Abraham's family.",
    christThread: "Jesus is the promised offspring who crushes the serpent (Gen 3:15) and blesses all nations (Gen 12:3).",
    keyVerse: "Genesis 1:1",
    outlineMovements: ["Creation & Fall (1–11)", "Abraham & Covenant (12–25)", "Isaac & Jacob (25–36)", "Joseph & Providence (37–50)"],
  },
  {
    book: "Exodus",
    testament: "Old Testament",
    genre: "Law & Narrative",
    author: "Moses",
    setting: "Israel rescued from slavery in Egypt",
    bigPicture: "God hears His people's cries, frees them from bondage, gives them His covenant law, and comes to dwell among them.",
    christThread: "Jesus is our Passover Lamb whose blood delivers us from sin's slavery and brings God's presence near.",
    keyVerse: "Exodus 15:2",
    outlineMovements: ["Deliverance from Egypt (1–15)", "Wilderness Provision (16–18)", "Sinai Covenant & Law (19–24)", "Tabernacle & Glory (25–40)"],
  },
  {
    book: "Leviticus",
    testament: "Old Testament",
    genre: "Law & Worship",
    author: "Moses",
    setting: "At Mount Sinai around the Tabernacle",
    bigPicture: "Teaches how a holy God graciously makes a way through sacrifice and cleansed living for imperfect people to draw near.",
    christThread: "Every sacrifice and Day of Atonement ritual foreshadows Christ's once-for-all offering on the cross.",
    keyVerse: "Leviticus 19:2",
    outlineMovements: ["Offerings & Priesthood (1–10)", "Cleanliness & Atonement (11–16)", "Holy Living & Feasts (17–27)"],
  },
  {
    book: "Numbers",
    testament: "Old Testament",
    genre: "Law & Narrative",
    author: "Moses",
    setting: "40 years in the wilderness toward Canaan",
    bigPicture: "Follows Israel's wilderness tests—showing human grumbling met by God's patient faithfulness and discipline.",
    christThread: "The bronze serpent lifted up (Num 21:9) points directly to Jesus lifted up on the cross for healing (John 3:14).",
    keyVerse: "Numbers 6:24-26",
    outlineMovements: ["Preparing at Sinai (1–10)", "Rebellion & Wandering (11–25)", "New Generation on the Plains (26–36)"],
  },
  {
    book: "Deuteronomy",
    testament: "Old Testament",
    genre: "Covenant Sermons",
    author: "Moses",
    setting: "East of the Jordan before entering the Promised Land",
    bigPicture: "Moses' heartfelt final speeches calling a new generation to remember God's grace and love Him with all their heart.",
    christThread: "Jesus is the greater Prophet like Moses (Deut 18:15) who fulfilled the law perfectly in love.",
    keyVerse: "Deuteronomy 6:4-5",
    outlineMovements: ["Remembering God's Faithfulness (1–4)", "Heart of the Covenant (5–11)", "Living as God's People (12–26)", "Blessings, Renewal & Farewell (27–34)"],
  },
  // Historical Books
  {
    book: "Joshua",
    testament: "Old Testament",
    genre: "Historical Narrative",
    author: "Joshua / Israelite historians",
    setting: "Entering and settling the Promised Land",
    bigPicture: "God faithfully keeps His centuries-old promise of a home for Israel, calling them to courage and wholehearted loyalty.",
    christThread: "Joshua ('The LORD saves') shares his Hebrew name with Jesus, who leads us into true eternal rest.",
    keyVerse: "Joshua 1:9",
    outlineMovements: ["Crossing the Jordan (1–5)", "Battles & Victories (6–12)", "Allotting the Land (13–21)", "Covenant Renewal (22–24)"],
  },
  {
    book: "Judges",
    testament: "Old Testament",
    genre: "Historical Narrative",
    author: "Unknown (traditionally Samuel)",
    setting: "Tribal era before Israel's kings",
    bigPicture: "A sobering cycle of drifting from God, oppression, crying out, and rescue—revealing our deep need for a faithful King.",
    christThread: "Every flawed deliverer points beyond themselves to Jesus, the sinless Rescuer and righteous King.",
    keyVerse: "Judges 21:25",
    outlineMovements: ["Compromise Begins (1–3)", "Cycles of the Judges (3–16)", "Moral Collapse Without a King (17–21)"],
  },
  {
    book: "Ruth",
    testament: "Old Testament",
    genre: "Redemptive Story",
    author: "Unknown",
    setting: "Time of the Judges in Bethlehem",
    bigPicture: "An intimate story of loyal love and God's quiet kindness to two grieving widows, welcoming a Moabite outsider into God's family.",
    christThread: "Boaz the kinsman-redeemer foreshadows Christ, who pays our redemption price and welcomes all nations.",
    keyVerse: "Ruth 1:16",
    outlineMovements: ["Loss & Loyal Love (1)", "Providence in the Field (2)", "Appeal at the Threshing Floor (3)", "Redemption & David's Line (4)"],
  },
  {
    book: "1 Samuel",
    testament: "Old Testament",
    genre: "Historical Narrative",
    author: "Samuel, Nathan & Gad (trad.)",
    setting: "Transition from Judges to Israel's monarchy",
    bigPicture: "Traces Hannah's prayer, the prophet Samuel, King Saul's tragic pride, and the rise of young David—showing God looks at the heart.",
    christThread: "God's choice of an anointed shepherd-king sets the stage for Jesus, the true Anointed One (Messiah).",
    keyVerse: "1 Samuel 16:7",
    outlineMovements: ["Samuel the Prophet (1–7)", "King Saul's Rise & Fall (8–15)", "David Anointed & Tested (16–31)"],
  },
  {
    book: "2 Samuel",
    testament: "Old Testament",
    genre: "Historical Narrative",
    author: "Prophetic court records",
    setting: "King David's 40-year reign",
    bigPicture: "Chronicles David's triumphs, God's promise of an eternal throne, and David's devastating sins met by honest repentance and mercy.",
    christThread: "God's covenant in 2 Samuel 7 promises an everlasting King from David's line—fulfilled in Jesus Christ.",
    keyVerse: "2 Samuel 7:16",
    outlineMovements: ["David's Triumph & Covenant (1–10)", "Sin, Repentance & Consequences (11–20)", "Final Reflections & Songs (21–24)"],
  },
  {
    book: "1 Kings",
    testament: "Old Testament",
    genre: "Historical Narrative",
    author: "Prophetic historian",
    setting: "Solomon's Temple to the divided kingdom",
    bigPicture: "Starts at the golden peak of Solomon's wisdom and Temple, then traces division, idolatry, and Elijah's bold stand for the living God.",
    christThread: "Jesus is the one 'greater than Solomon' (Matt 12:42) and the true Temple where God meets humanity.",
    keyVerse: "1 Kings 8:27",
    outlineMovements: ["Solomon's Wisdom & Temple (1–11)", "The Kingdom Splits (12–16)", "Elijah & God's Fire (17–22)"],
  },
  {
    book: "2 Kings",
    testament: "Old Testament",
    genre: "Historical Narrative",
    author: "Prophetic historian",
    setting: "Elisha's ministry through the Babylonian exile",
    bigPicture: "Continues the story of Israel and Judah's kings, Elisha's miracles of grace, Josiah's revival, and exile—ending with a flicker of hope.",
    christThread: "Even in exile, God preserves David's line so the coming King and Deliverer will arrive right on time.",
    keyVerse: "2 Kings 22:19",
    outlineMovements: ["Elisha's Ministry (1–8)", "Fall of Northern Israel (9–17)", "Hezekiah, Josiah & Judah's Exile (18–25)"],
  },
  {
    book: "1 Chronicles",
    testament: "Old Testament",
    genre: "Theological History",
    author: "Ezra (traditional)",
    setting: "Written for exiles returning to rebuild Jerusalem",
    bigPicture: "Encourages returning exiles by tracing their roots back to Adam and spotlighting David's heart for worship and the Temple.",
    christThread: "The genealogies and covenant promises keep alive the royal hope fulfilled in Jesus, Son of David.",
    keyVerse: "1 Chronicles 16:34",
    outlineMovements: ["Family Roots & Tribes (1–9)", "David's Reign & Ark (10–21)", "Preparing for Temple Worship (22–29)"],
  },
  {
    book: "2 Chronicles",
    testament: "Old Testament",
    genre: "Theological History",
    author: "Ezra (traditional)",
    setting: "Solomon's Temple through Cyrus's decree",
    bigPicture: "Retells Judah's history through the lens of worship and prayer—showing that whenever people humble themselves and seek God, He hears.",
    christThread: "Ends with the call to go up and rebuild God's house—ultimately fulfilled as Christ builds His living Church.",
    keyVerse: "2 Chronicles 7:14",
    outlineMovements: ["Solomon Builds the Temple (1–9)", "Kings of Judah & Revivals (10–35)", "Exile & Decree to Return (36)"],
  },
  {
    book: "Ezra",
    testament: "Old Testament",
    genre: "Post-Exilic History",
    author: "Ezra the Scribe",
    setting: "Return from Babylon (~538–458 BC)",
    bigPicture: "God moves Persian kings to send His people home to rebuild the Temple and renew their devotion to Scripture.",
    christThread: "Restoring Jerusalem and true worship prepares the very setting into which Jesus will be born.",
    keyVerse: "Ezra 7:10",
    outlineMovements: ["Return & Rebuilding the Temple (1–6)", "Ezra Teaches the Word & Renewal (7–10)"],
  },
  {
    book: "Nehemiah",
    testament: "Old Testament",
    genre: "Memoir & History",
    author: "Nehemiah",
    setting: "Rebuilding Jerusalem's walls (~445 BC)",
    bigPicture: "A vivid leadership story of prayer, perseverance against opposition, rebuilding broken walls, and joy in God's Word.",
    christThread: "Points to the ultimate Rebuilder who restores broken lives and gathers a joyful covenant community.",
    keyVerse: "Nehemiah 8:10",
    outlineMovements: ["Prayer & Rebuilding the Wall (1–7)", "Scripture Reading & Revival (8–10)", "Dedication & Reforms (11–13)"],
  },
  {
    book: "Esther",
    testament: "Old Testament",
    genre: "Historical Narrative",
    author: "Unknown",
    setting: "Persian Empire under King Xerxes",
    bigPicture: "Though God's name is never spoken aloud, His unseen providence shines through every twist as courageous Esther rescues her people.",
    christThread: "Esther intercedes at the risk of her life; Jesus lays down His life to permanently rescue His people.",
    keyVerse: "Esther 4:14",
    outlineMovements: ["Esther Becomes Queen (1–2)", "Haman's Plot & Esther's Courage (3–5)", "Great Reversal & Purim (6–10)"],
  },
  // Poetry & Wisdom
  {
    book: "Job",
    testament: "Old Testament",
    genre: "Wisdom Poetry",
    author: "Unknown",
    setting: "Ancient patriarchal era in Uz",
    bigPicture: "Wrestles honestly with innocent suffering—dismantling shallow answers and inviting us to trust the Sovereign Creator in the dark.",
    christThread: "Job longs for a Mediator and living Redeemer (Job 19:25)—answered completely in the suffering and risen Christ.",
    keyVerse: "Job 19:25",
    outlineMovements: ["Job's Loss & Steadfastness (1–2)", "Debates with Friends (3–31)", "Elihu & God Speaks from the Whirlwind (32–42)"],
  },
  {
    book: "Psalms",
    testament: "Old Testament",
    genre: "Songs & Prayers",
    author: "David, Asaph, Sons of Korah & others",
    setting: "Israel's prayerbook across centuries",
    bigPicture: "150 honest prayers covering every human emotion—joy, grief, doubt, repentance, gratitude, and awe before God.",
    christThread: "Jesus prayed the Psalms Himself and fulfills the Shepherd, Suffering Servant, and Anointed King psalms.",
    keyVerse: "Psalms 23:1",
    outlineMovements: ["Book I (1–41)", "Book II (42–72)", "Book III (73–89)", "Books IV–V: Reign & Praise (90–150)"],
  },
  {
    book: "Proverbs",
    testament: "Old Testament",
    genre: "Wisdom Literature",
    author: "Solomon & wise sages",
    setting: "Israel's royal and family instruction",
    bigPicture: "Practical, bite-sized wisdom for speech, friendship, work, money, and integrity—rooted in reverent awe of the Lord.",
    christThread: "Jesus is the Wisdom of God in person (1 Cor 1:24), embodying wisdom perfectly.",
    keyVerse: "Proverbs 3:5-6",
    outlineMovements: ["The Call of Wisdom (1–9)", "Proverbs of Solomon (10–29)", "Sayings of Agur & Lemuel (30–31)"],
  },
  {
    book: "Ecclesiastes",
    testament: "Old Testament",
    genre: "Wisdom Reflection",
    author: "The Teacher (Qoheleth / Solomon)",
    setting: "A candid search for lasting meaning",
    bigPicture: "Exposes how chasing wealth, pleasure, or status 'under the sun' feels like chasing wind—freeing us to enjoy everyday gifts and fear God.",
    christThread: "In Christ, our labor is no longer fleeting or in vain (1 Cor 15:58); He gives eternal meaning.",
    keyVerse: "Ecclesiastes 3:11",
    outlineMovements: ["Life's Fleeting Vapor (1–2)", "Seasons & Everyday Joy (3–6)", "Wisdom in an Uncertain World (7–12)"],
  },
  {
    book: "Song of Solomon",
    testament: "Old Testament",
    genre: "Love Poetry",
    author: "Solomon",
    setting: "Celebration of covenant love",
    bigPicture: "Celebrates the beauty, delight, and exclusivity of faithful marital love as a good gift designed by God.",
    christThread: "Echoes the deep, pursuing covenant love between Christ the Bridegroom and His beloved Church.",
    keyVerse: "Song of Solomon 8:6-7",
    outlineMovements: ["Courtship & Longing (1–3)", "Wedding & Delight (3–5)", "Deepening Commitment (5–8)"],
  },
  // Major Prophets
  {
    book: "Isaiah",
    testament: "Old Testament",
    genre: "Major Prophet",
    author: "Isaiah",
    setting: "Judah during Assyrian crisis (~740–680 BC)",
    bigPicture: "Balances sobering warnings against empty religion with breathtaking visions of God's holiness, comfort, and global salvation.",
    christThread: "Contains the clearest Old Testament portraits of Jesus: Virgin Birth (7:14), Prince of Peace (9:6), and Suffering Servant (53).",
    keyVerse: "Isaiah 53:5",
    outlineMovements: ["Judgment & Hope for Judah (1–39)", "Comfort & the Suffering Servant (40–55)", "New Creation Glory (56–66)"],
  },
  {
    book: "Jeremiah",
    testament: "Old Testament",
    genre: "Major Prophet",
    author: "Jeremiah (with Baruch)",
    setting: "Final decades before Jerusalem's fall (~627–586 BC)",
    bigPicture: "The 'weeping prophet' pleads with a stubborn nation to return to God, yet announces a coming New Covenant written on the heart.",
    christThread: "Jesus inaugurates Jeremiah 31's New Covenant in His blood at the Last Supper.",
    keyVerse: "Jeremiah 29:11",
    outlineMovements: ["Call & Warnings to Judah (1–25)", "Conflict & the New Covenant (26–36)", "Fall of Jerusalem & Nations (37–52)"],
  },
  {
    book: "Lamentations",
    testament: "Old Testament",
    genre: "Poetic Lament",
    author: "Jeremiah (traditional)",
    setting: "After Jerusalem's destruction (586 BC)",
    bigPicture: "Five structured grief poems showing believers how to bring raw heartbreak straight to God—where His mercies are still new every morning.",
    christThread: "Jesus wept over Jerusalem and entered our deepest sorrow to anchor unshakable hope.",
    keyVerse: "Lamentations 3:22-23",
    outlineMovements: ["Weeping City (1–2)", "Hope in God's Mercies (3)", "Confession & Plea for Renewal (4–5)"],
  },
  {
    book: "Ezekiel",
    testament: "Old Testament",
    genre: "Prophetic Visions",
    author: "Ezekiel the Priest",
    setting: "Among exiles in Babylon (~593–571 BC)",
    bigPicture: "Uses vivid visions and dramatic parables to show God's glory never abandoned His people—and He promises a new heart and Spirit.",
    christThread: "Jesus is the Good Shepherd (Ezek 34) who breathes resurrection life into dry bones (Ezek 37) and sends the Spirit.",
    keyVerse: "Ezekiel 36:26",
    outlineMovements: ["Visions & Warnings (1–24)", "Oracles to Nations (25–32)", "Dry Bones, New Heart & Temple (33–48)"],
  },
  {
    book: "Daniel",
    testament: "Old Testament",
    genre: "Narrative & Apocalyptic",
    author: "Daniel",
    setting: "Exile in Babylon & Persia (~605–536 BC)",
    bigPicture: "Stories of quiet courage (fiery furnace, lions' den) paired with visions proving God's kingdom outlasts every earthly empire.",
    christThread: "Daniel 7's 'Son of Man' receiving an everlasting kingdom is Jesus' favorite title for Himself.",
    keyVerse: "Daniel 2:20-21",
    outlineMovements: ["Faithfulness in Exile (1–6)", "Visions of God's Eternal Kingdom (7–12)"],
  },
  // Minor Prophets
  {
    book: "Hosea",
    testament: "Old Testament",
    genre: "Minor Prophet",
    author: "Hosea",
    setting: "Northern Israel (~750–715 BC)",
    bigPicture: "Through Hosea's faithful marriage to unfaithful Gomer, God reveals His relentless, tender covenant love that pursues wandering hearts.",
    christThread: "Christ loves and buys back His unfaithful Bride at infinite personal cost.",
    keyVerse: "Hosea 6:6",
    outlineMovements: ["Hosea's Living Parable (1–3)", "Israel's Unfaithfulness (4–10)", "God's Relentless Compassion (11–14)"],
  },
  {
    book: "Joel",
    testament: "Old Testament",
    genre: "Minor Prophet",
    author: "Joel",
    setting: "Judah during a devastating locust plague",
    bigPicture: "Turns a national crisis into a call to heartfelt repentance, promising God will restore the wasted years and pour out His Spirit.",
    christThread: "Fulfilled at Pentecost when the risen Jesus pours out the Holy Spirit on all believers (Acts 2).",
    keyVerse: "Joel 2:28",
    outlineMovements: ["Locust Crisis & Call to Return (1–2:17)", "Restoration & Outpouring of the Spirit (2:18–3)"],
  },
  {
    book: "Amos",
    testament: "Old Testament",
    genre: "Minor Prophet",
    author: "Amos (shepherd of Tekoa)",
    setting: "Prosperous Northern Israel (~760 BC)",
    bigPicture: "Confronts comfortable injustice and hollow worship, calling God's people to let justice and righteousness flow like an ever-flowing stream.",
    christThread: "Promises the restoration of David's fallen tent—welcoming all nations through Jesus (Acts 15:16).",
    keyVerse: "Amos 5:24",
    outlineMovements: ["Judgments on Nations & Israel (1–2)", "Call to Justice & Humility (3–6)", "Five Visions & Restoration (7–9)"],
  },
  {
    book: "Obadiah",
    testament: "Old Testament",
    genre: "Minor Prophet",
    author: "Obadiah",
    setting: "After Edom gloated over Jerusalem's fall",
    bigPicture: "The shortest Old Testament book reminds proud powers that God sees every cruelty and His kingdom will ultimately prevail.",
    christThread: "The kingdom belongs to the Lord, established forever through Christ's victory.",
    keyVerse: "Obadiah 1:15",
    outlineMovements: ["Pride of Edom Humbled (1–14)", "Day of the Lord & Kingdom Triumph (15–21)"],
  },
  {
    book: "Jonah",
    testament: "Old Testament",
    genre: "Prophetic Narrative",
    author: "Unknown (about Jonah)",
    setting: "Sent to Israel's enemy, Nineveh (~780 BC)",
    bigPicture: "A runaway prophet learns that God's mercy is far wider than our prejudices—reaching even the people we least expect.",
    christThread: "Jesus called Jonah's three days in the fish a sign of His own death and resurrection (Matt 12:40).",
    keyVerse: "Jonah 4:2",
    outlineMovements: ["Running & Rescue (1–2)", "Nineveh Repents (3)", "God's Compassion Confronted (4)"],
  },
  {
    book: "Micah",
    testament: "Old Testament",
    genre: "Minor Prophet",
    author: "Micah",
    setting: "Judah alongside Isaiah (~735–700 BC)",
    bigPicture: "Exposes corrupt leaders while boiling faithful living down to three unforgettable verbs: do justice, love mercy, walk humbly with God.",
    christThread: "Foretells the Messiah's birthplace in little Bethlehem (Mic 5:2) and God casting our sins into the sea (Mic 7:19).",
    keyVerse: "Micah 6:8",
    outlineMovements: ["Warning & Promise of Hope (1–5)", "What the Lord Requires & Pardoning Grace (6–7)"],
  },
  {
    book: "Nahum",
    testament: "Old Testament",
    genre: "Minor Prophet",
    author: "Nahum",
    setting: "Before Nineveh's fall (~650 BC)",
    bigPicture: "Comforts oppressed believers by affirming that the Lord is slow to anger, a stronghold in trouble, and will end ruthless tyranny.",
    christThread: "Announces good news of peace on the mountains—echoed in Paul's proclamation of the Gospel (Rom 10:15).",
    keyVerse: "Nahum 1:7",
    outlineMovements: ["God's Character & Refuge (1)", "Fall of Brutal Nineveh (2–3)"],
  },
  {
    book: "Habakkuk",
    testament: "Old Testament",
    genre: "Prophetic Dialogue",
    author: "Habakkuk",
    setting: "Judah before Babylon's invasion (~608 BC)",
    bigPicture: "A raw conversation with God about unanswered prayers and unfairness—moving from wrestling 'Why?' to singing joyful trust.",
    christThread: "'The righteous shall live by faith' (Hab 2:4) becomes the cornerstone of the Gospel in Romans and Galatians.",
    keyVerse: "Habakkuk 3:17-18",
    outlineMovements: ["Honest Questions to God (1)", "Wait & Live by Faith (2)", "Song of Unshakable Joy (3)"],
  },
  {
    book: "Zephaniah",
    testament: "Old Testament",
    genre: "Minor Prophet",
    author: "Zephaniah",
    setting: "During King Josiah's reign (~630 BC)",
    bigPicture: "Calls Judah out of spiritual apathy into humility—climaxing in one of Scripture's sweetest pictures of God rejoicing over His people with singing.",
    christThread: "Jesus removes our condemnation so we rest in the Father's singing delight (Zeph 3:17).",
    keyVerse: "Zephaniah 3:17",
    outlineMovements: ["Day of the Lord Warning (1–2)", "Purified Remnant & God Singing Over Us (3)"],
  },
  {
    book: "Haggai",
    testament: "Old Testament",
    genre: "Minor Prophet",
    author: "Haggai",
    setting: "Returned exiles in Jerusalem (520 BC)",
    bigPicture: "Encourages discouraged builders to put God's house first again, promising 'I am with you' and greater glory ahead.",
    christThread: "The greater glory filling the second temple arrived in person when Jesus walked into its courts.",
    keyVerse: "Haggai 2:4",
    outlineMovements: ["Consider Your Ways (1)", "Take Courage & Future Glory (2)"],
  },
  {
    book: "Zechariah",
    testament: "Old Testament",
    genre: "Prophetic Visions",
    author: "Zechariah",
    setting: "Rebuilding Jerusalem (~520–480 BC)",
    bigPicture: "Lifts weary eyes with hopeful night visions—reminding God's people renewal comes 'not by might nor by power, but by My Spirit.'",
    christThread: "Foretells the humble King riding a donkey (9:9), thirty pieces of silver (11:12), and the pierced One (12:10).",
    keyVerse: "Zechariah 4:6",
    outlineMovements: ["Eight Night Visions (1–6)", "True Fasting & Joy (7–8)", "The Coming Humble King (9–14)"],
  },
  {
    book: "Malachi",
    testament: "Old Testament",
    genre: "Minor Prophet",
    author: "Malachi",
    setting: "Post-exilic Judah (~430 BC)",
    bigPicture: "The final Old Testament voice challenges half-hearted worship and broken vows, promising the Sun of Righteousness will rise with healing.",
    christThread: "Predicts John the Baptist preparing the way for the Lord Himself to suddenly come (Mal 3:1).",
    keyVerse: "Malachi 3:6",
    outlineMovements: ["God's Love & Honoring Worship (1–2)", "Faithfulness & the Coming Messenger (3–4)"],
  },
  // Gospels & Acts
  {
    book: "Matthew",
    testament: "New Testament",
    genre: "Gospel",
    author: "Matthew (Levi)",
    setting: "Written especially for Jewish & global disciples",
    bigPicture: "Presents Jesus as the long-promised King and Master Teacher whose kingdom turns worldly power upside down through love and grace.",
    christThread: "Opens with 'Immanuel — God with us' (1:23) and closes with Jesus' promise 'I am with you always' (28:20).",
    keyVerse: "Matthew 28:18-20",
    outlineMovements: ["Birth & Sermon on the Mount (1–7)", "Miracles & Parables of the Kingdom (8–18)", "Cross, Resurrection & Commission (19–28)"],
  },
  {
    book: "Mark",
    testament: "New Testament",
    genre: "Gospel",
    author: "John Mark (with Peter's witness)",
    setting: "Fast-paced Gospel for Roman & Gentile readers",
    bigPicture: "An action-packed portrait of Jesus the Servant-King who heals the broken, casts out darkness, and gives His life as a ransom for many.",
    christThread: "Centers on Mark 10:45—the Son of Man came not to be served, but to serve and give His life.",
    keyVerse: "Mark 10:45",
    outlineMovements: ["Power & Compassion in Galilee (1–8)", "The Way of the Cross (8–10)", "Jerusalem, Cross & Empty Tomb (11–16)"],
  },
  {
    book: "Luke",
    testament: "New Testament",
    genre: "Gospel",
    author: "Luke the Physician",
    setting: "Carefully researched account for Theophilus",
    bigPicture: "Highlights Jesus' tender heart for outsiders, the poor, women, and the lost—featuring the Good Samaritan and the Prodigal Son.",
    christThread: "Jesus came 'to seek and to save the lost' (Luke 19:10), bringing good news of great joy for all people.",
    keyVerse: "Luke 19:10",
    outlineMovements: ["Birth & Galilean Ministry (1–9)", "Journey & Parables of Grace (9–19)", "Cross, Emmaus & Ascension (19–24)"],
  },
  {
    book: "John",
    testament: "New Testament",
    genre: "Gospel",
    author: "John the Apostle",
    setting: "Written so readers may believe and have life",
    bigPicture: "The best starting point for new believers—deep yet simple conversations and seven signs revealing Jesus as the eternal Son of God.",
    christThread: "Seven 'I AM' declarations (Bread of Life, Light, Good Shepherd, Way, Truth, Life) invite personal faith.",
    keyVerse: "John 3:16",
    outlineMovements: ["Prologue & Seven Signs (1–12)", "Upper Room Farewell & Prayer (13–17)", "Cross, Resurrection & Restoration (18–21)"],
  },
  {
    book: "Acts",
    testament: "New Testament",
    genre: "Early Church History",
    author: "Luke",
    setting: "First 30 years of the Church (Jerusalem to Rome)",
    bigPicture: "Shows the risen Jesus continuing His work through the Holy Spirit—turning ordinary, fearful believers into bold witnesses to the nations.",
    christThread: "The same Spirit who empowered Peter and Paul equips the Church today to proclaim Christ's resurrection.",
    keyVerse: "Acts 1:8",
    outlineMovements: ["Pentecost & Jerusalem Church (1–7)", "Judea, Samaria & Gentiles Welcomed (8–12)", "Paul's Journeys to Rome (13–28)"],
  },
  // Pauline Epistles
  {
    book: "Romans",
    testament: "New Testament",
    genre: "Epistle",
    author: "Paul",
    setting: "Written from Corinth to believers in Rome (~AD 57)",
    bigPicture: "The clearest, most complete explanation of the Gospel: why everyone needs grace, how faith makes us right with God, and how love shapes daily life.",
    christThread: "Christ's righteousness and the indwelling Spirit leave 'no condemnation' and nothing able to separate us from God's love.",
    keyVerse: "Romans 8:1",
    outlineMovements: ["Human Need & Justification by Faith (1–5)", "Life in the Spirit & Assurance (6–8)", "God's Faithfulness (9–11)", "Transformed Living (12–16)"],
  },
  {
    book: "1 Corinthians",
    testament: "New Testament",
    genre: "Epistle",
    author: "Paul",
    setting: "To a gifted but divided church in Corinth (~AD 55)",
    bigPicture: "Applies the cross of Christ to real church messes—divisions, relationships, spiritual gifts, worship, and the certainty of resurrection.",
    christThread: "Christ crucified is the wisdom of God, and His bodily resurrection guarantees our future hope (ch. 15).",
    keyVerse: "1 Corinthians 13:13",
    outlineMovements: ["Healing Divisions via the Cross (1–4)", "Integrity & Relationships (5–10)", "Worship, Love & Gifts (11–14)", "Resurrection Victory (15–16)"],
  },
  {
    book: "2 Corinthians",
    testament: "New Testament",
    genre: "Epistle",
    author: "Paul",
    setting: "Paul's most personal letter to Corinth (~AD 56)",
    bigPicture: "Shows that God's power shines brightest through fragile jars of clay—comforting the hurting and celebrating generous grace.",
    christThread: "Jesus became sin for us so we might become the righteousness of God (5:21); His grace is sufficient in weakness (12:9).",
    keyVerse: "2 Corinthians 12:9",
    outlineMovements: ["Comfort & Ministry of Reconciliation (1–7)", "Joyful Generosity (8–9)", "Strength Made Perfect in Weakness (10–13)"],
  },
  {
    book: "Galatians",
    testament: "New Testament",
    genre: "Epistle",
    author: "Paul",
    setting: "To churches in Galatia (~AD 48–55)",
    bigPicture: "A passionate defense of pure grace—reminding believers we are saved and grown by faith in Christ, not by rule-keeping, producing the Fruit of the Spirit.",
    christThread: "For freedom Christ has set us free (5:1); we are crucified with Christ and live by faith in Him (2:20).",
    keyVerse: "Galatians 2:20",
    outlineMovements: ["One True Gospel of Grace (1–2)", "Faith vs. Law & Adoption (3–4)", "Freedom & Fruit of the Spirit (5–6)"],
  },
  {
    book: "Ephesians",
    testament: "New Testament",
    genre: "Epistle",
    author: "Paul (in prison)",
    setting: "Circulated to Ephesus & Asia Minor (~AD 60)",
    bigPicture: "First lifts your eyes to every spiritual blessing you already have in Christ (ch. 1–3), then shows how to walk in unity, love, and spiritual strength (ch. 4–6).",
    christThread: "God is uniting all things in Christ—making former outsiders into one reconciled family by grace through faith.",
    keyVerse: "Ephesians 2:8-9",
    outlineMovements: ["Our Riches & Identity in Christ (1–3)", "Walking Worthy in Unity & Love (4–5)", "Home, Work & Armor of God (5–6)"],
  },
  {
    book: "Philippians",
    testament: "New Testament",
    genre: "Epistle",
    author: "Paul (in prison)",
    setting: "Thank-you letter to a dear church (~AD 61)",
    bigPicture: "Overflowing with joy despite prison chains—teaching contentment, humble unity, and peace that guards anxious hearts.",
    christThread: "The soaring Christ-hymn (2:5–11) calls us to share Jesus' humble mindset and rejoice in Him always.",
    keyVerse: "Philippians 4:6-7",
    outlineMovements: ["Joy in Partnership & Trials (1)", "Humility of Christ (2)", "Knowing Christ Above All (3)", "Peace & Contentment (4)"],
  },
  {
    book: "Colossians",
    testament: "New Testament",
    genre: "Epistle",
    author: "Paul (in prison)",
    setting: "To believers in Colossae (~AD 60)",
    bigPicture: "Declares the unmatched supremacy and sufficiency of Jesus—if you have Christ, you don't need hollow rituals or spiritual shortcuts.",
    christThread: "In Jesus all the fullness of God dwells bodily (2:9); He is Creator, Sustainer, and Head of the Church (1:15–20).",
    keyVerse: "Colossians 1:17",
    outlineMovements: ["Supremacy & Sufficiency of Christ (1–2)", "Putting On the New Self in Love (3–4)"],
  },
  {
    book: "1 Thessalonians",
    testament: "New Testament",
    genre: "Epistle",
    author: "Paul",
    setting: "To a young, pressured church (~AD 51)",
    bigPicture: "Warm pastoral encouragement for new believers—commending their faith, guiding daily holiness, and comforting them with Jesus' return.",
    christThread: "Because Jesus died and rose, He will return to gather His people so we will always be with the Lord.",
    keyVerse: "1 Thessalonians 5:16-18",
    outlineMovements: ["Thanksgiving & Pastoral Affection (1–3)", "Holy Living & Christ's Return (4–5)"],
  },
  {
    book: "2 Thessalonians",
    testament: "New Testament",
    genre: "Epistle",
    author: "Paul",
    setting: "Follow-up letter to Thessalonica (~AD 51)",
    bigPicture: "Steadies anxious believers confused about the end times—calling them to stand firm in hope, pray, and work diligently.",
    christThread: "The Lord is faithful to establish and guard His people until Christ is glorified among all who believe.",
    keyVerse: "2 Thessalonians 3:3",
    outlineMovements: ["Comfort in Persecution (1)", "Clarity About Christ's Return (2)", "Steady Daily Faithfulness (3)"],
  },
  {
    book: "1 Timothy",
    testament: "New Testament",
    genre: "Pastoral Epistle",
    author: "Paul",
    setting: "Mentoring young pastor Timothy in Ephesus",
    bigPicture: "Practical coaching for healthy church life—sound teaching, prayer, servant leadership, and godliness with contentment.",
    christThread: "Christ Jesus came into the world to save sinners (1:15) and is the one Mediator between God and humanity (2:5).",
    keyVerse: "1 Timothy 4:12",
    outlineMovements: ["Guard the Gospel of Grace (1)", "Worship & Church Leaders (2–3)", "Pastoral Care & Contentment (4–6)"],
  },
  {
    book: "2 Timothy",
    testament: "New Testament",
    genre: "Pastoral Epistle",
    author: "Paul (final imprisonment)",
    setting: "Paul's last known letter from Rome (~AD 66)",
    bigPicture: "A moving passing of the baton—urging courage, guarding God-breathed Scripture, and preaching the Word faithfully in every season.",
    christThread: "Even when we are chained or weak, the risen Jesus stands beside us and His Word is never bound.",
    keyVerse: "2 Timothy 3:16-17",
    outlineMovements: ["Fan Into Flame Courage (1–2)", "Trust God-Breathed Scripture (3)", "Preach the Word & Finish Well (4)"],
  },
  {
    book: "Titus",
    testament: "New Testament",
    genre: "Pastoral Epistle",
    author: "Paul",
    setting: "Guiding Titus on the island of Crete",
    bigPicture: "Connects sound doctrine directly to visible goodness—showing how God's grace trains us to live upright, kind, hopeful lives.",
    christThread: "Our great God and Savior Jesus Christ gave Himself to redeem us and make us eager for good works (2:13–14).",
    keyVerse: "Titus 3:5",
    outlineMovements: ["Healthy Church Leadership (1)", "Grace-Shaped Community (2)", "Saved by Mercy for Good Works (3)"],
  },
  {
    book: "Philemon",
    testament: "New Testament",
    genre: "Personal Letter",
    author: "Paul",
    setting: "Interceding for Onesimus, a runaway slave",
    bigPicture: "A brief masterpiece of Gospel reconciliation—asking a master to welcome back his former slave not as property, but as a beloved brother.",
    christThread: "Paul saying 'charge his debt to my account' (v. 18) beautifully mirrors Christ paying our debt on the cross.",
    keyVerse: "Philemon 1:15-16",
    outlineMovements: ["Thanksgiving for Love (1–7)", "Plea for Reconciliation & Brotherhood (8–25)"],
  },
  // General Epistles & Revelation
  {
    book: "Hebrews",
    testament: "New Testament",
    genre: "Sermon-Letter",
    author: "Unknown early apostolic teacher",
    setting: "To weary Jewish Christians tempted to drift",
    bigPicture: "Demonstrates why Jesus is greater than angels, Moses, the temple, and old sacrifices—urging tired believers to fix their eyes on Him.",
    christThread: "Jesus is our sympathetic Great High Priest who invites us boldly to the throne of grace (4:16).",
    keyVerse: "Hebrews 12:1-2",
    outlineMovements: ["Jesus Greater Than All (1–4)", "Our Great High Priest & Better Covenant (5–10)", "Hall of Faith & Enduring Race (11–13)"],
  },
  {
    book: "James",
    testament: "New Testament",
    genre: "Wisdom Epistle",
    author: "James (brother of Jesus)",
    setting: "To scattered Jewish believers (~AD 45–49)",
    bigPicture: "Down-to-earth, Proverbs-like guidance on real faith in action—navigating trials, taming the tongue, caring for the poor, and praying with trust.",
    christThread: "Faith in our glorious Lord Jesus naturally bears visible fruit of mercy, humility, and love.",
    keyVerse: "James 1:22",
    outlineMovements: ["Joy in Trials & Doing the Word (1)", "Living Faith & Taming Speech (2–3)", "Humility, Patience & Prayer (4–5)"],
  },
  {
    book: "1 Peter",
    testament: "New Testament",
    genre: "Epistle",
    author: "Peter",
    setting: "To believers facing misunderstanding & trials",
    bigPicture: "Anchors struggling Christians in their living hope and beloved identity, showing how to respond to hardship with gentle grace.",
    christThread: "Christ suffered once for sins to bring us to God—leaving us both salvation and a pattern of courageous love.",
    keyVerse: "1 Peter 5:7",
    outlineMovements: ["Living Hope & Chosen Identity (1–2)", "Grace Under Pressure (2–4)", "Humble Leadership & Standing Firm (5)"],
  },
  {
    book: "2 Peter",
    testament: "New Testament",
    genre: "Epistle",
    author: "Peter",
    setting: "Peter's farewell reminder (~AD 65)",
    bigPicture: "Calls believers to keep growing in grace and knowledge, trust the eyewitness truth of Scripture, and live ready for the new heavens and earth.",
    christThread: "God's patience in delaying Christ's return flows from His desire that none perish but all reach repentance.",
    keyVerse: "2 Peter 3:18",
    outlineMovements: ["Growing in God's Promises (1)", "Guarding Against False Teaching (2)", "Certainty of Christ's Return (3)"],
  },
  {
    book: "1 John",
    testament: "New Testament",
    genre: "Epistle",
    author: "John the Apostle",
    setting: "Written so believers can know they have eternal life",
    bigPicture: "Simple, luminous assurance built around three truths: God is Light, God is Love, and genuine faith shows up in loving one another.",
    christThread: "We love because He first loved us and sent His Son as the atoning sacrifice for our sins (4:10, 19).",
    keyVerse: "1 John 4:19",
    outlineMovements: ["Walking in the Light (1–2)", "Children of God & Love in Action (3–4)", "Assurance of Eternal Life (5)"],
  },
  {
    book: "2 John",
    testament: "New Testament",
    genre: "Epistle",
    author: "John the Elder",
    setting: "Brief note to a local sister church",
    bigPicture: "Balances truth and love—encouraging warm Christian hospitality while exercising discernment toward teachings that deny Jesus.",
    christThread: "Abiding in the true teaching of Jesus Christ incarnate keeps both truth and love alive.",
    keyVerse: "2 John 1:6",
    outlineMovements: ["Walking in Truth & Love (1–6)", "Guarding Gospel Truth (7–13)"],
  },
  {
    book: "3 John",
    testament: "New Testament",
    genre: "Personal Letter",
    author: "John the Elder",
    setting: "To faithful church leader Gaius",
    bigPicture: "Celebrates generous hospitality toward traveling missionaries and warns against prideful control in church leadership.",
    christThread: "Supporting those who go out 'for the sake of the Name' makes us coworkers in Christ's truth.",
    keyVerse: "3 John 1:4",
    outlineMovements: ["Commending Gaius's Hospitality (1–8)", "Contrasting Diotrephes & Demetrius (9–14)"],
  },
  {
    book: "Jude",
    testament: "New Testament",
    genre: "Epistle",
    author: "Jude (brother of Jesus)",
    setting: "Urgent call to defend the Gospel",
    bigPicture: "Short, vivid call to contend for the faith while showing mercy to doubters—closing with one of Scripture's greatest doxologies.",
    christThread: "Christ is able to keep us from stumbling and present us blameless with great joy (v. 24).",
    keyVerse: "Jude 1:24-25",
    outlineMovements: ["Contending for the Faith (1–16)", "Building Up in Love & Doxology (17–25)"],
  },
  {
    book: "Revelation",
    testament: "New Testament",
    genre: "Apocalyptic Prophecy",
    author: "John (on Patmos)",
    setting: "To seven churches under Roman pressure (~AD 95)",
    bigPicture: "Pulls back the curtain on heaven to comfort pressured believers: evil is temporary, the Lamb is on the throne, and God will wipe away every tear.",
    christThread: "Jesus is the Alpha and Omega, the Slain yet Triumphant Lamb who makes all things new (21:5).",
    keyVerse: "Revelation 21:4-5",
    outlineMovements: ["Letters to Seven Churches (1–3)", "Throne Room & Judgments (4–18)", "Christ's Triumph & New Creation (19–22)"],
  },
];

const BOOK_OVERVIEW_MAP: Record<string, BookOverview> = Object.fromEntries(
  BOOK_OVERVIEW_ENTRIES.map((item) => [item.book, item])
);

export function getBookOverview(book: string): BookOverview {
  return (
    BOOK_OVERVIEW_MAP[book] || {
      book,
      testament: "Old Testament",
      genre: "Scripture",
      author: "Biblical Author",
      setting: "Canonical Scripture",
      bigPicture: `${book} reveals God's faithful character and calls His people into trust, obedience, and hope.`,
      christThread: `Like all of Scripture, ${book} participates in God's unfolding redemptive story fulfilled in Jesus Christ.`,
      keyVerse: `${book} 1:1`,
      outlineMovements: ["Opening Context", "Central Movement", "Resolution & Application"],
    }
  );
}

// ============================================================
// 2. ONE-TAP KEY BIBLE WORDS & ORIGINAL LANGUAGE GLOSSARY
// ============================================================
export const BIBLE_WORD_GLOSSARY: BibleWordEntry[] = [
  {
    id: "grace",
    term: "Grace",
    matchWords: ["grace", "gracious", "graciously"],
    plainMeaning: "God's unearned kindness and favor—giving us the good we could never earn and forgiving the sin we could never repay.",
    originalWord: "χάρις (charis) / חֵן (chen)",
    language: "Hebrew / Greek",
    deepNuance: "In Paul's epistles, charis denotes not merely clemency but active, transforming divine generosity flowing from Christ's cross.",
    keyRefs: ["Ephesians 2:8-9", "2 Corinthians 12:9", "Titus 2:11"],
  },
  {
    id: "faith",
    term: "Faith / Believe",
    matchWords: ["faith", "faithful", "faithfulness", "believe", "believes", "believing", "believed"],
    plainMeaning: "Personal trust and reliance on God—not just agreeing with facts about Jesus, but placing your whole weight on His promises.",
    originalWord: "πίστις (pistis) / אֱמוּנָה (emunah)",
    language: "Hebrew / Greek",
    deepNuance: "Carries both trusting reliance ('believing into Christ') and steadfast covenant loyalty; faith is the empty hand that receives grace.",
    keyRefs: ["Hebrews 11:1", "Romans 5:1", "John 3:16"],
  },
  {
    id: "condemnation",
    term: "Condemnation",
    matchWords: ["condemnation", "condemn", "condemned", "condemns"],
    plainMeaning: "A courtroom guilty verdict and sentence. In Christ, that verdict has been permanently lifted and paid in full.",
    originalWord: "κατάκριμα (katakrima)",
    language: "Greek",
    deepNuance: "Legal term combining both the judicial sentence and its penal execution; Rom 8:1 declares zero penal sentence remains for those in Christ.",
    keyRefs: ["Romans 8:1", "John 5:24", "John 3:17"],
  },
  {
    id: "righteousness",
    term: "Righteousness / Justified",
    matchWords: ["righteous", "righteousness", "justify", "justified", "justification"],
    plainMeaning: "Being made right with God—not by trying harder, but because Jesus credits His own spotless record to everyone who trusts Him.",
    originalWord: "δικαιοσύνη (dikaiosynē) / צְדָקָה (tsedaqah)",
    language: "Hebrew / Greek",
    deepNuance: "Forensic and covenantal: God declares the sinner righteous on the basis of Christ's obedience and cross, restoring right relationship.",
    keyRefs: ["2 Corinthians 5:21", "Romans 3:22", "Philippians 3:9"],
  },
  {
    id: "spirit",
    term: "Spirit (Holy Spirit)",
    matchWords: ["spirit", "spiritual", "ghost"],
    plainMeaning: "God Himself living inside every believer—comforting, teaching Scripture, giving strength to change, and assuring us we belong to God.",
    originalWord: "πνεῦμα (pneuma) / רוּחַ (ruach)",
    language: "Hebrew / Greek",
    deepNuance: "Literally 'breath' or 'wind'; marks the arrival of the new-covenant age where God writes His law on hearts and empowers Christlike fruit.",
    keyRefs: ["Romans 8:11", "Galatians 5:22-23", "John 14:26"],
  },
  {
    id: "flesh",
    term: "Flesh",
    matchWords: ["flesh", "fleshly", "carnal"],
    plainMeaning: "In Paul's letters, 'the flesh' usually means our self-centered human nature trying to live independently from God—not just our physical body.",
    originalWord: "σάρξ (sarx)",
    language: "Greek",
    deepNuance: "Context distinguishes biological body from ethical 'old-age orientation' dominated by sin and self-reliance (contrasted with pneuma).",
    keyRefs: ["Romans 8:5-6", "Galatians 5:16-17"],
  },
  {
    id: "law",
    term: "Law",
    matchWords: ["law", "commandment", "commandments", "statutes"],
    plainMeaning: "God's good moral instructions given in the Old Testament. The law shows us God's character and our need for a Savior, while Jesus gives us the power to love.",
    originalWord: "νόμος (nomos) / תּוֹרָה (torah)",
    language: "Hebrew / Greek",
    deepNuance: "Torah literally means 'instruction/direction.' In Romans and Galatians, law reveals sin and points forward to Christ as its fulfillment.",
    keyRefs: ["Romans 8:3-4", "Psalms 19:7", "Matthew 5:17"],
  },
  {
    id: "adoption",
    term: "Adoption / Children of God",
    matchWords: ["adoption", "adopted", "children", "heirs", "heir", "abba"],
    plainMeaning: "God doesn't merely forgive us and leave us in the courtroom—He brings us home as His dearly loved sons and daughters with full family rights.",
    originalWord: "υἱοθεσία (huiothesia)",
    language: "Greek",
    deepNuance: "Greco-Roman legal adoption conferred full adult inheritance and status immediately; paired with Aramaic 'Abba' for warm filial intimacy.",
    keyRefs: ["Romans 8:15-17", "Galatians 4:4-7", "1 John 3:1"],
  },
  {
    id: "covenant",
    term: "Covenant",
    matchWords: ["covenant", "testament", "promise", "promises"],
    plainMeaning: "A solemn, unbreakable family commitment initiated by God—anchored in His faithfulness rather than our perfection.",
    originalWord: "בְּרִית (berit) / διαθήκη (diathēkē)",
    language: "Hebrew / Greek",
    deepNuance: "Unlike an equal business contract, biblical covenant is a sovereignly pledged bond of grace sealed by blood and culminating in the New Covenant.",
    keyRefs: ["Jeremiah 31:31-33", "Luke 22:20", "Hebrews 8:6"],
  },
  {
    id: "mercy",
    term: "Mercy / Steadfast Love",
    matchWords: ["mercy", "mercies", "merciful", "compassion", "lovingkindness", "kindness"],
    plainMeaning: "God's tender compassion that holds back the judgment we deserve and bends low to help us in our weakness and hurt.",
    originalWord: "חֶסֶד (chesed) / ἔλεος (eleos)",
    language: "Hebrew / Greek",
    deepNuance: "Chesed fuses covenant loyalty with warm affection—relentless, unfailing love that stays committed even when His people falter.",
    keyRefs: ["Lamentations 3:22-23", "Psalms 103:8", "Ephesians 2:4"],
  },
  {
    id: "love",
    term: "Love",
    matchWords: ["love", "loved", "loves", "loving", "beloved", "charity"],
    plainMeaning: "Not merely a passing feeling, but selfless, chosen devotion that seeks another person's highest good—seen clearest in Jesus laying down His life.",
    originalWord: "ἀγάπη (agapē) / אַהֲבָה (ahavah)",
    language: "Hebrew / Greek",
    deepNuance: "In the NT, agapē is defined Christologically (1 John 3:16): self-giving, covenantal love originating in God's own nature.",
    keyRefs: ["1 Corinthians 13:4-7", "Romans 5:8", "1 John 4:19"],
  },
  {
    id: "peace",
    term: "Peace",
    matchWords: ["peace", "peaceful", "peaceably", "reconciled", "reconciliation"],
    plainMeaning: "More than the absence of noise or conflict—deep wholeness, safety, and restored friendship with God even in the middle of a storm.",
    originalWord: "שָׁלוֹם (shalom) / εἰρήνη (eirēnē)",
    language: "Hebrew / Greek",
    deepNuance: "Shalom encompasses flourishing, completeness, and right order; in Paul, peace is first objective reconciliation through Christ's blood (Rom 5:1).",
    keyRefs: ["Philippians 4:6-7", "John 14:27", "Romans 5:1"],
  },
  {
    id: "sin",
    term: "Sin / Iniquity",
    matchWords: ["sin", "sins", "sinned", "sinful", "sinner", "sinners", "iniquity", "transgression"],
    plainMeaning: "Missing the mark of God's good design—choosing our own way over His, which breaks relationship with God and harms ourselves and others.",
    originalWord: "ἁμαρτία (hamartia) / חַטָּאת (chattat)",
    language: "Hebrew / Greek",
    deepNuance: "Covers missing the target (hamartia), stepping over a boundary (parabasis), and inner distortion (iniquity)—addressed decisively at Calvary.",
    keyRefs: ["Romans 3:23", "Romans 6:23", "1 John 1:9"],
  },
  {
    id: "salvation",
    term: "Salvation / Save",
    matchWords: ["salvation", "save", "saved", "saves", "savior", "saviour", "deliver", "deliverance"],
    plainMeaning: "God rescuing us completely—from sin's guilt in the past, sin's grip today, and sin's presence forever when Jesus returns.",
    originalWord: "σωτηρία (sōtēria) / יְשׁוּעָה (yeshuah)",
    language: "Hebrew / Greek",
    deepNuance: "Yeshuah shares the very root of the name Jesus ('The LORD saves'); spans justification, sanctification, and final glorification.",
    keyRefs: ["Ephesians 2:8", "Acts 4:12", "Psalms 27:1"],
  },
  {
    id: "redemption",
    term: "Redemption / Redeem",
    matchWords: ["redeem", "redeemed", "redemption", "ransom", "bought"],
    plainMeaning: "Buying someone out of slavery and setting them completely free—paid by Jesus with His own life.",
    originalWord: "ἀπολύτρωσις (apolytrōsis) / גָּאַל (ga'al)",
    language: "Hebrew / Greek",
    deepNuance: "Draws on both the Exodus rescue and the kinsman-redeemer (go'el) of Ruth and Leviticus—liberation secured through a costly ransom.",
    keyRefs: ["Ephesians 1:7", "Mark 10:45", "Psalms 107:2"],
  },
  {
    id: "holy",
    term: "Holy / Sanctify",
    matchWords: ["holy", "holiness", "sanctify", "sanctified", "sanctification", "saints", "saint"],
    plainMeaning: "Set apart for God—unique, pure, and deeply good. Calling believers 'saints' means God has set you apart as His own and is gently shaping you to look like Jesus.",
    originalWord: "קָדוֹשׁ (qadosh) / ἅγιος (hagios)",
    language: "Hebrew / Greek",
    deepNuance: "First signifies God's transcendent otherness and moral purity; for believers, both positional consecration in Christ and progressive renewal.",
    keyRefs: ["1 Peter 1:15-16", "Isaiah 6:3", "1 Thessalonians 4:3"],
  },
  {
    id: "glory",
    term: "Glory",
    matchWords: ["glory", "glorious", "glorify", "glorified"],
    plainMeaning: "The visible weight, beauty, and radiant greatness of who God is—displayed most clearly in the face and love of Jesus.",
    originalWord: "כָּבוֹד (kavod) / δόξα (doxa)",
    language: "Hebrew / Greek",
    deepNuance: "Kavod literally means 'heaviness/weightiness'; in John's Gospel, Christ's supreme moment of glory is paradoxically His self-giving cross.",
    keyRefs: ["John 1:14", "2 Corinthians 4:6", "Romans 8:18"],
  },
  {
    id: "repentance",
    term: "Repent / Repentance",
    matchWords: ["repent", "repentance", "repented", "turn"],
    plainMeaning: "A heartfelt change of direction—turning away from self-rule and sin and turning freely toward God's mercy.",
    originalWord: "μετάνοια (metanoia) / שׁוּב (shuv)",
    language: "Hebrew / Greek",
    deepNuance: "Metanoia ('change of mind/orientation') paired with Hebrew shuv ('return home')—not gloomy penance, but glad returning to the Father.",
    keyRefs: ["Acts 3:19", "Romans 2:4", "Luke 15:7"],
  },
  {
    id: "gospel",
    term: "Gospel (Good News)",
    matchWords: ["gospel", "good news", "preach", "proclaim"],
    plainMeaning: "Not good advice about what you must do for God, but joyful news about what God has already done for you through Jesus' life, death, and resurrection.",
    originalWord: "εὐαγγέλιον (euangelion)",
    language: "Greek",
    deepNuance: "Royal herald announcement of victory or a new king's accession—rooted in Isaiah 52:7 and fulfilled in the reign of the risen Christ.",
    keyRefs: ["1 Corinthians 15:1-4", "Romans 1:16", "Mark 1:14-15"],
  },
  {
    id: "shepherd",
    term: "Shepherd",
    matchWords: ["shepherd", "flock", "pasture", "sheep"],
    plainMeaning: "A watchful, personal caretaker who guides, feeds, protects, and even risks His life for every single sheep by name.",
    originalWord: "רֹעֶה (ro'eh) / ποιμήν (poimēn)",
    language: "Hebrew / Greek",
    deepNuance: "Ancient Near Eastern royal metaphor (Ezek 34) reclaimed by Jesus in John 10 as the Good Shepherd who lays down His life for the flock.",
    keyRefs: ["Psalms 23:1", "John 10:11", "1 Peter 5:4"],
  },
  {
    id: "hope",
    term: "Hope",
    matchWords: ["hope", "hoped", "hoping"],
    plainMeaning: "Not wishful thinking ('I hope it doesn't rain'), but confident, joyful expectation grounded in God's unbreakable promises.",
    originalWord: "ἐλπίς (elpis) / תִּקְוָה (tiqvah)",
    language: "Hebrew / Greek",
    deepNuance: "Tiqvah literally evokes a taut 'cord' anchored to something solid; NT elpis is future certainty secured by Christ's resurrection.",
    keyRefs: ["Romans 15:13", "Hebrews 6:19", "1 Peter 1:3"],
  },
  {
    id: "forgive",
    term: "Forgiveness",
    matchWords: ["forgive", "forgiven", "forgives", "forgiveness", "pardon"],
    plainMeaning: "Completely releasing a debt and sending guilt away—God forgives freely through Christ and empowers us to release bitterness toward others.",
    originalWord: "ἄφεσις (aphesis) / סָלַח (salach)",
    language: "Hebrew / Greek",
    deepNuance: "Aphesis means 'sending away / release from bondage or debt,' echoing both the Jubilee year of release and the scapegoat of Leviticus 16.",
    keyRefs: ["Ephesians 4:32", "1 John 1:9", "Psalms 103:12"],
  },
  {
    id: "kingdom",
    term: "Kingdom of God",
    matchWords: ["kingdom", "reign", "throne"],
    plainMeaning: "God's loving, healing rule—already breaking into hearts and communities through Jesus today, and coming in full beauty when He returns.",
    originalWord: "βασιλεία (basileia) / מַלְכוּת (malkut)",
    language: "Hebrew / Greek",
    deepNuance: "Primarily dynamic 'kingly reign' rather than static territory—inaugurated ('already') in Jesus' ministry and consummated ('not yet') at His return.",
    keyRefs: ["Matthew 6:33", "Mark 1:15", "Romans 14:17"],
  },
  {
    id: "abide",
    term: "Abide / Remain",
    matchWords: ["abide", "abides", "abiding", "remain", "remains", "dwell", "dwells"],
    plainMeaning: "Making your home in Jesus—staying closely connected to Him day by day like a branch drawing steady life from the vine.",
    originalWord: "μένω (menō)",
    language: "Greek",
    deepNuance: "Signature Johannine verb expressing mutual indwelling—unhurried relational permanence from which spiritual fruit naturally grows.",
    keyRefs: ["John 15:4-5", "1 John 2:24", "Psalms 91:1"],
  },
  {
    id: "resurrection",
    term: "Resurrection / Raised",
    matchWords: ["resurrection", "raised", "risen", "alive", "eternal life"],
    plainMeaning: "Jesus physically conquered death—guaranteeing that death is not the end and that His life-giving power is active in us right now.",
    originalWord: "ἀνάστασις (anastasis)",
    language: "Greek",
    deepNuance: "Literally 'standing up again'; denotes bodily renewal and the firstfruits of God's new creation breaking into history (1 Cor 15:20).",
    keyRefs: ["John 11:25", "Romans 8:11", "1 Corinthians 15:20"],
  },
  {
    id: "prayer",
    term: "Prayer / Cry Out",
    matchWords: ["pray", "prays", "praying", "prayer", "prayers", "cry", "intercede", "intercession"],
    plainMeaning: "Honest conversation with a loving Father—bringing praise, gratitude, questions, and needs knowing He listens closely.",
    originalWord: "προσευχή (proseuchē) / תְּפִלָּה (tefillah)",
    language: "Hebrew / Greek",
    deepNuance: "Pros ('toward') + euchē ('vow/request'): turning one's whole face toward God; supported by the Spirit's intercession when words fail (Rom 8:26).",
    keyRefs: ["Philippians 4:6", "Romans 8:26", "Hebrews 4:16"],
  },
  {
    id: "wisdom",
    term: "Wisdom",
    matchWords: ["wisdom", "wise", "understanding", "discernment"],
    plainMeaning: "Skill for living well in God's world—knowing how to apply God's truth with kindness, timing, and humility in everyday decisions.",
    originalWord: "חָכְמָה (chokmah) / σοφία (sophia)",
    language: "Hebrew / Greek",
    deepNuance: "Practical craftsmanship in living rightly before God; begins with 'the fear of the LORD' and is generously given to all who ask (James 1:5).",
    keyRefs: ["James 1:5", "Proverbs 9:10", "Colossians 2:3"],
  },
];

export function findGlossaryTermsInText(verseText: string): BibleWordEntry[] {
  const lower = (verseText || "").toLowerCase();
  if (!lower) return [];
  const matches: BibleWordEntry[] = [];
  for (const entry of BIBLE_WORD_GLOSSARY) {
    const found = entry.matchWords.some((word) => {
      const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`\\b${escaped}\\b`, "i");
      return regex.test(lower);
    });
    if (found) {
      matches.push(entry);
    }
    if (matches.length >= 5) break;
  }
  return matches;
}

// ============================================================
// 3. PLAIN & CLEAR COMMENTARY BUILDERS (For Study Depth = "plain")
// ============================================================
export function buildPlainCommentariesForPassage(params: {
  book: string;
  chapter: number;
  verseStart: number | null;
  verseEnd: number | null;
  verses: VerseItem[];
}): CommentaryExcerpt[] {
  const { book, chapter, verseStart, verseEnd, verses } = params;
  const overview = getBookOverview(book);
  const rangeLabel =
    verseStart !== null
      ? `${book} ${chapter}:${verseStart}${
          verseEnd && verseEnd > verseStart ? `-${verseEnd}` : ""
        }`
      : `${book} ${chapter}`;

  const sampleVerse =
    verses.find((v) => (verseStart !== null ? v.v === verseStart : true)) ||
    verses[0];
  const sampleText = sampleVerse ? `"${sampleVerse.text.slice(0, 110)}${sampleVerse.text.length > 110 ? "…" : ""}"` : "";
  const detectedTerms = findGlossaryTermsInText(
    verses.slice(0, 12).map((v) => v.text).join(" ")
  );
  const termSummary =
    detectedTerms.length > 0
      ? detectedTerms
          .slice(0, 2)
          .map((t) => `${t.term}: ${t.plainMeaning}`)
          .join(" ")
      : `Read ${rangeLabel} slowly and notice what it reveals about God's character and care.`;

  return [
    {
      id: `plain-big-${rangeLabel}`,
      lens: "Exegetical & Lexical",
      scholarOrTradition: "Plain & Clear Study Guide",
      verseFocus: rangeLabel,
      thesis: `What ${rangeLabel} Is Saying in Everyday Language`,
      excerpt: `${overview.bigPicture} Here in ${rangeLabel}${
        sampleText ? ` (${sampleText})` : ""
      }, take a slow breath and read the passage as a personal letter from a faithful God rather than a test you have to pass.`,
      lexicalOrContextNote: `Book setting: ${overview.author} · ${overview.setting}.`,
    },
    {
      id: `plain-words-${rangeLabel}`,
      lens: "Historical-Cultural",
      scholarOrTradition: "Key Words Made Simple",
      verseFocus: rangeLabel,
      thesis: "Bible Words Unpacked Simply",
      excerpt: termSummary,
      lexicalOrContextNote:
        "Tip: Click any verse number in the Bible Reader to tap highlighted key words and see simple definitions.",
    },
    {
      id: `plain-jesus-${rangeLabel}`,
      lens: "Pastoral & Christological",
      scholarOrTradition: "How This Connects to Jesus",
      verseFocus: rangeLabel,
      thesis: "Where This Fits in God's Rescue Story",
      excerpt: `${overview.christThread} When you read ${rangeLabel}, ask: "What does this show me about God's heart, and why does it make Jesus such good news?"`,
      lexicalOrContextNote: `Anchor verse for ${book}: ${overview.keyVerse}.`,
    },
    {
      id: `plain-life-${rangeLabel}`,
      lens: "Historical Theology",
      scholarOrTradition: "Everyday Life Application",
      verseFocus: rangeLabel,
      thesis: "One Simple Step for Today",
      excerpt: `Don't feel pressured to master every detail of ${rangeLabel} at once. Pick one sentence that comforts or challenges you, turn it into a short honest prayer, and look for one practical way to live it out today.`,
      lexicalOrContextNote:
        "Try inserting the SOAP study guide in the Scratchpad tab to journal your reflection.",
    },
  ];
}

export function buildPlainVerseSummary(params: {
  book: string;
  chapter: number;
  verse: number;
  verseText: string;
}): {
  headline: string;
  plainNote: string;
  lifeStep: string;
} {
  const { book, chapter, verse, verseText } = params;
  const overview = getBookOverview(book);
  const terms = findGlossaryTermsInText(verseText);
  const firstTerm = terms[0];

  const plainNote = firstTerm
    ? `In everyday terms, ${book} ${chapter}:${verse} centers on "${firstTerm.term}"—${firstTerm.plainMeaning.charAt(0).toLowerCase()}${firstTerm.plainMeaning.slice(1)} Within ${book}, this sits inside the bigger story: ${overview.bigPicture}`
    : `Read ${book} ${chapter}:${verse} slowly in light of the whole book of ${book}: ${overview.bigPicture} Notice what this single sentence shows you about who God is and how He invites you to trust Him today.`;

  return {
    headline: `Plain & Clear Meaning · ${book} ${chapter}:${verse}`,
    plainNote,
    lifeStep: `Pause and turn ${book} ${chapter}:${verse} into a one-sentence prayer: "Lord, thank You for showing me this—help me trust and live this out today."`,
  };
}

// ============================================================
// 4. GUIDED BIBLE STUDY FRAMEWORKS (SOAP / INDUCTIVE / LECTIO)
// ============================================================
export const STUDY_FRAMEWORKS: StudyFrameworkDef[] = [
  {
    id: "soap",
    shortLabel: "SOAP",
    name: "SOAP Devotional Guide",
    audience: "New Believers & Daily Study",
    description: "Scripture · Observation · Application · Prayer",
  },
  {
    id: "inductive",
    shortLabel: "Inductive OIA",
    name: "Inductive Exegesis (OIA)",
    audience: "Deep Study & Preachers",
    description: "Observe Context · Interpret Meaning · Apply & Christ Link",
  },
  {
    id: "lectio",
    shortLabel: "Lectio Divina",
    name: "Lectio Divina Reflection",
    audience: "Slow Prayerful Reading",
    description: "Read · Reflect · Respond · Rest",
  },
];

export function buildStudyFrameworkTemplate(
  frameworkId: StudyFrameworkId,
  passageRef: string
): string {
  const today = new Date().toISOString().split("T")[0];

  if (frameworkId === "soap") {
    return `=== SOAP Study Guide · ${passageRef} (${today}) ===
S — SCRIPTURE (Write out 1–2 verses that stood out most):
• 

O — OBSERVATION (What is happening here? What does this show about God or people?):
• 

A — APPLICATION (How does this truth speak into my life, attitude, or relationships today?):
• 

P — PRAYER (Turn your reflection into a short, honest prayer to God):
• Lord, `;
  }

  if (frameworkId === "lectio") {
    return `=== Lectio Divina · ${passageRef} (${today}) ===
1. READ (Lectio) — Which single word or phrase gently caught your attention?
• 

2. REFLECT (Meditatio) — Why might God be highlighting this phrase to you today?
• 

3. RESPOND (Oratio) — What honest prayer, gratitude, or surrender rises in your heart?
• 

4. REST (Contemplatio) — One simple truth from ${passageRef} to carry quietly through the day:
• `;
  }

  return `=== Inductive Exegesis (OIA) · ${passageRef} (${today}) ===
1. CONTEXT & GENRE (What comes right before/after ${passageRef}? Who is speaking & why?):
• 

2. OBSERVATION (Repeated words, contrasts, promises, commands, cause/effect):
• 

3. INTERPRETATION (What did this mean to the original audience? Key Greek/Hebrew terms?):
• 

4. CHRIST & GOSPEL CONNECTION (How does this passage point to Jesus' grace and kingdom?):
• 

5. APPLICATION & PREACHING TAKEAWAY (One clear response for head, heart, and hands):
• `;
}

// ============================================================
// 5. READING & BOOK-STUDY PLANS (New Believers + Deep Trackers)
// ============================================================
export const DEFAULT_READING_PLANS: ReadingPlanDef[] = [
  {
    id: "john-21",
    title: "Start Here: Gospel of John (21 Days)",
    badge: "New Believers",
    audience: "Best first read to meet Jesus personally — 1 chapter a day",
    description:
      "Walk through all 21 chapters of John's Gospel to see who Jesus is, hear His clearest promises, and build a joyful daily reading habit.",
    steps: [
      { id: "j1", label: "Day 1 · John 1", book: "John", chapter: 1, summary: "The Word Became Flesh & First Disciples" },
      { id: "j2", label: "Day 2 · John 2", book: "John", chapter: 2, summary: "Water Into Wine & Cleansing the Temple" },
      { id: "j3", label: "Day 3 · John 3", book: "John", chapter: 3, summary: "Born Again & God So Loved the World" },
      { id: "j4", label: "Day 4 · John 4", book: "John", chapter: 4, summary: "Living Water at the Well" },
      { id: "j5", label: "Day 5 · John 5", book: "John", chapter: 5, summary: "Healing at Bethesda & Eternal Life" },
      { id: "j6", label: "Day 6 · John 6", book: "John", chapter: 6, summary: "Feeding 5,000 & Bread of Life" },
      { id: "j7", label: "Day 7 · John 7", book: "John", chapter: 7, summary: "Rivers of Living Water" },
      { id: "j8", label: "Day 8 · John 8", book: "John", chapter: 8, summary: "Light of the World & Truth Sets Free" },
      { id: "j9", label: "Day 9 · John 9", book: "John", chapter: 9, summary: "Healing the Man Born Blind" },
      { id: "j10", label: "Day 10 · John 10", book: "John", chapter: 10, summary: "The Good Shepherd Knows His Sheep" },
      { id: "j11", label: "Day 11 · John 11", book: "John", chapter: 11, summary: "Lazarus & Resurrection Life" },
      { id: "j12", label: "Day 12 · John 12", book: "John", chapter: 12, summary: "Mary's Devotion & Triumphal Entry" },
      { id: "j13", label: "Day 13 · John 13", book: "John", chapter: 13, summary: "Jesus Washes Feet & New Command" },
      { id: "j14", label: "Day 14 · John 14", book: "John", chapter: 14, summary: "The Way, Truth, Life & Helper" },
      { id: "j15", label: "Day 15 · John 15", book: "John", chapter: 15, summary: "Abiding in the True Vine" },
      { id: "j16", label: "Day 16 · John 16", book: "John", chapter: 16, summary: "The Spirit's Work & Peace in Trouble" },
      { id: "j17", label: "Day 17 · John 17", book: "John", chapter: 17, summary: "Jesus Prays for His Followers" },
      { id: "j18", label: "Day 18 · John 18", book: "John", chapter: 18, summary: "Arrest & Kingdom Not of This World" },
      { id: "j19", label: "Day 19 · John 19", book: "John", chapter: 19, summary: "The Cross — 'It Is Finished'" },
      { id: "j20", label: "Day 20 · John 20", book: "John", chapter: 20, summary: "The Empty Tomb & Peace Be With You" },
      { id: "j21", label: "Day 21 · John 21", book: "John", chapter: 21, summary: "Breakfast by the Sea & Peter Restored" },
    ],
  },
  {
    id: "foundations-10",
    title: "Foundations of Faith (10 Key Chapters)",
    badge: "Essentials",
    audience: "Big-picture tour of the entire Bible's storyline",
    description:
      "Ten landmark chapters from Genesis to Revelation covering creation, grace, prayer, assurance, love, and eternal hope.",
    steps: [
      { id: "f1", label: "1. Genesis 1", book: "Genesis", chapter: 1, summary: "God Creates a Good World" },
      { id: "f2", label: "2. Psalms 23", book: "Psalms", chapter: 23, summary: "The Lord Is My Shepherd" },
      { id: "f3", label: "3. Isaiah 53", book: "Isaiah", chapter: 53, summary: "The Promised Suffering Servant" },
      { id: "f4", label: "4. Matthew 5", book: "Matthew", chapter: 5, summary: "The Beatitudes & Kingdom Heart" },
      { id: "f5", label: "5. John 3", book: "John", chapter: 3, summary: "New Birth & God's Rescue Love" },
      { id: "f6", label: "6. Romans 8", book: "Romans", chapter: 8, summary: "No Condemnation & Life in the Spirit" },
      { id: "f7", label: "7. 1 Corinthians 13", book: "1 Corinthians", chapter: 13, summary: "The Way of Covenant Love" },
      { id: "f8", label: "8. Ephesians 2", book: "Ephesians", chapter: 2, summary: "Saved by Grace Through Faith" },
      { id: "f9", label: "9. Philippians 4", book: "Philippians", chapter: 4, summary: "Rejoicing & Peace Over Anxiety" },
      { id: "f10", label: "10. Revelation 21", book: "Revelation", chapter: 21, summary: "All Things Made New" },
    ],
  },
  {
    id: "psalms-peace-10",
    title: "Psalms for Peace & Honest Prayer (10 Days)",
    badge: "Devotional",
    audience: "For anxious, weary, or grateful seasons",
    description:
      "Ten beloved Psalms to teach you how to bring real emotion, trust, and praise directly to God.",
    steps: [
      { id: "p1", label: "Day 1 · Psalm 1", book: "Psalms", chapter: 1, summary: "Planted by Streams of Water" },
      { id: "p2", label: "Day 2 · Psalm 23", book: "Psalms", chapter: 23, summary: "Walking Safely Through the Valley" },
      { id: "p3", label: "Day 3 · Psalm 27", book: "Psalms", chapter: 27, summary: "The Lord Is My Light & Salvation" },
      { id: "p4", label: "Day 4 · Psalm 46", book: "Psalms", chapter: 46, summary: "Be Still — God Is Our Refuge" },
      { id: "p5", label: "Day 5 · Psalm 51", book: "Psalms", chapter: 51, summary: "Create in Me a Clean Heart" },
      { id: "p6", label: "Day 6 · Psalm 91", book: "Psalms", chapter: 91, summary: "Resting Under the Shadow of the Almighty" },
      { id: "p7", label: "Day 7 · Psalm 103", book: "Psalms", chapter: 103, summary: "Forget Not All His Benefits" },
      { id: "p8", label: "Day 8 · Psalm 121", book: "Psalms", chapter: 121, summary: "My Help Comes From the Lord" },
      { id: "p9", label: "Day 9 · Psalm 139", book: "Psalms", chapter: 139, summary: "Fully Known & Deeply Loved" },
      { id: "p10", label: "Day 10 · Psalm 145", book: "Psalms", chapter: 145, summary: "Gracious, Slow to Anger, Abounding in Love" },
    ],
  },
];
