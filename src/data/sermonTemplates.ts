import type { HomileticalMode, OutlineSection, SermonDocument } from "./bibleData";
import type { SermonBlock } from "../types/preacherTools";

export type SermonTemplateId =
  | "expository-three-point"
  | "topical-study"
  | "funeral-memorial"
  | "wedding-ceremony"
  | "communion-meditation"
  | "midweek-devotional"
  | "blank-canvas";

export interface SermonTemplateDefinition {
  id: SermonTemplateId;
  name: string;
  subtitle: string;
  category: "Sunday" | "Pastoral Occasion" | "Midweek & Flexible";
  estimatedMinutes: number;
  homileticalMode: HomileticalMode;
  defaultSeries: string;
  defaultPassageTag: string;
  accent: "amber" | "blue" | "rose" | "emerald" | "purple" | "slate";
  movements: string[];
}

export const SERMON_TEMPLATES: SermonTemplateDefinition[] = [
  {
    id: "expository-three-point",
    name: "Classic 3-Point Expository",
    subtitle: "Verse-by-verse Sunday sermon anchored in text, Gospel fulfillment, and life response.",
    category: "Sunday",
    estimatedMinutes: 30,
    homileticalMode: "expository",
    defaultSeries: "Sunday Series",
    defaultPassageTag: "",
    accent: "amber",
    movements: [
      "Hook & Fallen Condition",
      "Point I · Textual Meaning",
      "Point II · Gospel Center",
      "Point III · Lived Response",
      "Conclusion & Benediction",
    ],
  },
  {
    id: "topical-study",
    name: "Topical / Doctrinal Message",
    subtitle: "Theme-driven teaching synthesizing key Scriptures with clear everyday takeaways.",
    category: "Sunday",
    estimatedMinutes: 28,
    homileticalMode: "topical",
    defaultSeries: "Foundations",
    defaultPassageTag: "",
    accent: "blue",
    movements: [
      "Why This Topic Matters",
      "Biblical Foundation",
      "Common Misconceptions",
      "Practical Next Steps",
      "Closing Prayer",
    ],
  },
  {
    id: "funeral-memorial",
    name: "Funeral / Celebration of Life",
    subtitle: "Warm, comforting memorial homily honoring a loved one while pointing grieving hearts to Christ.",
    category: "Pastoral Occasion",
    estimatedMinutes: 16,
    homileticalMode: "textual",
    defaultSeries: "Pastoral Care",
    defaultPassageTag: "Psalms 23:1-6",
    accent: "purple",
    movements: [
      "Welcome & Words of Comfort",
      "Remembering [Name]",
      "The Shepherd's Promise",
      "Resurrection Hope in Christ",
      "Prayer & Committal",
    ],
  },
  {
    id: "wedding-ceremony",
    name: "Wedding Homily",
    subtitle: "Joyful, Christ-centered marriage charge ready for ceremony notes, vows, and blessing.",
    category: "Pastoral Occasion",
    estimatedMinutes: 14,
    homileticalMode: "textual",
    defaultSeries: "Pastoral Care",
    defaultPassageTag: "1 Corinthians 13:4-8",
    accent: "rose",
    movements: [
      "Greeting Couple & Guests",
      "The Gift of Covenant Love",
      "Christ at the Center",
      "Charge to Bride & Groom",
      "Prayer of Blessing",
    ],
  },
  {
    id: "communion-meditation",
    name: "Communion / Lord's Supper",
    subtitle: "Focused table meditation moving from remembrance and gratitude to anticipation.",
    category: "Pastoral Occasion",
    estimatedMinutes: 10,
    homileticalMode: "textual",
    defaultSeries: "Ordinances",
    defaultPassageTag: "1 Corinthians 11:23-26",
    accent: "emerald",
    movements: [
      "Invitation to the Table",
      "Looking Back to the Cross",
      "Looking Inward & Forward",
      "Words of Institution",
    ],
  },
  {
    id: "midweek-devotional",
    name: "Midweek Devotional / Group Talk",
    subtitle: "Conversational 12-minute study with reflection questions for Wednesday nights or leadership.",
    category: "Midweek & Flexible",
    estimatedMinutes: 12,
    homileticalMode: "expository",
    defaultSeries: "Midweek Study",
    defaultPassageTag: "",
    accent: "blue",
    movements: [
      "Opening Question",
      "Read & Observe the Text",
      "One Big Truth",
      "Group Discussion & Prayer",
    ],
  },
  {
    id: "blank-canvas",
    name: "Blank Canvas",
    subtitle: "Clean, distraction-free slate with zero filler text—just start writing or building blocks.",
    category: "Midweek & Flexible",
    estimatedMinutes: 25,
    homileticalMode: "expository",
    defaultSeries: "Standalone",
    defaultPassageTag: "",
    accent: "slate",
    movements: ["Open Manuscript", "Ready for Blocks or Freeform Notes"],
  },
];

