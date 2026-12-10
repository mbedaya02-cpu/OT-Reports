// =====================================================================
//  "تقرير الملاحظة الأولية" — Initial Scanning, OCCUPATIONAL THERAPY version (config dept "ot"):
//  infants, preschool, school age, adolescents and adults, each with its own OT skills.
//
//  Each skill is rated: shown / emerging / not shown / not rated (default).
//  "Not rated" never appears in the report. Single-choice questions turn into ready,
//  gentle sentences. Wording avoids diagnostic terms and alarming words on purpose.
// =====================================================================
(function () {
  if (!window.FC || window.FC.DEPT.id !== "ot") return;
  const { L, O, gx, lines, d10 } = window.FC;

  const R4 = [O("shown", "ظهرت", "Shown"), O("emerging", "بدأت تظهر", "Emerging"), O("not", "لم تظهر", "Not shown"), O("na", "لم تُقيَّم", "Not rated")];
  const NA = O("na", "لم تُقيَّم", "Not rated");
  // Articulation and speech: typical / atypical (+ a note box that opens for atypical) / not rated
  const OK3 = [O("ok", "سليم", "Typical"), O("bad", "غير سليم", "Atypical"), O("na", "لم تُقيَّم", "Not rated")];

  // ---- OT single-choice questions
  const Q = {
    attn2: { label: L("الانتباه والجلوس أثناء الجلسة", "Attention and sitting during the session"), options: [
      O("good", "جيد", "Good", { s: L("{حافظ|حافظت} على الجلوس والانتباه خلال معظم الجلسة.", "{He|She} stayed seated and attentive through most of the session.") }),
      O("vary", "متذبذب", "Variable", { s: L("كان {جلوسه|جلوسها} {وانتباهه|وانتباهها} متذبذباً، و{احتاج|احتاجت} أحياناً إلى إعادة توجيه.", "{His|Her} sitting and attention varied, and {he|she} sometimes needed redirection.") }),
      O("short", "قصير", "Short", { s: L("كانت مدة الجلوس والانتباه قصيرة، وسنتعرّف أكثر على ذلك في الجلسات القادمة.", "Sitting and attention were short; we will learn more about this in the coming sessions.") }),
      NA] },
    hand: { label: L("اليد المسيطرة", "Hand dominance"), options: [
      O("right", "اليمنى", "Right", { s: L("اليد المسيطرة هي اليمنى.", "The dominant hand is the right.") }),
      O("left", "اليسرى", "Left", { s: L("اليد المسيطرة هي اليسرى.", "The dominant hand is the left.") }),
      O("none", "غير محددة", "Not established", { s: L("اليد المسيطرة لم تتحدد بعد.", "Hand dominance is not yet established.") }),
      NA] },
    feedmode: { label: L("طريقة التغذية الحالية", "Current feeding method"), options: [
      O("breast", "رضاعة طبيعية / زجاجة", "Breast / bottle", { s: L("{يعتمد|تعتمد} حالياً على الرضاعة (الطبيعية أو بالزجاجة).", "{He|She} currently feeds mainly by breast or bottle.") }),
      O("mixed", "رضاعة + أطعمة مهروسة", "Milk + purées", { s: L("{يتناول|تتناول} الحليب مع أطعمة مهروسة أو طرية.", "{He|She} takes milk along with puréed or soft foods.") }),
      O("family", "طعام العائلة المقطّع", "Chopped family food", { s: L("{يتناول|تتناول} طعام العائلة المقطّع.", "{He|She} eats chopped family food.") }),
      NA] },
  };

  // ---- OT skills per age group (nouns, so they read the same for boys and girls)
  const SK2 = {
    infant_motor: [O("head", "التحكم بالرأس", "Head control"), O("roll", "التقلّب", "Rolling"), O("sit", "الجلوس دون دعم", "Sitting without support"),
      O("crawl", "الحبو", "Crawling"), O("stand", "الوقوف والمشي بمساعدة", "Standing and walking with help"), O("tone", "التوتر العضلي", "Muscle tone")],
    infant_fine: [O("reach", "مدّ اليد نحو الألعاب", "Reaching for toys"), O("grasp", "إمساك الأشياء", "Grasping objects"), O("transfer", "نقل الأشياء بين اليدين", "Passing objects hand to hand"),
      O("pincer", "الإمساك بالإبهام والسبابة", "Thumb-finger grasp"), O("release", "إفلات الأشياء بإرادة", "Voluntary release"), O("bang", "الطرق بلعبتين معاً", "Banging two toys together")],
    infant_sensory: [O("touch", "تقبّل اللمس والحمل", "Accepting touch and being held"), O("move", "تقبّل الحركة والتأرجح", "Accepting movement and rocking"), O("sound", "تحمّل الأصوات", "Tolerating sounds"),
      O("textures", "تقبّل القوامات (طعام وألعاب)", "Accepting textures (food and toys)"), O("calm", "التهدئة الذاتية", "Self-calming"), O("sleep", "انتظام النوم", "Regular sleep")],
    infant_play: [O("explore", "استكشاف الألعاب", "Exploring toys"), O("cause", "لعب السبب والنتيجة", "Cause-and-effect play"), O("imitate", "تقليد الحركات", "Imitating actions"), O("attention", "الانتباه للعبة", "Attention to a toy")],

    preschool_gross: [O("balance", "التوازن", "Balance"), O("jump", "القفز بالقدمين", "Jumping with both feet"), O("stairs", "صعود الدرج ونزوله", "Stairs up and down"),
      O("ball", "رمي الكرة والتقاطها", "Throwing and catching a ball"), O("climb", "التسلق", "Climbing"), O("run", "الركض", "Running")],
    preschool_fine: [O("pincer", "القبضة الكماشية", "Pincer grasp"), O("grasp", "مسك القلم", "Holding a pencil"), O("beads", "نظم الخرز", "Bead stringing"), O("blocks", "بناء الأبراج بالمكعبات", "Building block towers"),
      O("scissors", "القص بالمقص", "Scissor cutting"), O("lines", "تتبّع الخطوط", "Tracing lines"), O("shapes", "نسخ الأشكال", "Copying shapes"), O("two_hands", "استخدام اليدين معاً", "Using both hands together")],
    preschool_percept: [O("match", "المطابقة والتصنيف", "Matching and sorting"), O("puzzles", "تركيب الألغاز", "Puzzles"), O("block_design", "نسخ التصاميم بالمكعبات", "Copying block designs"),
      O("commands", "تنفيذ الأوامر البسيطة", "Following simple commands"), O("play", "اللعب الوظيفي", "Functional play")],
    preschool_selfcare: [O("spoon", "الأكل بالملعقة", "Eating with a spoon"), O("cup", "الشرب من الكوب", "Drinking from a cup"), O("undress", "خلع الملابس", "Undressing"),
      O("toilet", "استخدام الحمّام", "Toileting"), O("hands", "غسل اليدين", "Hand washing")],
    preschool_sensory: [O("tactile", "الاستجابة للمس والقوامات", "Response to touch and textures"), O("vestibular", "الاستجابة للحركة والأرجوحة", "Response to movement and swinging"),
      O("auditory", "تحمّل الأصوات", "Tolerating sounds"), O("seeking", "سلوكيات البحث الحسي", "Sensory-seeking behaviors"), O("regulation", "التنظيم والتهدئة", "Regulation and calming")],

    school_motor: [O("balance", "التوازن والتآزر", "Balance and coordination"), O("posture", "وضعية الجلوس على المقعد", "Sitting posture at the desk"), O("endurance", "التحمّل الحركي", "Motor endurance"),
      O("ball", "مهارات الكرة", "Ball skills"), O("planning", "التخطيط الحركي", "Motor planning")],
    school_handwriting: [O("grasp", "القبضة على القلم", "Pencil grasp"), O("legibility", "وضوح الخط", "Handwriting legibility"), O("spacing", "المسافات وحجم الحروف", "Spacing and letter size"),
      O("speed", "سرعة الكتابة", "Writing speed"), O("copying", "النسخ من السبورة أو الكتاب", "Copying from board or book"), O("scissors", "القص بالمقص", "Scissor cutting")],
    school_percept: [O("visual", "الإدراك البصري", "Visual perception"), O("vmi", "التآزر البصري الحركي", "Visual-motor integration"), O("organize", "تنظيم الأدوات والمهام", "Organizing materials and tasks"),
      O("attention", "الانتباه للمهمة", "Attention to task"), O("sequence", "اتباع خطوات المهمة", "Following task steps")],
    school_selfcare: [O("dress", "اللبس والخلع", "Dressing and undressing"), O("buttons", "الأزرار والسحّاب وأربطة الحذاء", "Buttons, zippers and shoelaces"), O("eating", "الأكل بالأدوات", "Eating with utensils"),
      O("hygiene", "النظافة الشخصية", "Personal hygiene")],
    school_sensory: [O("tactile", "الاستجابة اللمسية", "Tactile responses"), O("movement", "الاستجابة للحركة", "Movement responses"), O("auditory", "تحمّل الضجيج", "Tolerating noise"),
      O("regulation", "التنظيم الذاتي في الصف", "Self-regulation in class")],

    teen_motor: [O("coordination", "التآزر الحركي", "Motor coordination"), O("handwriting", "الكتابة اليدوية والطباعة", "Handwriting and typing"), O("endurance", "التحمّل", "Endurance")],
    teen_adl: [O("selfcare", "العناية الذاتية المستقلة", "Independent self-care"), O("organize", "التنظيم وإدارة الوقت", "Organization and time management"),
      O("household", "المهام المنزلية البسيطة", "Simple household tasks"), O("community", "المهارات المجتمعية (التسوق، المواصلات)", "Community skills (shopping, transport)")],
    teen_sensory: [O("regulation", "التنظيم الذاتي", "Self-regulation"), O("sensory", "الاستجابات الحسية", "Sensory responses"), O("social", "المشاركة في الأنشطة مع الأقران", "Participation with peers")],

    adult_upper: [O("rom", "المدى الحركي للطرف العلوي", "Upper-limb range of motion"), O("strength", "قوة القبضة والذراع", "Grip and arm strength"), O("fine", "المهارات الدقيقة لليد", "Hand dexterity"),
      O("coord", "التآزر الحركي", "Motor coordination"), O("balance", "التوازن والتنقل", "Balance and mobility")],
    adult_adl: [O("feeding", "الأكل", "Feeding"), O("dressing", "اللبس", "Dressing"), O("bathing", "الاستحمام", "Bathing"), O("toilet", "استخدام الحمّام", "Toileting"),
      O("transfers", "الانتقال (السرير، الكرسي)", "Transfers (bed, chair)"), O("iadl", "الأنشطة اليومية الأدواتية (الطبخ، الأموال، الأدوية)", "Instrumental activities (cooking, money, medication)")],
    adult_cog: [O("orient", "الانتباه والتوجّه", "Attention and orientation"), O("memory", "الذاكرة", "Memory"), O("safety", "الوعي بالسلامة", "Safety awareness"), O("problem", "حل المشكلات اليومية", "Everyday problem solving")],
  };

  // Rating scale for school-age, teens and adults: adequate / mild difficulty / clear difficulty
  const RA = [O("shown", "مناسب", "Adequate"), O("emerging", "صعوبة بسيطة", "Mild difficulty"), O("not", "صعوبة واضحة", "Clear difficulty"), NA];

  const GROUPS = [
    { v: "infant", ar: "رضّع ودارجون (0 – سنتين)", en: "Infants and toddlers (0–2 years)", scale: "dev", aud: "young", parts: [
      { id: "motor", title: L("المراحل الحركية والتوتر العضلي", "Motor milestones and muscle tone"), singles: [] },
      { id: "fine", title: L("المهارات اليدوية المبكرة", "Early hand skills"), singles: [] },
      { id: "sensory", title: L("المعالجة الحسية والتنظيم", "Sensory processing and regulation"), singles: ["feedmode"] },
      { id: "play", title: L("اللعب والانتباه", "Play and attention"), singles: [] },
    ] },
    { v: "preschool", ar: "ما قبل المدرسة (2 – 5 سنوات)", en: "Preschool (2–5 years)", scale: "dev", aud: "young", parts: [
      { id: "gross", title: L("المهارات الحركية الكبرى", "Gross motor skills"), singles: ["attn2"] },
      { id: "fine", title: L("المهارات الحركية الدقيقة وما قبل الكتابة", "Fine motor and pre-writing skills"), singles: ["hand"] },
      { id: "percept", title: L("المهارات الإدراكية واللعب", "Perceptual skills and play"), singles: [] },
      { id: "selfcare", title: L("مهارات العناية الذاتية", "Self-care skills"), singles: [] },
      { id: "sensory", title: L("المعالجة الحسية", "Sensory processing"), singles: [] },
    ] },
    { v: "school", ar: "سن المدرسة (6 – 12 سنة)", en: "School age (6–12 years)", scale: "ab", aud: "school", parts: [
      { id: "motor", title: L("المهارات الحركية والجلوس", "Motor skills and sitting"), singles: ["attn2"] },
      { id: "handwriting", title: L("الكتابة اليدوية والمهارات الدقيقة", "Handwriting and fine motor skills"), singles: ["hand"] },
      { id: "percept", title: L("الإدراك البصري والتنظيم", "Visual perception and organization"), singles: [] },
      { id: "selfcare", title: L("العناية الذاتية", "Self-care"), singles: [] },
      { id: "sensory", title: L("المعالجة الحسية والتنظيم الذاتي", "Sensory processing and self-regulation"), singles: [] },
    ] },
    { v: "teen", ar: "مراهقون (13 – 17 سنة)", en: "Adolescents (13–17 years)", scale: "ab", aud: "school", parts: [
      { id: "motor", title: L("المهارات الحركية والكتابة", "Motor skills and writing"), singles: [] },
      { id: "adl", title: L("الاستقلالية في الأنشطة اليومية", "Independence in daily activities"), singles: [] },
      { id: "sensory", title: L("التنظيم الذاتي والمشاركة", "Self-regulation and participation"), singles: [] },
    ] },
    { v: "adult", ar: "بالغون وكبار السن (18 سنة فأكثر)", en: "Adults and older adults (18+ years)", scale: "ab", aud: "adult", parts: [
      { id: "upper", title: L("الطرف العلوي والتنقل", "Upper limb and mobility"), singles: [] },
      { id: "adl", title: L("أنشطة الحياة اليومية", "Activities of daily living"), singles: [] },
      { id: "cog", title: L("الوظائف المعرفية والسلامة", "Cognition and safety"), singles: [] },
    ] },
  ];
  const AGE_OPTS = GROUPS.map((g) => O(g.v, g.ar, g.en));
  const groupOf = (v) => GROUPS.find((g) => g.v === v);
  const grpOf = (d) => d.age_group || "";
  const groupForMonths = (m) => (m == null ? "" : m < 24 ? "infant" : m < 72 ? "preschool" : m < 156 ? "school" : m < 216 ? "teen" : "adult");
  // field ids are always prefixed by the age group ("preschool_fine", "school_hand"…)
  const fid = (g, id) => g + "_" + id;
  const rowsOf = (g, id) => SK2[g + "_" + id];

  const matrixField = (g, p) => {
    const rows = rowsOf(g.v, p.id);
    return p.okBad
      ? { id: fid(g.v, p.id), type: "matrix", tone: true, label: L("قيّم كل جانب: سليم أو غير سليم، ولو غير سليم اكتب ملاحظتك (لم تُقيَّم = لا يظهر في التقرير)", "Rate each area: typical or atypical; for atypical, write your note (not rated = left out of the report)"),
          rows, groups: [{ key: "s", options: OK3 }], noteWhen: "bad", notePlaceholder: L("اكتب ما لاحظته…", "Describe what you observed…") }
      : { id: fid(g.v, p.id), type: "matrix", tone: true, label: g.scale === "dev" ? L("قيّم كل مهارة (لم تُقيَّم = لا تظهر في التقرير)", "Rate each skill (not rated = left out of the report)")
          : L("قيّم كل جانب: مناسب، صعوبة بسيطة، أو صعوبة واضحة (لم تُقيَّم = لا يظهر في التقرير)", "Rate each area: adequate, mild difficulty or clear difficulty (not rated = left out of the report)"),
          rows, groups: [{ key: "s", options: g.scale === "dev" ? R4 : RA }] };
  };
  const singleField = (g, k) => ({ id: fid(g.v, k), type: "single", label: Q[k].label, options: Q[k].options });
  const noteField = (g, p) => ({ id: fid(g.v, p.id) + "_note", type: "textarea", label: L("ملاحظة الأخصائي لهذا القسم (اختياري — تظهر كما هي)", "Therapist note for this section (optional, shown as written)") });

  const ATTEND = [O("mother", "الأم", "Mother"), O("father", "الأب", "Father"), O("parents", "الوالدان", "Both parents"), O("spouse", "الزوج / الزوجة", "Spouse"),
    O("son", "الابن / الابنة", "Son / daughter"), O("companion", "مرافق", "Companion"), O("alone", "بدون مرافق", "None (attended alone)")];
  const FREQ = [O("1", "جلسة", "1 session"), O("2", "جلستان", "2 sessions"), O("3", "ثلاث", "3 sessions")];
  const FREQ_TXT = { "1": L("جلسة واحدة", "one session"), "2": L("جلستين", "two sessions"), "3": L("ثلاث جلسات", "three sessions") };
  const R_COMP = O("comp", "إجراء تقييم علاج وظيفي شامل خلال الجلسات القادمة", "A comprehensive occupational therapy evaluation in the coming sessions");
  const R_THER = O("therapy", "البدء بجلسات العلاج الوظيفي (حدّد العدد أسبوعياً)", "Starting occupational therapy sessions (choose how many per week)");
  const R_OBS = O("obs", "جلسات ملاحظة إضافية لاستكمال الصورة", "Additional observation sessions to complete the picture");
  const R_SLP = O("slp", "استشارة أخصائي النطق واللغة", "A consultation with a speech-language pathologist");
  const R_PT = O("pt", "استشارة أخصائي العلاج الطبيعي", "A consultation with a physiotherapist");
  const RECS = [
    R_COMP, R_THER, R_OBS,
    O("home", "تطبيق برنامج منزلي بسيط للمهارات الحركية بالتعاون مع الأخصائي", "A simple home program for motor skills in partnership with the therapist"),
    O("sensory_diet", "تطبيق أنشطة حسية يومية مناسبة (حمية حسية)", "Daily sensory activities (sensory diet)"),
    O("screen", "تقليل وقت الشاشات واستبداله باللعب الحركي", "Less screen time, replaced with active play"),
    R_SLP, R_PT,
    O("dev", "تقييم نمائي/نفسي شامل للاطمئنان", "A comprehensive developmental/psychological assessment for reassurance"),
    O("ped", "مراجعة طبيب الأطفال لمتابعة النمو العام", "A visit to the pediatrician to follow general development"),
  ];
  const RECS_SC = [
    R_COMP, R_THER, R_OBS,
    O("home", "تمارين منزلية قصيرة للكتابة والمهارات الدقيقة", "Short home practice for handwriting and fine motor skills"),
    O("school", "التواصل مع المدرسة لتكييف الجلوس والكتابة داخل الصف", "Contact with the school to adapt seating and writing in class"),
    O("adaptive", "استخدام أدوات معدّلة (قبضة قلم، ورق مسطّر بارز، مقص تدريبي)", "Adapted tools (pencil grip, raised-line paper, training scissors)"),
    O("sensory_diet", "استراتيجيات تنظيم حسي في المنزل والمدرسة", "Sensory regulation strategies at home and school"),
    R_SLP, R_PT,
    O("vision", "فحص نظر للاطمئنان", "A vision check for reassurance"),
  ];
  const RECS_AD = [
    R_COMP, R_THER,
    O("home", "برنامج تمارين منزلية للطرف العلوي", "A home exercise program for the upper limb"),
    O("adl", "تدريب على أنشطة الحياة اليومية مع أدوات مساعدة مناسبة", "ADL training with suitable assistive devices"),
    O("home_mod", "تقييم البيئة المنزلية وتعديلها للسلامة", "Home environment assessment and modifications for safety"),
    O("family", "إرشاد الأسرة حول المساعدة الآمنة في الأنشطة اليومية", "Family guidance on safe assistance with daily activities"),
    R_PT,
    O("neuro", "مراجعة طبيب الأعصاب", "A neurology visit"),
    O("ortho", "مراجعة طبيب العظام", "An orthopedics visit"),
  ];
  const RECS_BY = { young: ["recs", RECS], school: ["recs_sc", RECS_SC], adult: ["recs_ad", RECS_AD] };
  const audOf = (d) => (groupOf(grpOf(d)) || {}).aud;
  const recsField = (aud) => { const [id, opts] = RECS_BY[aud]; return { id, type: "multi", label: L("اختر التوصيات المناسبة", "Choose the recommendations that fit"), options: opts, show: (d) => audOf(d) === aud }; };

  const AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  const EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const longDate = (iso, ar) => { iso = d10(iso); if (!iso) return ""; const [y, m, d] = iso.split("-").map(Number); return ar ? `${d} ${AR_MONTHS[m - 1]} ${y}` : `${d} ${EN_MONTHS[m - 1]} ${y}`; };

  // age rounded the way people say it: "3 سنوات ونصف تقريباً", "18 شهراً تقريباً" (adults: whole years)
  function approxAge(dob, at, ar) {
    const p = window.FC.ageParts(dob, at); if (!p) return "";
    if (p.total < 24) return ar ? `${p.total} ${p.total === 1 ? "شهر" : p.total === 2 ? "شهران" : p.total <= 10 ? "أشهر" : "شهراً"} تقريباً` : `about ${p.total} months`;
    let y = p.y, half = false;
    if (y < 18) { if (p.m >= 9) y++; else if (p.m >= 3) half = true; }
    if (!ar) return `about ${y}${half ? "½" : ""} years`;
    const yw = y === 1 ? "سنة" : y === 2 ? "سنتان" : y <= 10 ? `${y} سنوات` : `${y} سنة`;
    return `${yw}${half ? " ونصف" : ""} تقريباً`;
  }

  // the report's wording for each audience
  const TXT = {
    young: {
      intro: L("الأهل الكرام، نشكركم على ثقتكم وعلى حضوركم مع {طفلكم|طفلتكم} {N}. يقدّم هذا التقرير انطباعاً أولياً عمّا لاحظناه خلال الجلسة الأولى، وهو ليس تقييماً نهائياً ولا تشخيصاً. ومن الطبيعي أن {يُظهر|تُظهر} {الطفل|الطفلة} جزءاً من {مهاراته|مهاراتها} فقط في اللقاء الأول، لأن المكان والأشخاص جديدون {عليه|عليها}.",
        "Dear parents, thank you for your trust and for coming with {N}. This report shares our first impressions from the first session; it is not a final assessment or a diagnosis. It is natural for a child to show only part of {his|her} skills at a first meeting, because the place and the people are new to {him|her}."),
      close: L("دوركم أساسي في رحلة {طفلكم|طفلتكم}، وتعاونكم معنا في المنزل يصنع فرقاً حقيقياً. نسعد بالإجابة عن أي استفسار في أي وقت.",
        "Your role is central to {his|her} journey, and working together at home makes a real difference. We are happy to answer any question at any time."),
    },
    school: {
      intro: L("الأهل الكرام، نشكركم على ثقتكم وعلى حضوركم مع {ابنكم|ابنتكم} {N}. يقدّم هذا التقرير انطباعاً أولياً عمّا لاحظناه خلال الجلسة الأولى، وهو ليس تقييماً نهائياً ولا تشخيصاً، وتكتمل الصورة بالتقييم الشامل وبملاحظاتكم وملاحظات المدرسة.",
        "Dear parents, thank you for your trust and for coming with {N}. This report shares our first impressions from the first session; it is not a final assessment or a diagnosis. The full picture comes with the comprehensive assessment and with your observations and the school's."),
      close: L("تعاونكم معنا في المنزل، والتنسيق مع المدرسة، يصنعان فرقاً حقيقياً في تقدّم {ابنكم|ابنتكم}. نسعد بالإجابة عن أي استفسار في أي وقت.",
        "Working together at home, and coordinating with the school, makes a real difference to {his|her} progress. We are happy to answer any question at any time."),
    },
    adult: {
      intro: L("{السيد|السيدة} {N}، نشكرك على ثقتك وحضورك. يقدّم هذا التقرير انطباعاً أولياً عمّا لاحظناه خلال الجلسة الأولى، وهو ليس تقييماً نهائياً ولا تشخيصاً، وتكتمل الصورة بالتقييم الشامل وبالمعلومات الطبية المتوفرة.",
        "Dear {N}, thank you for your trust and for coming in. This report shares our first impressions from the first session; it is not a final assessment or a diagnosis. The full picture comes with the comprehensive assessment and the available medical information."),
      close: L("مشاركتك ومشاركة أسرتك أساسية في خطة العلاج، والتمارين اليومية تصنع فرقاً حقيقياً. نسعد بالإجابة عن أي استفسار في أي وقت.",
        "Your involvement, and your family's, is central to the therapy plan, and daily practice makes a real difference. We are happy to answer any question at any time."),
    },
  };

  const form = {
    kind: "scanning",
    noNextDue: true,
    dateLabel: L("تاريخ الجلسة", "Session date"),
    sections: [
      { id: "session", title: L("بيانات الجلسة", "Session details"), fields: [
        { id: "age_group", type: "single", label: L("الفئة العمرية (تُختار تلقائياً من تاريخ الميلاد — غيّرها إذا لزم)", "Age group (picked from the date of birth; change it if needed)"), options: AGE_OPTS },
        { id: "attendees", type: "single", label: L("الحضور / المرافق", "Attending / companion"), options: ATTEND },
        { id: "age_approx", type: "text", label: L("العمر التقريبي (يُحسب تلقائياً من تاريخ الميلاد — اكتبه هنا فقط إذا تاريخ الميلاد غير معروف)", "Approximate age (calculated from the date of birth; type it only if the date of birth is unknown)") },
        { id: "reason", type: "textarea", label: L("سبب الزيارة كما ذُكر في الجلسة", "Reason for the visit, as described in the session") },
      ] },
      ...GROUPS.flatMap((g) => g.parts.map((p) => ({ id: "p_" + fid(g.v, p.id), title: p.title, show: (d) => grpOf(d) === g.v,
        fields: [matrixField(g, p), ...p.singles.map((k) => singleField(g, k)), noteField(g, p)] }))),
      { id: "recs", title: L("التوصيات الأولية", "Initial recommendations"), show: (d) => !!groupOf(grpOf(d)), fields: [
        recsField("young"), recsField("school"), recsField("adult"),
        { id: "freq", type: "single", label: L("عدد جلسات العلاج أسبوعياً", "Therapy sessions per week"), options: FREQ, show: (d) => { const f = RECS_BY[audOf(d)]; return !!f && (d[f[0]] || []).includes("therapy"); } },
        { id: "recs_extra", type: "textarea", label: L("توصيات أو ملاحظات إضافية (اختياري)", "Additional recommendations or notes (optional)") },
      ] },
    ],

    defaults(pc) {
      const d = { age_group: groupForMonths(pc && pc.months), recs: [], recs_sc: [], recs_ad: [], freq: "2" };
      GROUPS.forEach((g) => g.parts.forEach((p) => {
        const k = fid(g.v, p.id); d[k] = {}; rowsOf(g.v, p.id).forEach((r) => { d[k][r.v] = { s: "na" }; });
        p.singles.forEach((s) => { d[fid(g.v, s)] = "na"; });
      }));
      return d;
    },

    generate(d, ctx) {
      const lang = ctx.lang, ar = lang === "ar", pc = ctx.pc, G = (s) => gx(s, pc), T = (o) => G(o[lang] || o.ar);
      const g = groupOf(grpOf(d));
      if (!g) return ar ? "اختر الفئة العمرية أولاً (قسم «بيانات الجلسة»)، ثم أنشئ التقرير." : "Choose the age group first (Session details), then create the report.";
      const aud = g.aud, tx = TXT[aud];
      const approx = approxAge(ctx.patient.dob, ctx.reportDate, ar) || String(d.age_approx || "").trim();
      const att = ATTEND.find((o) => o.v === d.attendees);
      const out = ["# " + (ar ? "تقرير الملاحظة الأولية" : "Initial Scanning Report")];
      if (ctx.centerFull) out.push("^^ " + ctx.centerFull);
      out.push("^^ " + (ar ? window.FC.DEPT.dept_ar : window.FC.DEPT.dept_en), "", "::info4");
      const dob = ctx.patient.dob ? window.FC.dmy(ctx.patient.dob) : "—";
      if (ar) out.push(`الاسم: ${pc.full}`, `رقم الملف: ${ctx.patient.file_no || ""}`, `تاريخ الميلاد: ${dob}`, `العمر التقريبي: ${approx}`,
        `تاريخ الجلسة: ${longDate(ctx.reportDate, true)}`, `الأخصائي/ة: ${ctx.therapistName || ""}`, `الفئة العمرية: ${g.ar}`, `${aud === "young" ? `الحضور مع ${pc.female ? "الطفلة" : "الطفل"}` : "المرافق"}: ${att ? att.ar : ""}`);
      else out.push(`Name: ${pc.full}`, `File no.: ${ctx.patient.file_no || ""}`, `Date of birth: ${dob}`, `Approximate age: ${approx}`,
        `Session date: ${longDate(ctx.reportDate, false)}`, `Therapist: ${ctx.therapistName || ""}`, `Age group: ${g.en}`, `${aud === "young" ? "Attending with the child" : "Companion"}: ${att ? att.en : ""}`);

      out.push("", "::box", T(tx.intro));

      const reason = String(d.reason || "").trim();
      if (reason) out.push("", "## " + (ar ? "سبب الزيارة" : "Reason for the visit"), ...lines(reason));

      const dev = g.scale === "dev";
      const H = dev
        ? { g: L("مهارات لاحظناها بوضوح:", "Skills we clearly observed:"), a: L("مهارات بدأت بالظهور ونعمل على تعزيزها:", "Skills that are starting to appear, which we will build on:"),
            b: L("مهارات لم تظهر خلال هذه الجلسة، وسنتابع ملاحظتها لاحقاً:", "Skills we did not see in this session, which we will keep observing:") }
        : { g: L("جوانب بدت مناسبة:", "Areas that appeared adequate:"), a: L("جوانب فيها صعوبة بسيطة:", "Areas with mild difficulty:"),
            b: L("جوانب فيها صعوبة واضحة، وسنتعمّق في تقييمها:", "Areas with clear difficulty, which we will assess in more depth:") };
      let anyNot = false, anyDiff = false, n = 0;
      g.parts.forEach((p) => {
        const key = fid(g.v, p.id), rows = rowsOf(g.v, p.id), m = d[key] || {};
        // each item with the therapist's note when one was written (required for anything not positive)
        const withNote = (r) => { const nt = G(String((m[r.v] || {}).note || "").trim().replace(/[.،]\s*$/, "")); return T(r) + (nt ? ": " + nt : ""); };
        const by = (s) => rows.filter((r) => (m[r.v] || {}).s === s).map(withNote);
        let shown = by("shown"), emerging = by("emerging"), not = by("not"), follow = [];
        if (p.okBad) {
          // typical areas -> green list; atypical areas -> "we will follow" list with the therapist's note
          shown = shown.concat(by("ok"));
          follow = rows.filter((r) => ["bad", "emerging", "not"].includes((m[r.v] || {}).s)).map((r) => {
            const nt = G(String((m[r.v] || {}).note || "").trim().replace(/[.،]\s*$/, ""));
            return T(r) + (nt ? ": " + nt : "");
          });
          emerging = []; not = [];
        }
        const sent = p.singles.map((k) => { const o = Q[k].options.find((x) => x.v === d[fid(g.v, k)]); return o && o.s ? T(o.s) : ""; }).filter(Boolean);
        const note = String(d[key + "_note"] || "").trim();
        if (!shown.length && !emerging.length && !not.length && !follow.length && !sent.length && !note) return;
        n++;
        out.push("", `## ${n}. ${p.title[lang]}`);
        if (sent.length) out.push(sent.join(" "));
        const list = (tone, head, items) => { if (items.length) out.push(`### {${tone}} ${head}`, ...items.map((x) => "- " + x)); };
        list("g", p.okBad ? (ar ? "جوانب بدت سليمة:" : "Areas that appeared typical:") : H.g[lang], shown);
        list("b", ar ? "جوانب نحتاج لمتابعتها في الجلسات القادمة:" : "Areas we will follow in the coming sessions:", follow);
        list("a", H.a[lang], emerging);
        list("b", H.b[lang], not);
        if (not.length) anyNot = true;
        if (not.length || emerging.length || follow.length) anyDiff = true;
        if (note) out.push(...lines(note).map(G));
      });

      if (dev && anyNot) {
        out.push("", "::box", G(ar
          ? "عدم ظهور بعض المهارات خلال هذه الجلسة لا يعني بالضرورة أنها غير موجودة لدى {طفلكم|طفلتكم}؛ فكثير من الأطفال يحتاجون وقتاً ليألفوا المكان والأشخاص قبل أن يُظهروا ما يعرفونه. سنتأكد من هذه المهارات خلال الجلسات القادمة، ونسعد بملاحظاتكم عمّا {يفعله|تفعله} {طفلكم|طفلتكم} في المنزل."
          : "Not seeing a skill in this session does not necessarily mean it is missing; many children need time to get used to a new place and new people before they show what they know. We will check these skills in the coming sessions, and we would love to hear what you notice at home."));
      } else if (!dev && anyDiff) {
        out.push("", "::box", G(ar
          ? "هذه الملاحظات مبنية على جلسة واحدة، وقد يتأثر الأداء بالتعب أو القلق في اللقاء الأول. سنتحقق منها ونتعمّق فيها خلال التقييم الشامل والجلسات القادمة."
          : "These observations come from a single session, and performance can be affected by tiredness or nerves at a first meeting. We will check them and look into them more closely in the comprehensive assessment and the coming sessions."));
      }

      const [rid, ropts] = RECS_BY[aud];
      const recs = ropts.filter((o) => (d[rid] || []).includes(o.v)).map((o) => {
        if (o.v !== "therapy") return T(o);
        const f = FREQ_TXT[d.freq] || FREQ_TXT["2"];
        return ar ? `البدء بجلسات العلاج الوظيفي بمعدل ${f.ar} أسبوعياً` : `Starting occupational therapy, ${f.en} per week`;
      });
      const extra = lines(d.recs_extra).map(G);
      if (recs.length || extra.length) {
        out.push("", "## " + (ar ? "التوصيات الأولية والخطوات القادمة" : "Initial recommendations and next steps"));
        recs.forEach((r) => out.push("- " + r + "."));
        if (extra.length) out.push(...extra);
      }

      out.push("", T(tx.close));
      out.push("", ar ? "**أخصائي/ة العلاج الوظيفي**" : "**Occupational Therapist**", ctx.therapistName || "", "[[SIG]]");
      return out.join("\n");
    },
  };

  window.Forms.scanning = form;
})();
