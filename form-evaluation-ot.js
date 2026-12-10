// =====================================================================
//  "تقرير تقييم" for the occupational therapy installation (config dept "ot").
//  Each area is rated item by item; anything not positive needs the therapist's note (the site enforces it).
// =====================================================================
(function () {
  if (!window.FC || window.FC.DEPT.id !== "ot") return;
  const { L, O, gx, joinList, lbl, lblMany, lines, dmy, nationality, AR_COUNT, EN_COUNT, endOfReport } = window.FC;

  const DURATION = [O("60", "ساعة كاملة", "a full hour"), O("45", "45 دقيقة", "45 minutes"), O("30", "30 دقيقة", "30 minutes")];
  const OBS = [
    O("coop", "{أبدى|أبدت} {C} تعاوناً جيداً مع الأخصائي خلال الجلسة.", "{N} was cooperative with the therapist during the session.", { short: "متعاون" }),
    O("sit_short", "مدة الجلوس على الكرسي أثناء المهام قصيرة، {ويحتاج|وتحتاج} إلى إعادة توجيه متكررة.", "Sitting tolerance during tasks is short, and {he|she} needs frequent redirection.", { short: "جلوس قصير" }),
    O("attention", "مدى الانتباه ضمن المهام الموجهة قصير.", "Attention span within structured tasks is short.", { short: "انتباه قصير" }),
    O("active", "{يُظهر|تُظهر} نشاطاً حركياً زائداً أثناء الجلسة.", "{He|She} shows increased motor activity during the session.", { short: "نشاط حركي زائد" }),
    O("seeking", "{يُظهر|تُظهر} سلوكيات بحث حسي (القفز، الدوران، الضغط على الأشياء).", "{He|She} shows sensory-seeking behaviors (jumping, spinning, pressing on objects).", { short: "بحث حسي" }),
    O("avoiding", "{يتجنب|تتجنب} بعض المدخلات الحسية (لمس القوامات، الأصوات العالية، الأرجوحة).", "{He|She} avoids some sensory input (textures, loud sounds, swinging).", { short: "تجنّب حسي" }),
    O("transitions", "{يواجه|تواجه} صعوبة في الانتقال بين الأنشطة دون تهيئة مسبقة.", "{He|She} has difficulty transitioning between activities without preparation.", { short: "صعوبة الانتقال" }),
    O("modeling", "{يستجيب|تستجيب} للنمذجة والتقليد والمساعدة الجسدية.", "{He|She} responds to modeling, imitation and physical assistance.", { short: "يستجيب للنمذجة" }),
    O("fatigue", "{يتعب|تتعب} بسرعة أثناء الأنشطة الحركية.", "{He|She} tires quickly during motor activities.", { short: "تعب سريع" }),
    O("reinforcement", "{يحتاج|تحتاج} إلى تعزيز واضح وفوري للمحافظة على المشاركة.", "{He|She} needs clear, immediate reinforcement to stay engaged.", { short: "يحتاج تعزيزاً فورياً" }),
  ];
  const HAND = [O("right", "اليمنى", "Right"), O("left", "اليسرى", "Left"), O("none", "غير محددة بعد", "Not yet established")];
  const GRASP = [O("palmar", "قبضة راحية (كفّية)", "Palmar grasp"), O("digital", "قبضة إصبعية", "Digital pronate grasp"), O("static", "قبضة ثلاثية ثابتة", "Static tripod grasp"),
    O("dynamic", "قبضة ثلاثية متحركة", "Dynamic tripod grasp"), O("other", "نمط آخر (اكتبه بالملاحظات)", "Other (describe in the notes)")];

  // rating scales (values that are not positive need a note)
  const IND = [O("independent", "مستقل", "Independent"), O("assisted", "بمساعدة", "With help"), O("unable", "غير قادر", "Unable"), O("na", "لم يُقيّم", "Not assessed")];
  const STAT = [O("normal", "مناسب", "Adequate"), O("abnormal", "غير مناسب", "Impaired"), O("na", "لم يُقيّم", "Not assessed")];
  const SENS = [O("typical", "نمطية", "Typical"), O("hyper", "مفرطة", "Over-responsive"), O("hypo", "منخفضة", "Under-responsive"), O("seeking", "بحث حسي", "Seeking"), O("na", "لم يُقيّم", "Not assessed")];

  const AREAS = [
    { id: "neuro", title: L("الوظائف العصبية العضلية", "Neuromuscular functions"), scale: "stat", rows: [
      O("tone", "التوتر العضلي", "Muscle tone"), O("rom", "المدى الحركي للمفاصل", "Joint range of motion"), O("strength", "القوة العضلية", "Muscle strength"),
      O("posture", "القوام ووضعية الجلوس", "Posture and sitting position"), O("core", "ثبات الجذع", "Core stability"), O("endurance", "التحمل", "Endurance")] },
    { id: "gross", title: L("المهارات الحركية الكبرى", "Gross motor skills"), scale: "ind", rows: [
      O("sit_bal", "التوازن أثناء الجلوس", "Sitting balance"), O("stand_bal", "التوازن أثناء الوقوف", "Standing balance"), O("one_foot", "الوقوف على قدم واحدة", "Standing on one foot"),
      O("walk", "المشي", "Walking"), O("run", "الركض", "Running"), O("jump", "القفز بالقدمين معاً", "Jumping with both feet"), O("hop", "الحجل", "Hopping"),
      O("stairs", "صعود الدرج ونزوله", "Stairs up and down"), O("ball", "رمي الكرة والتقاطها وركلها", "Throwing, catching and kicking a ball"), O("climb", "التسلق", "Climbing"),
      O("bilateral", "التآزر الحركي الثنائي", "Bilateral coordination"), O("planning", "التخطيط الحركي", "Motor planning")] },
    { id: "fine", title: L("المهارات الحركية الدقيقة وما قبل الكتابة", "Fine motor and pre-writing skills"), scale: "ind", rows: [
      O("pincer", "القبضة الكماشية", "Pincer grasp"), O("in_hand", "المعالجة داخل اليد", "In-hand manipulation"), O("two_hands", "استخدام اليدين معاً", "Using both hands together"),
      O("beads", "نظم الخرز", "Bead stringing"), O("blocks", "بناء الأبراج بالمكعبات", "Building block towers"), O("pegs", "وضع الدبابيس في اللوح", "Placing pegs in a board"),
      O("scissors", "القص بالمقص", "Scissor cutting"), O("lines", "تتبّع الخطوط (عمودي، أفقي، مائل، منحني)", "Tracing lines (vertical, horizontal, diagonal, curved)"),
      O("shapes", "نسخ الأشكال (دائرة، مربع، مثلث)", "Copying shapes (circle, square, triangle)"), O("coloring", "التلوين ضمن الحدود", "Coloring within lines"), O("writing", "كتابة الحروف والأرقام", "Writing letters and numbers")] },
    { id: "percept", title: L("المهارات الإدراكية والمعرفية", "Perceptual and cognitive skills"), scale: "ind", rows: [
      O("match", "مطابقة الألوان والأشكال", "Matching colors and shapes"), O("sort", "التصنيف", "Sorting"), O("puzzles", "تركيب الألغاز", "Puzzles"),
      O("block_design", "نسخ التصاميم بالمكعبات", "Copying block designs"), O("spatial", "المفاهيم المكانية", "Spatial concepts"), O("sequence", "التسلسل", "Sequencing"),
      O("commands", "تنفيذ الأوامر البسيطة (أعطِ، ضع، خذ، أحضر)", "Following simple commands (give, put, take, bring)"), O("attention", "الانتباه للمهمة", "Attention to task"),
      O("tracking", "التتبع البصري", "Visual tracking"), O("eye_hand", "تآزر العين واليد", "Eye-hand coordination")] },
    { id: "selfcare", title: L("مهارات العناية الذاتية", "Self-care skills"), scale: "ind", rows: [
      O("spoon", "الأكل بالملعقة والشوكة", "Eating with spoon and fork"), O("cup", "الشرب من الكوب", "Drinking from a cup"), O("undress", "خلع الملابس", "Undressing"),
      O("dress", "لبس الملابس", "Dressing"), O("buttons", "الأزرار والسحّاب", "Buttons and zippers"), O("shoes", "لبس الحذاء", "Putting on shoes"),
      O("toilet", "استخدام الحمّام", "Toileting"), O("hands", "غسل اليدين", "Hand washing"), O("teeth", "تنظيف الأسنان", "Brushing teeth")] },
    { id: "sensory", title: L("المعالجة الحسية", "Sensory processing"), scale: "sens", rows: [
      O("tactile", "الجهاز اللمسي", "Tactile"), O("vestibular", "الجهاز الدهليزي (الحركة والتوازن)", "Vestibular (movement and balance)"), O("proprio", "الحس العميق", "Proprioceptive"),
      O("auditory", "الجهاز السمعي", "Auditory"), O("visual", "الجهاز البصري", "Visual"), O("oral", "الحس الفموي (التذوق والشم)", "Oral (taste and smell)")] },
  ];
  const SCALE = { ind: IND, stat: STAT, sens: SENS };

  const OT_DX = [
    O("fine", "تأخر في المهارات الحركية الدقيقة", "Fine motor delay"), O("gross", "تأخر في المهارات الحركية الكبرى", "Gross motor delay"),
    O("spd", "اضطراب المعالجة الحسية", "Sensory processing disorder"), O("selfcare", "صعوبات في مهارات العناية الذاتية", "Self-care difficulties"),
    O("gdd", "تأخر نمائي عام", "Global developmental delay"), O("dcd", "اضطراب التآزر الحركي النمائي (DCD)", "Developmental coordination disorder (DCD)"),
    O("vmi", "صعوبات في الإدراك البصري الحركي", "Visual-motor perception difficulties"), O("writing", "صعوبات في ما قبل الكتابة والكتابة", "Pre-writing and handwriting difficulties"),
    O("tone", "ضعف التوتر العضلي", "Low muscle tone"), O("asd", "صعوبات وظيفية مرتبطة بطيف التوحد", "Functional difficulties associated with ASD"),
  ];
  const NUMS = (arr) => arr.map((n) => O(String(n), String(n), String(n)));
  const RECS = [
    O("enroll", "إدراج {N} في برنامج علاج وظيفي لتطوير المهارات الحركية والحسية والوظيفية.", "Enroll {N} in an occupational therapy program to develop motor, sensory and functional skills.", { short: "الإدراج في برنامج علاج وظيفي" }),
    O("parents_attend", "حضور الأهل لبعض الجلسات ومشاركتهم في تطبيق التدريبات بالمنزل.", "Parents attend some sessions and take part in practicing the exercises at home.", { short: "حضور الأهل للجلسات" }),
    O("home", "تطبيق برنامج منزلي يومي للمهارات الحركية الدقيقة وما قبل الكتابة.", "Apply a daily home program for fine motor and pre-writing skills.", { short: "برنامج منزلي" }),
    O("sensory_diet", "تطبيق حمية حسية مناسبة ضمن الروتين اليومي في المنزل والمدرسة.", "Apply a suitable sensory diet within daily routines at home and school.", { short: "حمية حسية" }),
    O("adaptive", "استخدام أدوات معدّلة (قلم معدّل، مقص تدريبي، أدوات أكل معدّلة).", "Use adapted tools (modified pencil, training scissors, adapted utensils).", { short: "أدوات معدّلة" }),
    O("screen", "تقليل وقت الشاشات واستبداله بأنشطة حركية ولعب وظيفي.", "Reduce screen time and replace it with motor activities and functional play.", { short: "تقليل الشاشات" }),
    O("slp", "إحالة لتقييم النطق واللغة.", "Referral for a speech and language evaluation.", { short: "إحالة نطق ولغة" }),
    O("pt", "إحالة لتقييم العلاج الطبيعي.", "Referral for a physiotherapy evaluation.", { short: "إحالة علاج طبيعي" }),
    O("vision", "إجراء فحص نظر للاطمئنان.", "A vision check for reassurance.", { short: "فحص نظر" }),
    O("psych", "إحالة لتقييم نفسي / نمائي.", "Referral for a psychological / developmental evaluation.", { short: "إحالة نفسي/نمائي" }),
  ];

  // ---------- approved structure of the OT evaluation report ----------
  const PF = (window.Forms && window.Forms.plan) || {};
  const STD = PF.STD || [];
  const S = window.FC.S;
  const METHODS = [
    O("observation", "الملاحظة السريرية", "Clinical observation"),
    O("parent", "المقابلة مع الأسرة / مقدم الرعاية", "Parent / caregiver interview"),
    O("teacher", "مقابلة المعلم / التقرير المدرسي", "Teacher interview / school report"),
    O("functional", "ملاحظة الأداء أثناء المهام الوظيفية", "Functional task observation"),
    O("std", "التقييمات المعيارية", "Standardized assessments"),
    O("records", "مراجعة التقارير والسجلات السابقة", "Record / report review"),
  ];
  const PURPOSE = [
    O("motor", "تقييم المهارات الحركية الدقيقة والكبرى", "assess fine and gross motor skills"),
    O("function", "تحديد مستوى الأداء الوظيفي في الأنشطة اليومية", "determine the level of functional performance in daily activities"),
    O("sensory", "تقييم المعالجة الحسية وأثرها على السلوك والمشاركة", "assess sensory processing and its effect on behavior and participation"),
    O("school", "تقييم الجاهزية المدرسية ومهارات ما قبل الكتابة والكتابة", "assess school readiness and pre-writing / handwriting skills"),
    O("selfcare", "تقييم الاستقلالية في مهارات العناية الذاتية", "assess independence in self-care skills"),
    O("plan", "تحديد الاحتياجات وبناء خطة علاج وظيفي فردية", "identify needs and build an individual occupational therapy plan"),
  ];
  const INFORMANT = [O("mother", "الأم", "Mother"), O("father", "الأب", "Father"), O("parents", "الوالدان", "Both parents"), O("caregiver", "مقدم الرعاية", "Caregiver")];

  // "observed performance" of the child's behavior during the assessment comes first, then the rated areas
  const FIND = [{ id: "behavior", title: L("السلوك والمشاركة أثناء التقييم", "Behavior and participation during the assessment") }].concat(AREAS);

  // functional analysis: suggestions per area, and the sentence used when the therapist leaves it empty
  const FA = {
    behavior: [S("تؤثر مدة الانتباه القصيرة وصعوبة الجلوس على قدرة {C} على إنهاء المهام الموجهة والاستفادة من التعليمات داخل الصف.", "{N}'s short attention span and sitting tolerance affect {his|her} ability to complete structured tasks and follow classroom instructions.")],
    neuro: [S("يؤثر ضعف ثبات الجذع والتوتر العضلي على وضعية الجلوس والتحمّل أثناء الأنشطة الصفية والكتابة.", "Reduced core stability and muscle tone affect sitting posture and endurance during classroom and writing tasks.")],
    gross: [S("تحدّ صعوبات التوازن والتآزر من مشاركة {C} الآمنة في اللعب مع الأقران وأنشطة الساحة والتربية الرياضية.", "Balance and coordination difficulties limit {N}'s safe participation in play with peers, playground and PE activities.")],
    fine: [S("تؤثر صعوبات المهارات الحركية الدقيقة على أداء {C} في المهام الصفية (الكتابة، القص، التلوين) وعلى استقلاليته في المهام اليدوية اليومية.".replace("استقلاليته", "{استقلاليته|استقلاليتها}"), "Fine motor difficulties affect {N}'s performance in classroom tasks (writing, cutting, coloring) and {his|her} independence in daily hand tasks.")],
    percept: [S("تؤثر صعوبات الإدراك البصري والتسلسل على قدرة {C} على نسخ الأشكال والحروف وتنظيم المهام وتنفيذ التعليمات متعددة الخطوات.", "Visual-perceptual and sequencing difficulties affect {N}'s ability to copy shapes and letters, organize tasks and follow multi-step instructions.")],
    selfcare: [S("{يعتمد|تعتمد} {C} على الآخرين في أجزاء من روتين العناية الذاتية، مما يحدّ من استقلاليته في المنزل والمدرسة.".replace("استقلاليته", "{استقلاليته|استقلاليتها}"), "{N} depends on others for parts of the self-care routine, which limits {his|her} independence at home and school.")],
    sensory: [S("تؤثر الاستجابات الحسية غير المنظّمة على تنظيم السلوك والانتباه ومشاركة {C} في الأنشطة اليومية والروتين المدرسي.", "Poorly regulated sensory responses affect {N}'s behavior, attention and participation in daily activities and school routines.")],
  };
  const FA_AUTO = {
    neuro: S("يؤثر ذلك على وضعية الجلوس والتحمّل أثناء الأنشطة اليومية والصفية.", "This affects sitting posture and endurance during daily and classroom activities."),
    gross: S("يحدّ ذلك من مشاركة {C} الآمنة والمستقلة في اللعب والأنشطة الحركية مع الأقران.", "This limits {N}'s safe and independent participation in play and motor activities with peers."),
    fine: S("يؤثر ذلك على أداء {C} في المهام اليدوية والصفية كالكتابة والقص والتلوين.", "This affects {N}'s performance in hand and classroom tasks such as writing, cutting and coloring."),
    percept: S("يؤثر ذلك على قدرة {C} على التعلّم الصفي وتنظيم المهام وتنفيذ التعليمات.", "This affects {N}'s classroom learning, task organization and ability to follow instructions."),
    selfcare: S("يحدّ ذلك من استقلالية {C} في الروتين اليومي في المنزل والمدرسة.", "This limits {N}'s independence in daily routines at home and school."),
    sensory: S("يؤثر ذلك على التنظيم الذاتي والانتباه والمشاركة في الأنشطة اليومية.", "This affects self-regulation, attention and participation in daily activities."),
  };
  const FA_OK = S("الأداء في هذا المجال مناسب ولا يحدّ من مشاركة {C} في الأنشطة اليومية.", "Performance in this area is adequate and does not limit {N}'s participation in daily activities.");

  const SCHOOL = [
    O("seat", "إجلاس {C} في مقدمة الصف بعيداً عن المشتتات.", "Seat {N} at the front of the class, away from distractions.", { short: "الجلوس بمقدمة الصف" }),
    O("breaks", "إعطاء فترات حركة قصيرة بين المهام الصفية.", "Give short movement breaks between classroom tasks.", { short: "استراحات حركية" }),
    O("chair", "توفير كرسي وطاولة مناسبين للطول مع دعم للقدمين.", "Provide a chair and desk suited to {his|her} height with foot support.", { short: "كرسي وطاولة مناسبة" }),
    O("pencil", "استخدام قلم سميك أو ممسك قلم وورق بسطور بارزة.", "Use a thick pencil or pencil grip and raised-line paper.", { short: "قلم معدّل وورق بارز" }),
    O("less_copy", "تقليل كمية النسخ من السبورة وإعطاء أوراق عمل جاهزة.", "Reduce copying from the board and give ready worksheets.", { short: "تقليل النسخ" }),
    O("time", "إعطاء وقت إضافي لإنهاء المهام الكتابية.", "Give extra time to finish written tasks.", { short: "وقت إضافي" }),
    O("visual", "استخدام جدول بصري وتعليمات قصيرة مجزأة.", "Use a visual schedule and short, broken-down instructions.", { short: "جدول بصري" }),
    O("sensory", "توفير أدوات تنظيم حسي في الصف (وسادة جلوس، كرة ضغط) حسب توجيه الأخصائي.", "Provide sensory regulation tools in class (seat cushion, squeeze ball) as advised by the therapist.", { short: "أدوات حسية بالصف" }),
    O("coord", "التنسيق المستمر بين المعلم وأخصائي العلاج الوظيفي.", "Ongoing coordination between the teacher and the occupational therapist.", { short: "تنسيق مع المعلم" }),
  ];
  const HOME = [
    O("fine", "أنشطة يومية لتقوية اليدين (المعجونة، الملاقط، نظم الخرز) لمدة 10–15 دقيقة.", "Daily hand-strengthening activities (putty, clothespins, bead stringing) for 10–15 minutes.", { short: "تقوية اليدين" }),
    O("prewrite", "تدريب على تتبّع الخطوط ونسخ الأشكال باستخدام أوراق العمل المرسلة.", "Practice tracing lines and copying shapes with the worksheets provided.", { short: "ما قبل الكتابة" }),
    O("selfcare", "إشراك {C} في مهام اللبس والأكل اليومية مع تقليل المساعدة تدريجياً.", "Involve {N} in daily dressing and eating tasks, fading help gradually.", { short: "العناية الذاتية" }),
    O("sensory_diet", "تطبيق الحمية الحسية المكتوبة ضمن الروتين اليومي.", "Apply the written sensory diet within the daily routine.", { short: "حمية حسية" }),
    O("gross", "لعب حركي يومي في الخارج (القفز، التسلق، ركوب الدراجة).", "Daily outdoor motor play (jumping, climbing, riding a bike).", { short: "لعب حركي" }),
    O("screen", "تقليل وقت الشاشات واستبداله بأنشطة يدوية وحركية.", "Reduce screen time and replace it with hands-on and motor activities.", { short: "تقليل الشاشات" }),
    O("routine", "روتين يومي ثابت مع جدول بصري للمهام.", "A consistent daily routine with a visual task schedule.", { short: "روتين ثابت" }),
  ];
  const RECS2 = RECS.filter((o) => !["home", "sensory_diet", "screen"].includes(o.v));

  const isNeg = (a, v) => (a.scale === "ind" ? ["assisted", "unable"] : a.scale === "stat" ? ["abnormal"] : ["hyper", "hypo", "seeking"]).includes(v);
  const isPos = (a, v) => (a.scale === "ind" ? v === "independent" : a.scale === "stat" ? v === "normal" : v === "typical");
  const rated = (a, d) => { const m = d[a.id] || {}; return a.rows.some((r) => (m[r.v] || {}).s && m[r.v].s !== "na"); };
  const behaviorDone = (d) => (d.obs || []).length || lines(d.obs_other).length;
  const assessed = (d) => FIND.filter((a) => (a.id === "behavior" ? behaviorDone(d) : rated(a, d) || lines(d[a.id + "_extra"]).length || (a.id === "fine" && (d.hand || d.grasp))));

  const form = {
    kind: "evaluation",
    sections: [
      { id: "basic", title: L("1. المعلومات الأساسية", "1. Basic Information"), fields: [
        { id: "informant", type: "single", label: L("مصدر المعلومات (حضر التقييم)", "Informant (attended the assessment)"), options: INFORMANT },
        { id: "school", type: "text", label: L("المدرسة / الصف (اختياري)", "School / grade (optional)") },
        { id: "dx", type: "multi", label: L("التشخيص (فارغ = تشخيص ملف الطفل)", "Diagnosis (empty = the diagnosis in the child's file)"), options: OT_DX },
        { id: "dx_custom", type: "text", label: L("صياغة يدوية للتشخيص بالعربي (اختياري)", "Manual diagnosis wording in Arabic (optional)") },
        { id: "dx_custom_en", type: "text", label: L("صياغة يدوية للتشخيص بالإنجليزي (اختياري)", "Manual diagnosis wording in English (optional)"), ltr: true },
        { id: "history", type: "textarea", label: L("التاريخ النمائي والطبي ذو الصلة (اختياري)", "Relevant developmental and medical history (optional)") },
      ] },
      { id: "purpose", title: L("2. الهدف من التقييم", "2. Purpose of Assessment"), fields: [
        { id: "complaint", type: "textarea", label: L("سبب التحويل والشكوى الرئيسية للأهل", "Reason for referral and the parents' main concern") },
        { id: "purpose", type: "multi", label: L("هدف التقييم", "Purpose"), options: PURPOSE },
        { id: "purpose_other", type: "list", label: L("أهداف أخرى للتقييم (سطر لكل هدف)", "Other purposes (one per line)") },
      ] },
      { id: "methods", title: L("3. طرق وأساليب التقييم (اختر فقط ما استُخدم فعلياً)", "3. Assessment Methods (only what was actually used)"), fields: [
        { id: "methods", type: "multi", label: L("الطرق المستخدمة", "Methods used"), options: METHODS },
        { id: "std", type: "multi", label: L("المقاييس المعيارية المستخدمة", "Standardized assessments used"), options: STD, show: (d) => (d.methods || []).includes("std") },
        ...STD.map((o) => ({ id: "std_" + o.v, type: "textarea", label: L(`نتائج ${o.ar.replace(/ \(.*\)$/, "")} (الدرجات وتفسيرها)`, `${o.en.replace(/ \(.*\)$/, "")} results (scores and interpretation)`),
          show: (d) => (d.methods || []).includes("std") && (d.std || []).includes(o.v) })),
        { id: "std_other", type: "list", label: L("مقاييس معيارية أخرى (سطر لكل مقياس: الاسم: النتيجة)", "Other standardized assessments (one per line: name: result)"), show: (d) => (d.methods || []).includes("std") },
        { id: "duration", type: "single", label: L("مدة التقييم", "Duration"), options: DURATION },
      ] },
      { id: "strengths", title: L("4. نقاط القوة", "4. Strengths"), fields: [
        { id: "strengths", type: "list", label: L("نقاط القوة (سطر لكل نقطة — فارغ = تُكتب من البنود المستقلة / المناسبة)", "Strengths (one per line — empty = written from the independent / adequate items)"), suggest: PF.STRENGTHS || [] },
      ] },
      { id: "behavior", title: L("5. النتائج: السلوك والمشاركة أثناء التقييم", "5. Findings: behavior and participation during the assessment"), fields: [
        { id: "obs", type: "multi", label: L("الأداء الملاحظ (يُكتب كجمل كاملة)", "Observed performance (written as full sentences)"), options: OBS, chipLabel: "short" },
        { id: "obs_other", type: "list", label: L("ملاحظات إضافية (سطر لكل ملاحظة)", "Additional observations") },
        { id: "behavior_fa", type: "textarea", label: L("التحليل الوظيفي (اختياري)", "Functional analysis (optional)"), suggest: FA.behavior },
      ] },
      ...AREAS.map((a) => ({ id: a.id, title: L("النتائج: " + a.title.ar, "Findings: " + a.title.en), fields: [
        { id: a.id, type: "matrix", tone: true, label: a.scale === "sens"
          ? L("الأداء الملاحظ: الاستجابة الحسية لكل جهاز (مفرطة / منخفضة / بحث حسي = اكتب ما لاحظته)", "Observed performance: sensory response per system (over / under / seeking = write what you observed)")
          : a.scale === "stat" ? L("الأداء الملاحظ: مناسب / غير مناسب (غير مناسب = اكتب ما لاحظته)", "Observed performance: adequate / impaired (impaired = write what you observed)")
          : L("الأداء الملاحظ: مستقل / بمساعدة / غير قادر (بمساعدة أو غير قادر = اكتب ما لاحظته)", "Observed performance: independent / with help / unable (with help or unable = write what you observed)"),
          rows: a.rows, groups: [{ key: "s", options: SCALE[a.scale] }] },
        ...(a.id === "fine" ? [
          { id: "hand", type: "single", label: L("اليد المسيطرة", "Hand dominance"), options: HAND },
          { id: "grasp", type: "single", label: L("نمط القبضة على القلم", "Pencil grasp pattern"), options: GRASP },
          { id: "grasp_note", type: "text", label: L("وصف نمط القبضة", "Grasp pattern description"), show: (d) => d.grasp === "other" },
        ] : []),
        { id: a.id + "_extra", type: "list", label: L("ملاحظات إضافية على الأداء (اختياري)", "Additional notes on performance (optional)") },
        { id: a.id + "_fa", type: "textarea", label: L("التحليل الوظيفي: أثر الأداء على المشاركة اليومية (فارغ = جملة تلقائية حسب التقييم)", "Functional analysis: effect on daily participation (empty = automatic sentence from the ratings)"), suggest: FA[a.id] || [] },
      ] })),
      { id: "goals", title: L("6. أهداف العلاج الوظيفي", "6. Occupational Therapy Goals"), fields: [
        { id: "goal_domains", type: "multi", label: L("الأهداف العامة (حسب نتائج التقييم)", "General goals (based on the findings)"), options: PF.DOMAINS || [] },
        ...(PF.DOMAINS || []).map((o) => ({ id: "g_" + o.v, type: "list", label: L(`${o.ar}: الأهداف القابلة للقياس (سطر لكل هدف — بدّل X بالرقم)`, `${o.en}: measurable goals (one per line — replace X with the number)`),
          suggest: (PF.STG_BANK || {})[o.v] || [], show: (d) => (d.goal_domains || []).includes(o.v) })),
        { id: "goals_other", type: "list", label: L("أهداف أخرى (سطر لكل هدف)", "Other goals (one per line)") },
      ] },
      { id: "recs", title: L("7. التوصيات", "7. Recommendations"), fields: [
        { id: "sessions", type: "single", label: L("عدد الجلسات أسبوعياً", "Sessions per week"), options: NUMS([1, 2, 3, 4, 5]) },
        { id: "min_months", type: "single", label: L("لفترة لا تقل عن (أشهر)", "For at least (months)"), options: NUMS([3, 6, 9, 12]) },
        { id: "plan_months", type: "single", label: L("مدة الخطة العلاجية الفردية (أشهر)", "Individual treatment plan duration (months)"), options: NUMS([3, 6, 9, 12]) },
        { id: "reassess", type: "single", label: L("إعادة تقييم بعد (أشهر)", "Re-evaluation after (months)"), options: NUMS([3, 6, 9, 12]) },
        { id: "recs", type: "multi", label: L("توصيات عامة", "General recommendations"), options: RECS2, chipLabel: "short" },
        { id: "recs_other", type: "list", label: L("توصيات أخرى (سطر لكل توصية)", "Other recommendations (one per line)") },
        { id: "school_recs", type: "multi", label: L("توصيات البيئة المدرسية", "School recommendations"), options: SCHOOL, chipLabel: "short" },
        { id: "school_other", type: "list", label: L("توصيات مدرسية أخرى (سطر لكل توصية)", "Other school recommendations (one per line)") },
        { id: "home", type: "multi", label: L("البرنامج المنزلي للأسرة (عند الحاجة)", "Home program (when needed)"), options: HOME, chipLabel: "short" },
        { id: "home_other", type: "list", label: L("بنود أخرى للبرنامج المنزلي (سطر لكل بند)", "Other home program items (one per line)") },
      ] },
    ],

    defaults() {
      const d = { methods: ["observation", "parent", "functional"], std: [], duration: "60", obs: [], dx: [], purpose: ["function", "plan"], goal_domains: [],
        sessions: "2", min_months: "6", plan_months: "6", reassess: "6", recs: ["enroll", "parents_attend"], school_recs: [], home: [] };
      AREAS.forEach((a) => { d[a.id] = {}; a.rows.forEach((r) => { d[a.id][r.v] = { s: "na" }; }); });
      return d;
    },

    generate(d, ctx) {
      const lang = ctx.lang, ar = lang === "ar", pc = ctx.pc, p = ctx.patient, G = (s) => gx(s, pc);
      const sep = ar ? "، " : ", ";
      const out = ["# " + (ar ? "تقرير تقييم العلاج الوظيفي" : "Occupational Therapy Evaluation Report")];

      // 1. basic information
      out.push("## " + (ar ? "1. المعلومات الأساسية" : "1. Basic Information"), "::info2");
      const dx = (ar ? d.dx_custom || d.dx_custom_en : d.dx_custom_en || d.dx_custom) || lblMany(OT_DX, d.dx, lang, pc).join(" + ") || (ar ? p.diagnosis || "" : "");
      if (ar) out.push(`الاسم: ${pc.full}`, `الجنسية: ${nationality(p.nationality, "ar")}`, `تاريخ الميلاد: ${dmy(p.dob)}`, `العمر الزمني: ${pc.age}`,
        `تاريخ التقييم: ${dmy(ctx.reportDate)}`, `رقم الملف: ${p.file_no}`, `المركز: ${ctx.centerShort}`);
      else out.push(`Name: ${pc.full}`, `Nationality: ${nationality(p.nationality, "en")}`, `Date of Birth: ${dmy(p.dob)}`, `Chronological Age: ${pc.age}`,
        `Assessment Date: ${dmy(ctx.reportDate)}`, `File No.: ${p.file_no}`, `Center: ${ctx.centerShort}`);
      if (d.informant) out.push(`${ar ? "مصدر المعلومات" : "Informant"}: ${lbl(INFORMANT, d.informant, lang, pc)}`);
      if (String(d.school || "").trim()) out.push(`${ar ? "المدرسة / الصف" : "School / Grade"}: ${d.school}`);
      if (dx) out.push(`${ar ? "التشخيص" : "Diagnosis"}: ${dx}`);
      if (String(d.history || "").trim()) { out.push("", "### " + (ar ? "التاريخ ذو الصلة:" : "Relevant History:")); out.push(...lines(d.history).map(G)); }

      // 2. purpose
      const purp = lblMany(PURPOSE, d.purpose, lang, pc).concat(lines(d.purpose_other).map(G));
      const complaint = lines(d.complaint).map(G);
      if (purp.length || complaint.length) {
        out.push("", "## " + (ar ? "2. الهدف من التقييم" : "2. Purpose of Assessment"));
        out.push(...complaint);
        if (purp.length) {
          out.push(G(ar ? "{أُحيل|أُحيلت} {C} إلى قسم العلاج الوظيفي بهدف:" : "{N} was referred to the occupational therapy department to:"));
          purp.forEach((t) => out.push(`- ${t.replace(/[.،]\s*$/, "")}.`));
        }
      }

      // 3. methods (only those actually used)
      out.push("", "## " + (ar ? "3. طرق وأساليب التقييم" : "3. Assessment Methods"));
      const usedStd = (d.methods || []).includes("std") ? STD.filter((o) => (d.std || []).includes(o.v)) : [];
      const stdOther = (d.methods || []).includes("std") ? lines(d.std_other) : [];
      (d.methods || []).forEach((v) => {
        if (v !== "std") return out.push(`- ${lbl(METHODS, v, lang, pc)}.`);
        const names = usedStd.map((o) => o[lang]).concat(stdOther.map((t) => t.split(/[:：]/)[0].trim()));
        out.push(`- ${lbl(METHODS, "std", lang, pc)}${names.length ? ": " + names.join(sep) : ""}.`);
      });
      const dur = lbl(DURATION, d.duration, lang, pc);
      if (dur) out.push(ar ? `استغرق التقييم ${dur} في غرفة العلاج الوظيفي.` : `The assessment took ${dur} in the occupational therapy room.`);

      // 4. areas assessed
      const done = assessed(d);
      if (done.length) {
        out.push("", "## " + (ar ? "4. المجالات التي تم تقييمها" : "4. Areas Assessed"));
        done.forEach((a) => out.push(`- ${a.title[lang]}`));
      }

      // 5. strengths (written, or the independent / adequate items)
      let str = lines(d.strengths).map(G);
      if (!str.length) AREAS.forEach((a) => {
        const m = d[a.id] || {}; const ok = a.rows.filter((r) => isPos(a, (m[r.v] || {}).s)).map((r) => r[lang]);
        if (ok.length) str.push(`${a.title[lang]}: ${ok.join(sep)}.`);
      });
      if (str.length) { out.push("", "## " + (ar ? "5. نقاط القوة" : "5. Strengths")); str.forEach((t) => out.push(`- ${t}`)); }

      // 6. findings & functional analysis, area by area in the same order
      out.push("", "## " + (ar ? "6. نتائج التقييم والتحليل الوظيفي" : "6. Assessment Findings & Functional Analysis"));
      const stdRes = usedStd.filter((o) => String(d["std_" + o.v] || "").trim()).map((o) => [o[lang], lines(d["std_" + o.v]).map(G).join(" ")]).concat(stdOther.filter((t) => /[:：]/.test(t)).map((t) => [t.split(/[:：]/)[0].trim(), t.split(/[:：]/).slice(1).join(":").trim()]));
      if (stdRes.length) {
        out.push("### " + (ar ? "نتائج التقييمات المعيارية:" : "Standardized Assessment Results:"));
        stdRes.forEach(([n, r]) => out.push(`- **${n}:** ${r}`));
      }
      const item = (r, row) => { const n = String((row && row.note) || "").trim().replace(/[.،]\s*$/, ""); return r[lang] + (n ? (/\)$/.test(r[lang]) ? ` — ${n}` : ` (${n})`) : ""); };
      const OBS_H = ar ? "**الأداء الملاحظ:**" : "**Observed Performance:**", FA_H = ar ? "**التحليل الوظيفي:**" : "**Functional Analysis:**";
      done.forEach((a, i) => {
        out.push(`### 6.${i + 1} ${a.title[lang]}:`);
        const obs = [];
        let neg = false;
        if (a.id === "behavior") {
          lblMany(OBS, d.obs, lang, pc).forEach((t) => obs.push(t));
          lines(d.obs_other).forEach((t) => obs.push(G(t)));
        } else {
          const m = d[a.id] || {};
          const by = (v) => a.rows.filter((r) => (m[r.v] || {}).s === v).map((r) => item(r, m[r.v]));
          const groups = a.scale === "ind"
            ? [[G(ar ? "{مستقل|مستقلة} في" : "Independent in"), by("independent")], [G(ar ? "{يحتاج|تحتاج} إلى مساعدة في" : "Needs help with"), by("assisted")], [G(ar ? "غير {قادر|قادرة} حالياً على" : "Not yet able to"), by("unable")]]
            : a.scale === "stat"
            ? [[ar ? "مناسب" : "Adequate", by("normal")], [ar ? "غير مناسب" : "Impaired", by("abnormal")]]
            : [[ar ? "استجابة نمطية" : "Typical response", by("typical")], [ar ? "استجابة مفرطة" : "Over-responsive", by("hyper")], [ar ? "استجابة منخفضة" : "Under-responsive", by("hypo")], [ar ? "بحث حسي" : "Sensory seeking", by("seeking")]];
          groups.forEach(([head, items]) => { if (items.length) obs.push(`${head}: ${items.join(sep)}.`); });
          neg = a.rows.some((r) => isNeg(a, (m[r.v] || {}).s));
          if (a.id === "fine") {
            if (d.hand) obs.push(`${ar ? "اليد المسيطرة" : "Hand dominance"}: ${lbl(HAND, d.hand, lang, pc)}.`);
            if (d.grasp) obs.push(`${ar ? "نمط القبضة على القلم" : "Pencil grasp"}: ${d.grasp === "other" && d.grasp_note ? d.grasp_note : lbl(GRASP, d.grasp, lang, pc)}.`);
          }
          lines(d[a.id + "_extra"]).forEach((t) => obs.push(G(t)));
        }
        if (obs.length) { out.push(OBS_H); obs.forEach((t) => out.push(`- ${t}`)); }
        let fa = lines(d[a.id + "_fa"]).map(G);
        if (!fa.length && a.id !== "behavior" && rated(a, d)) fa = [G((neg ? FA_AUTO[a.id] : FA_OK)[lang])];
        if (fa.length) { out.push(FA_H); out.push(...fa); }
      });

      // 7. goals
      const goalBlocks = (d.goal_domains || []).map((v) => [lbl(PF.DOMAINS || [], v, lang, pc), lines(d["g_" + v]).map(G)]).filter((x) => x[0]);
      const gOther = lines(d.goals_other).map(G);
      if (goalBlocks.length || gOther.length) {
        out.push("", "## " + (ar ? "7. أهداف العلاج الوظيفي" : "7. Occupational Therapy Goals"));
        goalBlocks.forEach(([dom, gs]) => {
          out.push("### " + G(ar ? `${dom} لدى {C} {ليصل|لتصل} إلى مستوى الكفاية المطلوبة.` : `${dom} so that {N} reaches the required level of competence.`));
          gs.forEach((t) => out.push(`- ${t.replace(/[.،]\s*$/, "")}.`));
        });
        gOther.forEach((t) => out.push(`- ${t}`));
      }

      // 8. recommendations
      out.push("", "## " + (ar ? "8. التوصيات" : "8. Recommendations"));
      const recs = [];
      if ((d.recs || []).includes("enroll")) recs.push(lbl(RECS, "enroll", lang, pc));
      if (d.sessions) recs.push(ar ? `ينصح الأخصائي ب${AR_COUNT[d.sessions] || d.sessions + " جلسات"} علاج وظيفي أسبوعياً${d.min_months ? `، ولفترة لا تقل عن ${d.min_months} شهور` : ""}.` : `The therapist recommends ${EN_COUNT[d.sessions] || d.sessions + " sessions"} of occupational therapy per week${d.min_months ? ` for no less than ${d.min_months} months` : ""}.`);
      if (d.plan_months) recs.push(ar ? `تحضير خطة علاجية فردية لمدة ${d.plan_months} شهور مبنية على نتائج هذا التقييم.` : `Prepare an individualized treatment plan for ${d.plan_months} months based on the findings of this assessment.`);
      (d.recs || []).filter((v) => v !== "enroll").forEach((v) => { const t = lbl(RECS, v, lang, pc); if (t) recs.push(t); });
      if (d.reassess) recs.push(G(ar ? `إعادة التقييم بعد ${d.reassess} شهور لمتابعة التقدم.` : `Re-evaluate after ${d.reassess} months to monitor progress.`));
      lines(d.recs_other).forEach((t) => recs.push(G(t)));
      recs.forEach((t, i) => out.push(`${i + 1}. ${t}`));
      const sch = lblMany(SCHOOL, d.school_recs, lang, pc).concat(lines(d.school_other).map(G));
      if (sch.length) { out.push("### " + (ar ? "توصيات البيئة المدرسية:" : "School Recommendations:")); sch.forEach((t) => out.push(`- ${t}`)); }
      const home = lblMany(HOME, d.home, lang, pc).concat(lines(d.home_other).map(G));
      if (home.length) { out.push("### " + (ar ? "البرنامج المنزلي للأسرة:" : "Home Program:")); home.forEach((t) => out.push(`- ${t}`)); }
      out.push(...endOfReport(ctx));
      return out.join("\n");
    },
  };
  form.diagnosis = (d) => ({ ar: d.dx_custom || lblMany(OT_DX, d.dx, "ar", {}).join(" + "), en: d.dx_custom_en || lblMany(OT_DX, d.dx, "en", {}).join(" + ") });
  window.Forms.evaluation = form;
})();