function makeBlockId(prefix: string, idx: number): string {
  return `blk-${prefix}-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

interface BuildTemplateContext {
  activePassageRef: string;
  customTitle?: string;
  customSeries?: string;
}

export function buildSermonFromTemplate(
  templateId: SermonTemplateId,
  ctx: BuildTemplateContext
): SermonDocument {
  const today = new Date().toISOString().split("T")[0];
  const id = `sermon-${Date.now()}`;
  const customTitle = (ctx.customTitle || "").trim();
  const customSeries = (ctx.customSeries || "").trim();
  const fallbackRef = ctx.activePassageRef || "Romans 8:1-17";

  if (templateId === "funeral-memorial") {
    const passageTag = "Psalms 23:1-6";
    const title = customTitle || "Celebration of Life — [Name]";
    const series = customSeries || "Pastoral Care";
    const blocks: SermonBlock[] = [
      {
        id: makeBlockId("fun", 1),
        type: "point",
        title: "Welcome & Words of Comfort",
        content:
          "Greet family and friends warmly. Acknowledge both the real ache of grief and the steady presence of God with us in this room today.",
      },
      {
        id: makeBlockId("fun", 2),
        type: "story",
        title: "Remembering [Name]'s Life & Legacy",
        content:
          "[Share 2-3 cherished family memories, character traits, favorite sayings, and the ways they loved others well.]",
      },
      {
        id: makeBlockId("fun", 3),
        type: "scripture",
        title: "The Shepherd Who Walks Through the Valley",
        scriptureRef: "Psalms 23:1-4",
        content:
          "“The LORD is my shepherd; I shall not want... Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me.”",
      },
      {
        id: makeBlockId("fun", 4),
        type: "point",
        title: "Resurrection Hope in Christ",
        content:
          "Point gently to Jesus' promise in John 14:1-6—grief is real, yet we do not grieve as those who have no hope because Christ has overcome the grave.",
      },
      {
        id: makeBlockId("fun", 5),
        type: "application",
        title: "Closing Prayer & Committal",
        content:
          "Invite the family and congregation into a quiet moment of thanksgiving, committing [Name] into the Lord's eternal care and praying peace over the days ahead.",
      },
    ];

    const outline: OutlineSection[] = [
      { name: "1. Welcome & Comfort", minutes: 3, notes: "Greet the family and open in prayer." },
      { name: "2. Remembering [Name]", minutes: 4, notes: "Honor their story, humor, and legacy." },
      { name: "3. The Good Shepherd (Psalm 23)", minutes: 4, notes: "God's nearness in the valley." },
      { name: "4. Hope Beyond the Grave (John 14)", minutes: 3, notes: "Gospel assurance and eternal life." },
      { name: "5. Closing Prayer & Benediction", minutes: 2, notes: "Pray for peace over the family." },
    ];

    const notes = `<h1>Welcome &amp; Words of Comfort</h1>
<p>Family and friends, we gather today with tender hearts—grateful for the gift of <strong>[Name]</strong>'s life, and honest about the sorrow of saying goodbye for now. <span class="cue-badge cue-pause">[PAUSE]</span></p>
<h2>Remembering a Life Well Lived</h2>
<blockquote class="illustration-box"><strong>Family Memories:</strong> [Insert 2–3 personal stories, favorite phrases, or traits shared by the family.]</blockquote>
<h2>The Shepherd Who Walks With Us</h2>
<blockquote class="scripture-quote"><strong>Psalms 23:1-4</strong> — The LORD is my shepherd; I shall not want... Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me; your rod and your staff, they comfort me.</blockquote>
<p>Notice David does not say God merely watches from the mountaintop—our Shepherd walks <em>through</em> the valley right beside us.</p>
<h2>Resurrection Hope in Christ</h2>
<p>In John 14:1-6, Jesus speaks directly to troubled hearts: He has prepared a place, and death does not get the final word for those held in His grace. <span class="cue-badge cue-pause">[PAUSE]</span></p>
<h1>Closing Prayer &amp; Benediction</h1>
<p><span class="cue-badge cue-response">[PRAYER]</span> Pray thanksgiving for [Name]'s life and ask the God of all comfort to hold this family close in the weeks ahead.</p>`;

    return {
      id,
      title,
      series,
      date: today,
      passageTag,
      homileticalMode: "textual",
      topicalRefs: [passageTag, "John 14:1-6", "1 Thessalonians 4:13-14"],
      bigIdea: "In the valley of grief, the Good Shepherd walks beside us and holds our loved ones in resurrection hope.",
      notes,
      outline,
      scratchpad:
        "Family contacts & pronunciation notes:\n- Surviving family members:\n- Favorite hymns / songs:\n- Pallbearers / special mentions:",
      blocks,
    };
  }

  if (templateId === "wedding-ceremony") {
    const passageTag = "1 Corinthians 13:4-8";
    const title = customTitle || "Wedding Homily — [Bride] & [Groom]";
    const series = customSeries || "Pastoral Care";
    const blocks: SermonBlock[] = [
      {
        id: makeBlockId("wed", 1),
        type: "point",
        title: "Welcome & Joy of the Day",
        content:
          "Welcome family and friends who traveled to celebrate [Bride] & [Groom]. Name the joy and sacredness of covenant marriage.",
      },
      {
        id: makeBlockId("wed", 2),
        type: "story",
        title: "Their Story Together",
        content:
          "[Share a brief, warm moment from premarital counseling—how they met, what they admire most in one another.]",
      },
      {
        id: makeBlockId("wed", 3),
        type: "scripture",
        title: "The Portrait of Covenant Love",
        scriptureRef: "1 Corinthians 13:4-7",
        content:
          "“Love is patient and kind; love does not envy or boast... Love bears all things, believes all things, hopes all things, endures all things.”",
      },
      {
        id: makeBlockId("wed", 4),
        type: "point",
        title: "Christ at the Center of Your Home",
        content:
          "Human romance begins a marriage, but Christ's steadfast grace sustains it through every season—quick to forgive, slow to anger, faithful in covenant.",
      },
      {
        id: makeBlockId("wed", 5),
        type: "application",
        title: "Charge, Vows & Prayer of Blessing",
        content:
          "Invite [Bride] & [Groom] to face each other, join hands, exchange vows and rings, and pray God's blessing over their marriage.",
      },
    ];

    const outline: OutlineSection[] = [
      { name: "1. Greeting & Opening Prayer", minutes: 2, notes: "Welcome guests and thank parents." },
      { name: "2. Their Story", minutes: 3, notes: "Warm reflection from premarital conversations." },
      { name: "3. Covenant Love (1 Cor 13:4-8)", minutes: 4, notes: "Love as daily action and grace." },
      { name: "4. Christ at the Center", minutes: 3, notes: "Building a forgiving, hospitable home." },
      { name: "5. Vows, Rings & Blessing", minutes: 2, notes: "Lead into vows and pronouncement." },
    ];

    const notes = `<h1>Welcome &amp; Celebration</h1>
<p>Dearly beloved, family, and friends, we gather with joy today to witness and celebrate the covenant marriage of <strong>[Bride]</strong> and <strong>[Groom]</strong>. <span class="cue-badge cue-pause">[PAUSE]</span></p>
<blockquote class="illustration-box"><strong>Couple's Story:</strong> [Insert brief highlight from how they met or what each loves most about the other.]</blockquote>
<h2>The Portrait of Covenant Love</h2>
<blockquote class="scripture-quote"><strong>1 Corinthians 13:4-8</strong> — Love is patient and kind... Love bears all things, believes all things, hopes all things, endures all things. Love never ends.</blockquote>
<p>Paul describes love not first as a fleeting feeling, but as a chosen, daily posture of patience, kindness, and steadfast commitment.</p>
<h2>Christ at the Center</h2>
<p>[Bride] and [Groom], the secret to a thriving marriage is not perfection—it is two forgiven people extending the grace of Jesus to each other every single day.</p>
<h1>Charge &amp; Transition to Vows</h1>
<p><span class="cue-badge cue-response">[VOWS &amp; RINGS]</span> Invite the couple to face one another and join hands.</p>`;

    return {
      id,
      title,
      series,
      date: today,
      passageTag,
      homileticalMode: "textual",
      topicalRefs: [passageTag, "Ecclesiastes 4:9-12", "Colossians 3:12-14"],
      bigIdea: "A lasting marriage flourishes when covenant love is anchored daily in the patient, forgiving grace of Christ.",
      notes,
      outline,
      scratchpad:
        "Ceremony reminders:\n- Names & exact spelling:\n- Who is giving away / honoring parents:\n- Custom vows or traditional vows:\n- Ring bearer / unity element:",
      blocks,
    };
  }

  if (templateId === "communion-meditation") {
    const passageTag = "1 Corinthians 11:23-26";
    const title = customTitle || "At the Lord's Table — Remember & Proclaim";
    const series = customSeries || "Ordinances";
    const blocks: SermonBlock[] = [
      {
        id: makeBlockId("com", 1),
        type: "scripture",
        title: "Words of Institution",
        scriptureRef: "1 Corinthians 11:23-26",
        content:
          "“The Lord Jesus on the night when he was betrayed took bread, and when he had given thanks, he broke it, and said, ‘This is my body, which is for you. Do this in remembrance of me.’”",
      },
      {
        id: makeBlockId("com", 2),
        type: "point",
        title: "1. Looking Back — Grace Paid in Full",
        content:
          "The bread and cup anchor our memory not in our performance, but in Christ's finished sacrifice at Calvary.",
      },
      {
        id: makeBlockId("com", 3),
        type: "point",
        title: "2. Looking Inward & Around — One Body",
        content:
          "We come honestly in repentance and gratitude, recognizing we are united as one forgiven family around His table.",
      },
      {
        id: makeBlockId("com", 4),
        type: "application",
        title: "3. Looking Forward — Until He Comes",
        content:
          "Lead the congregation in quiet reflection, distribute the elements, partake together, and close with a hymn of praise.",
      },
    ];

    const outline: OutlineSection[] = [
      { name: "1. Invitation & Reading (1 Cor 11:23-26)", minutes: 2, notes: "Set a reverent tone." },
      { name: "2. Looking Back to the Cross", minutes: 3, notes: "Body broken, blood shed." },
      { name: "3. Looking Inward & Forward", minutes: 3, notes: "Self-examination and hope of His return." },
      { name: "4. Partaking Together", minutes: 2, notes: "Prayer of thanksgiving, bread, and cup." },
    ];

    const notes = `<h1>Invitation to the Lord's Table</h1>
<blockquote class="scripture-quote"><strong>1 Corinthians 11:23-26</strong> — For as often as you eat this bread and drink the cup, you proclaim the Lord's death until he comes.</blockquote>
<h2>1. Looking Back — The Cost of Grace</h2>
<p>Every time we hold the bread and the cup, our faith touches history: Jesus gave Himself willingly for our forgiveness. <span class="cue-badge cue-pause">[PAUSE]</span></p>
<h2>2. Looking Inward — Honest Gratitude</h2>
<p>This is not a table for the flawless, but for the forgiven. Take a quiet moment to release every burden and receive His mercy afresh.</p>
<h2>3. Looking Forward — Until He Comes</h2>
<p>Communion is also a promise—a foretaste of the banquet when Christ returns and makes all things new.</p>
<h1>Distribution &amp; Prayer</h1>
<p><span class="cue-badge cue-response">[SERVE BREAD &amp; CUP]</span> Offer prayer of thanksgiving before partaking together.</p>`;

    return {
      id,
      title,
      series,
      date: today,
      passageTag,
      homileticalMode: "textual",
      topicalRefs: [passageTag, "Luke 22:19-20"],
      bigIdea: "At the Lord's Table we remember Christ's finished cross, rest in His mercy today, and proclaim His coming kingdom.",
      notes,
      outline,
      scratchpad: "Service notes:\n- Ushers / elders serving:\n- Musical underscoring during distribution:\n- Closing song:",
      blocks,
    };
  }

  if (templateId === "topical-study") {
    const passageTag = fallbackRef;
    const title = customTitle || "Biblical Wisdom on [Topic]";
    const series = customSeries || "Foundations";
    const blocks: SermonBlock[] = [
      {
        id: makeBlockId("top", 1),
        type: "question",
        title: "Opening Question — Why This Matters Today",
        content:
          "Name the real-life tension or question people in our congregation are carrying this week regarding [Topic].",
      },
      {
        id: makeBlockId("top", 2),
        type: "scripture",
        title: "Anchor Passage",
        scriptureRef: passageTag,
        content: `[Read and highlight key verses from ${passageTag} that establish God's heart on this theme.]`,
      },
      {
        id: makeBlockId("top", 3),
        type: "point",
        title: "1. What Scripture Actually Teaches",
        content:
          "Clarify the core biblical truth with 2–3 supporting cross-references across Old and New Testaments.",
      },
      {
        id: makeBlockId("top", 4),
        type: "point",
        title: "2. Common Myths & Misconceptions",
        content:
          "Gently contrast cultural assumptions with the liberating truth of the Gospel.",
      },
      {
        id: makeBlockId("top", 5),
        type: "story",
        title: "Real-Life Picture",
        content: "[Add a relatable story or illustration that shows this truth lived out on Monday morning.]",
      },
      {
        id: makeBlockId("top", 6),
        type: "application",
        title: "3. Practical Steps for This Week",
        content:
          "Offer 2–3 concrete, doable habits or prayers the church can practice starting today.",
      },
    ];

    const outline: OutlineSection[] = [
      { name: "1. Why This Topic Matters", minutes: 4, notes: "Hook & felt need." },
      { name: "2. Core Biblical Foundation", minutes: 8, notes: `Anchor in ${passageTag} + cross-references.` },
      { name: "3. Clearing Up Misconceptions", minutes: 6, notes: "Gospel clarity vs. cultural noise." },
      { name: "4. Living It Out This Week", minutes: 7, notes: "Concrete Monday-morning steps." },
      { name: "5. Closing Challenge & Prayer", minutes: 3, notes: "Call to response." },
    ];

    const notes = `<h1>Introduction: Why This Matters</h1>
<p>Open with a relatable question or headline that surfaces why <strong>[Topic]</strong> touches every household in our church today. <span class="cue-badge cue-slide">[SLIDE]</span></p>
<blockquote class="scripture-quote"><strong>${escapeHtml(passageTag)}</strong> — [Insert anchor Scripture text here.]</blockquote>
<h2>1. What Scripture Actually Teaches</h2>
<p>Unpack the foundational biblical principle and show how it flows out of God's character and the Gospel of Jesus.</p>
<h2>2. Common Misconceptions</h2>
<p>Address what people often assume—and why Scripture offers something deeper, freer, and truer.</p>
<blockquote class="illustration-box"><strong>Illustration:</strong> [Drop in a story from your Illustration Vault or a real-life example.]</blockquote>
<h2>3. Practical Steps for This Week</h2>
<p>Give the congregation one clear step of faith to practice between now and next Sunday. <span class="cue-badge cue-pause">[PAUSE]</span></p>
<h1>Closing Prayer</h1>
<p><span class="cue-badge cue-response">[PRAYER]</span> Invite the church to respond in quiet surrender and trust.</p>`;

    return {
      id,
      title,
      series,
      date: today,
      passageTag,
      homileticalMode: "topical",
      topicalRefs: [passageTag],
      bigIdea: "State in one clear sentence what God's Word calls us to believe and practice about this theme.",
      notes,
      outline,
      scratchpad: `Supporting cross-references to check for ${passageTag}:\n- Old Testament background:\n- Gospel / Teaching of Jesus:\n- Epistle application:`,
      blocks,
    };
  }

  if (templateId === "midweek-devotional") {
    const passageTag = fallbackRef;
    const title = customTitle || `Midweek Reflection — ${passageTag}`;
    const series = customSeries || "Midweek Study";
    const blocks: SermonBlock[] = [
      {
        id: makeBlockId("mid", 1),
        type: "question",
        title: "Opening Icebreaker",
        content: "Ask a warm, low-pressure question to get everyone thinking about the theme of the passage.",
      },
      {
        id: makeBlockId("mid", 2),
        type: "scripture",
        title: "Read the Passage Together",
        scriptureRef: passageTag,
        content: `[Read ${passageTag} aloud slowly—invite listeners to note one word or phrase that stands out.]`,
      },
      {
        id: makeBlockId("mid", 3),
        type: "point",
        title: "The Heart of the Text",
        content: "Share 2–3 clear observations on what this passage reveals about God's faithfulness and grace.",
      },
      {
        id: makeBlockId("mid", 4),
        type: "application",
        title: "Discussion & Prayer Prompts",
        content: "1. What encourages or stretches you here?\n2. How can we pray for one another around this truth tonight?",
      },
    ];

    const outline: OutlineSection[] = [
      { name: "1. Opening Question", minutes: 2, notes: "Warm check-in." },
      { name: "2. Read & Observe", minutes: 3, notes: `Walk through ${passageTag}.` },
      { name: "3. Core Encouragement", minutes: 4, notes: "One clear Gospel takeaway." },
      { name: "4. Discussion & Prayer", minutes: 3, notes: "Invite group sharing and pray together." },
    ];

    const notes = `<h1>Opening Question</h1>
<p>Start conversationally with a simple question connecting tonight's text to everyday life.</p>
<h2>Reading ${escapeHtml(passageTag)}</h2>
<blockquote class="scripture-quote"><strong>${escapeHtml(passageTag)}</strong> — [Paste or insert verses here.]</blockquote>
<h2>One Clear Takeaway</h2>
<p>Unpack the central encouragement of the text in plain, warm language.</p>
<h2>Reflection &amp; Prayer</h2>
<ul><li>What phrase stood out to you most tonight?</li><li>Where do you need God's grace in this area this week?</li></ul>`;

    return {
      id,
      title,
      series,
      date: today,
      passageTag,
      homileticalMode: "expository",
      topicalRefs: [passageTag],
      bigIdea: `One clear encouragement from ${passageTag} to carry through the rest of the week.`,
      notes,
      outline,
      scratchpad: "Prayer requests & group notes:",
      blocks,
    };
  }

  if (templateId === "blank-canvas") {
    const passageTag = fallbackRef;
    const title = customTitle || "Untitled Sermon";
    const series = customSeries || "Standalone";
    return {
      id,
      title,
      series,
      date: today,
      passageTag,
      homileticalMode: "expository",
      topicalRefs: [passageTag],
      bigIdea: "",
      notes: `<h1>${escapeHtml(title)}</h1><p></p>`,
      outline: [{ name: "Introduction", minutes: 5, notes: "" }],
      scratchpad: "",
      blocks: [
        {
          id: makeBlockId("blk", 1),
          type: "point",
          title: "Opening Thought",
          content: "",
        },
      ],
    };
  }

  // Default: "expository-three-point"
  const passageTag = fallbackRef;
  const title = customTitle || `Expository Message — ${passageTag}`;
  const series = customSeries || "Sunday Series";
  const blocks: SermonBlock[] = [
    {
      id: makeBlockId("exp", 1),
      type: "story",
      title: "Introduction & Fallen Condition Focus",
      content:
        "Open with a vivid hook that names the human need this passage addresses, then introduce the text and Big Idea.",
    },
    {
      id: makeBlockId("exp", 2),
      type: "scripture",
      title: "Scripture Reading",
      scriptureRef: passageTag,
      content: `[Read ${passageTag} aloud. Tip: Type any reference like John 3:16 and press Insert Scripture.]`,
    },
    {
      id: makeBlockId("exp", 3),
      type: "point",
      title: "Point I — What the Text Reveals",
      content:
        "Walk through the opening movement of the passage. Explain key terms, historical context, and the author's main argument.",
    },
    {
      id: makeBlockId("exp", 4),
      type: "point",
      title: "Point II — How Christ Fulfills It",
      content:
        "Show how the middle movement of the text deepens the tension and points unmistakably to the person and work of Jesus.",
    },
    {
      id: makeBlockId("exp", 5),
      type: "application",
      title: "Point III — How We Live in Response",
      content:
        "Apply the closing verses directly to believers and skeptics alike with concrete, grace-fueled next steps.",
    },
    {
      id: makeBlockId("exp", 6),
      type: "quote",
      title: "Conclusion & Gospel Charge",
      content:
        "Return to your opening hook, restate the Big Idea memorably, and close in worshipful prayer.",
    },
  ];

  const outline: OutlineSection[] = [
    { name: "1. Introduction & Hook", minutes: 4, notes: "Surface the tension and state the Big Idea." },
    { name: `2. Point I — Opening Movement (${passageTag})`, minutes: 8, notes: "Explain the text in context." },
    { name: "3. Point II — Gospel Center", minutes: 8, notes: "Connect the text to Christ's finished work." },
    { name: "4. Point III — Practical Response", minutes: 6, notes: "Concrete application for this week." },
    { name: "5. Conclusion & Benediction", minutes: 4, notes: "Circle back to intro and invite response." },
  ];

  const notes = `<h1>Introduction: Setting the Tension</h1>
<blockquote class="illustration-box"><strong>Opening Hook:</strong> [Begin with a brief story or observation that highlights why we desperately need the truth of ${escapeHtml(passageTag)}.]</blockquote>
<p>Bridge directly into reading the text together. <span class="cue-badge cue-slide">[SLIDE]</span></p>
<blockquote class="scripture-quote"><strong>${escapeHtml(passageTag)}</strong> — [Read primary passage aloud.]</blockquote>
<h2>Point I: What the Text Reveals</h2>
<p>Unpack the first section of verses clearly, noting key phrases and context from your Exegesis Scratchpad.</p>
<h2>Point II: The Gospel Center</h2>
<p>Trace how this passage points beyond mere willpower to the grace and sufficiency of Jesus Christ. <span class="cue-badge cue-pause">[PAUSE]</span></p>
<h2>Point III: Living in Response</h2>
<p>Show what faithful obedience looks like in our homes, workplaces, and church family this week.</p>
<h1>Conclusion &amp; Invitation</h1>
<p>Restate the Big Idea clearly and lead the congregation in prayer. <span class="cue-badge cue-response">[CONGREGATIONAL PRAYER]</span></p>`;

  return {
    id,
    title,
    series,
    date: today,
    passageTag,
    homileticalMode: "expository",
    topicalRefs: [passageTag],
    bigIdea: `Write your single-sentence core truth from ${passageTag} here.`,
    notes,
    outline,
    scratchpad: `Exegetical study notes for ${passageTag}:\n- Historical & literary context:\n- Key Greek/Hebrew words:\n- Christological connection:`,
    blocks,
  };
}

export function duplicateSermonDocument(
  sermon: SermonDocument,
  overrides?: { customTitle?: string; customSeries?: string }
): SermonDocument {
  const cloned: SermonDocument = JSON.parse(JSON.stringify(sermon));
  const now = Date.now();
  const nextTitle =
    overrides?.customTitle?.trim() ||
    `${sermon.title || "Untitled Sermon"} (Copy)`;
  const nextSeries =
    overrides?.customSeries?.trim() || sermon.series || "Standalone";

  return {
    ...cloned,
    id: `sermon-${now}`,
    title: nextTitle,
    series: nextSeries,
    date: new Date().toISOString().split("T")[0],
    blocks: Array.isArray(cloned.blocks)
      ? cloned.blocks.map((blk, idx) => ({
          ...blk,
          id: makeBlockId("dup", idx),
        }))
      : undefined,
  };
}
