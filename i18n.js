/* i18n.js — interface language (Arabic / English).
 * The app is written in Arabic. In English mode this file translates the interface on screen:
 * every text node, placeholder, title, toast and confirm box is looked up in the dictionary below
 * (exact match first, then the templates with {0}/{1} placeholders, then known phrases inside longer text).
 * Patient data, document text (textareas), inputs and anything inside [data-notr] are never touched.
 * Generated documents keep their own Arabic/English switch inside the editor.
 */
(function () {
  "use strict";
  let lang = "ar";
  try { lang = localStorage.getItem("ui_lang") === "en" ? "en" : "ar"; } catch (_) {}

  // ------------------------------------------------------------------ exact strings
  const D = {
    // app / roles / navigation
    "تقارير قسم النطق واللغة": "Speech and Language Reports",
    "مدير النظام": "Administrator", "أخصائي نطق": "Speech therapist", "أخصائي علاج وظيفي": "Occupational therapist", "استقبال": "Reception",
    "الرئيسية": "Home", "المرضى": "Patients", "النماذج": "Forms", "آخر المستندات": "Latest documents",
    "المستخدمون": "Users", "سجل الحركات": "Activity log", "الإعدادات": "Settings", "ملفي": "My profile",
    "كل المراكز": "All centers", "المركز": "Center", "خروج": "Log out",
    "مركز بداية للتدريب والتأهيل": "Bedaya Rehabilitation and Training Center", "مركز ألباين الطبي": "Alpine Medical Center",
    // report / plan types and statuses
    "تقرير الملاحظة الأولية": "Initial scanning report", "نموذج تحويل (Referral)": "Referral form", "تحويل لتخصص آخر: لمين، ليش، وشو المطلوب بالضبط": "Referral to another specialty: to whom, why and exactly what is asked",
    "تاريخ التحويل": "Referral date", "Initial Scanning — انطباع الجلسة الأولى للأهل": "Initial Scanning — first-session impressions for parents",
    "انطباع الجلسة الأولى للأهل: تقييم المهارات بأزرار وتقرير دافئ جاهز": "First-session impressions for parents: rate skills with buttons, get a warm ready report",
    "تاريخ الجلسة": "Session date", "الأخصائي/ة": "Therapist", "القائمة حسب المركز المختار.": "List follows the selected center.",
    "إنشاء التقرير": "Create report", "نسخ النص": "Copy text", "حفظ في ملف الطفل": "Save to child's file", "نموذج جديد": "New form",
    "تم نسخ النص ✓": "Text copied ✓", "انسخ النص يدوياً (Ctrl+C)": "Copy the text manually (Ctrl+C)",
    "يوجد مسودة غير محفوظة": "There is an unsaved draft", "استرجاع المسودة": "Restore draft", "تجاهل": "Dismiss",
    "ظهرت": "Shown", "بدأت تظهر": "Emerging", "لم تظهر": "Not shown", "لم تُقيَّم": "Not rated",
    "تقرير التقييم الأولي": "Initial assessment report", "تقرير تقييم": "Evaluation report", "تقرير إعادة تقييم": "Re-evaluation report",
    "تقرير تقييم مرحلي": "Current performance evaluation report", "تقرير تقييم الأداء الحالي": "Current performance evaluation report", "تقرير خروج": "Discharge report", "تقرير لجهة خارجية": "External report",
    "نموذج مختصر (ST_IA)": "Short form (ST_IA)", "التقييم الشامل بالعربي أو الإنجليزي": "Full evaluation in Arabic or English",
    "نفس نموذج التقييم الشامل": "Same as the full evaluation", "تقرير التقدم المرتبط بالخطة": "Progress report linked to the plan",
    "عند إنهاء العلاج": "When therapy ends", "مدرسة / تأمين / طبيب": "School / insurance / doctor",
    "سارية": "Active", "تم التجديد": "Renewed", "منتهية": "Expired", "ملغاة": "Cancelled",
    "نشط": "Active", "متوقف مؤقتاً": "On hold", "مُخرَّج": "Discharged", "نهائي": "Final", "مسودة": "Draft",
    "الخطة التربوية الفردية": "Individualized Education Plan (IEP)", "الخطة التربوية الفردية للنطق واللغة": "Speech and Language IEP",
    "أخرى": "Other", "خطة": "Plan", "تقرير": "Report", "مستند": "documents",
    // generic
    "حفظ": "Save", "إلغاء": "Cancel", "فتح": "Open", "حذف": "Delete", "تعديل": "Edit", "رجوع": "Back", "نعم": "Yes", "لا": "No",
    "جاري التحميل…": "Loading…", "تم الحفظ": "Saved", "تم الحفظ ✓": "Saved ✓", "تم الحذف": "Deleted", "حدث خطأ": "An error occurred",
    "ليس لديك صلاحية لهذا الإجراء.": "You don't have permission for this action.",
    "غير موجود أو لا تملك صلاحية الوصول إليه.": "Not found, or you don't have access to it.",
    "الصفحة غير موجودة.": "Page not found.", "اختيار متعدد": "multiple choice", "لا يوجد": "None", "ملاحظة": "Note", "ملاحظات": "Notes",
    "اليوم": "Today", "ذكر": "Male", "أنثى": "Female", "طفل": "Boy", "طفلة": "Girl", "عربي": "Arabic",
    "لديك تغييرات غير محفوظة. هل تريد المغادرة دون حفظ؟": "You have unsaved changes. Leave without saving?",
    "تغييرات غير محفوظة. الخروج؟": "Unsaved changes. Log out?",
    // login / connect
    "تسجيل الدخول": "Sign in", "ادخل بحسابك الخاص. لا تشارك كلمة المرور مع أحد.": "Sign in with your own account. Never share your password.",
    "اسم المستخدم": "Username", "كلمة المرور": "Password", "دخول": "Sign in", "تغيير رابط الخادم": "Change server link",
    "اسم المستخدم أو كلمة المرور غير صحيحة، أو الحساب غير مفعّل.": "Wrong username or password, or the account is disabled.",
    "انتهت الجلسة، الرجاء تسجيل الدخول مجدداً.": "Session expired, please sign in again.",
    "ربط الخادم": "Connect the server", "رابط الخادم": "Server link", "اتصال": "Connect", "جاري الفحص…": "Checking…",
    "الرابط غير صحيح. يجب أن يبدأ بـ https://script.google.com/": "Invalid link. It must start with https://script.google.com/",
    "الرابط غير موجود (404). انسخ رابط Web app من Deploy ← Manage deployments، وتأكد أنه ينتهي بـ /exec.": "Link not found (404). Copy the Web app link from Deploy → Manage deployments; it must end with /exec.",
    "الرابط لا يعمل. تأكد أن Who has access = Anyone ثم أعد النشر.": "The link doesn't work. Make sure Who has access = Anyone, then redeploy.",
    "تعذر الوصول للرابط. تأكد منه وأعد المحاولة.": "Couldn't reach the link. Check it and try again.",
    "يُحفظ في هذا المتصفح.": "It is saved in this browser.",
    // dashboard
    "تجديد الخطة / إعادة التقييم": "Plan renewal / re-evaluation", "تجاوز مهلة التذكير": "Reminder window passed",
    "تجديد الخطة": "Renew plan", "كتابة التقرير": "Write report", "الموعد": "Due", "رقم الملف": "File no.", "المريض": "Patient",
    "المطلوب": "Required", "التاريخ": "Date", "الأخصائي": "Therapist", "قائمة المرضى": "Patient list",
    "متأخرة (فات موعدها)": "Overdue", "مستحقة اليوم / غداً": "Due today / tomorrow", "قادمة خلال 30 يوماً": "Coming in 30 days",
    "مرضى نشطون": "Active patients", "مطلوب الآن: تجديدات وتقارير مستحقة أو متأخرة": "Needed now: renewals and reports due or overdue",
    "لا يوجد شيء مستحق الآن. 👌": "Nothing is due right now. 👌", "تقارير مسودة لم تُعتمد": "Draft reports not finalized",
    // patients
    "استيراد من Excel": "Import from Excel", "⬆ استيراد من Excel": "⬆ Import from Excel", "مريض جديد": "New patient", "+ مريض جديد": "+ New patient",
    "بحث بالاسم أو رقم الملف…": "Search by name or file no.…", "كل الحالات": "All statuses", "الاسم": "Name", "العمر": "Age",
    "التشخيص": "Diagnosis", "الحالة": "Status", "لا يوجد مرضى مطابقون.": "No matching patients.",
    "المركز *": "Center *", "رقم الملف *": "File no. *", "الاسم بالعربي *": "Name in Arabic *",
    "الاسم بالإنجليزي (للتقارير الإنجليزية)": "Name in English (for English reports)", "تاريخ الميلاد": "Date of birth",
    "الجنس *": "Gender *", "الجنسية": "Nationality", "اسم ولي الأمر": "Guardian name", "رقم الهاتف": "Phone number",
    "شركة التأمين": "Insurance company", "نقدي (بدون تأمين)": "Cash (no insurance)", "رقم بطاقة التأمين": "Insurance card no.",
    "التشخيص المبدئي": "Initial diagnosis", "تاريخ بدء العلاج": "Therapy start date", "الأخصائي/ون المسؤولون": "Assigned therapist(s)",
    "(أخصائيو المركز المختار)": "(therapists of the selected center)", "(مركز آخر)": "(other center)",
    "لا يوجد أخصائيون لهذا المركز — أضف المركز للأخصائي من صفحة المستخدمين.": "No therapists for this center — add the center to the therapist on the Users page.",
    "تعديل بيانات المريض": "Edit patient", "رقم الملف والاسم والجنس مطلوبة (الجنس يحدد صياغة التقارير)": "File no., name and gender are required (gender sets the report wording)",
    "الجنس": "Gender", "ولي الأمر": "Guardian", "الهاتف": "Phone", "التأمين": "Insurance", "بدء العلاج": "Therapy start",
    "تجديد": "Renew", "تمت المتابعة": "Followed up", "تعديل البيانات": "Edit details",
    "خطة جديدة": "New plan", "+ خطة جديدة": "+ New plan", "النوع": "Type", "الفترة": "Period", "لا توجد خطط بعد.": "No plans yet.",
    "ملاحظة أولية، تحويل، تقرير تقييم، تقييم الأداء الحالي، أو خروج": "Initial scanning, referral, evaluation, current performance evaluation or discharge",
    "تقرير جديد": "New report", "+ تقرير جديد": "+ New report", "التقرير التالي": "Next report", "لا توجد تقارير بعد.": "No reports yet.",
    "نوع التقرير": "Report type", "تنزيل Word": "Download Word", "طباعة / حفظ PDF": "Print / save PDF",
    "لم يتم توليد نص بعد. افتح المستند واضغط «توليد النص» ثم احفظ.": "No text generated yet. Open the document, press “Generate text”, then save.",
    "تم تنزيل ملف Word": "Word file downloaded", "المشرف السريري": "Clinical supervisor",
    "المرفقات (نسخة موقعة، تقارير خارجية…) — PDF / Word / صور": "Attachments (signed copy, external reports…) — PDF / Word / images",
    "لا توجد مرفقات": "No attachments", "جاري فتح الملف…": "Opening file…",
    // document editor
    "سطر لكل بند": "One item per line", "النص النهائي والتصدير": "Final text and export",
    "تجديد الخطة التربوية الفردية": "IEP renewal", "خطة تربوية فردية جديدة": "New IEP", "المركز (الترويسة)": "Center (letterhead)",
    "نوع الخطة": "Plan type", "حالة الخطة": "Plan status", "تاريخ بدء الخطة": "Plan start date",
    "تاريخ انتهاء الخطة / إعادة التقييم": "Plan end / re-evaluation date", "يُحسب تلقائياً من مدة الخطة ويمكن تعديله.": "Calculated from the plan duration; you can change it.",
    "عدد الجلسات الموافق عليها (تأمين)": "Approved sessions (insurance)", "تاريخ التقرير": "Report date", "حالة التقرير": "Report status",
    "موعد التقرير التالي (للتذكير)": "Next report due (for reminders)", "فارغ": "Empty", "لا يوجد تقرير لاحق. الافتراضي بعد 6 أشهر.": "No next report. Default is after 6 months.",
    "الخطة المرتبطة": "Linked plan", "لا توجد خطة محفوظة لهذا المريض.": "No saved plan for this patient.",
    "وضع المعاينة:": "Preview mode:", "هذا النموذج كما يراه الأخصائي، على مريض تجريبي. جرّب الخيارات و«توليد النص» وWord وPDF — لا يُحفظ أي شيء.": "This is the form as the therapist sees it, on a sample patient. Try the options, “Generate text”, Word and PDF — nothing is saved.",
    "المريض التجريبي:": "Sample patient:", "كل النماذج": "All forms", "الأهداف منسوخة من الخطة السابقة": "Goals copied from the previous plan",
    "بيانات": "Details", "الخطة": "Plan", "التقرير": "Report", "راجع النص وعدّله بحرية قبل الحفظ": "Review and edit the text freely before saving",
    "رموز التنسيق في النص": "Formatting marks in the text", "جدول": "table", "جداول البيانات": "data tables",
    "اختر الإجابات أعلاه ثم اضغط «توليد النص»…": "Choose the answers above, then press “Generate text”…",
    "توليد النص": "Generate text", "معاينة — لا يوجد حفظ": "Preview — not saved",
    "أهداف من الخطة لم تتحقق بعد:": "Plan goals not yet achieved:", "الخطة المختارة لا تحتوي على أهداف قصيرة المدى.": "The selected plan has no short-term goals.",
    "لا توجد خطة مرتبطة — سيُكتب التقرير بدون قائمة أهداف.": "No linked plan — the report will be written without a goal list.",
    "في الخطة:": "In the plan:", "الإنجاز": "Achievement",
    "ابدأ بإضافة هدف عام (مجال)، ثم اختر الهدف طويل المدى، ثم أضف الأهداف قصيرة المدى من البنك أو اكتبها.": "Start by adding a general goal (domain), choose the long-term goal, then add short-term goals from the bank or write them.",
    "حذف المجال": "Delete domain", "الهدف طويل المدى": "Long-term goal", "الأهداف قصيرة المدى": "Short-term goals",
    "بند C9: كل هدف قصير المدى يحتاج معياراً رقمياً": "Item C9: every short-term goal needs a numeric criterion", "بدون معيار رقمي": "No numeric criterion",
    "المواد والأدوات اللازمة": "Materials and tools", "الاستراتيجيات التدريبية": "Teaching strategies", "التعزيز": "Reinforcement",
    "التقييم": "Evaluation", "تاريخ البدء": "Start date", "تاريخ الانتهاء": "End date", "هدف قصير فارغ": "Empty short-term goal",
    "بنك الأهداف لهذا المجال (اضغط لإضافة — استبدل X بالرقم أو الصوت)": "Goal bank for this domain (click to add — replace X with the number or sound)",
    "إضافة هدف عام": "Add general goal", "+ إضافة هدف عام": "+ Add general goal", "حذف هذا المجال بكل أهدافه؟": "Delete this domain and all its goals?",
    "تمت إضافة الهدف — عدّل X إن وجد": "Goal added — edit X if present",
    "لغة المستند: English — اضغط «توليد النص»": "Document language: English — press “Generate text”",
    "لغة المستند: العربية — اضغط «توليد النص»": "Document language: Arabic — press “Generate text”",
    "اسم الأخصائي بالإنجليزي": "therapist's English name", "اسم المريض بالإنجليزي": "patient's English name", "اسمك بالإنجليزي (من المستخدمين)": "your English name (Users page)",
    "سيتم استبدال النص الحالي بنص جديد مولّد من الخيارات. متابعة؟": "The current text will be replaced by new text generated from the options. Continue?",
    "لا يمكن اعتماد تقرير بدون نص. اضغط «توليد النص» أولاً.": "A report can't be final without text. Press “Generate text” first.",
    "حدد تاريخ البداية والانتهاء": "Set the start and end dates",
    // forms page
    "افتح أي نموذج لتراه كما يستخدمه الأخصائي — على مريض تجريبي، ولا يتم حفظ أي شيء.": "Open any form to see it as the therapist uses it — on a sample patient; nothing is saved.",
    "بيانات الخطة، ملخص التقييم، الأهداف وجداولها، المتابعة والاعتماد": "Plan details, assessment summary, goals and tables, follow-up and approval",
    "نموذج ST_TP": "Form ST_TP", "النموذج المختصر": "Short form", "نموذج ST_IA": "Form ST_IA", "نموذج PRO_REP": "Form PRO_REP",
    "مرتبط بأهداف الخطة (خطة تجريبية جاهزة للمعاينة)": "Linked to plan goals (a sample plan is ready for preview)",
    "نفس نموذج التقييم الشامل بعنوان إعادة تقييم": "Same as the full evaluation, titled re-evaluation",
    "للعمل الحقيقي: المرضى ← افتح ملف المريض ← تبويب «الخطط» أو «التقارير».": "For real work: Patients → open the patient → “Plans” or “Reports” tab.",
    // users
    "+ إضافة مجموعة أخصائيين": "+ Add a group of therapists", "إضافة مجموعة أخصائيين": "Add a group of therapists", "الأسماء (اسم بكل سطر)": "Names (one per line)",
    "اسم المستخدم بيتعمل من الاسم (مثلاً omar.ghanim)، وكلمة المرور عشوائية لكل واحد. بعد الإضافة بتطلعلك قائمة فيها كلمات المرور، انسخها وسلّم كل أخصائي كلمته، وكل واحد بيقدر يعدّل اسمه بالعربي وكلمة مروره من «ملفي».": "The username is made from the name (e.g. omar.ghanim) and each person gets a random password. After adding, a list with the passwords appears: copy it and give each therapist their own password. Everyone can change their Arabic name and password from \"My profile\".",
    "إضافة": "Add", "اكتب اسم واحد على الأقل": "Enter at least one name", "تمت الإضافة": "Added", "انسخ القائمة هلأ: كلمات المرور ما بتنعرض مرة ثانية.": "Copy the list now: the passwords will not be shown again.",
    "اسم المستخدم": "Username", "كلمة المرور": "Password", "نسخ القائمة": "Copy list", "تم النسخ ✓": "Copied ✓",
    "التقييم الأولي (Initial Screening)": "Initial Screening", "نموذج التقييم الأولي للعلاج الوظيفي: البيانات، التاريخ، 8 مجالات (توجد صعوبة؟ نعم / لا)، الملخص والقرار": "OT initial assessment form: details, history, 8 areas (difficulty? yes / no), summary and decision",
    "نموذج التقييم الأولي للعلاج الوظيفي": "OT initial assessment form", "ملاحظات (اختياري)": "Notes (optional)", "اللغة المحكية": "Language(s) spoken", "(بتطلع بكل خطة وتقرير)": "(printed on every plan and report)", "لغة أخرى (اكتبها)": "Other language (type it)",
    "العربية": "Arabic", "الإنجليزية": "English", "الأردية": "Urdu", "الهندية": "Hindi", "المالايالامية": "Malayalam", "الفرنسية": "French", "الفارسية": "Persian", "الفلبينية": "Filipino",
    "مستخدم جديد": "New user", "+ مستخدم جديد": "+ New user", "الدور": "Role", "المراكز": "Centers", "التوقيع / الختم": "Signature / stamp",
    "✍ التوقيع / الختم": "✍ Signature / stamp", "توقيع": "Signature", "ختم": "Stamp", "مفعّل": "Active", "موقوف": "Disabled",
    "إيقاف الحساب يمنع الدخول فوراً مع الإبقاء على سجلاته. الأخصائي يرى فقط المرضى المسندين إليه.": "Disabling an account blocks sign-in immediately and keeps its records. A therapist sees only the patients assigned to them.",
    "تعديل مستخدم": "Edit user", "الاسم الكامل (يظهر في التقارير)": "Full name (shown on reports)", "الاسم بالإنجليزي (للتقارير الإنجليزية)": "Name in English (for English reports)",
    "اسم المستخدم (للدخول) *": "Username (for sign-in) *", "البريد الإلكتروني (لاستلام التذكيرات — اختياري)": "Email (for reminders — optional)",
    "كلمة مرور جديدة (اتركها فارغة لعدم التغيير)": "New password (leave empty to keep it)",
    "كلمة المرور 8 أحرف على الأقل. أعطها للموظف شخصياً واطلب منه تغييرها.": "Password: at least 8 characters. Give it to the employee in person and ask them to change it.",
    "بعد حفظ المستخدم، افتحه مرة ثانية (تعديل) لرفع توقيعه أو ختمه.": "After saving the user, open it again (Edit) to upload their signature or stamp.",
    "التوقيع والختم (يظهران في التقارير والخطط)": "Signature and stamp (shown on reports and plans)", "كلمة المرور 8 أحرف على الأقل": "Password must be at least 8 characters",
    // signatures
    "الصورة يجب أن تكون PNG أو JPG": "The image must be PNG or JPG", "تعذر قراءة الصورة": "Couldn't read the image",
    "الصورة كبيرة جداً — جرّب صورة أصغر": "Image too large — try a smaller one", "التوقيع": "Signature", "الختم": "Stamp",
    "صورة واضحة للتوقيع بقلم أزرق أو أسود على ورقة بيضاء.": "A clear photo of the signature in blue or black pen on white paper.",
    "صورة الختم (مقصوصة على حدود الختم).": "A photo of the stamp (cropped to its edges).",
    "مرفوع": "Uploaded", "غير مرفوع": "Not uploaded", "إزالة الخلفية البيضاء": "Remove white background", "اختر صورة أولاً": "Choose an image first",
    "يظهر تلقائياً في خانة «التوقيع» بسطر «المشرف السريري» في كل خطط هذا المركز — حتى الخطط القديمة — عند تنزيلها Word / PDF.": "Appears automatically in the “Signature” cell of the “Clinical supervisor” row on every plan of this center — old plans too — when downloaded as Word / PDF.",
    "يظهر التوقيع والختم مكان": "The signature and stamp appear in place of", "في نص التقرير أو الخطة عند التنزيل (Word / PDF). احذف": "in the report or plan text when downloaded (Word / PDF). Delete",
    "من النص إذا لم ترده في مستند معيّن.": "from the text if you don't want it on a document.",
    "التوقيع والختم": "Signature and stamp", "يظهران تلقائياً في تقاريرك وخططك": "Shown automatically on your reports and plans",
    "توقيع وختم المشرف السريري": "Clinical supervisor signature and stamp",
    // latest documents
    "كل الخطط والتقارير — الأحدث تعديلاً أولاً": "All plans and reports — most recently changed first", "لتغيير المركز استخدم القائمة في الأعلى.": "To change the center use the menu at the top.",
    "خطط وتقارير": "Plans and reports", "الخطط فقط": "Plans only", "التقارير فقط": "Reports only", "كل المعالجين": "All therapists",
    "كل الأنواع": "All types", "آخر تعديل": "Last change", "المستند": "Document", "المعالج": "Therapist",
    "لا توجد مستندات مطابقة.": "No matching documents.", "لم يتم توليد نص لهذا المستند بعد.": "No text has been generated for this document yet.",
    // import
    "تعذر تحميل مكتبة Excel": "Couldn't load the Excel library", "استيراد المرضى من Excel": "Import patients from Excel",
    "يُؤخذ من الملف كل ما يطابق خانات ملف المريض: رقم الملف، الاسم، الميلاد، الجنس، الجنسية، ولي الأمر، الهاتف، التأمين، التشخيص، تاريخ البدء. باقي الأعمدة (مثل رقم الهوية) تُتجاهل.": "Everything that matches a patient-file field is taken: file no., name, birth date, gender, nationality, guardian, phone, insurance, diagnosis, start date. Other columns (such as ID numbers) are ignored.",
    "١. ملف Excel (xlsx / xls / csv)": "1. Excel file (xlsx / xls / csv)", "٢. المركز *": "2. Center *",
    "الأخصائي المسؤول (اختياري — لكل المستوردين)": "Assigned therapist (optional — for all imported)", "— بدون —": "— none —", "— لا يوجد —": "— none —",
    "الورقة (Sheet)": "Sheet", "٣. تأكد من الأعمدة (تم اختيارها تلقائياً — غيّرها إذا لزم)": "3. Check the columns (chosen automatically — change if needed)",
    "رقم الملف *": "File no. *", "الاسم *": "Name *", "الاسم بالإنجليزي (اختياري)": "Name in English (optional)", "الجنس (اختياري)": "Gender (optional)",
    "المرضى الموجودين مسبقاً: عبّي الخانات الفاضية عندهم بس من الملف (أي شي ضفته أو عدّلته بالموقع ما بيتغيّر). بدون هذا الخيار يتم تخطيهم.": "Existing patients: only fill their EMPTY fields from the file (anything you added or edited on the site is kept). Without this option they are skipped.",
    "اختر عمود «رقم الملف» وعمود «الاسم».": "Choose the “File no.” and “Name” columns.", "صف": "Row", "بالإنجليزي": "English",
    "الصيغة المتوقعة يوم/شهر/سنة. سيُستورد بدون تاريخ.": "Expected format day/month/year. It will be imported without a date.",
    "يظهر أول 300 صف فقط في المعاينة، وسيتم استيراد الكل.": "Only the first 300 rows are shown in the preview; all will be imported.",
    "تم الاستيراد ✅": "Import complete ✅", "انتبه: «الجنس» مطلوب لصياغة التقارير. افتح ملف كل مريض ليس له جنس وحدّده.": "Note: “Gender” is needed for report wording. Open each patient without a gender and set it.",
    "عرض المرضى": "View patients", "إعادة المحاولة": "Try again", "جاري قراءة الملف…": "Reading file…",
    // profile
    "بياناتي": "My details", "البريد الإلكتروني (لاستلام التذكيرات)": "Email (for reminders)", "تغيير كلمة المرور": "Change password",
    "كلمة المرور الجديدة": "New password", "تأكيد كلمة المرور": "Confirm password", "كلمتا المرور غير متطابقتين": "Passwords don't match",
    "تم تغيير كلمة المرور": "Password changed",
    // audit
    "الوقت": "Time", "المستخدم": "User", "الإجراء": "Action", "التفاصيل": "Details", "مستخدم": "User", "إعدادات": "Settings",
    "تسجيل دخول": "Sign-in", "عرض": "View", "إضافة": "Add", "استيراد من Excel ": "Import from Excel",
    "تعديل التوقيع/الختم": "Signature/stamp changed", "تعديل توقيع المشرف السريري": "Supervisor signature changed",
    // settings
    "التذكيرات": "Reminders", "اسم النظام": "System name", "يبدأ التذكير قبل الموعد بـ (يوم)": "Reminders start before the due date (days)",
    "ويستمر بعد الموعد حتى (أيام)": "and continue after it for (days)", "إرسال تذكير لكل أخصائي بمرضاه": "Email each therapist about their patients",
    "إيميلات تستلم الملخص اليومي الكامل (افصل بفاصلة)": "Emails receiving the full daily summary (comma separated)", "إرسال التذكيرات الآن": "Send reminders now",
    "ترسل التذكيرات تلقائياً كل يوم الساعة 8:00 صباحاً (من حساب Gmail الذي نشر Apps Script) لكل خطة أو تقرير يقع موعده ضمن هذه الفترة. يستلم كل أخصائي تذكير مرضاه إذا كان له بريد في صفحة المستخدمين.": "Reminders are sent automatically every day at 8:00 AM (from the Gmail account that deployed Apps Script) for every plan or report due within this window. Each therapist gets their patients' reminders if they have an email on the Users page.",
    "الخادم": "Server", "رابط Apps Script الحالي": "Current Apps Script link", "المراكز والترويسة": "Centers and letterhead",
    "تظهر في رأس كل تقرير وخطة (Word و PDF)": "Shown at the top of every report and plan (Word and PDF)", "لا يوجد شعار": "No logo",
    "الاسم بالإنجليزي": "Name in English", "لون الترويسة": "Letterhead color", "العنوان": "Address", "البريد": "Email", "واتساب": "WhatsApp",
    "المشرف السريري (يظهر في اعتماد الخطة)": "Clinical supervisor (shown in plan approval)", "رقم الترخيص": "License no.", "ملاحظة التذييل": "Footer note",
    "مثال: سري – للاستخدام الطبي فقط": "e.g. Confidential – medical use only", "الشعار (PNG أو JPG)": "Logo (PNG or JPG)", "حفظ المركز": "Save center",
    "تم حفظ المركز": "Center saved", "تم تغيير الحالة": "Status changed", "الهدف العام:": "General goal:", "حذف هذا الهدف": "Delete this goal",
    "+ هدف طويل المدى آخر تحت نفس الهدف العام": "+ Another long-term goal under the same general goal",
    "حذف هذا الهدف طويل المدى مع أهدافه القصيرة؟": "Delete this long-term goal with its short-term goals?",
    "انضاف هدف طويل المدى جديد تحت نفس الهدف العام": "A new long-term goal was added under the same general goal", "يوم الميلاد (إذا التاريخ مقسوم على 3 أعمدة)": "Birth day (if the date is split in 3 columns)", "شهر الميلاد": "Birth month", "سنة الميلاد": "Birth year",
    "الملف ما فيه رقم ملف: أعطِ كل مريض رقم ملف مؤقت (TMP-…) وعدّله لاحقاً من ملف المريض.": "The file has no file numbers: give each patient a temporary number (TMP-…) and edit it later.",
    "اختر عمود «الاسم»، وعمود «رقم الملف» أو علّم «رقم ملف مؤقت».": "Choose the “Name” column, and the “File no.” column or tick “temporary file number”.", "اسم المشرف السريري بالإنجليزي": "Clinical supervisor name in English",
    "كتابة النص من جديد بالإنجليزي؟ (أي تعديل يدوي على النص الحالي رح ينمسح)": "Rewrite the text in English? (manual edits to the current text will be lost)",
    "كتابة النص من جديد بالعربي؟ (أي تعديل يدوي على النص الحالي رح ينمسح)": "Rewrite the text in Arabic? (manual edits to the current text will be lost)",
    "لغة المستند: English — تمت كتابة النص بالإنجليزي": "Document language: English — the text was written in English",
    "لغة المستند: العربية — تمت كتابة النص بالعربي": "Document language: Arabic — the text was written in Arabic",
    "تم تغيير لغة المستند. اضغط «توليد النص» لما تكون جاهز.": "Document language changed. Press “Generate text” when ready.",
    "لغة المستند إنجليزي بس النص لسا عربي. كتابة النص بالإنجليزي قبل التنزيل؟": "The document language is English but the text is Arabic. Rewrite it in English before downloading?",
    "لغة المستند عربي بس النص إنجليزي. كتابة النص بالعربي قبل التنزيل؟": "The document language is Arabic but the text is English. Rewrite it in Arabic before downloading?", "لا يمكنك إضافة مريض لمركز غير مسجل لك.": "You can't add a patient to a center you are not registered in.", "مريض": "Patient", "بيانات الخطة": "Plan details", "بيانات التقرير": "Report details", "التعرّف": "Identification", "التسمية": "Naming", "% الإنجاز": "% achieved",
    "فارغ = لا يوجد تقرير لاحق. الافتراضي بعد 6 أشهر.": "Empty = no next report. Default is after 6 months.",
    "# عنوان · ## عنوان قسم · ### عنوان فرعي مسطّر · - نقطة · 1. ترقيم · **عريض** · ^^ سطر في الوسط ·": "# title · ## section · ### underlined sub-heading · - bullet · 1. numbering · **bold** · ^^ centered line ·",
    "أُنجز الهدف": "Goal achieved", "جار التدريب": "In training", "تم إنجاز جزء من الهدف": "Partially achieved", "لم يتم البدء في الهدف": "Not started", "الاسم بالعربي": "Name in Arabic",
  };

  // ------------------------------------------------------------------ added Nov 2026 (new pages, upload, language check, SOAP, quality)
  Object.assign(D, {
    "الجودة والتدقيق": "Quality & audits", "آخر مستنداتي": "My recent documents", "نتائج التدقيق": "Audit results", "تاريخ التقييم": "Evaluation date",
    "تعذر تحميل الصفحة:": "Could not load the page:", "تقرير تقييم الأداء الحالي إلزامي (كل 6 أشهر)": "Current performance evaluation report due (every 6 months)",
    "اختر المركز اللي بينضاف عليه الطفل (بداية أو ألباين).": "Choose the center the child is added to (Bedaya or Alpine).",
    "الاسم والجنس مطلوبان (الجنس يحدد صياغة التقارير)": "Name and gender are required (gender sets the report wording)",
    "(من آخر تقرير تقييم)": "(from the latest evaluation report)", "حذف ملف": "Delete file", "— اختر أخصائياً من معالجي هذا المركز —": "— Choose a therapist of this center —",
    "رفع خطة علاجية جاهزة": "Upload a ready treatment plan", "بيانات الخطة المرفوعة": "Uploaded plan details", "تاريخ البداية *": "Start date *",
    "تاريخ الانتهاء / إعادة التقييم *": "End / re-evaluation date *", "ملف الخطة (PDF / Word / صورة) *": "Plan file (PDF / Word / image) *",
    "الخطة المرفوعة تُحفظ في ملف الطفل، ويصل تذكير تجديدها قبل تاريخ الانتهاء متل باقي الخطط.": "The uploaded plan is saved in the child's file, and its renewal reminder arrives before the end date like any other plan.",
    "رفع وحفظ": "Upload and save", "اختر ملف الخطة": "Choose the plan file", "اختر اسم الأخصائي من معالجي هذا المركز.": "Choose the therapist from this center's therapists.",
    "تم رفع الخطة إلى ملف الطفل ✓": "Plan uploaded to the child's file ✓", "جاري قراءة الأهداف من الملف…": "Reading the plan from the file…",
    "تمت قراءة التواريخ من الملف.": "Dates were read from the file.", "أهداف الخطة": "Plan goals",
    "اختر ملف Word (.docx) بنفس نموذج الموقع، وبتنقرأ الأهداف لحالها.": "Choose a Word file (.docx) made with the site's template; its contents are read automatically.",
    "رفع تقرير جاهز": "Upload a ready report", "ملف التقرير (Word / PDF / صورة) *": "Report file (Word / PDF / image) *", "نوع التقرير *": "Report type *", "تاريخ التقرير *": "Report date *",
    "حالة التقرير": "Report status", "حالة الخطة": "Plan status", "نوع الخطة": "Plan type", "موعد التقرير التالي (اختياري)": "Next report due (optional)", "قراءة الملف": "Reading the file",
    "اختر ملف Word (.docx) بنفس نماذج الموقع، وبيتوزّع على بنود التقرير لحاله.": "Choose a Word file (.docx) made with the site's templates; it is spread over the report's fields automatically.",
    "اختر ملف التقرير": "Choose the report file", "حدد تاريخ التقرير": "Set the report date", "تم رفع التقرير إلى ملف الطفل ✓": "Report uploaded to the child's file ✓",
    "— ما في بنود نصية مطابقة بهذا النوع، والنص الكامل محفوظ كنص التقرير.": "— no matching text fields for this type; the full text is kept as the report text.",
    "معاينة النص الكامل": "Preview the full text", "ملف مرفوع": "Uploaded file", "خطة مرفوعة": "Uploaded plan",
    "أهداف الخطة (تظهر للاختيار في ملاحظات الجلسات):": "Plan goals (offered in session notes):", "لا توجد أهداف مقروءة لهذه الخطة.": "No goals were read from this plan.",
    "⟳ قراءة الخطة كاملة من ملف Word": "⟳ Read the whole plan from the Word file", "تعديل البيانات": "Edit details", "حفظ المرفقات": "Save attachments",
    "ما في شي للحفظ.": "Nothing to save.", "انحفظت الخطة ببنودها ✓": "Plan saved with all its fields ✓", "تم حفظ أهداف الخطة ✓": "Plan goals saved ✓",
    "حذف هذه الخطة المرفوعة نهائياً؟": "Permanently delete this uploaded plan?", "تعذر إنشاء الملف:": "Could not create the file:",
    "لا توجد ملاحظات جلسات (SOAP) لهذه الخطة بعد": "No session notes (SOAP) for this plan yet", "أنشأه:": "Created by:", "أخصائي آخر": "Another therapist",
    "أنشأه: الكل": "Created by: anyone", "أنشأه غير صاحب الاسم": "Created by someone other than the named therapist", "أنشأه فعلياً": "Actually created by", "باسم": "In the name of",
    "النص منقول من الملف كما هو (بالأسفل)، والبنود اللي انقرأت تعبّت بالنموذج. «توليد النص» بيكتب النص من خيارات النموذج من جديد.": "The text below is copied from the file as it is, and the fields that were read are filled in the form. «Generate text» rewrites the text from the form.",
    "الملف الأصلي محفوظ بالمرفقات بالأسفل. هذا النوع من الملفات ما بينقرأ تلقائياً.": "The original file is kept in the attachments below. This file type is not read automatically.",
    "حفظ في ملف طفل…": "Save to a child's file…", "معاينة": "Preview", "غير سليم": "Atypical", "سليم": "Normal",
    "… بعدد 4 مرات صحيحة من أصل 5 محاولات": "… in 4 out of 5 trials", "بنسبة إتقان 80%": "with 80% accuracy",
    "الأخصائي/ة (يظهر اسمه وتوقيعه على المستند)": "Therapist (name and signature shown on the document)",
    "تغيّر اسم الأخصائي: اضغط «توليد النص» ليظهر الاسم الجديد في المستند.": "The therapist changed: press «Generate text» to show the new name in the document.",
    "اسم الطفل بالإنجليزي مش موجود: ملف الطفل ← تعديل ← الاسم بالإنجليزي.": "The child's English name is missing: child's file → Edit → English name.",
    "اسم المركز بالإنجليزي مش موجود: الإعدادات ← المراكز.": "The center's English name is missing: Settings → Centers.",
    ": افتح الخطة، بدّل لغتها، واكتب الأهداف.": ": open the plan, switch its language and write the goals.",
    "انحفظ الاسم بالإنجليزي بملف الطفل ✓": "English name saved in the child's file ✓", "انحفظ اسمك بالإنجليزي ✓": "Your English name was saved ✓",
    "اختر اسم الأخصائي أولاً (من معالجي مركز المستند).": "Choose the therapist first (from the document's center).",
    "هذا نموذج معاينة: اضغط «حفظ في ملف طفل…» واحفظه، بعدها نزّل Word أو PDF.": "This is a preview: press «Save to a child's file…» and save it, then download Word or PDF.",
    "احفظ التقرير في ملف الطفل أولاً، بعدها نزّل Word أو PDF.": "Save the report to the child's file first, then download Word or PDF.",
    "احفظ أولاً، بعدها نزّل Word أو PDF.": "Save first, then download Word or PDF.", "التنزيل متاح بعد الحفظ": "Download is available after saving",
    "حفظ في ملف طفل": "Save to a child's file", "اختر الطفل، وبينتقل كل اللي عبّيته لملفه. راجع النص هناك واضغط «حفظ».": "Choose the child; everything you filled moves to their file. Review the text there and press «Save».",
    "متابعة": "Continue", "اختر الطفل": "Choose the child", "اختر الخطة المرتبطة أولاً.": "Choose the linked plan first.",
    "تعبئة حالة الأهداف والمستوى الحالي من ملاحظات الجلسات؟ (القيم الحالية لهذين الحقلين ستُستبدل)": "Fill goal status and current level from the session notes? (the current values of these two fields will be replaced)",
    "احفظ تعديلاتك أولاً، بعدها اضغط التعبئة من الملاحظات.": "Save your changes first, then fill from the notes.", "ما في تعديل جديد للحفظ": "No new changes to save",
    "اختر اسم الأخصائي من معالجي هذا المركز قبل الحفظ.": "Choose the therapist from this center before saving.",
    "⟳ تعبئة من ملاحظات الجلسات (SOAP)": "⟳ Fill from session notes (SOAP)",
    "بيانات الملف الوظيفي (لصفحة الأداء والتدقيق)": "Employment details (for the performance & audit page)", "الرقم الوظيفي": "Employee ID", "المسمى الوظيفي": "Job title",
    "القسم": "Department", "تاريخ الالتحاق": "Joining date", "المشرف المسؤول": "Supervisor", "الحالة الوظيفية": "Employment status",
    "لا يمكن اعتماد تقرير بدون نص: افتحه واضغط «توليد النص» ثم احفظ.": "A report without text can't be finalized: open it, press «Generate text», then save.",
    "تم اعتماد التقرير (نهائي) ✓": "Report finalized ✓", "رجع التقرير مسودة ✓": "Report set back to draft ✓",
    "الملف ما فيه رقم ملف: أعطِ كل مريض رقم ملف مؤقت بالتسلسل (TMP-…) وعدّله لاحقاً من ملف المريض.": "No file number in the file: give each patient a temporary sequential number (TMP-…) and edit it later from the patient's file.",
    "استيراد": "Import", "جاري الاستيراد…": "Importing…", "تعذر قراءة الملف:": "Could not read the file:",
    "عنصر مستحق — الإيميل غير مفعّل بعد (أدخل إعدادات SMTP)": "items due — e-mail is not enabled yet (enter SMTP settings)",
    "الصق رابط Apps Script (Web app) الذي ينتهي بـ": "Paste the Apps Script (Web app) link ending with",
    "تحويل مختصر وواضح لتخصص آخر: الجهة، المطلوب بالضبط، وملخص الحالة": "A short, clear referral to another specialty: who, exactly what is needed, and a case summary",
    // SOAP
    "حضر": "Attended", "غاب": "Absent", "أُلغيت الجلسة": "Session cancelled", "30 دقيقة": "30 minutes", "45 دقيقة": "45 minutes", "60 دقيقة": "60 minutes",
    "الأم": "Mother", "الأب": "Father", "الوالدان": "Both parents", "مرافق": "Companion", "بدون مرافق في الجلسة": "No companion in the session", "بدون مرافق": "No companion",
    "متعاون": "Cooperative", "متعاونة": "Cooperative", "صعوبة في الانتباه": "Difficulty attending", "لا جديد": "Nothing new", "تحسن ملحوظ في المنزل": "Noticeable improvement at home",
    "صعوبات جديدة": "New difficulties", "مرض أو ظرف طارئ": "Illness or emergency", "مستقل": "Independent", "إيماء": "Gestural", "لفظي": "Verbal", "نمذجة": "Modeling",
    "جسدي جزئي": "Partial physical", "جسدي كامل": "Full physical", "لعب تفاعلي": "Interactive play", "بطاقات صور": "Picture cards", "كتب وقصص": "Books and stories",
    "أنشطة حركية": "Movement activities", "أغانٍ وأناشيد": "Songs and rhymes", "تطبيق / جهاز لوحي": "App / tablet", "محادثة": "Conversation", "تمارين فموية": "Oral-motor exercises",
    "تحسّن": "Improved", "ثابت": "Stable", "تراجع": "Regressed", "أول تدريب عليه": "First time trained", "تقدم ملحوظ": "Noticeable progress", "تقدم تدريجي": "Gradual progress",
    "ثبات في الأداء": "Stable performance", "الاستمرار على نفس الأهداف": "Continue the same goals", "رفع مستوى الصعوبة": "Increase difficulty", "تقليل التلقين": "Reduce prompting",
    "تعديل الاستراتيجية": "Adjust the strategy", "البدء بهدف جديد من الخطة": "Start a new goal from the plan", "تدريب منزلي": "Home practice", "إرشاد الأهل": "Parent guidance",
    "ملاحظة لكل جلسة: الأهداف التي عملت عليها اليوم + الأداء + ملاحظتك. منها يُبنى تقرير تقييم الأداء الحالي.": "One note per session: the goals worked on today + performance + your note. The current performance evaluation report is built from them.",
    "تقرير تقييم الأداء الحالي من الملاحظات": "Current performance evaluation report from the notes", "+ ملاحظة جلسة": "+ Session note", "لا توجد ملاحظات جلسات بعد.": "No session notes yet.",
    "كتابته الآن من ملاحظات الجلسات": "write it now from the session notes", "ملاحظة جلسة (SOAP)": "Session note (SOAP)", "بيانات الجلسة": "Session details", "— بدون خطة —": "— No plan —",
    "الحضور": "Attendance", "تفاصيل (اختياري)": "Details (optional)",
    "ما انقرأت أهداف هذه الخطة المرفوعة. افتح الخطة واضغط «قراءة الأهداف من ملف Word»، أو أضف الأهداف كتابةً بالأسفل.": "This uploaded plan's goals were not read. Open the plan and press «Read the whole plan from the Word file», or type the goals below.",
    "اختر الأهداف قصيرة المدى (STGs) من الخطة:": "Choose the short-term goals (STGs) from the plan:",
    "لا توجد خطة سارية لهذا الطفل. اختر خطة أو أضف الهدف كتابةً.": "This child has no active plan. Choose a plan or type the goal.",
    "هدف غير موجود في الخطة (اختياري)": "Goal not in the plan (optional)", "نسبة الدقة %": "Accuracy %", "عدد المحاولات": "Number of trials", "مستوى التلقين": "Prompt level",
    "الأنشطة المستخدمة": "Activities used", "مقارنة بالجلسة السابقة (Assessment)": "Compared with the previous session (Assessment)", "ملاحظة الأخصائي عن الجلسة": "Therapist's note on the session",
    "إلزامية — لا يتم الحفظ بدونها": "Required — can't save without it", "معاينة نص SOAP": "SOAP text preview", "احفظ الملاحظة أولاً، بعدها نزّل PDF.": "Save the note first, then download the PDF.",
    "حذف ملاحظة الجلسة نهائياً؟": "Permanently delete this session note?", "هدف واحد على الأقل عملت عليه اليوم": "at least one goal worked on today", "نسبة الدقة للهدف": "accuracy for goal",
    "مستوى التلقين للهدف": "prompt level for goal", "ملاحظتك عن الجلسة": "your note on the session", "لا يمكن الحفظ قبل إكمال:": "Can't save before completing:",
    "تم حفظ ملاحظة الجلسة ✓": "Session note saved ✓", "ما في ملاحظات جلسات بهالفترة.": "No session notes in this period.",
    "S: المعطيات الذاتية · O: الأداء على الأهداف · A: التقييم · P: خطة الجلسة القادمة": "S: subjective · O: performance on goals · A: assessment · P: plan for next session",
    // quality
    "متوسط القسم": "Department average", "مسودات:": "Drafts:", "لا توجد مسودات.": "No drafts.", "يحتاجون تدريباً أو إشرافاً إضافياً:": "Need extra training or supervision:",
    "إجراءات متأخرة:": "Overdue actions:", "لا توجد تدقيقات بعد. ابدأ بـ «تدقيق جديد».": "No audits yet. Start with «New audit».", "معتمد": "Submitted", "وضع التصحيح الموثّق": "Documented correction mode",
    "هذا التدقيق معتمد ومقفل. أي حفظ هنا يحتاج سبب تصحيح، ويُسجّل في سجل التدقيق مع النتيجة قبل وبعد.": "This audit is submitted and locked. Any save here needs a correction reason and is logged with the score before and after.",
    "لا توجد ملفات مسندة لهذا الأخصائي في هذا المركز.": "No files are assigned to this therapist in this center.", "الطفل / الخطة": "Child / plan", "أداء الطفل موثّق؟": "Child's performance documented?",
    "مستوى التلقين موثّق؟": "Prompt level documented?", "الأهداف المختارة من الخطة:": "Goals chosen from the plan:", "الاقتراح:": "Suggestion:", "قرار المدقق…": "Auditor's decision…",
    "تمت المراجعة": "Reviewed", "اختر ملفات وخططاً أولاً.": "Choose files and plans first.", "جلسة غياب / إلغاء": "Absent / cancelled session",
    "لا توجد ملاحظات جلسات جديدة لهذا الأخصائي في هذا الشهر.": "No new session notes for this therapist this month.", "عولج": "Addressed", "لم يُعالج": "Not addressed",
    "مستثنى بمبرر": "Excluded with reason", "غير نشط": "Inactive", "بانتظار المراجعة": "Awaiting review", "ملف": "File", "الهدف": "Goal", "جلسات": "Sessions", "موثّق": "Documented",
    "مبرر عدم المعالجة": "Reason not addressed", "اختر خططاً للمراجعة.": "Choose plans to review.", "لا ينطبق": "N/A", "المعيار المرتبط": "Related criterion",
    "إجراء تصحيحي": "Corrective action", "تدريب": "Training", "معايير بدون درجة:": "Criteria without a score:", "جلسات بانتظار مراجعتك:": "Sessions awaiting your review:",
    "اعتماد التدقيق": "Submit audit", "عرض التقرير": "View report", "حذف المسودة": "Delete draft", "حذف هذه المسودة نهائياً؟": "Permanently delete this draft?",
    "اختر الأخصائي وشهر التدقيق.": "Choose the therapist and the audit month.", "ملف واحد على الأقل": "at least one file", "المشكلة لكل إجراء تصحيحي": "the issue for each corrective action",
    "قبل الاعتماد ينقص:": "Missing before submitting:", "سبب التصحيح": "Correction reason", "حفظ التصحيح": "Save correction", "السبب مطلوب": "A reason is required",
    "بعد الاعتماد يُقفل التدقيق ويظهر للأخصائي، وأي تعديل لاحق يحتاج سبب تصحيح موثّق. اعتماد؟": "After submitting, the audit is locked and shown to the therapist; any later change needs a documented reason. Submit?",
    "تم اعتماد التدقيق ✓": "Audit submitted ✓", "تم حفظ التصحيح وتسجيله ✓": "Correction saved and logged ✓", "تم حفظ المسودة ✓": "Draft saved ✓", "متابعة التدقيق": "Audit follow-up",
    "تصحيح موثّق": "Documented correction", "المعيار": "Criterion", "الدرجة": "Score", "ملاحظة المدقق": "Auditor's note", "الدليل": "Evidence", "التوصية": "Recommendation",
    "إدارة الإجراءات": "Manage actions", "لا توجد إجراءات.": "No actions.", "سجل التدقيق": "Audit log", "تقرير التدقيق الشهري لجودة التوثيق": "Monthly documentation quality audit report",
    "النتيجة حسب المحور": "Score by domain", "نطاق المراجعة": "Review scope", "الجلسات المتوافقة": "Compliant sessions", "نقاط القوة": "Strengths", "مجالات تحتاج إلى تحسين": "Areas for improvement",
    "خطة الإجراءات التصحيحية": "Corrective action plan", "لا توجد إجراءات تصحيحية مطلوبة.": "No corrective actions required.", "الأداء التاريخي": "Historical performance",
    "آخر نتيجة": "Latest score", "مقارنة بالتدقيق السابق": "Compared with the previous audit", "متوسط القسم لنفس الشهر": "Department average for the same month",
    "إجراءات مطلوبة لم تكتمل": "Required actions not completed", "لا توجد تدقيقات معتمدة بعد.": "No submitted audits yet.", "اتجاه النتيجة": "Score trend", "نتيجتي": "My score",
    "آخر تدقيق حسب المحور مقابل متوسط القسم": "Latest audit by domain vs. department average", "النتيجة": "Score", "لا توجد ملاحظات تكررت في أكثر من تدقيق.": "No finding repeated across audits.",
    "تدريبات مكتملة:": "Completed trainings:", "قبل وبعد الإجراء": "Before and after the action", "تعديل الإجراء": "Edit action", "الوزن": "Weight", "معيار": "Criterion",
    "استرجاع المعايير الافتراضية؟": "Restore the default criteria?", "في معيار بدون نص.": "A criterion has no text.", "تم حفظ المعايير ✓": "Criteria saved ✓",
    "لا توجد تدقيقات معتمدة في هذه الفترة بعد.": "No submitted audits in this period yet.", "(غير معروف)": "(unknown)",
    "ممتاز": "Excellent", "جيد جداً": "Very good", "مُرضٍ": "Satisfactory", "يحتاج إلى تحسين": "Needs improvement", "يحتاج إلى تحسين عاجل": "Needs urgent improvement",
    "متوافق": "Compliant", "هدف غير موجود في الخطة": "Goal not in the plan", "توثيق غير كافٍ": "Insufficient documentation", "هدف غير نشط (منجز/متوقف)": "Inactive goal (achieved/stopped)",
    "هدف سريري إضافي": "Additional clinical goal", "مفتوح": "Open", "قيد التنفيذ": "In progress", "مكتمل": "Completed", "النطق واللغة": "Speech and Language",
    "جودة الخطط العلاجية": "Treatment plan quality", "أهداف SMART: محددة، قابلة للقياس، واقعية، ذات صلة، ومحددة بزمن": "SMART goals: specific, measurable, achievable, relevant, time-bound",
    "الأهداف مرتبطة بنتائج التقييم": "Goals linked to assessment results", "خط أساس واضح لكل هدف": "Clear baseline for each goal", "استراتيجيات تدخل مناسبة": "Appropriate intervention strategies",
    "معايير قياس مناسبة": "Appropriate measurement criteria", "معايير إتقان محددة": "Defined mastery criteria", "أولويات علاجية مناسبة": "Appropriate therapy priorities",
    "أهداف فردية وليست قوالب عامة": "Individual goals, not generic templates", "مواعيد مراجعة وإعادة تقييم مناسبة": "Appropriate review and re-evaluation dates",
    "اتساق الخطة مع التشخيص والاحتياجات الوظيفية": "Plan consistent with diagnosis and functional needs", "جودة ملاحظات الجلسات اليومية": "Quality of daily session notes",
    "تحديد واضح للأهداف المستهدفة في الجلسة": "Clear identification of the session's target goals", "وصف الأنشطة والتدخلات": "Description of activities and interventions",
    "توثيق استجابة الطفل": "Documentation of the child's response", "بيانات أداء موضوعية": "Objective performance data", "مستويات التلقين والمساعدة": "Prompt and support levels",
    "وصف التقدم أو الصعوبات": "Description of progress or difficulties", "مصطلحات سريرية مناسبة": "Appropriate clinical terminology", "توثيق فردي غير مكرر": "Individual, non-repetitive documentation",
    "اتساق الملاحظة مع الجلسة الفعلية": "Note consistent with the actual session", "الإنجاز في الوقت المحدد وتوثيق هوية الأخصائي": "Timely completion and therapist identification",
    "توافق الجلسات مع الخطة العلاجية": "Session alignment with the treatment plan", "صحة الهدف: الهدف المختار موجود في الخطة المعتمدة السارية": "Goal validity: the chosen goal is in the active approved plan",
    "صلة النشاط بالهدف المختار": "Activity relevant to the chosen goal", "اتساق التوثيق: الملاحظة تصف عملاً على الهدف فعلاً": "Documentation consistency: the note describes work on the goal",
    "توثيق أداء الطفل على الهدف": "Child's performance on the goal documented", "اتساق القياس مع معيار الهدف": "Measurement consistent with the goal's criterion",
    "توثيق مستوى التلقين": "Prompt level documented", "استمرارية متابعة الهدف عبر الجلسات (تغطية الأهداف)": "Goal follow-up across sessions (goal coverage)",
    "توثيق التقدم السريري": "Clinical progress documentation", "المقارنة مع الأداء في خط الأساس": "Comparison with baseline performance", "الأداء عبر عدة جلسات": "Performance across several sessions",
    "تغيّر مستويات التلقين": "Change in prompt levels", "التقدم نحو معيار الإتقان": "Progress toward the mastery criterion", "تحديد المعيقات": "Identification of barriers",
    "تعديل استراتيجيات التدخل عند الحاجة السريرية": "Adjusting strategies when clinically needed", "توصيات مناسبة بالاستمرار أو التعديل أو الخروج": "Appropriate recommendations to continue, modify or discharge",
    "معايير التوثيق المهني": "Professional documentation standards", "اكتمال بيانات تعريف الطفل في كل مستند": "Complete child identification in every document",
    "التوقيع والختم والتاريخ": "Signature, stamp and date", "لغة مهنية واضحة وخالية من الأخطاء": "Clear professional language without errors",
    "اكتمال الحقول المطلوبة في النماذج": "Required form fields completed", "حفظ المستندات في ملف الطفل في الوقت المحدد": "Documents saved to the child's file on time",
    "الالتزام بالخصوصية وعدم نسخ بيانات أطفال آخرين": "Privacy respected; no copying of other children's data",
    "يناير": "January", "فبراير": "February", "مارس": "March", "أبريل": "April", "مايو": "May", "يونيو": "June", "يوليو": "July", "أغسطس": "August", "سبتمبر": "September", "أكتوبر": "October", "نوفمبر": "November", "ديسمبر": "December",
    // plan / report upload
    "القراءة التلقائية تعمل مع ملفات Word (.docx) فقط. ملف PDF أو صورة يُحفظ كمرفق كما هو.": "Automatic reading works with Word (.docx) files only. A PDF or image is kept as an attachment.",
    "المتصفح قديم ولا يدعم قراءة الملف. حدّث المتصفح أو استخدم Chrome.": "The browser is too old to read the file. Update it or use Chrome.",
    "تعذّر قراءة الملف. تأكد أنه ملف Word سليم.": "Could not read the file. Make sure it is a valid Word file.",
    "لم يتم العثور على أهداف في جدول «الأهداف قصيرة المدى».": "No goals were found in the «short-term goals» table.",
    "تشخيص النطق واللغة": "Speech and language diagnosis", "تشخيص العلاج الوظيفي": "OT diagnosis", "المشاركون في إعداد الخطة": "Plan participants", "عدد الجلسات الأسبوعية": "Sessions per week",
    "مدة الجلسة": "Session length", "مدة الخطة": "Plan duration", "المقاييس المقننة": "Standardized tests", "أدوات التقييم": "Assessment tools", "اللغة الاستقبالية": "Receptive language",
    "اللغة التعبيرية": "Expressive language", "التقليد الصوتي": "Vocal imitation", "النطق وإنتاج الأصوات": "Articulation and sound production", "فحص أعضاء النطق": "Oral-peripheral exam",
    "الطلاقة": "Fluency", "الصوت": "Voice", "البلع والتغذية": "Swallowing and feeding", "نقاط الضعف": "Weaknesses", "مبررات الخطة": "Plan rationale", "المتابعة": "Follow-up", "ولي الأمر": "Guardian",
    "اسمح بالنوافذ المنبثقة لهذا الموقع ثم أعد المحاولة.": "Please allow pop-ups for this site and try again.", "لم يتم ضبط رابط الخادم (Apps Script).": "The server (Apps Script) link is not set.",
    "تعذر الاتصال بالخادم. تحقق من الإنترنت ومن رابط Apps Script.": "Could not reach the server. Check the internet and the Apps Script link.",
    "مسودة": "Draft", "نهائي": "Final", "حالة التقرير": "Report status",    "كل الخطط والتقارير": "All plans and reports", "الأحدث تعديلاً أولاً": "most recently edited first", "| جدول |": "| table |", "الخطة التربوية الفردية للعلاج الوظيفي": "Individualized occupational therapy plan", "تقارير قسم العلاج الوظيفي": "Occupational Therapy Reports", "العلاج الوظيفي": "Occupational therapy", "قسم العلاج الوظيفي": "Occupational Therapy Department", "أخصائي العلاج الوظيفي": "Occupational Therapist", "نموذج OT_TP": "OT_TP template", "اكتب ما لاحظته (إلزامي)": "Write what you observed (required)", "التعرّف (استقبالي)": "Identifies (receptive)", "التسمية (تعبيري)": "Names (expressive)", "الفهم (استقبالي)": "Understands (receptive)", "الاستخدام (تعبيري)": "Uses (expressive)", "يتعرّف": "Identifies", "يتعرّف جزئياً": "Partly identifies", "لا يتعرّف": "Does not identify", "يسمّيها": "Names them", "يسمّي بعضها": "Names some", "لا يسمّي": "Does not name", "تشخيص العلاج الوظيفي (فارغ = لا يوجد)": "OT diagnosis (empty = none)", "المقاييس المقننة المستخدمة (فارغ = لا يوجد)": "Standardized tests used (empty = none)", "ملاحظة جلسة": "Session note", "المعطيات الذاتية (Subjective)": "Subjective (S)", "الحضور مع الطفل": "Attending with the child", "الحضور مع الطفلة": "Attending with the child",
    "حالة الطفل في الجلسة": "The child's state in the session", "حالة الطفلة في الجلسة": "The child's state in the session", "ما ذكره الأهل": "What the parents reported",
    "الأهداف التي عملت عليها اليوم (Objective)": "Goals worked on today (Objective)", "+ إضافة هدف": "+ Add goal", "التقييم (Assessment)": "Assessment (A)", "التقييم العام للجلسة": "Overall session assessment",
    "الخطة للجلسة القادمة (Plan)": "Plan for the next session (P)", "الخطوة القادمة": "Next step", "التدريب المنزلي (اختياري)": "Home practice (optional)", "حفظ ملاحظة الجلسة": "Save session note", "جداول البيانات": "data tables", "فقرة بخلفية خفيفة": "lightly shaded paragraph", "عنوان ملوّن (أخضر / كهرماني / أزرق رمادي)": "coloured heading (green / amber / blue-grey)",
  });

  // ------------------------------------------------------------------ templates ({0}, {1} = any text, translated too)
  const TPL = [
    ["ملاحظات الجلسات SOAP ({0})", "Session notes SOAP ({0})"], ["⬆ رفع خطة جاهزة (ملف)", "⬆ Upload a ready plan (file)"], ["⬆ رفع تقرير جاهز (ملف)", "⬆ Upload a ready report (file)"],
    ["حذف ملف {0} نهائياً مع كل خططه وتقاريره؟ لا يمكن التراجع.", "Permanently delete {0}'s file with all plans and reports? This can't be undone."],
    ["⚠ رقم الملف داخل الخطة ({0}) لا يطابق ملف هذا الطفل ({1}). تأكد إنك رافع الخطة الصحيحة.", "⚠ The file number in the plan ({0}) doesn't match this child's file ({1}). Make sure it is the right plan."],
    ["⚠ رقم الملف داخل التقرير ({0}) لا يطابق ملف هذا الطفل ({1}). تأكد إنك رافع التقرير الصحيح.", "⚠ The file number in the report ({0}) doesn't match this child's file ({1}). Make sure it is the right report."],
    ["✓ انقرأت الخطة من الملف، وكل بند معبّى رح ينزل بمكانه بالموقع (والفاضي بيضل فاضي): {0}.", "✓ The plan was read; every filled item goes to its field (empty items stay empty): {0}."],
    ["انقرأ من الملف: {0}. الفاضي بيضل فاضي.", "Read from the file: {0}. Empty items stay empty."],
    ["«{0}» ما عاد مستخدم بالموقع: اختر نوع تقرير تاني.", "«{0}» is no longer used: choose another report type."],
    ["تمت تعبئة حالة الأهداف والمستوى الحالي من {0} ملاحظة جلسة ({1}). راجعها قبل الحفظ.", "Goal status and current level were filled from {0} session notes ({1}). Review before saving."],
    ["اسم الأخصائي بالإنجليزي مش موجود ({0}): {1}.", "The therapist's English name is missing ({0}): {1}."],
    ["الهدف طويل المدى {0}: {1}", "Long-term goal {0}: {1}"], ["الهدف قصير المدى {0}: {1}", "Short-term goal {0}: {1}"],
    ["ما إله نص إنجليزي", "has no English text"], ["ما إله نص عربي", "has no Arabic text"], ["مكتوب باللغة الثانية", "written in the other language"],
    ["المستند إنجليزي — هدول لسا بالعربي:", "English document — these are still in Arabic:"], ["المستند عربي — هدول لسا بالإنجليزي:", "Arabic document — these are still in English:"],
    ["{0} سطر بالنص النهائي (ترجمه بالخانة فوق ثم «توليد النص»، أو عدّله بالنص مباشرة)", "{0} lines in the final text (translate them in the fields above then «Generate text», or edit the text directly)"],
    ["{0} من أهداف الخطة المرتبطة ما إلها نص إنجليزي: افتح الخطة، بدّل لغتها، واكتب الأهداف.", "{0} goals of the linked plan have no English text: open the plan, switch its language and write the goals."],
    ["«{0}» — ملاحظة «{1}»", "«{0}» — note «{1}»"],
    ["يوجد {0} هدف قصير المدى بدون معيار رقمي (بند C9 حرج). الحفظ على أي حال؟", "{0} short-term goals have no numeric criterion (critical item C9). Save anyway?"],
    ["حذف «{0}» للمريض {1} ({2}) نهائياً؟ لا يمكن التراجع.", "Permanently delete «{0}» for {1} ({2})? This can't be undone."],
    ["حذف «{0}» للمريض {1} نهائياً؟ لا يمكن التراجع.", "Permanently delete «{0}» for {1}? This can't be undone."],
    ["تم رفع {0} ملف", "{0} files uploaded"], ["تم استيراد {0} ملاحظة جلسة. راجع كل جلسة واعتمدها.", "{0} session notes imported. Review and approve each one."],
    ["مجموع الأوزان لازم يكون 100% (حالياً {0}%)", "Weights must total 100% (now {0}%)"], ["تم: {0} عنصر مستحق، أُرسلت {1} رسالة", "Done: {0} items due, {1} e-mails sent"],
    ["الأهداف ({0} هدف قصير المدى)", "Goals ({0} short-term goals)"], ["راجع الأهداف المستخرجة ({0}) وصحّح أي خطأ قبل الحفظ:", "Review the extracted goals ({0}) and fix any error before saving:"],
    ["Clinical supervisor signature and stamp ({0})", "Clinical supervisor signature and stamp ({0})"],
    ["{0} مهارة", "{0} skills"], ["لازم تكتب ملاحظتك لكل بند مش سليم أو جزئي ({0}): {1}", "Write your note for every item that is not normal / is partial ({0}): {1}"], ["ملاحظة جلسة — {0}", "Session note — {0}"], ["في «{0}» لهالطفل انحفظ اليوم.\n\nبدك تحفظ التعديلات عليه نفسه بدل ما ينعمل ملف جديد؟\n\nموافق = تعديل الملف المحفوظ   ·   إلغاء = ملف جديد منفصل", "A «{0}» was already saved today for this child.\n\nSave your changes to that one instead of creating a new file?\n\nOK = update the saved file   ·   Cancel = a separate new file"],
    ["{0} مريض", "{0} patients"], ["{0} مستند", "{0} documents"],
    ["متأخر {0} يوم", "{0} days overdue"], ["بعد {0} يوم", "in {0} days"],
    ["مرحباً {0}", "Welcome {0}"], ["مرحباً", "Welcome"],
    ["تقرير مستحق (بعد {0})", "Report due (after {0})"],
    ["قادمة خلال 30 يوماً ({0})", "Coming in 30 days ({0})"], ["الخطط العلاجية ({0})", "Treatment plans ({0})"], ["التقارير ({0})", "Reports ({0})"],
    ["حذف ملف {0} نهائياً مع كل خططه وتقاريره؟ لا يمكن التراجع.", "Permanently delete {0}'s file with all plans and reports? This can't be undone."],
    ["التوقيع والختم — {0}", "Signature and stamp — {0}"], ["لا يوجد {0}", "No {0}"], ["رفع {0}", "Upload {0}"], ["تم رفع {0}", "{0} uploaded"], ["حذف {0}؟", "Delete {0}?"],
    ["آخر {0} من {1}", "latest {0} of {1}"], ["(آخر {0})", "(latest {0})"],
    ["٤. معاينة ({0} صف صالح · {1} ناقص)", "4. Preview ({0} valid rows · {1} incomplete)"], ["٤. معاينة ({0} صف صالح)", "4. Preview ({0} valid rows)"],
    ["استيراد {0} مريض", "Import {0} patients"], ["جاري الاستيراد… {0}", "Importing… {0}"],
    ["{0} تاريخ ميلاد لم يُفهم (مثال: «{1}»).", "{0} dates of birth couldn't be read (e.g. “{1}”)."],
    ["جديد: {0}", "New: {0}"], ["عمود {0}", "Column {0}"],
    ["تعذر تحميل الصفحة: {0}", "Couldn't load the page: {0}"], ["تعذر إنشاء الملف: {0}", "Couldn't create the file: {0}"], ["تعذر قراءة الملف: {0}", "Couldn't read the file: {0}"],
    ["للتقرير الإنجليزي ينقص: {0}", "Missing for the English report: {0}"], ["للمستند الإنجليزي ينقص: {0}", "Missing for the English document: {0}"],
    ["{0} و {1}", "{0} and {1}"], ["الهدف طويل المدى {0}", "Long-term goal {0}"],
    ["اقتراحات أهداف طويلة المدى لهذا المجال ({0}) — إذا الخانة معبّاية، الاقتراح بينضاف كهدف طويل جديد تحت نفس الهدف العام", "Long-term goal suggestions for this domain ({0}) — if the box is filled, the suggestion is added as a new long-term goal"], ["تنبيه: {0} سطر بالنص لسا بالعربي (نص مكتوب يدوياً). ترجمه بنفسك قبل التنزيل.", "Note: {0} line(s) are still in Arabic (typed by hand). Translate them before downloading."], ["(في الخطة: {0})", "(In the plan: {0})"],
    ["يوجد {0} هدف قصير المدى بدون معيار رقمي (بند C9 حرج). الحفظ على أي حال؟", "{0} short-term goal(s) have no numeric criterion (critical item C9). Save anyway?"],
    ["تم: {0} عنصر مستحق، أُرسلت {1} رسالة", "Done: {0} items due, {1} emails sent"],
    ["{0} عنصر مستحق — الإيميل غير مفعّل بعد (أدخل إعدادات SMTP)", "{0} items due — email is not enabled yet"],
    ["{0} · التذكير يبدأ قبل {1} يوم من الموعد ويستمر حتى {2} أيام بعده", "{0} · Reminders start {1} day(s) before the due date and continue {2} day(s) after"],
    ["التذكير يبدأ قبل {0} يوم من الموعد ويستمر حتى {1} أيام بعده", "Reminders start {0} day(s) before the due date and continue {1} day(s) after"],
    ["الصق رابط Apps Script (Web app) الذي ينتهي بـ {0}", "Paste the Apps Script (Web app) link that ends with {0}"],
    ["{0} — {1}", "{0} — {1}"],
  ].map(([ar, en]) => {
    const keys = [];
    const re = new RegExp("^" + ar.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{(\d)\}/g, (_, n) => { keys.push(+n); return "(.+?)"; }) + "$");
    return { re, keys, en };
  });

  // Phrases that may appear inside longer text (longest first). Only multi-word phrases, to keep data safe.
  let PHRASES = null;
  function phrases() {
    if (PHRASES) return PHRASES;
    PHRASES = Object.keys(D).filter((k) => /\s/.test(k.trim()) && k.length >= 6).sort((a, b) => b.length - a.length);
    return PHRASES;
  }

  const AR = /[؀-ۿ]/;
  function t(str) {
    if (lang !== "en" || str == null) return str;
    const s = String(str);
    if (!AR.test(s)) return s;
    const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], core = s.trim();
    if (D[core] !== undefined) return lead + D[core] + trail;
    for (const tp of TPL) {
      const m = core.match(tp.re);
      if (m) {
        let out = tp.en;
        tp.keys.forEach((k, i) => { out = out.replace("{" + k + "}", t(m[i + 1])); });
        return lead + out + trail;
      }
    }
    // known phrases inside longer text (e.g. "Error: …", "… · Reminders …"), and single words in brackets "(سارية)"
    let out = core.replace(/\(([^()]+)\)/g, (m, w) => (D[w.trim()] !== undefined ? "(" + D[w.trim()] + ")" : m));
    for (const p of phrases()) if (out.indexOf(p) >= 0) out = out.split(p).join(D[p]);
    return lead + out + trail;
  }

  // ------------------------------------------------------------------ DOM
  const SKIP = "textarea, script, style, [data-notr], [contenteditable]";
  const ATTRS = ["placeholder", "title", "aria-label", "alt"];
  function fixAttrs(el) {
    if (el.closest("[data-notr]")) return;
    for (const a of ATTRS) { const v = el.getAttribute(a); if (v && AR.test(v)) { const w = t(v); if (w !== v) el.setAttribute(a, w); } }
  }
  function fixNode(n) {
    if (n.nodeType === 3) {
      const p = n.parentElement;
      if (!p || p.closest(SKIP) || !AR.test(n.nodeValue)) return;
      // <option> without value: keep the Arabic value before translating its text
      if (p.tagName === "OPTION" && !p.hasAttribute("value")) p.setAttribute("value", p.textContent);
      const v = t(n.nodeValue);
      if (v !== n.nodeValue) n.nodeValue = v;
      return;
    }
    if (n.nodeType !== 1 || n.closest("[data-notr]")) return;
    if (n.matches(SKIP)) { fixAttrs(n); return; }
    for (const a of ATTRS) {
      const v = n.getAttribute && n.getAttribute(a);
      if (v && AR.test(v)) { const w = t(v); if (w !== v) n.setAttribute(a, w); }
    }
    const walker = document.createTreeWalker(n, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: (x) => (x.nodeType === 1 && x.matches(SKIP) ? (fixAttrs(x), NodeFilter.FILTER_REJECT) : NodeFilter.FILTER_ACCEPT),
    });
    let x = walker.nextNode();
    const list = [];
    while (x) { list.push(x); x = walker.nextNode(); }
    list.forEach((y) => {
      if (y.nodeType === 3) fixNode(y);
      else for (const a of ATTRS) { const v = y.getAttribute(a); if (v && AR.test(v)) { const w = t(v); if (w !== v) y.setAttribute(a, w); } }
    });
  }

  function start() {
    if (lang !== "en") return;
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
    const run = (muts) => muts.forEach((m) => {
      if (m.type === "characterData") fixNode(m.target);
      else if (m.type === "attributes") fixNode(m.target);
      else m.addedNodes.forEach(fixNode);
    });
    new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    if (document.body) fixNode(document.body);
    const c = window.confirm.bind(window), al = window.alert.bind(window);
    window.confirm = (m) => c(t(m));
    window.alert = (m) => al(t(m));
  }

  window.I18N = {
    get lang() { return lang; },
    t,
    add(map) { Object.assign(D, map); PHRASES = null; },
    setLang(l) { try { localStorage.setItem("ui_lang", l); } catch (_) {} location.reload(); },
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
