// =====================================================================
//  "الخطة التربوية الفردية للعلاج الوظيفي" — template OT_TP (occupational therapy installation only)
//  Same engine as the speech plan (goals editor, follow-up, signatures); OT content and summary.
// =====================================================================
(function () {
  if (!window.FC || window.FC.DEPT.id !== "ot") return;
  const { L, O, gx, lbl, lblMany, lines, dmy, cell, nationality } = window.FC;
  const S = window.FC.S;

  const TOOLS = [
    O("observation", "الملاحظة السريرية المباشرة", "Direct clinical observation"),
    O("interview", "المقابلة مع الأسرة", "Family interview"),
    O("functional", "تقييم الأداء الوظيفي أثناء الأنشطة اليومية واللعب", "Functional performance during daily activities and play"),
    O("case_history", "استمارة تاريخ الحالة", "Case history form"),
    O("sensory", "استبيان المعالجة الحسية", "Sensory processing questionnaire"),
    O("dev_check", "قائمة رصد المهارات النمائية", "Developmental skills checklist"),
    O("fine_test", "اختبار المهارات الحركية الدقيقة (غير مقنن)", "Fine motor skills test (non-standardized)"),
    O("prewriting", "تقييم ما قبل الكتابة والكتابة", "Pre-writing and handwriting assessment"),
    O("routine", "مراجعة الأداء ضمن الروتين اليومي", "Review of performance within daily routines"),
    O("teacher", "مقابلة المعلم / التقرير المدرسي", "Teacher interview / school report"),
    O("records", "مراجعة التقارير والسجلات السابقة", "Review of previous reports and records"),
  ];
  // standardized OT assessments used at the center (names stay in English in both languages)
  const STD = [
    O("sp2", "Sensory Profile 2 (SP-2)", "Sensory Profile 2 (SP-2)"),
    O("vmi", "Beery-Buktenica VMI", "Beery-Buktenica VMI"),
    O("pdms2", "PDMS-2 (Peabody Developmental Motor Scales)", "PDMS-2 (Peabody Developmental Motor Scales)"),
    O("easi", "EASI (Evaluation in Ayres Sensory Integration)", "EASI (Evaluation in Ayres Sensory Integration)"),
    O("sfa", "SFA (School Function Assessment)", "SFA (School Function Assessment)"),
    O("bayley", "Bayley Scales of Infant and Toddler Development", "Bayley Scales of Infant and Toddler Development"),
    O("bot2", "BOT-2 (Bruininks-Oseretsky Test of Motor Proficiency)", "BOT-2 (Bruininks-Oseretsky Test of Motor Proficiency)"),
  ];

  // OT diagnosis suggestions
  const DX = [
    S("تأخر في المهارات الحركية الدقيقة", "Fine motor delay"), S("تأخر في المهارات الحركية الكبرى", "Gross motor delay"),
    S("اضطراب المعالجة الحسية", "Sensory processing disorder"), S("صعوبات في مهارات العناية الذاتية", "Self-care difficulties"),
    S("تأخر نمائي عام", "Global developmental delay"), S("اضطراب التآزر الحركي النمائي (DCD)", "Developmental coordination disorder (DCD)"),
    S("صعوبات في الإدراك البصري الحركي", "Visual-motor perception difficulties"), S("صعوبات في ما قبل الكتابة والكتابة", "Pre-writing and handwriting difficulties"),
    S("ضعف التوتر العضلي", "Low muscle tone"), S("صعوبات وظيفية مرتبطة بطيف التوحد", "Functional difficulties associated with ASD"),
  ];

  // The five areas of the OT summary (each one: a few lines, one per finding)
  const AREAS = [
    { id: "r_selfcare", ar: "مستوى مهارات العناية الذاتية", en: "Self-care skills", sug: [
      S("لا توجد صعوبات وظيفية مُبلّغ عنها من الأسرة في مهارات العناية الذاتية الأساسية بما يتناسب مع العمر الزمني.", "No functional difficulties in basic self-care skills were reported by the family for the chronological age."),
      S("لم تُدرج ضمن أولويات التدخل الحالية، ويُعاد التقييم عند الحاجة.", "Not included in the current intervention priorities; re-assessed when needed."),
      S("{يحتاج|تحتاج} إلى مساعدة جزئية في الأكل باستخدام الملعقة.", "Needs partial help eating with a spoon."),
      S("{يحتاج|تحتاج} إلى مساعدة في خلع الملابس ولبسها.", "Needs help taking off and putting on clothes."),
      S("لا {يستطيع|تستطيع} فك الأزرار وإغلاقها أو استخدام السحّاب بشكل مستقل.", "Cannot unbutton/button or use a zipper independently."),
      S("غير {مستقل|مستقلة} في استخدام الحمّام وغسل اليدين.", "Not independent in toileting and hand washing."),
    ] },
    { id: "r_gross", ar: "مستوى المهارات الحركية الكبرى", en: "Gross motor skills", sug: [
      S("المهارات الحركية الكبرى ضمن الحدود الوظيفية المتوقعة ولا تشكّل أولوية تدخل في هذه المرحلة.", "Gross motor skills are within expected functional limits and are not an intervention priority at this stage."),
      S("{يتحمل|تتحمل} الجلوس على وضعية (كرسي - طاولة) لأقل من (X) دقائق.", "Tolerates sitting (chair - table) for less than (X) minutes."),
      S("ضعف في التوازن أثناء الوقوف على قدم واحدة والمشي على خط.", "Poor balance standing on one foot and walking on a line."),
      S("صعوبة في القفز بالقدمين معاً وصعود الدرج بالتناوب.", "Difficulty jumping with both feet and climbing stairs with alternating feet."),
      S("ضعف في التوتر العضلي يؤثر على وضعية الجلوس والتحمل.", "Low muscle tone affecting sitting posture and endurance."),
      S("اللعب الوظيفي بالكرة ناشئ وقريب من الإتقان.", "Functional ball play is emerging and close to mastery."),
    ] },
    { id: "r_fine", ar: "مستوى مهارات ما قبل الكتابة والمهارات الحركية الدقيقة", en: "Pre-writing and fine motor skills", sug: [
      S("لا {يتتبّع|تتتبّع} الخطوط بالقلم العادي بقبضة ثلاثية بشكل مستقل، {ويحتاج|وتحتاج} قلماً مُعدّلاً.", "Does not trace lines independently with a regular pencil and tripod grasp; needs an adapted pencil."),
      S("الخطوط المائلة والمنحنية غير مكتسبة.", "Diagonal and curved lines are not yet acquired."),
      S("لا {يمتلك|تمتلك} قبضة كماشية ناضجة.", "Does not have a mature pincer grasp."),
      S("اليد المسيطرة غير محددة بعد.", "Hand dominance is not yet established."),
      S("صعوبة في القص بالمقص على خط مستقيم.", "Difficulty cutting along a straight line with scissors."),
      S("ضعف في التآزر الثنائي لليدين أثناء الأنشطة.", "Poor bilateral hand coordination during activities."),
    ] },
    { id: "r_perceptual", ar: "مستوى المهارات الإدراكية", en: "Perceptual and cognitive skills", sug: [
      S("لا {ينسخ|تنسخ} التصاميم المجسّمة بالمكعبات (المسافة والاتجاه والتسلسل غير مدمجة).", "Does not copy 3-D block designs (spacing, direction and sequence not integrated)."),
      S("لا {يستجيب|تستجيب} للأوامر البسيطة (أعطِ - ضع - خذ - أحضر) بشكل مستقل.", "Does not follow simple commands (give - put - take - bring) independently."),
      S("مدى الانتباه ضمن مهمة موجهة أقل من (X) دقائق.", "Attention span within a structured task is less than (X) minutes."),
      S("صعوبة في مطابقة الألوان والأشكال وتصنيفها.", "Difficulty matching and sorting colors and shapes."),
      S("صعوبة في تركيب الألغاز (البزل) المناسبة للعمر.", "Difficulty completing age-appropriate puzzles."),
    ] },
    { id: "r_sensory", ar: "مستوى المعالجة الحسية", en: "Sensory processing", sug: [
      S("احتياج قائم لمدخلات الحس العميق ضمن برنامج التكامل الحسي.", "An ongoing need for proprioceptive input within the sensory integration program."),
      S("احتياج قائم لمدخلات الجهاز الدهليزي (الأرجوحة).", "An ongoing need for vestibular input (swing)."),
      S("ينعكس الاحتياج الحسي وظيفياً على قصر مدة الجلوس والانتباه والمشاركة في اللعب.", "The sensory need is reflected functionally in short sitting, attention and play participation."),
      S("حساسية لمسية مفرطة تجاه بعض القوامات (المعجون، الرمل، الأقمشة).", "Tactile over-responsiveness to some textures (putty, sand, fabrics)."),
      S("حساسية سمعية تجاه الأصوات العالية.", "Auditory sensitivity to loud sounds."),
      S("لا تظهر مؤشرات واضحة على صعوبات في المعالجة الحسية.", "No clear signs of sensory processing difficulties."),
    ] },
  ];

  const STRENGTHS = [
    S("اليد المسيطرة محددة وثابتة.", "Hand dominance is established and stable."),
    S("{يتقبل|تتقبل} الجلوس المنظّم {وينفّذ|وتنفّذ} مهاماً موجهة من المعالج.", "Accepts structured sitting and carries out therapist-directed tasks."),
    S("{يستجيب|تستجيب} للنمذجة والتقليد، واللعب المألوف (الكرة، الليغو) ناشئ {لديه|لديها}.", "Responds to modeling and imitation; familiar play (ball, Lego) is emerging."),
    S("{يستجيب|تستجيب} للتعزيز المادي والمعنوي.", "Responds to tangible and social reinforcement."),
  ];
  const WEAKNESSES = [
    S("مهارات ما قبل الكتابة والقبضة الكماشية (المهارات الحركية الدقيقة).", "Pre-writing skills and pincer grasp (fine motor skills)."),
    S("النسخ المجسّم والاستجابة لتنفيذ الأوامر البسيطة.", "3-D copying and following simple commands."),
    S("مدى الانتباه والتحمّل داخل الجلسة واللعب الوظيفي المستقل.", "Attention span, in-session endurance and independent functional play."),
    S("الاستقلالية في مهارات العناية الذاتية.", "Independence in self-care skills."),
    S("تنظيم الاستجابات الحسية.", "Regulation of sensory responses."),
  ];
  const JUSTIFY_DEFAULT = [
    S("وجود فجوة بين الأداء الحالي والعمر الزمني في المهارات الحركية الدقيقة والإدراكية.", "A gap between current performance and chronological age in fine motor and perceptual skills."),
    S("تشابك الاحتياج الحسي مع ضعف الانتباه والمهارات الحركية يستوجب تدخلاً شاملاً منسّقاً لا منفصلاً.", "The overlap of sensory needs with weak attention and motor skills requires a comprehensive, coordinated intervention."),
    S("تقاطع الأهداف مع النطق والتربية الخاصة وتعديل السلوك يستدعي توحيدها في خطة واحدة قابلة للقياس والمتابعة الدورية.", "Goals shared with speech therapy, special education and behavior therapy call for one measurable plan with periodic follow-up."),
    S("سيتم قياس التقدم بصورة كمية من خلال نسب النجاح في المهام، مع تعديل مستوى الدعم وفقاً لأداء {C} ونتائج المتابعة الدورية.", "Progress will be measured quantitatively through task success rates, adjusting support to the child's performance and periodic follow-up."),
  ];

  // ---------- goals ----------
  // general goal, written in the report as: «تحسين … لدى الطفل ليصل إلى مستوى الكفاية المطلوبة»
  const DOMAINS = [
    O("fine_motor", "تحسين المهارات الحركية الدقيقة", "Improve fine motor skills"),
    O("prewriting", "تحسين مهارات ما قبل الكتابة والكتابة", "Improve pre-writing and handwriting skills"),
    O("gross_motor", "تحسين المهارات الحركية الكبرى", "Improve gross motor skills"),
    O("perceptual", "تحسين المهارات الإدراكية والمعرفية", "Improve perceptual and cognitive skills"),
    O("sensory", "تحسين المهارات الحسية", "Improve sensory processing skills"),
    O("selfcare", "تحسين مهارات العناية الذاتية", "Improve self-care skills"),
    O("attention", "تحسين الانتباه والجلوس والتحمّل", "Improve attention, sitting and endurance"),
    O("play", "تحسين مهارات اللعب الوظيفي", "Improve functional play skills"),
    O("visual_motor", "تحسين التآزر البصري الحركي", "Improve visual-motor integration"),
  ];
  const LTG_SKILLS = {
    fine_motor: [S("القبضة الكماشية", "pincer grasp"), S("القبضة الثلاثية", "tripod grasp"), S("التآزر الثنائي لليدين", "bilateral hand coordination"), S("المعالجة داخل اليد", "in-hand manipulation"),
      S("القص بالمقص", "scissor cutting"), S("نظم الخرز", "bead stringing"), S("بناء الأبراج بالمكعبات", "block tower building"), S("قوة القبضة والأصابع", "grip and finger strength")],
    prewriting: [S("تتبّع الخطوط العمودية والأفقية", "tracing vertical and horizontal lines"), S("تتبّع الخطوط المائلة والمنحنية", "tracing diagonal and curved lines"), S("نسخ الأشكال الأساسية", "copying basic shapes"),
      S("التلوين ضمن الحدود", "coloring within lines"), S("كتابة الحروف والأرقام", "writing letters and numbers"), S("كتابة الاسم", "writing one's name")],
    gross_motor: [S("التوازن", "balance"), S("القفز", "jumping"), S("صعود الدرج ونزوله", "climbing up and down stairs"), S("رمي الكرة والتقاطها", "throwing and catching a ball"),
      S("التآزر الحركي العام", "general motor coordination"), S("التخطيط الحركي", "motor planning"), S("القوة العضلية والتحمل", "muscle strength and endurance")],
    perceptual: [S("الاستجابة للأوامر البسيطة", "following simple commands"), S("نسخ التصاميم بالمكعبات", "copying block designs"), S("المطابقة والتصنيف", "matching and sorting"),
      S("تركيب الألغاز", "completing puzzles"), S("التسلسل", "sequencing"), S("الإدراك المكاني", "spatial perception"), S("التمييز البصري", "visual discrimination")],
    sensory: [S("تحمّل المدخلات اللمسية", "tolerating tactile input"), S("تنظيم الاستجابة للمدخلات الدهليزية", "regulating responses to vestibular input"), S("الاستفادة من مدخلات الحس العميق", "using proprioceptive input"),
      S("التنظيم الذاتي", "self-regulation"), S("تحمّل الأصوات", "tolerating sounds"), S("تقبّل القوامات الغذائية", "accepting food textures")],
    selfcare: [S("الأكل الذاتي بالملعقة والشوكة", "self-feeding with spoon and fork"), S("الشرب من الكوب", "drinking from a cup"), S("خلع الملابس ولبسها", "undressing and dressing"),
      S("فك الأزرار وإغلاقها", "unbuttoning and buttoning"), S("استخدام السحّاب", "using a zipper"), S("لبس الحذاء", "putting on shoes"), S("غسل اليدين", "hand washing"), S("استخدام الحمّام", "toileting")],
    attention: [S("الجلوس على الكرسي أثناء المهمة", "sitting on a chair during a task"), S("الانتباه للمهمة", "attention to task"), S("إنهاء النشاط", "completing an activity"), S("الانتقال بين الأنشطة", "transitioning between activities")],
    play: [S("اللعب الوظيفي بالألعاب المألوفة", "functional play with familiar toys"), S("لعب التركيب", "construction play"), S("اللعب التخيلي", "pretend play"), S("اللعب التبادلي مع الآخرين", "turn-taking play with others")],
    visual_motor: [S("التتبع البصري", "visual tracking"), S("تآزر العين واليد", "eye-hand coordination"), S("نسخ الأشكال", "copying shapes"), S("القص على خط", "cutting along a line")],
  };

  const CRIT_AR = "بنسبة نجاح 90% في بيئة عادية", CRIT_EN = "with 90% success in a typical setting";
  const STG_BANK = {
    fine_motor: [
      S(`أن {يمسك|تمسك} {C} الخرزات الكبيرة بالإبهام والسبابة والوسطى ${CRIT_AR}`, `{N} will hold large beads with the thumb, index and middle fingers ${CRIT_EN}`),
      S(`أن {يمسك|تمسك} {C} الخرزات الصغيرة بالإبهام والسبابة ${CRIT_AR}`, `{N} will hold small beads with the thumb and index finger ${CRIT_EN}`),
      S(`أن {ينظم|تنظم} {C} X خرزات في خيط ${CRIT_AR}`, `{N} will string X beads ${CRIT_EN}`),
      S(`أن {يبني|تبني} {C} برجاً من X مكعبات ${CRIT_AR}`, `{N} will build a tower of X blocks ${CRIT_EN}`),
      S(`أن {يقص|تقص} {C} الورقة بالمقص على خط مستقيم ${CRIT_AR}`, `{N} will cut paper along a straight line with scissors ${CRIT_EN}`),
      S(`أن {يفتح|تفتح} {C} الأغطية والعلب البلاستيكية ويغلقها ${CRIT_AR}`, `{N} will open and close lids and plastic containers ${CRIT_EN}`),
      S(`أن {يلتقط|تلتقط} {C} قطعاً صغيرة بالملقط التدريبي {وينقلها|وتنقلها} إلى وعاء ${CRIT_AR}`, `{N} will pick up small items with training tongs and move them to a container ${CRIT_EN}`),
      S(`أن {يشكّل|تشكّل} {C} المعجونة (لفّ، ضغط، تقطيع) لتقوية عضلات اليد ${CRIT_AR}`, `{N} will shape putty (roll, squeeze, pinch apart) to strengthen hand muscles ${CRIT_EN}`),
      S(`أن {يقص|تقص} {C} على خط منحنٍ أو حول شكل بسيط ${CRIT_AR}`, `{N} will cut along a curved line or around a simple shape ${CRIT_EN}`),
      S(`أن {ينقل|تنقل} {C} قطعة صغيرة من راحة اليد إلى أطراف الأصابع باستخدام يد واحدة ${CRIT_AR}`, `{N} will move a small object from palm to fingertips using one hand ${CRIT_EN}`),
    ],
    prewriting: [
      S(`أن {يتتبّع|تتتبّع} {C} الخطوط (العمودية / الأفقية) مع القبضة الثلاثية باليد المسيطرة ${CRIT_AR}`, `{N} will trace vertical / horizontal lines with a tripod grasp using the dominant hand ${CRIT_EN}`),
      S(`أن {يتتبّع|تتتبّع} {C} الخطوط المائلة مع القبضة الثلاثية باليد المسيطرة ${CRIT_AR}`, `{N} will trace diagonal lines with a tripod grasp using the dominant hand ${CRIT_EN}`),
      S(`أن {يتتبّع|تتتبّع} {C} الخطوط المنحنية مع القبضة الثلاثية باليد المسيطرة ${CRIT_AR}`, `{N} will trace curved lines with a tripod grasp using the dominant hand ${CRIT_EN}`),
      S(`أن {ينسخ|تنسخ} {C} الأشكال (دائرة، مربع، مثلث) ${CRIT_AR}`, `{N} will copy shapes (circle, square, triangle) ${CRIT_EN}`),
      S(`أن {يلوّن|تلوّن} {C} ضمن حدود الشكل ${CRIT_AR}`, `{N} will color within the shape's lines ${CRIT_EN}`),
      S(`أن {يمسك|تمسك} {C} القلم بقبضة ثلاثية باليد المسيطرة أثناء الرسم ${CRIT_AR}`, `{N} will hold the pencil with a tripod grasp in the dominant hand while drawing ${CRIT_EN}`),
      S(`أن {ينسخ|تنسخ} {C} الأشكال المعقدة (المربع، المثلث، علامة X) ${CRIT_AR}`, `{N} will copy complex shapes (square, triangle, X) ${CRIT_EN}`),
      S(`أن {يكتب|تكتب} {C} {اسمه|اسمها} الأول بشكل مقروء ${CRIT_AR}`, `{N} will write {his|her} first name legibly ${CRIT_EN}`),
      S(`أن {يكتب|تكتب} {C} الحروف ضمن السطر بحجم ومسافات مناسبة ${CRIT_AR}`, `{N} will write letters on the line with appropriate size and spacing ${CRIT_EN}`),
      S(`أن {يثبّت|تثبّت} {C} الورقة باليد المساعدة أثناء الكتابة ${CRIT_AR}`, `{N} will stabilize the paper with the assisting hand while writing ${CRIT_EN}`),
    ],
    gross_motor: [
      S(`أن {يقف|تقف} {C} على قدم واحدة لمدة X ثوانٍ ${CRIT_AR}`, `{N} will stand on one foot for X seconds ${CRIT_EN}`),
      S(`أن {يقفز|تقفز} {C} بالقدمين معاً للأمام ${CRIT_AR}`, `{N} will jump forward with both feet ${CRIT_EN}`),
      S(`أن {يصعد|تصعد} {C} الدرج بالتناوب بين القدمين ${CRIT_AR}`, `{N} will climb stairs with alternating feet ${CRIT_EN}`),
      S(`أن {يلتقط|تلتقط} {C} الكرة من مسافة مترين ${CRIT_AR}`, `{N} will catch a ball from two meters ${CRIT_EN}`),
      S(`أن {يمشي|تمشي} {C} على خط مستقيم أو عارضة توازن لمسافة مترين ${CRIT_AR}`, `{N} will walk on a straight line or balance beam for two meters ${CRIT_EN}`),
      S(`أن {يحجل|تحجل} {C} على قدم واحدة X مرات ${CRIT_AR}`, `{N} will hop on one foot X times ${CRIT_EN}`),
      S(`أن {يركل|تركل} {C} كرة ثابتة نحو هدف ${CRIT_AR}`, `{N} will kick a stationary ball toward a target ${CRIT_EN}`),
      S(`أن {ينفّذ|تنفّذ} {C} مسار عوائق من X خطوات بالتسلسل ${CRIT_AR}`, `{N} will complete an X-step obstacle course in sequence ${CRIT_EN}`),
      S(`أن {يحافظ|تحافظ} {C} على وضعية الجلوس المستقيم دون دعم لمدة X دقائق ${CRIT_AR}`, `{N} will maintain an upright sitting posture without support for X minutes ${CRIT_EN}`),
    ],
    perceptual: [
      S(`أن {يستجيب|تستجيب} {C} للأمر (أعطِ / ضع / خذ / أحضر) بشكل مستقل ${CRIT_AR}`, `{N} will follow the command (give / put / take / bring) independently ${CRIT_EN}`),
      S(`أن {ينسخ|تنسخ} {C} تصميماً من X مكعبات ${CRIT_AR}`, `{N} will copy a design of X blocks ${CRIT_EN}`),
      S(`أن {يطابق|تطابق} {C} الألوان والأشكال ${CRIT_AR}`, `{N} will match colors and shapes ${CRIT_EN}`),
      S(`أن {يركّب|تركّب} {C} لغزاً من X قطع ${CRIT_AR}`, `{N} will complete an X-piece puzzle ${CRIT_EN}`),
      S(`أن {يميّز|تميّز} {C} الشكل المختلف من بين مجموعة أشكال ${CRIT_AR}`, `{N} will identify the different shape in a group of shapes ${CRIT_EN}`),
      S(`أن {يكمل|تكمل} {C} نمطاً بسيطاً (لون / شكل) من X عناصر ${CRIT_AR}`, `{N} will complete a simple pattern (color / shape) of X items ${CRIT_EN}`),
      S(`أن {يرتّب|ترتّب} {C} X بطاقات تسلسلية لقصة أو نشاط يومي ${CRIT_AR}`, `{N} will arrange X sequence cards of a story or daily activity ${CRIT_EN}`),
      S(`أن {يجد|تجد} {C} صورة مخفية ضمن خلفية مزدحمة ${CRIT_AR}`, `{N} will find a hidden picture within a busy background ${CRIT_EN}`),
    ],
    sensory: [
      S(`أن {يلعب|تلعب} {C} بشكل وظيفي بالمعجونة لاستقبال مدخلات الحس العميق ${CRIT_AR}`, `{N} will play functionally with putty to receive proprioceptive input ${CRIT_EN}`),
      S(`أن {يلعب|تلعب} {C} بشكل وظيفي على الأرجوحة لاستقبال المدخلات الدهليزية ${CRIT_AR}`, `{N} will play functionally on the swing to receive vestibular input ${CRIT_EN}`),
      S(`أن {يتقبّل|تتقبّل} {C} لمس قوامات مختلفة (رمل، معجون، أقمشة) لمدة X دقائق ${CRIT_AR}`, `{N} will tolerate touching different textures (sand, putty, fabrics) for X minutes ${CRIT_EN}`),
      S(`أن {يستخدم|تستخدم} {C} استراتيجية تهدئة عند الانزعاج ${CRIT_AR}`, `{N} will use a calming strategy when upset ${CRIT_EN}`),
      S(`أن {يشارك|تشارك} {C} في نشاط حسي لمسي (رمل، أرز، ماء) دون انسحاب لمدة X دقائق ${CRIT_AR}`, `{N} will take part in a tactile activity (sand, rice, water) without withdrawing for X minutes ${CRIT_EN}`),
      S(`أن {يتحمّل|تتحمّل} {C} الأنشطة الدهليزية المتدرجة (أرجحة، دوران خفيف) دون انزعاج ${CRIT_AR}`, `{N} will tolerate graded vestibular activities (swinging, gentle spinning) without distress ${CRIT_EN}`),
      S(`أن {يطلب|تطلب} {C} استراحة أو نشاطاً حسياً منظِّماً عند الحاجة ${CRIT_AR}`, `{N} will request a break or a regulating sensory activity when needed ${CRIT_EN}`),
      S(`أن {يتقبّل|تتقبّل} {C} تنظيف الأسنان أو قص الشعر مع استخدام استراتيجيات التهيئة الحسية ${CRIT_AR}`, `{N} will accept tooth brushing or a haircut using sensory preparation strategies ${CRIT_EN}`),
    ],
    selfcare: [
      S(`أن {يأكل|تأكل} {C} بالملعقة دون انسكاب ${CRIT_AR}`, `{N} will eat with a spoon without spilling ${CRIT_EN}`),
      S(`أن {يخلع|تخلع} {C} القميص أو البنطال بشكل مستقل ${CRIT_AR}`, `{N} will take off a shirt or trousers independently ${CRIT_EN}`),
      S(`أن {يفك|تفك} {C} الأزرار الكبيرة {ويغلقها|وتغلقها} ${CRIT_AR}`, `{N} will unbutton and button large buttons ${CRIT_EN}`),
      S(`أن {يغسل|تغسل} {C} يديه بالتسلسل الصحيح ${CRIT_AR}`.replace("يديه", "{يديه|يديها}"), `{N} will wash {his|her} hands in the correct sequence ${CRIT_EN}`),
      S(`أن {يلبس|تلبس} {C} القميص ذا الفتحة الأمامية بشكل مستقل ${CRIT_AR}`, `{N} will put on a front-opening shirt independently ${CRIT_EN}`),
      S(`أن {يلبس|تلبس} {C} الحذاء ذا اللاصق بالقدم الصحيحة ${CRIT_AR}`, `{N} will put on Velcro shoes on the correct feet ${CRIT_EN}`),
      S(`أن {يفتح|تفتح} {C} علبة الطعام وكيس الوجبة بشكل مستقل ${CRIT_AR}`, `{N} will open a lunch box and snack bag independently ${CRIT_EN}`),
      S(`أن {ينفّذ|تنفّذ} {C} خطوات استخدام الحمّام بالتسلسل مع دعم بصري ${CRIT_AR}`, `{N} will follow the toileting steps in sequence with visual support ${CRIT_EN}`),
      S(`أن {ينظّف|تنظّف} {C} {أسنانه|أسنانها} لمدة دقيقتين مع توجيه لفظي ${CRIT_AR}`, `{N} will brush {his|her} teeth for two minutes with verbal prompting ${CRIT_EN}`),
    ],
    attention: [
      S(`أن {يجلس|تجلس} {C} لمدة X دقائق أثناء المهمة ${CRIT_AR}`, `{N} will sit for X minutes during a task ${CRIT_EN}`),
      S(`أن {ينهي|تنهي} {C} نشاطين متتاليين دون مقاطعة ${CRIT_AR}`, `{N} will complete two consecutive activities without interruption ${CRIT_EN}`),
      S(`أن {ينتقل|تنتقل} {C} بين نشاطين باستخدام جدول بصري دون اعتراض ${CRIT_AR}`, `{N} will transition between two activities using a visual schedule without protest ${CRIT_EN}`),
      S(`أن {ينتظر|تنتظر} {C} {دوره|دورها} لمدة X ثوانٍ أثناء النشاط ${CRIT_AR}`, `{N} will wait for {his|her} turn for X seconds during an activity ${CRIT_EN}`),
      S(`أن {يحافظ|تحافظ} {C} على الانتباه لمهمة طاولة لمدة X دقائق ${CRIT_AR}`, `{N} will sustain attention to a table task for X minutes ${CRIT_EN}`),
    ],
    play: [
      S(`أن {يلعب|تلعب} {C} بشكل وظيفي مع لعبة مألوفة (كرة / ليغو) ${CRIT_AR}`, `{N} will play functionally with a familiar toy (ball / Lego) ${CRIT_EN}`),
      S(`أن {يتبادل|تتبادل} {C} الأدوار في اللعب مع الآخرين لـ 3 أدوار ${CRIT_AR}`, `{N} will take turns in play with others for 3 turns ${CRIT_EN}`),
      S(`أن {يلعب|تلعب} {C} لعباً تخيلياً بسيطاً (إطعام الدمية، قيادة السيارة) ${CRIT_AR}`, `{N} will engage in simple pretend play (feeding a doll, driving a car) ${CRIT_EN}`),
      S(`أن {يبني|تبني} {C} تركيباً بالمكعبات وفق نموذج ${CRIT_AR}`, `{N} will build a block construction from a model ${CRIT_EN}`),
      S(`أن {يشارك|تشارك} {C} في لعبة جماعية بسيطة مع قرين ${CRIT_AR}`, `{N} will join a simple group game with a peer ${CRIT_EN}`),
    ],
    visual_motor: [
      S(`أن {يتتبّع|تتتبّع} {C} بعينيه هدفاً متحركاً أفقياً وعمودياً ${CRIT_AR}`.replace("بعينيه", "{بعينيه|بعينيها}"), `{N} will visually track a moving target horizontally and vertically ${CRIT_EN}`),
      S(`أن {يضع|تضع} {C} الدبابيس في اللوح ${CRIT_AR}`, `{N} will place pegs in the pegboard ${CRIT_EN}`),
      S(`أن {يرمي|ترمي} {C} كيس الحبوب نحو هدف من مسافة مترين ${CRIT_AR}`, `{N} will throw a beanbag at a target from two meters ${CRIT_EN}`),
      S(`أن {يصل|تصل} {C} النقاط لتكوين شكل بسيط ${CRIT_AR}`, `{N} will connect dots to form a simple shape ${CRIT_EN}`),
      S(`أن {يضرب|تضرب} {C} بالونة متحركة {بيده|بيدها} ${CRIT_AR}`, `{N} will hit a moving balloon with {his|her} hand ${CRIT_EN}`),
    ],
  };

  const MATERIALS = [
    O("pencil", "قلم معدّل", "Adapted pencil"), O("paper", "قلم وورقة / أوراق عمل", "Pencil and paper / worksheets"), O("beads_l", "الخرز والخيط كبير الحجم", "Large beads and string"),
    O("beads_s", "الخرز والخيط صغير الحجم", "Small beads and string"), O("wedges", "الأسافين واللوح الإسفنجي", "Wedges and foam board"), O("pegs", "الدبابيس واللوح البلاستيكي", "Pegs and plastic board"),
    O("putty", "المعجونة (السلايم)", "Putty (slime)"), O("balls", "سلة كرات", "Ball basket"), O("lego", "مكعبات (ليغو)", "Blocks (Lego)"), O("swing", "أرجوحة", "Swing"),
    O("sticks", "عيدان الخشب", "Wooden sticks"), O("scissors", "مقص تدريبي", "Training scissors"), O("puzzles", "ألغاز (بزل)", "Puzzles"), O("toys", "الألعاب", "Toys"),
    O("selfcare", "أدوات العناية الذاتية (أزرار، سحّاب، ملعقة)", "Self-care tools (buttons, zipper, spoon)"), O("sensory", "أدوات حسية (فرش، كرات مطاطية، أثقال)", "Sensory tools (brushes, rubber balls, weights)"),
  ];
  const STRATEGIES = [
    O("physical", "مساعدة جسدية", "Physical assistance"), O("modeling", "نمذجة", "Modeling"), O("repetition", "تكرار", "Repetition"),
    O("verbal", "توجيه لفظي", "Verbal prompting"), O("gestural", "توجيه إيمائي", "Gestural prompting"), O("visual", "تلقين بصري", "Visual cues"),
    O("fading", "التلاشي التدريجي للمساعدة", "Prompt fading"), O("grading", "التدرج في الصعوبة", "Grading difficulty"), O("chaining", "التسلسل (الأمامي / العكسي)", "Forward / backward chaining"),
    O("sensory_diet", "برنامج التكامل الحسي", "Sensory integration program"), O("play", "التعلم أثناء اللعب", "Play-based learning"),
  ];
  const REINF = [O("tangible", "مادي", "Tangible"), O("social", "معنوي", "Social"), O("token", "رمزي", "Token")];
  const EVAL = [
    O("not_started", "لم يتم البدء في الهدف", "Not started"), O("training", "قيد التدريب", "In progress"),
    O("partial", "تم إنجاز جزء من الهدف", "Partially achieved"), O("achieved", "أُنجز الهدف", "Achieved"),
  ];
  const evalText = (g, lang) => {
    if (g.eval === "partial" && g.pct) return lang === "ar" ? `تم انجاز ${g.pct}% من الهدف.` : `${g.pct}% of the goal achieved.`;
    const o = EVAL.find((e) => e.v === g.eval); return o ? o[lang] : "";
  };

  // chosen options + anything read from an uploaded Word plan that matched no option (kept as written)
  const withTxt = (labels, txt) => labels.concat(String(txt || "").trim() ? [String(txt).trim()] : []).join(" / ");
  const NUMS = (arr) => arr.map((n) => O(String(n), String(n), String(n)));

  // Critical care and contingency plan — occupational therapy (fixed text, not editable)
  const CC_TEXT = {
    ar: [
      "**استمرارية الخدمة والبدائل المتاحة:** في حال تعذّر تقديم الجلسات كما هو مخطط لها (مرض {الطفل|الطفلة} أو غيابه، غياب الأخصائي أو إجازته، إغلاق المركز، أو أي ظرف طارئ)، يوفّر المركز حسب الحاجة والإمكانية: جلسات تعويضية خلال فترة الخطة، أو أخصائي علاج وظيفي بديل مؤهل يراجع هذه الخطة قبل الجلسة، أو برنامجاً منزلياً مكتوباً وإرشاداً عن بُعد للأسرة، مع توثيق أي جلسة فائتة وسببها.",
      "**الطوارئ الطبية أثناء الجلسة:** عند حدوث أي حالة طارئة (اختناق أو صعوبة في التنفس، نوبة تشنج، رد فعل تحسسي، سقوط أو إصابة جسدية، دوخة أو غثيان أو شحوب بعد الأنشطة الحركية والدهليزية، أو تدهور صحي مفاجئ) تُوقف الجلسة فوراً، ويقدّم الكادر المدرّب الإسعافات الأولية، ويُستدعى الطاقم الطبي في المركز، ويُطلب الإسعاف (998) عند الحاجة، ويُبلَّغ ولي الأمر فوراً، وتُوثَّق الحادثة في نموذج رسمي.",
      "**سلامة المعدات والأنشطة الحركية:** تُفحص الأرجوحات والمعدات المعلّقة والأدوات الحركية قبل كل استخدام، وتُستخدم الفرشات الواقية، ولا يُترك {الطفل|الطفلة} دون إشراف مباشر على أي جهاز مرتفع أو متحرك، ويُراعى أي تعليمات طبية تخص الحركة أو الأوضاع أو المفاصل.",
      "**السلامة الحسية والتنظيم:** تُقدَّم المدخلات الحسية (الدهليزية، الحس العميق، اللمسية) بشكل متدرج وضمن حدود التحمل، ويُراقب الأخصائي علامات الإثارة الزائدة أو عدم الارتياح (بكاء، شحوب، تعرّق، تغيّر في التنفس) ويوقف النشاط فوراً عند ظهورها، ولا تُستخدم الأنشطة الدهليزية المكثفة مع وجود تاريخ نوبات تشنج دون موافقة طبية.",
      "**القطع الصغيرة والمواد:** تُستخدم الخرز والدبابيس والقطع الصغيرة تحت إشراف مباشر ومستمر لمنع خطر الابتلاع أو الاختناق، وتُراعى أي حساسية مسجلة في الملف تجاه المواد (المعجون، السلايم، المطاط/اللاتكس، الأطعمة المستخدمة في الأنشطة)، ولا يُقدَّم أي طعام دون موافقة ولي الأمر.",
      "**الأزمات السلوكية:** عند ظهور سلوك قد يعرّض {الطفل|الطفلة} أو غيره للخطر، تُطبَّق إجراءات التهدئة والتعامل الآمن المعتمدة في المركز، وتُوقف المهام مؤقتاً حتى استقرار الحالة، ويُبلَّغ ولي الأمر، وتُناقَش الحاجة إلى تعديل الخطة أو إشراك أخصائي تعديل السلوك.",
      "**عدم الاستجابة أو التراجع:** إذا لم يظهر تقدم ملموس خلال فترتي مراجعة متتاليتين، أو ظهر تراجع في المهارات الحركية أو الوظيفية، تُراجَع الأهداف والاستراتيجيات وكثافة الخدمة، ويُنظر في إجراء تقييم إضافي أو التحويل إلى تخصص آخر (علاج طبيعي، طبيب أعصاب أو عظام) بالتنسيق مع ولي الأمر.",
      "**التواصل في الحالات الطارئة:** يتواصل المركز مع ولي الأمر عبر بيانات الاتصال المسجلة في ملف {الطفل|الطفلة}، ويلتزم ولي الأمر بتحديث بياناته وإبلاغ المركز بأي تغيّر في الحالة الصحية أو الأدوية أو أي إصابة حديثة.",
    ],
    en: [
      "**Continuity of service and available alternatives:** if sessions cannot be delivered as planned (the child's illness or absence, the therapist's absence or leave, center closure, or any emergency), the center provides as needed and feasible: make-up sessions within the plan period, a qualified substitute occupational therapist who reviews this plan before the session, or a written home program with remote guidance for the family; any missed session and its reason are documented.",
      "**Medical emergencies during a session:** in any emergency (choking or breathing difficulty, seizure, allergic reaction, a fall or physical injury, dizziness, nausea or pallor after motor and vestibular activities, or sudden deterioration) the session is stopped immediately, trained staff provide first aid, the center's medical staff are called, an ambulance (998) is requested when needed, the guardian is informed immediately, and the incident is documented in an official form.",
      "**Equipment and motor-activity safety:** swings, suspended equipment and motor tools are checked before every use, protective mats are used, the child is never left without direct supervision on raised or moving equipment, and any medical instruction about movement, positioning or joints is followed.",
      "**Sensory safety and regulation:** sensory input (vestibular, proprioceptive, tactile) is graded and kept within the child's tolerance; the therapist watches for signs of over-arousal or discomfort (crying, pallor, sweating, change in breathing) and stops the activity immediately; intensive vestibular activities are not used with a history of seizures without medical approval.",
      "**Small objects and materials:** beads, pegs and small pieces are used under direct, continuous supervision to prevent swallowing or choking; any allergy recorded in the file to materials (putty, slime, rubber/latex, foods used in activities) is respected, and no food is given without the guardian's consent.",
      "**Behavioral crises:** if a behavior may put the child or others at risk, the center's approved de-escalation and safe-handling procedures are applied, tasks are paused until the child is settled, the guardian is informed, and the need to adjust the plan or involve a behavior specialist is discussed.",
      "**No response or regression:** if no meaningful progress is seen over two consecutive review periods, or motor or functional skills regress, the goals, strategies and service intensity are reviewed, and further assessment or referral to another specialty (physiotherapy, neurology or orthopedics) is considered in coordination with the guardian.",
      "**Communication in emergencies:** the center contacts the guardian using the contact details recorded in the child's file; the guardian keeps these details up to date and informs the center of any change in health status, medication or any recent injury.",
    ],
  };

  const form = {
    kind: "plan",
    DOMAINS, LTG_SKILLS, STG_BANK, MATERIALS, STRATEGIES, REINF, EVAL, CRIT_AR, CRIT_EN, evalText, TOOLS, STD, ORG: [], AREAS, STRENGTHS,
    sections: [
      { id: "head", title: L("بيانات الخطة", "Plan details"), fields: [
        { id: "ot_dx", type: "text", label: L("تشخيص العلاج الوظيفي", "Occupational therapy diagnosis"), suggest: DX, replace: true },
        { id: "speech_dx", type: "text", label: L("تشخيص النطق واللغة (فارغ = لا يوجد)", "Speech and language diagnosis (empty = none)"), placeholder: "لا يوجد" },
        { id: "frequency", type: "single", label: L("عدد الجلسات الأسبوعية", "Sessions per week"), options: NUMS([1, 2, 3, 4, 5]) },
        { id: "duration", type: "single", label: L("مدة الجلسة (دقيقة)", "Session length (minutes)"), options: NUMS([30, 45, 60]) },
        { id: "months", type: "single", label: L("مدة الخطة (أشهر)", "Plan duration (months)"), options: NUMS([3, 4, 6, 9, 12]) },
        { id: "participants", type: "text", label: L("المشاركون في إعداد الخطة (يُضاف اسمك تلقائياً إذا تُرك فارغاً)", "Plan participants (your name is added if left empty)") },
      ] },
      { id: "summary", title: L("ملخص تقييم الحالة", "Case assessment summary"), fields: [
        { id: "tools", type: "multi", label: L("طريقة التقييم (أدوات التقييم المستخدمة)", "How the assessment was done (tools used)"), options: TOOLS },
        { id: "standardized", type: "text", label: L("المقاييس المقننة المستخدمة (فارغ = لا يوجد)", "Standardized tests used (empty = none)"), placeholder: "لا يوجد", suggest: STD.map((o) => ({ ar: o.ar.replace(/ \(.*\)$/, ""), en: o.en.replace(/ \(.*\)$/, "") })) },
        ...AREAS.map((a, i) => ({ id: a.id, type: "list", label: L(`${i + 1}- ${a.ar} (سطر لكل ملاحظة — فارغ = لم يُقيّم)`, `${i + 1}- ${a.en} (one finding per line — empty = not assessed)`), suggest: a.sug })),
        { id: "strengths", type: "list", label: L("نقاط القوة (سطر لكل نقطة)", "Strengths (one per line)"), suggest: STRENGTHS },
        { id: "weaknesses", type: "list", label: L("نقاط الضعف — المجالات المستهدفة بالتدخل (سطر لكل نقطة)", "Weaknesses — areas targeted by intervention (one per line)"), suggest: WEAKNESSES },
        { id: "justification", type: "list", label: L("مبررات الخطة التربوية الفردية الشاملة (سطر لكل مبرر)", "Rationale for the IEP (one per line)"), suggest: JUSTIFY_DEFAULT },
      ] },
      { id: "goals", title: L("الأهداف", "Goals"), fields: [{ id: "blocks", type: "goals" }] },
      { id: "followup", title: L("المتابعة والاعتماد", "Follow-up and approval"), fields: [
        { id: "review", type: "single", label: L("المراجعة الدورية لنسب الإنجاز", "Periodic review of achievement"), options: [O("monthly", "شهرية", "monthly"), O("quarterly", "ربعية", "quarterly")] },
        { id: "mastery_sessions", type: "single", label: L("يُعدّ الهدف متحققاً عند بلوغ المعيار في (جلسات متتالية)", "A goal is achieved when the criterion is met in (consecutive sessions)"), options: NUMS([2, 3]) },
        { id: "guardian", type: "text", label: L("ولي الأمر / الوصي (الاسم وصلة القرابة) — اختياري", "Parent / guardian (name and relationship) — optional") },
      ] },
    ],

    // lang: the document's language, so the default texts start in that language
    defaults(pc, lang) {
      const en = lang === "en";
      return {
        speech_dx: "", ot_dx: "", frequency: "2", duration: "30", months: "6", tools: ["observation", "interview", "functional"], standardized: "",
        justification: JUSTIFY_DEFAULT.map((j) => gx(en ? j.en : j.ar, pc)).join("\n"),
        blocks: [], review: "quarterly", mastery_sessions: "2",
      };
    },

    generate(d, ctx) {
      const lang = ctx.lang, ar = lang === "ar", pc = ctx.pc, p = ctx.patient, G = (s) => gx(s, pc);
      const out = ["# " + (ar ? "الخطة التربوية الفردية للعلاج الوظيفي" : "Individualized Occupational Therapy Plan"), "::info4"];
      const team = d.participants || ctx.therapistName || "";
      const isNone = (v) => !String(v || "").trim() || /^(لا يوجد|لا|none|n\/a|-)$/i.test(String(v).trim());
      const months = d.months || "6";
      if (ar) out.push(
        `الاسم: ${pc.full}`, `تاريخ بدء الخطة: ${dmy(ctx.startDate)}`,
        `تاريخ الميلاد: ${dmy(p.dob)}`, `المركز: ${ctx.centerShort}`,
        `العمر الزمني: ${pc.age}`, `المشاركون في إعداد الخطة: ${team}`,
        `تشخيص النطق واللغة: ${isNone(d.speech_dx) ? "لا يوجد" : d.speech_dx}`, `تشخيص العلاج الوظيفي: ${isNone(d.ot_dx) ? "لا يوجد" : d.ot_dx}`,
        `الجنسية: ${nationality(p.nationality, "ar")}`, `رقم الملف: ${p.file_no}`,
        `تاريخ انتهاء الخطة: ${dmy(ctx.endDate)}`, `تاريخ إعادة التقييم: ${dmy(ctx.endDate)}`,
        `عدد الجلسات الأسبوعية: ${d.frequency || ""}`, `مدة الجلسة: ${d.duration ? d.duration + " دقيقة" : ""}`,
        `الخدمة / التخصص: العلاج الوظيفي`, `مدة الخطة: (${months}) أشهر`, ...window.FC.langLine(p, "ar"));
      else out.push(
        `Name: ${pc.full}`, `Plan start date: ${dmy(ctx.startDate)}`,
        `Date of birth: ${dmy(p.dob)}`, `Center: ${ctx.centerShort}`,
        `Chronological age: ${pc.age}`, `Prepared by: ${team}`,
        `Speech & language diagnosis: ${isNone(d.speech_dx) ? "None" : d.speech_dx}`, `OT diagnosis: ${isNone(d.ot_dx) ? "None" : d.ot_dx}`,
        `Nationality: ${nationality(p.nationality, "en")}`, `File no.: ${p.file_no}`,
        `Plan end date: ${dmy(ctx.endDate)}`, `Re-evaluation date: ${dmy(ctx.endDate)}`,
        `Sessions per week: ${d.frequency || ""}`, `Session length: ${d.duration ? d.duration + " minutes" : ""}`,
        `Service: Occupational Therapy`, `Plan duration: (${months}) months`, ...window.FC.langLine(p, "en"));

      // Summary: referral sentence, how the assessment was done, then each assessed area
      out.push("", "## " + (ar ? "ملخص تقييم الحالة:" : "Case Assessment Summary:"));
      const assessed = AREAS.filter((a) => lines(d[a.id]).length);
      const areaList = assessed.map((a) => a[lang].replace(/^مستوى /, ""));
      const tools = lblMany(TOOLS, d.tools, lang, pc);
      out.push(G(ar
        ? `{أُحيل|أُحيلت} {C} إلى قسم العلاج الوظيفي بهدف تقييم ${areaList.length ? window.FC.joinList(areaList, "ar") : "المهارات الوظيفية"}.${tools.length ? ` وقد تم إجراء التقييم من خلال ${window.FC.joinList(tools, "ar")}.` : ""} وفيما يلي وصف لمستوى الأداء الحالي في كل مجال من المجالات التي تم تقييمها:`
        : `{N} was referred to the Occupational Therapy Department to assess ${areaList.length ? window.FC.joinList(areaList.map((x) => x.toLowerCase()), "en") : "functional skills"}.${tools.length ? ` The assessment was carried out through ${window.FC.joinList(tools.map((x) => x.charAt(0).toLowerCase() + x.slice(1)), "en")}.` : ""} The current level of performance in each assessed area is described below:`));
      if (!isNone(d.standardized)) out.push((ar ? "المقاييس المقننة المستخدمة: " : "Standardized measures used: ") + d.standardized);
      assessed.forEach((a, i) => {
        out.push("### " + `${i + 1}- ${a[lang]}:`);
        lines(d[a.id]).map(G).forEach((t) => out.push(`- ${t}`));
      });
      const listSec = (title, val) => { const ls = lines(val).map(G); if (!ls.length) return; out.push("### " + title); ls.forEach((t) => out.push(`- ${t}`)); };
      listSec(ar ? "نقاط القوة:" : "Strengths:", d.strengths);
      listSec(ar ? "نقاط الضعف (المجالات المستهدفة بالتدخل):" : "Weaknesses (areas targeted by intervention):", d.weaknesses);
      listSec(ar ? "مبررات الخطة التربوية الفردية الشاملة:" : "Rationale for the individualized plan:", d.justification);

      // Goals: «الهدف العام: تحسين … لدى الطفل ليصل إلى مستوى الكفاية المطلوبة.»
      let lastGeneral = null, ltgNo = 0;
      const blocks = d.blocks || [];
      const genText = (b) => {
        if (b.general_text) return b.general_text;
        const t = lbl(DOMAINS, b.general, lang, pc); if (!t) return "";
        return G(ar ? `${t} لدى {C} {ليصل|لتصل} إلى مستوى الكفاية المطلوبة.` : `${t} to reach the required level of competence.`);
      };
      blocks.forEach((b) => {
        const gen = genText(b);
        if (gen && gen !== lastGeneral) { out.push("", `## ${ar ? "الهدف العام" : "General goal"}: ${gen}`); lastGeneral = gen; ltgNo = 0; }
        const many = blocks.filter((x) => x.general === b.general && (x.general_text || "") === (b.general_text || "")).length > 1;
        const ltg = G((b.ltg && (b.ltg[lang] || b.ltg[ar ? "en" : "ar"])) || "");
        if (ltg) { ltgNo++; out.push(`**${ar ? "الهدف طويل المدى" : "Long-term goal"}${many ? ` (${ltgNo})` : ""}: ${ltg}**`); }
        const stgs = (b.stgs || []).filter((s) => (s[lang] || s.ar || s.en || "").trim());
        if (!stgs.length) return;
        out.push(ar ? "| الأهداف قصيرة المدى | المواد والأدوات اللازمة | الاستراتيجيات التدريبية | تاريخ البدء | تاريخ الانتهاء | التعزيز | التقييم |"
          : "| Short-term goal | Materials | Strategies | Start date | End date | Reinforcement | Evaluation |");
        stgs.forEach((s) => {
          out.push(`| ${cell(G(s[lang] || s[ar ? "en" : "ar"]))} | ${cell(withTxt(lblMany(MATERIALS, s.materials, lang, pc), s.materials_txt))} | ${cell(withTxt(lblMany(STRATEGIES, s.strategies, lang, pc), s.strategies_txt))} | ${dmy(s.start || ctx.startDate)} | ${dmy(s.end || ctx.endDate)} | ${cell(withTxt(lblMany(REINF, s.reinf, lang, pc), s.reinf_txt))} | ${cell(evalText(s, lang))} |`);
        });
      });

      // Follow-up
      out.push("", "## " + (ar ? "خطة المتابعة وإعادة التقييم:" : "Follow-up and Re-evaluation Plan:"));
      const rev = d.review === "monthly" ? (ar ? "شهرية" : "monthly") : (ar ? "ربعية" : "quarterly");
      const ms = d.mastery_sessions || "2";
      if (ar) {
        out.push(`- مدة الخطة: (${months}) أشهر، من ${dmy(ctx.startDate)} إلى ${dmy(ctx.endDate)}.`);
        out.push(`- المتابعة الدورية: توثيق حالة كل هدف قصير المدى في تقرير التقدم الداخلي، ومراجعة ${rev} لنسب الإنجاز.`);
        out.push(`- تاريخ إعادة التقييم: ${dmy(ctx.endDate)}، ولا يُعمل بهذه الخطة بعد هذا التاريخ دون إعادة تقييم وتحديث معتمدين.`);
        out.push(`- مؤشر الإتقان المعتمد: يُعدّ الهدف متحققاً عند بلوغ المعيار الرقمي المحدد في ${ms === "2" ? "جلستين متتاليتين" : ms + " جلسات متتالية"} على الأقل.`);
      } else {
        out.push(`- Plan duration: (${months}) months, from ${dmy(ctx.startDate)} to ${dmy(ctx.endDate)}.`);
        out.push(`- Periodic follow-up: the status of each short-term goal is documented in the internal progress report, with a ${rev} review of achievement rates.`);
        out.push(`- Re-evaluation date: ${dmy(ctx.endDate)}; this plan is not to be used after this date without an approved re-evaluation and update.`);
        out.push(`- Mastery criterion: a goal is considered achieved when the specified numeric criterion is met in at least ${ms} consecutive sessions.`);
      }
      // Critical care and contingency plan (OT): fixed text, always included and not editable, right before the signatures
      out.push("", "## " + (ar ? "الرعاية الحرجة وخطة الطوارئ:" : "Critical Care and Contingency Plan:"));
      CC_TEXT[ar ? "ar" : "en"].forEach((t) => out.push("- " + G(t)));
      // Signatures
      const today = dmy(ctx.reportDate || ctx.startDate);
      out.push("", ar ? "**إعــــداد:**" : "**Prepared by:**");
      out.push(ar ? "| التخصص | الاسم | التوقيع |" : "| Specialty | Name | Signature |");
      out.push(ar ? `| أخصائي العلاج الوظيفي | ${ctx.therapistName || ""} | [[SIG]] |` : `| Occupational Therapist | ${ctx.therapistName || ""} | [[SIG]] |`);
      out.push("", ar ? "**اعتماد وموافقة الخطة الفردية**" : "**Plan approval and consent**");
      out.push(ar ? "أقر أنا الموقع أدناه بأن الخطة الفردية الخاصة بالمستفيد قد تمت مناقشتها وشرحها لي بطريقة واضحة ومفهومة، بما في ذلك بند الرعاية الحرجة وخطة الطوارئ، وأنني فهمت الأهداف والخدمات والتدخلات المقترحة وآلية المتابعة والمراجعة، وأتيحت لي الفرصة للمشاركة وطرح الأسئلة. وبناءً عليه، أوافق على تنفيذ الخطة الفردية الحالية وفقاً لما تم شرحه ومناقشته."
        : "I, the undersigned, confirm that the individualized plan, including the critical care and contingency section, has been discussed and explained to me clearly; I understand the goals, services, proposed interventions, and the follow-up and review process, and I had the opportunity to participate and ask questions. I therefore agree to the implementation of this plan as explained.");
      out.push(ar ? "| الصفة / الاسم | التوقيع | التاريخ |" : "| Role / Name | Signature | Date |");
      out.push(ar ? `| الأخصائي المعالج (العلاج الوظيفي): ${ctx.therapistName || ""} | [[SIG]] | ${today} |` : `| Treating therapist (occupational therapy): ${ctx.therapistName || ""} | [[SIG]] | ${today} |`);
      out.push(ar ? `| ولي الأمر / الوصي (الاسم وصلة القرابة): ${d.guardian || ctx.patient.guardian_name || "……………"} |  | ${today} |` : `| Parent / guardian (name and relationship): ${d.guardian || ctx.patient.guardian_name || "……………"} |  | ${today} |`);
      out.push(ar ? `| المشرف السريري: ${ctx.supervisor || ""} |  | ${today} |` : `| Clinical supervisor: ${ctx.supervisor || ""} |  | ${today} |`);
      return out.join("\n");
    },

    // Flat list of STGs (used by progress/discharge reports and SOAP notes).
    allGoals(d, lang, pc) {
      const res = [];
      (d.blocks || []).forEach((b, bi) => (b.stgs || []).forEach((s, si) => {
        const t = gx(s[lang] || s.ar || s.en || "", pc);
        if (t.trim()) res.push({ key: `${bi}_${si}`, block: bi, text: t, ltg: gx((b.ltg && (b.ltg[lang] || b.ltg.ar)) || "", pc), general: b.general_text || lbl(DOMAINS, b.general, lang, pc), eval: s.eval, pct: s.pct });
      }));
      return res;
    },
    ltgText(skill, lang, pc) {
      const action = /^(تقليل|زيادة|دعم|تحسين|بناء)/.test(skill.ar);
      if (lang === "ar") return gx(`${action ? skill.ar : `تحسين مهارة ${skill.ar}`} {ليصل|لتصل} {C} إلى مستوى الكفاية المطلوبة`, pc);
      return gx(action ? `${skill.en.charAt(0).toUpperCase() + skill.en.slice(1)} to reach the required level of competence` : `Improve ${skill.en} skills to reach the required level of competence`, pc);
    },
  };
  window.Forms.plan = form;
})();
