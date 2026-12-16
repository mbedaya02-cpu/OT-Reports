// =====================================================================
//  "التقييم الأولي — العلاج الوظيفي" (report type «تقرير الملاحظة الأولية», OT site only).
//  Built on the department's own template (نموذج التقييم الأولي – العلاج الوظيفي):
//   1. basic data · 2. reason for referral · 3. developmental & medical history ·
//   4. functional areas (8 domains, "is there a difficulty? yes / no", blank = not suitable for the age) ·
//   5. environment & aids · 6. summary (worked out from section 4) · 7. decision, suggested tests, referrals ·
//   signatures (OT therapist + parent).
//  Notes are optional everywhere.
// =====================================================================
(function () {
  if (!window.FC || window.FC.DEPT.id !== "ot") return;
  const { L, O, gx, lines, lbl, lblMany, dmy, nationality } = window.FC;

  const YN = [O("yes", "نعم", "Yes"), O("no", "لا", "No"), O("na", "—", "—")];
  const AGE_GROUPS = [
    O("0_3", "0–3 سنوات", "0–3 years"), O("3_6", "3–6 سنوات", "3–6 years"), O("6_12", "6–12 سنة", "6–12 years"),
    O("12_18", "12–18 سنة", "12–18 years"), O("adult", "بالغ (18+)", "Adult (18+)"),
  ];
  const groupFor = (m) => (m == null || isNaN(m) ? "" : m < 36 ? "0_3" : m < 72 ? "3_6" : m < 144 ? "6_12" : m < 216 ? "12_18" : "adult");
  // quick age reference from the template's appendix (a guide for the therapist, not printed)
  const REF = {
    "0_3": L("0–1 سنة: يرفع رأسه وهو على بطنه (3–4 أشهر) • ينقل الأشياء بين يديه (≈6 أشهر) • يجلس دون دعم (6–9 أشهر) • قبضة الملقط (9–12 شهراً). 1–3 سنوات: يمشي مستقلاً (12–18 شهراً) • يخربش بالقلم (≈18 شهراً) • يبني برجاً من 6 مكعبات (≈2 سنة) • يأكل بالملعقة مع بعض الانسكاب • يخلع ملابس بسيطة.",
      "0–1 year: lifts head on tummy (3–4 months) • passes objects between hands (≈6 months) • sits without support (6–9 months) • pincer grasp (9–12 months). 1–3 years: walks independently (12–18 months) • scribbles (≈18 months) • builds a 6-block tower (≈2 years) • eats with a spoon with some spilling • takes off simple clothes."),
    "3_6": L("يقفز بالقدمين • ينسخ دائرة (3 س) ومربعاً (4 س) ومثلثاً (5 س) • يقص على خط مستقيم (4–5 س) • يلبس بمساعدة بسيطة • يستخدم الحمام باستقلالية (≈4 س).",
      "Jumps with both feet • copies a circle (3 y), square (4 y) and triangle (5 y) • cuts on a straight line (4–5 y) • dresses with a little help • uses the toilet independently (≈4 y)."),
    "6_12": L("يربط الحذاء (6–7 س) • كتابة مقروءة بسرعة مناسبة للصف • يستخدم السكين والشوكة • ينظم أغراضه المدرسية • يشارك في ألعاب تتطلب تناسقاً.",
      "Ties shoelaces (6–7 y) • legible handwriting at a speed suited to the grade • uses knife and fork • organizes school belongings • joins games that need coordination."),
    "12_18": L("استقلالية كاملة في العناية الذاتية • تنظيم الوقت والواجبات • مهارات حياتية أولية (المال، وجبة بسيطة) • المشاركة الاجتماعية والمدرسية.",
      "Fully independent self-care • manages time and homework • basic life skills (money, a simple meal) • social and school participation."),
    adult: L("العناية الذاتية والمنزلية • التنقل في المجتمع • العمل أو التدريب المهني • الأمان في المنزل • الترفيه والمشاركة الاجتماعية.",
      "Self-care and home care • moving around the community • work or vocational training • safety at home • leisure and social participation."),
  };

  const INFORMANT = [O("parent", "ولي الأمر", "Parent / guardian"), O("self", "الحالة نفسها", "The client"), O("reports", "تقارير سابقة", "Previous reports"), O("school", "المدرسة / جهة العمل", "School / workplace")];
  const CONCERNS = [
    O("motor", "تأخر حركي", "Motor delay"), O("hands", "صعوبة في استخدام اليدين / الكتابة", "Difficulty using the hands / writing"),
    O("sensory", "صعوبات حسية", "Sensory difficulties"), O("adl", "ضعف الاستقلالية في الحياة اليومية", "Low independence in daily living"),
    O("attention", "صعوبات الانتباه والتنظيم", "Attention and organization difficulties"), O("feeding", "صعوبات في التغذية / الأكل", "Feeding / eating difficulties"),
    O("participation", "صعوبات المشاركة في المدرسة / العمل", "Difficulties participating at school / work"),
  ];
  const HISTORY = [
    O("birth", "مضاعفات في الحمل أو الولادة (خداج، نقص أكسجين، حضانة...)", "Pregnancy or birth complications (prematurity, lack of oxygen, incubator...)"),
    O("milestones", "تأخر في المراحل النمائية (الجلوس، المشي، الكلام)", "Delayed milestones (sitting, walking, talking)"),
    O("medical", "حالات طبية مزمنة / تشنجات / عمليات / إصابات", "Chronic medical conditions / seizures / surgeries / injuries"),
    O("senses", "مشكلات في السمع أو البصر", "Hearing or vision problems"),
    O("meds", "أدوية حالية", "Current medication"),
    O("services", "خدمات تأهيلية سابقة أو حالية (علاج وظيفي، نطق، طبيعي...)", "Previous or current rehabilitation services (OT, speech, physiotherapy...)"),
    O("aids", "يستخدم معينات / أجهزة (كرسي متحرك، جبائر، نظارة، سماعة...)", "Uses aids / devices (wheelchair, splints, glasses, hearing aid...)"),
  ];
  const DOMAINS = [
    { id: "gross", title: L("المهارات الحركية الكبرى والتوازن", "Gross motor skills and balance"), short: L("الحركية الكبرى والتوازن", "Gross motor and balance"), rows: [
      O("head", "التحكم بالرأس والجذع / الجلوس والوقوف حسب العمر", "Head and trunk control / sitting and standing for age"),
      O("walk", "المشي والتنقل (الجري، الدرج، القفز حسب العمر)", "Walking and moving around (running, stairs, jumping for age)"),
      O("balance", "التوازن والتناسق الحركي (تعثر أو سقوط متكرر)", "Balance and coordination (frequent tripping or falling)"),
      O("strength", "قوة العضلات والتحمل (تعب سريع، ارتخاء أو شد عضلي)", "Muscle strength and endurance (tires quickly, low or high tone)"),
      O("rom", "مدى الحركة في المفاصل / وضعية الجسم", "Joint range of motion / posture")] },
    { id: "fine", title: L("المهارات الحركية الدقيقة", "Fine motor skills"), short: L("الحركية الدقيقة", "Fine motor"), rows: [
      O("grasp", "القبض والإفلات (قبضة كاملة، قبضة الملقط)", "Grasp and release (whole-hand grasp, pincer grasp)"),
      O("bilateral", "التآزر بين اليدين (استخدام اليدين معاً، تثبيت الورقة)", "Bilateral coordination (using both hands together, holding the paper)"),
      O("tools", "التحكم بالأدوات (المقص، الملعقة، الأزرار، السحاب)", "Tool use (scissors, spoon, buttons, zipper)"),
      O("pencil", "مسكة القلم والكتابة / الرسم (الوضوح، السرعة، الضغط)", "Pencil grasp and writing / drawing (legibility, speed, pressure)"),
      O("dominance", "تفضيل يد واحدة / تبادل غير منظم بين اليدين", "Hand preference / unorganized switching between hands")] },
    { id: "visual", title: L("المهارات البصرية الحركية والإدراك البصري", "Visual-motor and visual-perceptual skills"), short: L("البصرية الحركية والإدراك البصري", "Visual-motor and visual perception"), rows: [
      O("vmi", "التآزر البصري الحركي (نسخ أشكال، إدخال خرز، رمي ومسك كرة)", "Visual-motor integration (copying shapes, threading beads, throwing and catching a ball)"),
      O("discrim", "التمييز البصري (مطابقة الأشكال والألوان والصور)", "Visual discrimination (matching shapes, colors and pictures)"),
      O("spatial", "تركيب الألغاز / المكعبات وإدراك العلاقات المكانية", "Puzzles / blocks and spatial relations"),
      O("tracking", "تتبع العين والمسح البصري (يفقد مكانه أثناء القراءة / النسخ)", "Eye tracking and visual scanning (loses place while reading / copying)")] },
    { id: "sensory", title: L("المعالجة الحسية والتنظيم الذاتي", "Sensory processing and self-regulation"), short: L("المعالجة الحسية والتنظيم الذاتي", "Sensory processing and self-regulation"), rows: [
      O("touch", "اللمس: انزعاج من الملابس / الأوساخ / قص الأظافر أو قلة إحساس بالألم", "Touch: bothered by clothes / mess / nail cutting, or low sensitivity to pain"),
      O("movement", "الحركة: بحث مفرط عن الحركة أو خوف من الأرجوحة والارتفاعات", "Movement: seeks too much movement or fears swings and heights"),
      O("sound", "السمع / البصر: انزعاج من الأصوات أو الإضاءة، تشتت سريع", "Hearing / vision: bothered by sounds or light, easily distracted"),
      O("oral", "الفم والتغذية: انتقائية شديدة في القوام، وضع الأشياء في الفم", "Mouth and feeding: very picky with textures, mouthing objects"),
      O("calm", "التهدئة الذاتية والانتقال بين الأنشطة (نوبات غضب، صعوبة الاستقرار)", "Self-calming and moving between activities (tantrums, hard to settle)")] },
    { id: "adl", title: L("أنشطة الحياة اليومية والاستقلالية", "Activities of daily living and independence"), short: L("أنشطة الحياة اليومية والاستقلالية", "Daily living and independence"), rows: [
      O("eat", "الأكل والشرب (استخدام الأدوات، المضغ والبلع)", "Eating and drinking (using utensils, chewing and swallowing)"),
      O("dress", "ارتداء وخلع الملابس والحذاء", "Dressing and undressing, shoes"),
      O("toilet", "استخدام الحمام والنظافة الشخصية (الاستحمام، غسل اليدين، الأسنان)", "Toileting and hygiene (bathing, hand washing, teeth)"),
      O("sleep", "النوم والروتين اليومي", "Sleep and daily routine"),
      O("iadl", "للأعمار الأكبر: إدارة المال، تحضير وجبة بسيطة، التنقل في المجتمع", "Older ages: managing money, preparing a simple meal, getting around the community")] },
    { id: "exec", title: L("الانتباه والوظائف التنفيذية", "Attention and executive functions"), short: L("الانتباه والوظائف التنفيذية", "Attention and executive functions"), rows: [
      O("sustained", "الانتباه المستمر (مدة البقاء على النشاط مقارنة بالعمر)", "Sustained attention (time on task compared with age)"),
      O("selective", "الانتباه الانتقائي (تجاهل المشتتات أثناء النشاط)", "Selective attention (ignoring distractions during an activity)"),
      O("memory", "الذاكرة العاملة (تذكّر وتنفيذ تعليمات متعددة الخطوات)", "Working memory (remembering and following multi-step instructions)"),
      O("planning", "التخطيط والتسلسل (ترتيب خطوات المهمة)", "Planning and sequencing (ordering the steps of a task)"),
      O("organizing", "التنظيم (ترتيب الأغراض والمكان وإدارة الوقت)", "Organization (belongings, space and time management)"),
      O("initiation", "البدء بالمهمة وإكمالها دون تذكير متكرر", "Starting and finishing a task without repeated reminders"),
      O("flexibility", "المرونة المعرفية (تقبّل التغيير والانتقال بين المهام)", "Cognitive flexibility (accepting change and switching tasks)"),
      O("impulse", "التحكم في الاندفاعية (انتظار الدور، التفكير قبل التصرف)", "Impulse control (waiting for a turn, thinking before acting)"),
      O("monitor", "المراقبة الذاتية وحل المشكلات (ملاحظة الخطأ وتصحيحه)", "Self-monitoring and problem solving (noticing and fixing mistakes)"),
      O("safety", "الوعي بالسلامة وتقدير الخطر", "Safety awareness and judging danger")] },
    { id: "play", title: L("اللعب والتعلم والعمل والمشاركة الاجتماعية", "Play, learning, work and social participation"), short: L("اللعب والتعلم والعمل والمشاركة", "Play, learning, work and participation"), rows: [
      O("play", "اللعب المناسب للعمر (استكشافي، بنائي، تخيلي، جماعي)", "Age-appropriate play (exploratory, constructive, pretend, group)"),
      O("school", "المشاركة في الحضانة / المدرسة أو العمل / التدريب المهني", "Participation in nursery / school or work / vocational training"),
      O("social", "التفاعل مع الآخرين وتبادل الأدوار", "Interacting with others and turn-taking"),
      O("behavior", "السلوك بما يؤثر على المشاركة (عدم الالتزام بالقواعد، عدوانية)", "Behavior that affects participation (not following rules, aggression)")] },
    { id: "emotion", title: L("الجانب الانفعالي والمشاعر", "Emotional aspect and feelings"), short: L("الجانب الانفعالي والمشاعر", "Emotions and feelings"), rows: [
      O("express", "التعبير عن المشاعر بطريقة مناسبة (الفرح، الحزن، الغضب)", "Expressing feelings appropriately (happiness, sadness, anger)"),
      O("empathy", "التعرف على مشاعر الآخرين والتعاطف معهم", "Recognizing others' feelings and empathy"),
      O("anger", "التحكم في الغضب والإحباط (نوبات غضب أو بكاء متكرر / شديد)", "Managing anger and frustration (frequent / intense tantrums or crying)"),
      O("anxiety", "القلق أو الخوف الزائد (من المواقف الجديدة، الانفصال عن الأهل)", "Excessive worry or fear (new situations, separation from parents)"),
      O("confidence", "الثقة بالنفس وتقبّل الخطأ (انسحاب، تجنّب المهام الصعبة)", "Self-confidence and accepting mistakes (withdrawing, avoiding hard tasks)"),
      O("mood", "المزاج العام (حزن أو انسحاب ملحوظ، تقلّب في المزاج)", "General mood (noticeable sadness or withdrawal, mood swings)")] },
  ];
  const NEEDS = [
    O("seating", "وضعية جلوس مُعدَّلة", "Adapted seating"), O("utensils", "معينات للأكل / الكتابة", "Eating / writing aids"), O("splints", "جبائر", "Splints"),
    O("mobility", "كرسي متحرك / مشاية", "Wheelchair / walker"), O("env", "تعديلات بيئية", "Environmental adaptations"), O("none", "لا يحتاج حالياً", "Not needed at the moment"),
  ];
  const DECISION = [
    O("needs", "يحتاج خدمة العلاج الوظيفي", "Needs occupational therapy", { note: L("صعوبة في أحد المجالات أو أكثر، أو صعوبة تؤثر على الاستقلالية أو التغذية أو السلامة.", "Difficulty in one or more areas, or a difficulty that affects independence, feeding or safety.") }),
    O("follow", "متابعة وإعادة تقييم", "Follow-up and re-assessment", { note: L("صعوبة في مجال واحد لا تؤثر على الاستقلالية أو السلامة: إرشادات منزلية وإعادة التقييم فيما بعد.", "Difficulty in one area that does not affect independence or safety: home guidance and re-assessment later.") }),
    O("not", "لا يحتاج حالياً", "Not needed at the moment", { note: L("لا توجد صعوبات؛ الأداء مناسب للعمر.", "No difficulties; performance is appropriate for age.") }),
  ];
  const TESTS = [
    O("bayley", "Bayley (النمو الشامل – الرضع والصغار)", "Bayley (overall development – infants and toddlers)"),
    O("vmi", "Beery VMI (التآزر البصري الحركي)", "Beery VMI (visual-motor integration)"),
    O("bot", "BOT-2 (الكفاءة الحركية)", "BOT-2 (motor proficiency)"),
    O("sfa", "SFA (الأداء الوظيفي في المدرسة)", "SFA (school function)"),
    O("easi", "EASI (التكامل الحسي – أيرس)", "EASI (Ayres sensory integration)"),
    O("sp2", "Sensory Profile 2 (المعالجة الحسية)", "Sensory Profile 2 (sensory processing)"),
    O("pdms2", "PDMS-2 (المهارات الحركية)", "PDMS-2 (motor skills)"),
  ];
  const REFER = [
    O("slp", "النطق واللغة", "Speech and language"), O("sped", "التربية الخاصة", "Special education"), O("pt", "العلاج الطبيعي", "Physiotherapy"),
    O("psych", "النفسي / السلوكي", "Psychology / behavior"), O("doctor", "طبيب / فحص سمع أو بصر", "Doctor / hearing or vision check"),
  ];

  const domainState = (d, dom) => {
    const m = d["a_" + dom.id] || {};
    const vals = dom.rows.map((r) => (m[r.v] || {}).s);
    return vals.includes("yes") ? "yes" : vals.includes("no") ? "no" : "";
  };
  const cellOf = (s, lang) => (s === "yes" ? (lang === "ar" ? "نعم" : "Yes") : s === "no" ? (lang === "ar" ? "لا" : "No") : "—");
  const clean = (t) => String(t || "").replace(/\|/g, "/").replace(/\s*\n+\s*/g, " ").trim();

  const form = {
    kind: "scanning",
    noNextDue: true,
    dateLabel: L("تاريخ التقييم", "Assessment date"),
    sections: [
      { id: "basic", title: L("أولاً: البيانات الأساسية", "1. Basic data"), fields: [
        { id: "age_group", type: "single", label: L("الفئة العمرية (تُختار تلقائياً من تاريخ الميلاد)", "Age group (picked from the date of birth)"), options: AGE_GROUPS },
        { id: "dx", type: "text", label: L("التشخيص (إن وجد) — فارغ = تشخيص ملف الطفل", "Diagnosis (if any) — empty = the diagnosis in the child's file") },
        { id: "referred_by", type: "text", label: L("جهة التحويل", "Referred by") },
        { id: "informant", type: "multi", label: L("مصدر المعلومات", "Source of information"), options: INFORMANT },
        { id: "informant_other", type: "text", label: L("مصدر آخر", "Other source") },
      ] },
      { id: "reason", title: L("ثانياً: سبب التحويل والمخاوف الرئيسية", "2. Reason for referral and main concerns"), fields: [
        { id: "concerns", type: "multi", label: L("المخاوف الرئيسية", "Main concerns"), options: CONCERNS },
        { id: "concerns_other", type: "text", label: L("أخرى", "Other") },
        { id: "complaint", type: "textarea", label: L("وصف المشكلة كما يذكرها ولي الأمر / الحالة", "The problem as described by the parent / client") },
      ] },
      { id: "history", title: L("ثالثاً: التاريخ التطوري والطبي", "3. Developmental and medical history"), fields: [
        { id: "history", type: "matrix", label: L("نعم / لا — والتفاصيل بخانة الملاحظات (اختياري)", "Yes / no — details in the notes box (optional)"), rows: HISTORY, groups: [{ key: "s", options: YN }] },
      ] },
      ...DOMAINS.map((dom, i) => ({ id: "a_" + dom.id, title: L(`رابعاً (${i + 1}): ${dom.title.ar}`, `4.${i + 1} ${dom.title.en}`), fields: [
        { id: "a_" + dom.id, type: "matrix", label: L("توجد صعوبة؟ نعم = توجد صعوبة · لا = الأداء مناسب · — = غير مناسب للعمر / لم يُقيّم", "Difficulty? Yes = there is a difficulty · No = performance is adequate · — = not suitable for the age / not assessed"),
          rows: dom.rows, groups: [{ key: "s", options: YN }] },
        ...(i === 0 ? Object.keys(REF).map((k) => ({ id: "ref_" + k, type: "note", label: L("المتوقع لهذا العمر: " + REF[k].ar, "Expected at this age: " + REF[k].en), show: (d) => d.age_group === k })) : []),
      ] })),
      { id: "env", title: L("خامساً: البيئة والمعينات", "5. Environment and aids"), fields: [
        { id: "needs", type: "multi", label: L("يحتاج إلى", "Needs"), options: NEEDS },
        { id: "needs_notes", type: "text", label: L("ملاحظات", "Notes") },
      ] },
      { id: "summary", title: L("سادساً: ملخص النتائج", "6. Summary of findings"), fields: [
        { id: "sum_note_hint", type: "note", label: L("«توجد صعوبة في المجال؟» بتنحسب لحالها من البنود: أي «نعم» بالمجال = نعم.", "\"Difficulty in the area?\" is worked out from the items: any \"Yes\" in the area = Yes.") },
        ...DOMAINS.map((dom) => ({ id: "sum_" + dom.id, type: "text", label: L(`ملاحظات: ${dom.short.ar}`, `Notes: ${dom.short.en}`) })),
        { id: "strengths", type: "list", label: L("نقاط القوة لدى الحالة (سطر لكل نقطة)", "Strengths (one per line)") },
      ] },
      { id: "decision", title: L("سابعاً: القرار", "7. Decision"), fields: [
        { id: "decision", type: "single", label: L("القرار (فارغ = حسب عدد المجالات اللي فيها صعوبة)", "Decision (empty = by the number of areas with a difficulty)"), options: DECISION },
        { id: "tests", type: "multi", label: L("تقييم مقنن مقترح (عند الحاجة)", "Suggested standardized assessment (if needed)"), options: TESTS },
        { id: "refer", type: "multi", label: L("تحويل لخدمات أخرى", "Referral to other services"), options: REFER },
        { id: "notes", type: "textarea", label: L("ملاحظات إضافية", "Additional notes") },
      ] },
    ],

    defaults(pc) {
      const d = { age_group: groupFor(pc && pc.months), informant: ["parent"], concerns: [], needs: [], tests: [], refer: [], history: {} };
      HISTORY.forEach((r) => { d.history[r.v] = { s: "na" }; });
      DOMAINS.forEach((dom) => { const k = "a_" + dom.id; d[k] = {}; dom.rows.forEach((r) => { d[k][r.v] = { s: "na" }; }); });
      return d;
    },

    generate(d, ctx) {
      const lang = ctx.lang, ar = lang === "ar", pc = ctx.pc, p = ctx.patient, G = (s) => gx(s, pc);
      const sep = ar ? "، " : ", ";
      const out = ["# " + (ar ? "التقييم الأولي — العلاج الوظيفي" : "Initial Assessment — Occupational Therapy")];

      // 1. basic data
      out.push("## " + (ar ? "أولاً: البيانات الأساسية" : "1. Basic Data"), "::info2");
      const gender = ar ? (pc.female ? "أنثى" : "ذكر") : (pc.female ? "Female" : "Male");
      const dx = String(d.dx || "").trim() || (ar ? p.diagnosis || "" : "");
      const inf = lblMany(INFORMANT, d.informant, lang, pc).concat(String(d.informant_other || "").trim() ? [d.informant_other.trim()] : []);
      if (ar) out.push(`الاسم: ${pc.full}`, `رقم الملف: ${p.file_no || ""}`, `تاريخ الميلاد: ${dmy(p.dob)}`, `تاريخ التقييم: ${dmy(ctx.reportDate)}`,
        `العمر الزمني: ${pc.age}`, `الجنس: ${gender}`, `الجنسية: ${nationality(p.nationality, "ar")}`, ...window.FC.langLine(p, "ar"),
        `التشخيص: ${dx || "لا يوجد"}`, `جهة التحويل: ${d.referred_by || ""}`, `مصدر المعلومات: ${inf.join(sep)}`, `الفئة العمرية: ${lbl(AGE_GROUPS, d.age_group, lang, pc)}`);
      else out.push(`Name: ${pc.full}`, `File no.: ${p.file_no || ""}`, `Date of birth: ${dmy(p.dob)}`, `Assessment date: ${dmy(ctx.reportDate)}`,
        `Chronological age: ${pc.age}`, `Gender: ${gender}`, `Nationality: ${nationality(p.nationality, "en")}`, ...window.FC.langLine(p, "en"),
        `Diagnosis: ${dx || "None"}`, `Referred by: ${d.referred_by || ""}`, `Source of information: ${inf.join(sep)}`, `Age group: ${lbl(AGE_GROUPS, d.age_group, lang, pc)}`);

      // 2. reason for referral
      const con = lblMany(CONCERNS, d.concerns, lang, pc).concat(String(d.concerns_other || "").trim() ? [d.concerns_other.trim()] : []);
      const comp = lines(d.complaint).map(G);
      if (con.length || comp.length) {
        out.push("", "## " + (ar ? "ثانياً: سبب التحويل والمخاوف الرئيسية" : "2. Reason for Referral and Main Concerns"));
        con.forEach((t) => out.push(`- ${t}`));
        if (comp.length) out.push(ar ? "**وصف المشكلة كما يذكرها ولي الأمر / الحالة:**" : "**The problem as described by the parent / client:**", ...comp);
      }

      // 3. history (only the items that were answered)
      const hist = HISTORY.filter((r) => ["yes", "no"].includes(((d.history || {})[r.v] || {}).s));
      if (hist.length) {
        out.push("", "## " + (ar ? "ثالثاً: التاريخ التطوري والطبي" : "3. Developmental and Medical History"));
        out.push(ar ? "| البند | الإجابة | تفاصيل |" : "| Item | Answer | Details |");
        hist.forEach((r) => { const row = d.history[r.v]; out.push(`| ${r[lang]} | ${cellOf(row.s, lang)} | ${clean(row.note)} |`); });
      }

      // 4. functional areas (only the domains with at least one answered item)
      const rated = DOMAINS.filter((dom) => domainState(d, dom));
      if (rated.length) {
        out.push("", "## " + (ar ? "رابعاً: مجالات الأداء الوظيفي" : "4. Areas of Functional Performance"));
        rated.forEach((dom, i) => {
          out.push(`### ${i + 1}) ${dom.title[lang]}`);
          out.push(ar ? "| البند | توجد صعوبة؟ | ملاحظات |" : "| Item | Difficulty? | Notes |");
          const m = d["a_" + dom.id] || {};
          dom.rows.filter((r) => ["yes", "no"].includes((m[r.v] || {}).s)).forEach((r) => out.push(`| ${r[lang]} | ${cellOf(m[r.v].s, lang)} | ${clean(m[r.v].note)} |`));
        });
      }

      // 5. environment & aids
      const needs = lblMany(NEEDS, d.needs, lang, pc);
      if (needs.length || String(d.needs_notes || "").trim()) {
        out.push("", "## " + (ar ? "خامساً: البيئة والمعينات" : "5. Environment and Aids"));
        if (needs.length) out.push(`${(d.needs || []).includes("none") && needs.length === 1 ? "" : ar ? "يحتاج إلى: " : "Needs: "}${needs.join(sep)}.`);
        if (String(d.needs_notes || "").trim()) out.push(`${ar ? "ملاحظات" : "Notes"}: ${G(d.needs_notes.trim())}`);
      }

      // 6. summary of findings
      out.push("", "## " + (ar ? "سادساً: ملخص النتائج" : "6. Summary of Findings"));
      out.push(ar ? "| المجال | توجد صعوبة في المجال؟ | ملاحظات |" : "| Area | Difficulty in the area? | Notes |");
      DOMAINS.forEach((dom) => out.push(`| ${dom.short[lang]} | ${cellOf(domainState(d, dom), lang)} | ${clean(G(d["sum_" + dom.id] || ""))} |`));
      const str = lines(d.strengths).map(G);
      if (str.length) { out.push("", ar ? "**نقاط القوة لدى الحالة:**" : "**Strengths:**"); str.forEach((t) => out.push(`- ${t}`)); }

      // 7. decision
      const n = DOMAINS.filter((dom) => domainState(d, dom) === "yes").length;
      const decV = d.decision || (rated.length ? (n >= 2 ? "needs" : n === 1 ? "follow" : "not") : "");
      const dec = DECISION.find((o) => o.v === decV);
      out.push("", "## " + (ar ? "سابعاً: القرار" : "7. Decision"));
      if (dec) out.push(`**${dec[lang]}:** ${dec.note[lang]}`);
      const tests = lblMany(TESTS, d.tests, lang, pc);
      if (tests.length) { out.push(ar ? "**تقييم مقنن مقترح:**" : "**Suggested standardized assessment:**"); tests.forEach((t) => out.push(`- ${t}`)); }
      const ref = lblMany(REFER, d.refer, lang, pc);
      if (ref.length) out.push(`${ar ? "**تحويل لخدمات أخرى:**" : "**Referral to other services:**"} ${ref.join(sep)}.`);
      const notes = lines(d.notes).map(G);
      if (notes.length) out.push(ar ? "**ملاحظات إضافية:**" : "**Additional notes:**", ...notes);

      // signatures
      out.push("", ar ? "**إعداد:**" : "**Prepared by:**");
      out.push(ar ? "| التخصص | الاسم | التوقيع |" : "| Specialty | Name | Signature |");
      out.push(ar ? `| أخصائي العلاج الوظيفي | ${ctx.therapistName || ""} | [[SIG]] |` : `| Occupational Therapist | ${ctx.therapistName || ""} | [[SIG]] |`);
      out.push(ar ? `| ولي الأمر | ${p.guardian_name || ""} |  |` : `| Parent / guardian | ${p.guardian_name || ""} |  |`);
      return out.join("\n");
    },
  };
  window.Forms.scanning = form;
})();
