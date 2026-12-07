export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  period: string;
  role: string;
  challenge: string;
  strategy: string;
  process: ProcessStep[];
  decisions: Decision[];
  stack: string[];
  links: {
    github?: string;
    demo?: string;
  };
  metrics: Metric[];
  heroVisual?: string;
  gallery?: string[];
}

export interface ProcessStep {
  step: number;
  title: string;
  detail: string;
  visual: string;
}

export interface Decision {
  decision: string;
  context: string;
  options: string[];
  chosen: string;
  rationale: string;
}

export interface Metric {
  label: string;
  value: string;
  context: string;
}

export const projects: Project[] = [
  {
    slug: "oncolink",
    title: "OncoLink",
    subtitle: "AI Clinical Intelligence Platform",
    category: "Applied AI / RAG",
    period: "2025",
    role: "Lead Developer",
    challenge: "Extract structured oncology data from unstructured clinical documents (PDF, DOCX, TXT). Prevent hallucination. Validate outputs against clinical schema. Enable multi-format export.",
    strategy: "Multi-document ingestion → Text extraction → NVIDIA Nemotron-3 Ultra structured extraction → JSON cleaning & parsing → Pydantic v2 schema validation → Value normalization → Multi-document harmonization with merge strategies → Conflict detection → Patient summary generation → PDF/TXT export.",
    process: [
      {
        step: 1,
        title: "Document Ingestion",
        detail: "Route PDF/DOCX/TXT to appropriate reader (PyMuPDF, python-docx, text). Extract raw text with structure preservation. Support multi-file upload via Streamlit.",
        visual: "document-parse"
      },
      {
        step: 2,
        title: "AI Structured Extraction",
        detail: "Build clinical extraction prompt with schema context. Call NVIDIA Nemotron-3 Ultra via NIM API (OpenAI-compatible). Parse and clean LLM JSON output with robust error recovery.",
        visual: "extraction-prompt"
      },
      {
        step: 3,
        title: "Schema Validation",
        detail: "Validate extracted data against Pydantic v2 ClinicalData schema. Enforce field types, required fields, biomarker structure. Report validation errors with field-level detail.",
        visual: "validation-gates"
      },
      {
        step: 4,
        title: "Value Normalization",
        detail: "Standardize abbreviations (EGFR→EGFR), capitalization, terminology. Expand clinical abbreviations. Deduplicate biomarker entries. Apply per-field normalization rules.",
        visual: "normalization"
      },
      {
        step: 5,
        title: "Multi-Document Harmonization",
        detail: "Run per-document extraction in parallel (ThreadPoolExecutor). Merge using field-specific strategies: identity (first_non_null), text (prefer_longest), biomarkers (merge unique by name), medications (merge_unique_strings), conflicts tracked with source attribution.",
        visual: "harmonization"
      },
      {
        step: 6,
        title: "Conflict Detection",
        detail: "Compare values across documents per field. Identity fields (name, age, gender, ECOG): HIGH severity. Biomarkers: per-biomarker value comparison, HIGH severity. Other fields: MEDIUM severity. Report sources and differing values.",
        visual: "conflict-detection"
      },
      {
        step: 7,
        title: "Summary Generation & Export",
        detail: "Generate structured patient summary with conflicts, biomarkers, medications, adverse events. Export as PDF (fpdf2) or TXT. Provide harmonized JSON download.",
        visual: "export-formats"
      },
    ],
    decisions: [
      {
        decision: "NVIDIA Nemotron-3 Ultra for extraction",
        context: "Required strong reasoning for clinical schema compliance with 12+ fields",
        options: ["GPT-4", "Claude-3", "Nemotron-3 Ultra", "Local LLMs"],
        chosen: "Nemotron-3 Ultra",
        rationale: "Superior instruction following for structured output; NVIDIA NIM deployment path; free tier available at build.nvidia.com"
      },
      {
        decision: "Pydantic v2 for validation",
        context: "Clinical data requires strict schema enforcement with field-level error reporting",
        options: ["Custom validation", "Pydantic v1", "Pydantic v2", "JSON Schema"],
        chosen: "Pydantic v2",
        rationale: "Better performance, improved error messages, native support for complex nested models (Biomarker list), field validators"
      },
      {
        decision: "Field-specific merge strategies",
        context: "Different clinical fields require different harmonization logic",
        options: ["Single strategy for all", "Field-specific strategies", "Manual review only"],
        chosen: "Field-specific strategies (identity/text/list/string/single/plan)",
        rationale: "Identity fields should agree; diagnosis needs detail; biomarkers are additive; medications combine; conflicts must be tracked with source attribution"
      },
      {
        decision: "ThreadPoolExecutor for parallel extraction",
        context: "Multiple documents need independent extraction before harmonization",
        options: ["Sequential", "ThreadPoolExecutor", "asyncio", "multiprocessing"],
        chosen: "ThreadPoolExecutor (max_workers=5)",
        rationale: "I/O-bound LLM API calls benefit from threading; simple integration; avoids GIL issues with async; configurable concurrency"
      },
    ],
    stack: ["Python", "Streamlit", "NVIDIA NIM", "Nemotron-3 Ultra", "Pydantic v2", "PyMuPDF", "python-docx", "fpdf2", "ThreadPoolExecutor"],
    links: {
      github: "https://github.com/ishwarsoni/oncolink-ai",
      demo: "https://oncolink-ai-app.streamlit.app/",
    },
    metrics: [
      { label: "Document Formats", value: "PDF, DOCX, TXT", context: "Multi-format ingestion" },
      { label: "Clinical Fields", value: "12+", context: "Diagnosis, biomarkers, medications, ECOG, etc." },
      { label: "Merge Strategies", value: "6 types", context: "Identity, text, list, string, single, plan" },
      { label: "Conflict Severity", value: "HIGH/MEDIUM", context: "Identity & biomarkers = HIGH" },
    ],
  },
  {
    slug: "morning-briefing-agent",
    title: "Morning Briefing Agent",
    subtitle: "My own 7am briefing, used every day — Multi-Agent System",
    category: "Applied AI / Multi-Agent",
    period: "2026",
    role: "Solo Developer",
    challenge: "I wanted a 5-minute Hinglish briefing every morning — only the most important news, not a 50-story newsletter. Existing apps send the same issue to everyone, none gives a Hinglish briefing, none tracks India jobs and internships. A personal 7am briefing needs per-person story selection, freshness checks, and a delivery channel that works without a paid server.",
    strategy: "Google News RSS (free) → Research Agent (parallel fetch, dedup) → Guardrail Agent (Trust Score 0-100, only last 7 days) → Personalizer (interest order, Trust 90+ only, 3-10 stories) → Summarizer (Gemini 2-line Hinglish summary, template fallback) → Human approval → Telegram delivery at 7am via GitHub Actions. Streamlit dashboard for live briefing, config in YAML, 38 unit tests.",
    process: [
      {
        step: 1,
        title: "Research Agent",
        detail: "Fetch 13 interests from 15 Google News RSS feeds in parallel (ThreadPoolExecutor, 3.2s for 89 stories). Deduplicate by title, 30-minute caching on the dashboard. No paid news API — RSS is free and needs no key.",
        visual: "rss-parallel-fetch"
      },
      {
        step: 2,
        title: "Guardrail Agent",
        detail: "Trust Score 0-100 per story: missing source -30, missing date -20, old news -25, sensational claim -30. Drop stories older than 7 days — an August story must never appear in a December briefing.",
        visual: "trust-score"
      },
      {
        step: 3,
        title: "Personalizer + Human Approval",
        detail: "Stories rank by Trust and only Trust 90+ are picked (3-10, never a fixed 5). The user approves stories before the briefing is final — the agent suggests, the human decides.",
        visual: "human-in-the-loop"
      },
      {
        step: 4,
        title: "Summarizer Agent",
        detail: "Gemini 2.5-flash-lite writes a 2-line Hinglish summary: line 1 what happened, line 2 exactly 'Tere liye kyun: ...'. If the LLM fails, a template summary is used — the app never crashes. Eval on 19 real stories: Gemini 2.63/3 vs template 2.16/3.",
        visual: "hinglish-summary"
      },
      {
        step: 5,
        title: "7am Delivery",
        detail: "GitHub Actions runs daily at 01:30 UTC (07:00 IST): tests first, then the briefing is built and sent to Telegram in parts (Telegram's 4096-char limit). Email txt and WhatsApp-ready 1000-char chunks are saved as files. No server to keep awake — Streamlit Cloud sleeps after 12h, so delivery never depends on it.",
        visual: "telegram-delivery"
      },
      {
        step: 6,
        title: "Hardening",
        detail: "Interests, RSS queries and why-lines live in config/interests.yaml, not in code. 38 unit tests cover every agent (mocked fetch, no network). Logging to logs/daily_briefing.log and cost log to logs/briefing_log.csv. Security check: .env is git-ignored, zero key traces in git history.",
        visual: "config-tests-logging"
      },
    ],
    decisions: [
      {
        decision: "Gemini free tier over GPT-4o-mini",
        context: "Summaries need an LLM, but the project must start at ₹0",
        options: ["GPT-4o-mini (~₹15/month/user)", "Gemini 2.5-flash-lite free tier", "Template only"],
        chosen: "Gemini 2.5-flash-lite (fallback 3.5-flash-lite)",
        rationale: "Free tier covers 1 user at ₹0; GPT-4o-mini would cost ~₹15/month per user. Template fallback keeps the app working when the LLM fails."
      },
      {
        decision: "Telegram first, WhatsApp later",
        context: "Morning delivery needs a free, reliable channel",
        options: ["WhatsApp Cloud API (₹0.86/message)", "Telegram Bot API (free)", "Email only"],
        chosen: "Telegram Bot API first, WhatsApp-ready text as files",
        rationale: "Telegram is free with no per-message cost; WhatsApp Marketing costs ₹0.86/message in India. WhatsApp moves to v3 when users grow."
      },
      {
        decision: "GitHub Actions over Streamlit for 7am delivery",
        context: "The briefing must arrive at 7am even if nobody opened the app",
        options: ["Streamlit Cloud (sleeps after 12h)", "GitHub Actions cron", "Paid always-on host ($5-7/month)"],
        chosen: "GitHub Actions cron (01:30 UTC = 07:00 IST)",
        rationale: "Free, reliable, and independent of the dashboard's sleep state. Streamlit stays the dashboard only."
      },
      {
        decision: "Config in YAML, not hardcoded",
        context: "Adding a new interest should not need a code change",
        options: ["Hardcoded dicts in code", "config/interests.yaml", "Database"],
        chosen: "config/interests.yaml (PyYAML, with hardcoded fallback)",
        rationale: "One YAML block adds an interest; the app still works if the file or PyYAML is missing."
      },
    ],
    stack: ["Python", "Streamlit", "Gemini 2.5-flash-lite", "Google News RSS", "GitHub Actions", "Telegram Bot API", "PyYAML", "pytest", "ThreadPoolExecutor"],
    links: {
      github: "https://github.com/ishwarsoni/morning-briefing-agent",
      demo: "https://morning-briefing-agent.streamlit.app/",
    },
    metrics: [
      { label: "Interests", value: "13", context: "AI News, Jobs, Cricket, UPSC custom + 9 more" },
      { label: "Fetch Speed", value: "89 stories / 3.2s", context: "15 RSS feeds, parallel fetch" },
      { label: "Eval Score", value: "Gemini 2.63/3", context: "19 real stories vs template 2.16/3" },
      { label: "Tests", value: "38/38 pass", context: "Unit tests per agent, run in CI" },
      { label: "Cost", value: "₹0", context: "RSS free + Gemini free tier + GitHub Actions free" },
    ],
  },
  {
    slug: "motion-processing",
    title: "Motion Processing Pipeline",
    subtitle: "SMPL/SMPL-H Reconstruction from AMASS/BVH",
    category: "Computer Vision / Motion Systems",
    period: "Nov 2025 – Jan 2026",
    role: "CV / Motion Processing Intern — Semantic Labs",
    challenge: "AMASS/BVH motion data contains coordinate system inconsistencies, orientation flips, scaling errors, and joint hierarchy mismatches that break SMPL/SMPL-H reconstruction. Need reliable pipeline for large-scale motion datasets.",
    strategy: "BVH parsing → Joint hierarchy flattening → Channel indexing → BVH→SMPL-H joint mapping (21 body joints) → Coordinate basis transform (C_bvh2smpl) → Auto root fix (frame 0 inverse) → Translation cm→m → Floor alignment (Y-up) → Forward kinematics (22 joints) → Grounding (percentile floor) → Foot-lock stabilization (translation-only) → Savitzky-Golay smoothing → Export NPZ/BVH/MP4.",
    process: [
      {
        step: 1,
        title: "BVH Parsing",
        detail: "Recursive parser for HIERARCHY: ROOT/JOINT/End Site blocks. Extract OFFSET, CHANNELS (Zrotation/Xrotation/Yrotation order), frame matrix. Handle nested joints, full hands, 156-channel files. Flatten to joint_names, parents, offsets, channel_index.",
        visual: "bvh-parse"
      },
      {
        step: 2,
        title: "Joint Mapping (BVH→SMPL-H)",
        detail: "Map 21 SMPL body joints: Hips→global_orient, LeftUpLeg→left_hip, RightUpLeg→right_hip, Spine/Spine1/Spine2→spine1/2/3, LeftLeg/RightLeg→knee, LeftFoot/RightFoot→ankle, LeftToeBase/RightToeBase→foot, Neck/Head→neck/head, LeftShoulder/RightShoulder→collar, LeftArm/RightArm→shoulder, LeftForeArm/RightForeArm→elbow, LeftHand/RightHand→wrist. Missing BVH joints skipped.",
        visual: "joint-mapping"
      },
      {
        step: 3,
        title: "Coordinate Basis Transform",
        detail: "C_bvh2smpl = [[-1,0,0],[0,0,1],[0,1,0]] converts BVH (X-right, Y-up, Z-forward) to SMPL-H (X-left, Y-up, Z-forward). Applied to rotations (R_bvh2smpl @ R_bvh @ R_smpl2bvh) and translations. Translation scaled cm→m (×0.01).",
        visual: "coord-transform"
      },
      {
        step: 4,
        title: "Auto Root Fix & Orientation",
        detail: "Frame 0 Hips rotation → rotation matrix R0 → root_fix = R0.inv(). Applied to all frames: R_root = root_fix @ R_bvh2smpl. Global orient as rotvec. Body joints: same root_fix applied. Ensures consistent canonical orientation.",
        visual: "root-fix"
      },
      {
        step: 5,
        title: "Floor Alignment",
        detail: "After FK (smpl_fk.py): compute joint positions. min_y = minimum Y across all frames/joints. transl[:,1] -= min_y. Grounds character at Y=0.",
        visual: "floor-align"
      },
      {
        step: 6,
        title: "Post-Processing",
        detail: "Grounding: percentile-based floor detection (ground_robust.py) resistant to outliers. Foot-lock: translation-only deterministic stabilization (postprocess_foot_lock.py). Smoothing: Savitzky-Golay filter (window=11, poly=3) on joint angles. Export: NPZ (poses, transl, joint_names, mocap_framerate), BVH (template-based), MP4 (Matplotlib 3D skeleton + ground grid).",
        visual: "post-process"
      },
    ],
decisions: [
      {
        decision: "C_bvh2smpl Basis Matrix",
        context: "BVH and SMPL-H use different coordinate conventions",
        options: ["Manual per-joint fix", "Global basis transform", "Per-dataset calibration"],
        chosen: "Global basis transform",
        rationale: "A single verified matrix provides consistent coordinate conversion across joints."
      },
      {
        decision: "Automatic Root Fix",
        context: "BVH root orientation varies between sequences",
        options: ["Fixed 90° X rotation", "Frame 0 inverse", "Per-sequence calibration", "No root fix"],
        chosen: "Frame-0 inverse root rotation",
        rationale: "Adapts to the initial orientation without manual per-sequence correction."
      },
      {
        decision: "Percentile-Based Grounding",
        context: "Simple minimum-height grounding can be affected by outliers",
        options: ["Min Y", "Percentile (e.g., 5th)", "Physics simulation (PyBullet)", "Contact detection"],
        chosen: "Percentile-based floor detection",
        rationale: "More robust to jumps and outliers while remaining deterministic."
      },
      {
        decision: "Translation-Only Foot Lock",
        context: "Foot sliding is visible, but changing joint rotations can reduce pose fidelity",
        options: ["Full pose correction", "Translation-only foot lock", "IK-based", "Contact-aware"],
        chosen: "Translation-only deterministic stabilization",
        rationale: "Stabilizes root translation while preserving joint rotations."
      },
    ],
    metrics: [
      { label: "BODY JOINTS", value: "21", context: "→ SMPL-H" },
      { label: "POST-PROCESSING STAGES", value: "3", context: "Grounding · Foot Lock · Smoothing" },
      { label: "EXPORT FORMATS", value: "3", context: "NPZ · BVH · MP4" },
      { label: "AMASS", value: "Multi-subject / multi-action", context: "BVH processing" },
      { label: "COORDINATE TRANSFORM", value: "Verified", context: "Global basis conversion + root correction" },
    ],
    stack: ["Python", "NumPy", "SciPy", "SMPL-H", "BVH", "AMASS", "Open3D/Trimesh", "Matplotlib", "PyBullet (optional)"],
    links: {
      github: "https://github.com/ishwarsoni/bvh-to-smplh-pipeline",
      demo: undefined,
    },
  },
  {
    slug: "tunemyemail",
    title: "TuneMyEmail",
    subtitle: "AI-Assisted Email Client — Web, Android & iOS",
    category: "Applied AI / Mobile & Web",
    period: "2026",
    role: "Solo Developer",
    challenge: "An AI-assisted email client for Web, Android and iOS: Gmail/Outlook accounts, multiple mailboxes, compose and AI help — with one hard requirement: a slow or stale response must never corrupt the user's session, inbox, or sent mail. Production auth, OAuth, mailbox sync, email delivery, AI generation and payments depend on a configured remote backend, and the registration-OTP and custom IMAP/SMTP setup flows are simulated in the frontend until that backend exists.",
    strategy: "Expo Router screens → feature hooks → domain services → apiClient → remote backend. Session ownership is captured before every token read, mailbox responses are validated as business envelopes (not just HTTP 200), and explicit account selections are never silently replaced by another account.",
    process: [
      {
        step: 1,
        title: "App Shell & Navigation",
        detail: "Expo Router with typed routes, providers and an authentication route guard. Tabs for Inbox, Compose, AI and Settings, plus Sent, Drafts and Trash folder routes.",
        visual: "app-shell"
      },
      {
        step: 2,
        title: "Mailbox & Folders",
        detail: "Inbox loading with focus/throttle/request ownership, Sent/Drafts/Trash lists, search and account filtering, refresh gestures, and provider failure shown as failure — never as an empty inbox.",
        visual: "mailbox-folders"
      },
      {
        step: 3,
        title: "Compose & AI Assistant",
        detail: "Compose, reply, reply-all and forward with draft lifecycle, attachments and signatures, plus a standalone AI generation and feedback feature for drafting help.",
        visual: "compose-ai"
      },
      {
        step: 4,
        title: "Session Ownership",
        detail: "apiClient captures the session owner before reading the token and serializes cleanup through owned writes. A late 401/403 from an old session cannot clear or redirect a replacement login, and required persistence failures propagate instead of looking like success.",
        visual: "session-ownership"
      },
      {
        step: 5,
        title: "Envelope & Account Isolation",
        detail: "Mailbox service rejects failure or malformed business envelopes before extraction. Explicitly selected disconnected accounts and senders are rejected; only an unspecified identity may use documented connected-provider defaults.",
        visual: "account-isolation"
      },
      {
        step: 6,
        title: "Verification",
        detail: "110 Jest suites / 1,400 tests passing with 0 skipped, TypeScript strict mode with 0 errors, whole-source ESLint with 0 errors / 0 warnings. Web, Android and iOS exports pass; Android Debug and unsigned Release APKs compile.",
        visual: "verification"
      },
    ],
    decisions: [
      {
        decision: "Session-Owned apiClient",
        context: "An awaited 401/403 can arrive after the user has logged in again",
        options: ["Global cleanup on any 401/403", "Session-owned cleanup"],
        chosen: "Session-owned cleanup",
        rationale: "A slow old response must never log out a new login; only the current session's expiry may clear it."
      },
      {
        decision: "Strict Business-Envelope Validation",
        context: "A mailbox call can return HTTP 200 with a business failure inside",
        options: ["Trust HTTP 200", "Validate the business envelope"],
        chosen: "Validate the business envelope",
        rationale: "HTTP 200 with a failure inside must surface as a failure, not as an empty inbox."
      },
      {
        decision: "Explicit Account Isolation",
        context: "A user can explicitly pick an account that is disconnected",
        options: ["Fall back to any connected account", "Reject the explicit disconnected selection"],
        chosen: "Reject the explicit disconnected selection",
        rationale: "Sending or reading as the wrong account is worse than a clear error."
      },
      {
        decision: "Remote Backend, Documented Simulations",
        context: "Auth, OAuth, sync, delivery, AI generation and payments are backend-owned",
        options: ["Mock backend inside the app", "Depend on a configured remote backend"],
        chosen: "Depend on a configured remote backend",
        rationale: "The frontend stays honest about its boundary: OTP and IMAP/SMTP setup stay documented simulations until a backend exists."
      },
    ],
    metrics: [
      { label: "Tests", value: "1,400 passing", context: "110 Jest suites, 0 skipped" },
      { label: "TypeScript", value: "0 errors", context: "Strict mode" },
      { label: "Lint", value: "0 errors", context: "ESLint, max-warnings 0" },
      { label: "Platforms", value: "Web · Android · iOS", context: "Expo SDK 54, React Native 0.81" },
    ],
    stack: ["TypeScript", "Expo", "React Native", "React 19", "Expo Router", "Jest", "ESLint"],
    links: {},
  },
];

export const homeProjects = projects.slice(0, 2); // OncoLink and Morning Briefing Agent for homepage