// Arabic for the admin area. Fixed text in the page is translated automatically;
// text built by scripts goes through T("... {0}", value).
// Anything inside [data-no-i18n] (test titles, questions, names) is never touched.
(function () {
  "use strict";
  var AR = {
    // frame
    "Teacher area": "منطقة المعلم", "Home": "الرئيسية", "Tests": "الاختبارات", "Students": "الطلاب", "Admins": "المشرفون",
    "View website": "عرض الموقع", "Notifications": "الإشعارات", "Account": "الحساب", "Sign out": "تسجيل الخروج",
    "Loading…": "جارٍ التحميل…", "No submissions yet.": "لا توجد إجابات بعد.", "Could not load notifications.": "تعذر تحميل الإشعارات.",
    "Needs grading": "تحتاج تصحيحًا", "just now": "الآن", "{0} min ago": "منذ {0} دقيقة", "{0} h ago": "منذ {0} ساعة", "{0} d ago": "منذ {0} يوم",
    "submitted": "سلّم", "{0} just submitted {1}": "سلّم {0} للتو: {1}", "{0} new submissions": "إجابات جديدة: {0}",
    "Sidebar": "القائمة الجانبية", "Sidebar control": "شكل القائمة", "Expanded": "مفتوحة", "Collapsed": "مطوية", "Expand on hover": "تفتح عند التمرير",
    "Resize sidebar": "تغيير عرض القائمة", "Switch to dark mode": "الوضع الداكن", "Switch to light mode": "الوضع الفاتح", "Admin": "مشرف",
    "Checking your session…": "جارٍ التحقق من الجلسة…", "Couldn't load configuration.": "تعذر تحميل الإعدادات.",
    "Couldn't load configuration. Please refresh.": "تعذر تحميل الإعدادات. حدّث الصفحة.", "Request failed ({0}).": "فشل الطلب ({0}).",
    "request failed": "فشل الطلب", "Internal server error.": "حدث خطأ في الخادم.",
    // page titles
    "Dashboard — Amr Mohamed Ahmed": "لوحة التحكم — عمرو محمد أحمد", "Tests — Amr Mohamed Ahmed": "الاختبارات — عمرو محمد أحمد",
    "Quiz results — Amr Mohamed Ahmed": "نتائج الاختبار — عمرو محمد أحمد", "Students — Amr Mohamed Ahmed": "الطلاب — عمرو محمد أحمد",
    "Admins — Amr Mohamed Ahmed": "المشرفون — عمرو محمد أحمد", "Admin Sign In — Amr Mohamed Ahmed": "دخول المشرف — عمرو محمد أحمد",
    // dashboard
    "Welcome, {0}": "أهلًا، {0}", "Mr. Amr": "أ. عمرو", "Your tests and website at a glance": "نظرة سريعة على اختباراتك وموقعك", "New test": "اختبار جديد",
    "Waiting to be graded": "في انتظار التصحيح", "Open your tests": "افتح اختباراتك", "Online now": "المتصلون الآن", "Visitors in the last minute": "زوار آخر دقيقة",
    "Last 24 hours": "آخر 24 ساعة", "Pages opened": "صفحات مفتوحة", "Last 30 days": "آخر 30 يومًا", "Different visitors": "زوار مختلفون",
    "Different visitors ({0} pages opened)": "زوار مختلفون (صفحات مفتوحة: {0})", "Latest submissions": "أحدث الإجابات", "All students": "كل الطلاب", "← All students": "كل الطلاب", "Copy student link": "نسخ رابط الطلاب",
    "When a student submits a test, it appears here.": "عندما يسلّم طالب اختبارًا يظهر هنا.", "Show detailed visitor statistics": "عرض إحصاءات الزوار بالتفصيل",
    "Visits in the last 30 days": "الزيارات في آخر 30 يومًا", "Touch or point at the chart to see one day": "المس الرسم أو مرر فوقه لرؤية يوم محدد",
    "Top pages": "أكثر الصفحات زيارة", "Where they come from": "مصادر الزيارات", "Countries": "الدول", "Devices & browsers": "الأجهزة والمتصفحات",
    "AI assistant & contact, last 24h": "المساعد الذكي والتواصل، آخر 24 ساعة", "No message content is stored — only usage counts": "لا يُحفظ محتوى الرسائل، فقط أعداد الاستخدام",
    "Recent visitors": "أحدث الزوار", "Last 25 page views, newest first": "آخر 25 زيارة، الأحدث أولًا", "Time": "الوقت", "Page": "الصفحة", "From": "المصدر",
    "Location": "المكان", "Device": "الجهاز", "Direct": "مباشر", "mobile": "هاتف", "desktop": "كمبيوتر", "tablet": "جهاز لوحي",
    "No data yet — this fills in as visitors arrive.": "لا توجد بيانات بعد، ستظهر مع وصول الزوار.", "No visits recorded yet.": "لا توجد زيارات بعد.",
    "Chats started": "محادثات بدأت", "Messages sent": "رسائل مرسلة", "Quizzes completed": "اختبارات مكتملة", "Avg quiz score": "متوسط الدرجة",
    "Contact clicks (30d)": "نقرات التواصل (30 يومًا)", "Most-used AI tools (30d)": "أكثر أدوات المساعد استخدامًا (30 يومًا)",
    "Last updated {0} · refreshes automatically every 15s": "آخر تحديث {0} · يتحدث تلقائيًا كل 15 ثانية",
    "Couldn’t refresh the dashboard: {0}. Retrying automatically…": "تعذر تحديث اللوحة: {0}. ستتم إعادة المحاولة تلقائيًا…",
    "{0}s ago": "منذ {0} ثانية", "{0}m ago": "منذ {0} دقيقة", "{0}h ago": "منذ {0} ساعة", "{0}d ago": "منذ {0} يوم",
    "{0} views · {1} visitors": "الزيارات: {0} · الزوار: {1}",
    // tests
    "Your tests": "اختباراتك", "+ Create a new test": "+ إنشاء اختبار جديد", "Test": "الاختبار", "Status": "الحالة", "Questions": "الأسئلة", "Answers received": "الإجابات المستلمة", "Answers": "الإجابات",
    "No tests yet. Press “Create a new test” to make your first one.": "لا توجد اختبارات بعد. اضغط «إنشاء اختبار جديد» لعمل أول اختبار.",
    "How it works": "طريقة العمل", "Create a test and add your questions.": "أنشئ اختبارًا وأضف أسئلتك.", "Turn on “Open for students” and save.": "فعّل «متاح للطلاب» ثم احفظ.",
    "Press “Share” and send it to your students.": "اضغط «مشاركة» وأرسله إلى طلابك.", "Press “Results” to read their answers.": "اضغط «النتائج» لقراءة إجاباتهم.",
    "Advanced: connect Claude": "متقدم: ربط Claude", "Claude connector": "موصل Claude", "New token": "رمز جديد", "Revoke": "إلغاء الرمز",
    "Lets Claude create, edit and publish tests. A new token replaces the old one.": "يتيح لـ Claude إنشاء الاختبارات وتعديلها ونشرها. الرمز الجديد يلغي القديم.",
    "The current token will stop working. Continue?": "سيتوقف الرمز الحالي عن العمل. هل تريد المتابعة؟", "Token revoked.": "تم إلغاء الرمز.",
    "Copy now, it is shown only once.": "انسخه الآن، فلن يظهر مرة أخرى.", "URL:": "الرابط:", "Header name:": "اسم الترويسة:", "Header value:": "قيمة الترويسة:",
    "Results": "النتائج", "More actions": "المزيد", "Edit": "تعديل", "Copy link": "نسخ الرابط", "Share": "مشاركة", "Duplicate": "تكرار", "Delete": "حذف",
    "Draft": "مسودة", "Open · listed": "متاح · ظاهر للجميع", "Open · link only": "متاح · بالرابط فقط", "Manual grading": "تصحيح يدوي", "{0} to grade": "للتصحيح: {0}", "Code: {0}": "الرمز: {0}",
    "Link copied.": "تم نسخ الرابط.", "Link copied. Paste it in any app.": "تم نسخ الرابط. الصقه في أي تطبيق.", "Copy this link:": "انسخ هذا الرابط:",
    "Copy made. It is a draft until you open it for students.": "تم عمل نسخة. ستظل مسودة حتى تتيحها للطلاب.", "Test deleted.": "تم حذف الاختبار.",
    "Delete “{0}”?\n\nThis also deletes its {1} student attempt(s) and cannot be undone.": "حذف «{0}»؟\n\nسيتم حذف محاولات الطلاب أيضًا (العدد: {1}) ولا يمكن التراجع.",
    // editor
    "Edit test": "تعديل الاختبار", "← All tests": "كل الاختبارات", "Name your test": "سمِّ اختبارك", "Title": "العنوان", "e.g. Unit 3 — Past Tenses": "مثال: الوحدة 3 — الأزمنة الماضية",
    "Instructions for students (optional)": "تعليمات للطلاب (اختياري)", "Shown before the quiz starts": "تظهر قبل بدء الاختبار", "Choose who sees it": "اختر من يراه",
    "Open for students": "متاح للطلاب", "Anyone with the link can take it. Leave off while you are still writing.": "أي شخص معه الرابط يمكنه حله. اتركه مغلقًا أثناء الكتابة.",
    "Show it on the public tests page": "إظهاره في صفحة الاختبارات العامة", "Otherwise only people you send the link to can find it.": "وإلا فلن يصل إليه إلا من ترسل له الرابط.",
    "More settings (time limit, grading, levels)": "إعدادات أخرى (الوقت، التصحيح، المستويات)", "Time limit (minutes, optional)": "المدة بالدقائق (اختياري)", "No limit": "بلا حد",
    "Who can take it?": "من يمكنه حله؟", "Google sign-in or typed name": "حساب جوجل أو كتابة الاسم", "Google sign-in required": "حساب جوجل مطلوب", "Typed name only": "كتابة الاسم فقط",
    "After submitting, show the student…": "بعد التسليم، اعرض للطالب…", "Their score only": "الدرجة فقط", "Score + correct answers + explanations": "الدرجة + الإجابات الصحيحة + الشرح", "Nothing (just “thank you”)": "لا شيء (رسالة شكر فقط)",
    "Placement test (gives a CEFR level)": "اختبار تحديد مستوى (يعطي مستوى CEFR)", "Keep automatic grading on.": "أبقِ التصحيح التلقائي مفعلًا.", "Minimum % for:": "أقل نسبة لكل مستوى:",
    "Grade answers automatically when a student submits": "تصحيح الإجابات تلقائيًا عند التسليم",
    "Turn this off to just collect answers (like a survey) and grade later, or by hand, from the results page.": "أوقفه لجمع الإجابات فقط (كاستبيان) وتصحيحها لاحقًا أو يدويًا من صفحة النتائج.",
    "Write the questions": "اكتب الأسئلة", "Add a question:": "أضف سؤالًا:", "Multiple choice (one answer)": "اختيار من متعدد (إجابة واحدة)", "Multiple choice (one or more)": "اختيار من متعدد (إجابة أو أكثر)",
    "True / False": "صح / خطأ", "Essay": "مقالي", "Cancel": "إلغاء", "Save test": "حفظ الاختبار", "Saving…": "جارٍ الحفظ…",
    "Changing a correct answer does not re-grade attempts that were already submitted.": "تغيير الإجابة الصحيحة لا يعيد تصحيح المحاولات المسلّمة.",
    "Student link:": "رابط الطلاب:", "Copy": "نسخ", "(not open yet — tick “Open for students” and save)": "(غير متاح بعد: فعّل «متاح للطلاب» ثم احفظ)",
    "Saved. Share the student link above with your students.": "تم الحفظ. شارك الرابط أعلاه مع طلابك.", "Leave without saving your changes?": "الخروج دون حفظ التغييرات؟",
    "Multiple choice — one answer": "اختيار من متعدد — إجابة واحدة", "Multiple choice — one or more answers": "اختيار من متعدد — إجابة أو أكثر",
    "Question {0}": "السؤال {0}", "Question": "نص السؤال", "Type the question": "اكتب السؤال", "Points": "الدرجة", "Move up": "تحريك لأعلى", "Move down": "تحريك لأسفل",
    "Answer options — select the one correct answer": "الاختيارات: حدد الإجابة الصحيحة", "Answer options — tick every correct answer": "الاختيارات: علّم كل الإجابات الصحيحة",
    "Option {0}": "الاختيار {0}", "Mark option {0} as correct": "تحديد الاختيار {0} كإجابة صحيحة", "Remove option {0}": "حذف الاختيار {0}", "+ Add option": "+ إضافة اختيار",
    "Give partial credit": "منح درجة جزئية", "Otherwise the student must tick exactly the right set.": "وإلا فعلى الطالب اختيار المجموعة الصحيحة كاملة.",
    "The correct answer is": "الإجابة الصحيحة هي", "Correct answer": "الإجابة الصحيحة", "True": "صح", "False": "خطأ",
    "Key ideas the answer should contain": "الأفكار الأساسية المطلوبة في الإجابة",
    "One line per idea. Separate alternative words with commas — any one of them counts (e.g.": "فكرة في كل سطر. افصل الكلمات البديلة بفاصلة إنجليزية، وتكفي واحدة منها (مثل",
    "). The score is points × ideas found ÷ total ideas. Matching ignores capitals and punctuation, and matches whole words only.": "). الدرجة = درجة السؤال × الأفكار الموجودة ÷ كل الأفكار. المطابقة تتجاهل حالة الأحرف والترقيم وتطابق الكلمات الكاملة فقط.",
    "Idea {0}: word one, word two, …": "الفكرة {0}: كلمة، كلمة أخرى، …", "Remove idea {0}": "حذف الفكرة {0}", "+ Add idea": "+ إضافة فكرة", "Minimum words": "أقل عدد كلمات",
    "Leave all ideas empty and turn off auto-grading to mark this essay by hand.": "لتصحيح المقال يدويًا اترك الأفكار فارغة وأوقف التصحيح التلقائي.",
    "Extras: reading text, explanation, skill": "إضافات: نص قراءة، شرح، مهارة", "Skill (placement tests)": "المهارة (اختبارات المستوى)", "None": "بدون",
    "Grammar & vocabulary": "القواعد والمفردات", "Critical thinking": "التفكير الناقد", "Inference & reference": "الاستنتاج والإحالة",
    "Reading passage (optional; __word__ underlines)": "نص القراءة (اختياري؛ __word__ لوضع خط)", "Explanation shown after submitting (optional)": "شرح يظهر بعد التسليم (اختياري)", "Why is this the right answer?": "لماذا هذه هي الإجابة الصحيحة؟",
    "No questions yet — add one below.": "لا توجد أسئلة بعد، أضف سؤالًا بالأسفل.", "Delete question {0}?": "حذف السؤال {0}؟", "Students' stored answers to it are deleted when you save.": "ستُحذف إجابات الطلاب المحفوظة عليه عند الحفظ.",
    // results
    "Loading results…": "جارٍ تحميل النتائج…", "Auto-grade {0} pending": "تصحيح تلقائي للمنتظرة ({0})", "Download for Excel": "تنزيل لبرنامج Excel",
    "Questions ": "الأسئلة", "Tap a student to see their answers": "اضغط على طالب لرؤية إجاباته", "Search name or email": "ابحث بالاسم أو البريد",
    "Student": "الطالب", "Submitted": "وقت التسليم", "Time taken": "المدة", "Score": "الدرجة", "No one has taken this quiz yet.": "لم يحل أحد هذا الاختبار بعد.",
    "No attempts match your search.": "لا توجد محاولات مطابقة.", "How each question went": "أداء الطلاب في كل سؤال", "Based on graded answers only": "بناءً على الإجابات المصححة فقط",
    "Code {0}": "الرمز {0}", "open for students": "متاح للطلاب", "not open (draft)": "غير متاح (مسودة)", "auto-graded": "تصحيح تلقائي", "manual grading": "تصحيح يدوي",
    "Attempts": "المحاولات", "Different students": "طلاب مختلفون", "Average score": "متوسط الدرجات", "Best score": "أعلى درجة",
    "Graded": "تم التصحيح", "typed name": "اسم مكتوب", "{0}m {1}s": "{0} د {1} ث", "Not graded yet": "لم تُصحح بعد",
    "Average {0}% of {1} pt": "المتوسط {0}% من {1}", "Answers: {0}": "الإجابات: {0}", "Answered True: {0} · Answered False: {1} · Correct: {2}": "أجابوا صح: {0} · أجابوا خطأ: {1} · الصحيح: {2}",
    "No questions.": "لا توجد أسئلة.", "correct answer": "الإجابة الصحيحة", "student chose this": "اختارها الطالب", "Student answered:": "إجابة الطالب:", "Correct answer:": "الإجابة الصحيحة:",
    "No answer": "لا توجد إجابة", "Key ideas: {0}": "الأفكار الأساسية: {0}", "min {0} words": "أقل عدد كلمات {0}", "Not graded": "غير مصححة", "Correct": "صحيح", "Incorrect": "خطأ", "Partial": "جزئي",
    "Set by you": "صححتها بنفسك", "Reading text": "نص القراءة", "Comment for your records (optional)": "ملاحظة لك (اختياري)", "Save score": "حفظ الدرجة", "No answer was stored for this question.": "لم تُحفظ إجابة لهذا السؤال.",
    "Delete this attempt": "حذف هذه المحاولة", "Phone: {0}": "الهاتف: {0}", "Google sign-in": "دخول بجوجل", "Typed name (not verified)": "اسم مكتوب (غير موثق)", "submitted {0}": "سلّم {0}", "took {0}": "استغرق {0}",
    "Total score": "مجموع الدرجات", "Delete {0}'s attempt? This cannot be undone.": "حذف محاولة {0}؟ لا يمكن التراجع.", "Attempt deleted.": "تم حذف المحاولة.",
    "Enter the points to give for this answer.": "اكتب درجة هذه الإجابة.", "Score saved.": "تم حفظ الدرجة.", "Graded {0} attempt(s). Essays without key ideas still need a score from you.": "تم تصحيح المحاولات: {0}. المقالات بلا أفكار أساسية تحتاج تصحيحك.",
    "Could not export ({0}).": "تعذر التنزيل ({0}).", "No quiz selected. Go back to the quiz list.": "لم يتم اختيار اختبار. ارجع إلى قائمة الاختبارات.",
    // students
    "Tests taken": "عدد الاختبارات", "Average": "المتوسط", "Last test": "آخر اختبار", "No student matches your search.": "لا يوجد طالب مطابق.", "No one has taken a test yet.": "لم يحل أحد أي اختبار بعد.",
    "Students who typed their name (without Google) are matched by name and phone, so check for spelling differences.": "الطلاب الذين كتبوا أسماءهم (دون جوجل) تتم مطابقتهم بالاسم والهاتف، فانتبه لاختلاف الكتابة.",
    "Scores over time (oldest first)": "الدرجات عبر الوقت (الأقدم أولًا)",
    // admins
    "People who can sign in to this area": "من يمكنهم الدخول إلى هذه المنطقة", "Add an admin": "إضافة مشرف", "Email": "البريد الإلكتروني", "Name (optional)": "الاسم (اختياري)", "Add admin": "إضافة",
    "They sign in with Google using this email. An admin can see all student results and edit tests.": "يدخل بحساب جوجل بهذا البريد. يستطيع المشرف رؤية كل نتائج الطلاب وتعديل الاختبارات.",
    "Role": "الدور", "Added": "تاريخ الإضافة", "(you)": "(أنت)", "Owner": "المالك", "Remove": "إزالة",
    "Give {0} full access to tests and student results?": "منح {0} صلاحية كاملة على الاختبارات ونتائج الطلاب؟", "{0} can now sign in.": "يمكن الآن لـ {0} تسجيل الدخول.",
    "Remove {0}? They lose access immediately.": "إزالة {0}؟ سيفقد الدخول فورًا.", "Admin removed.": "تمت إزالة المشرف.",
    // sign in
    "Admin Dashboard": "لوحة المشرف", "Amr Mohamed Ahmed": "عمرو محمد أحمد", "English Language Supervisor": "موجه اللغة الإنجليزية", "Ministry of Education, Egypt": "وزارة التربية والتعليم، مصر",
    "“Thirty-two years in the classroom taught me one thing: you can’t improve what you don’t measure.”": "«اثنان وثلاثون عامًا في الفصل علمتني شيئًا واحدًا: لا يمكنك تحسين ما لا تقيسه.»",
    "Back to site": "العودة إلى الموقع", "Teacher sign in": "دخول المعلم",
    "Sign in to create tests, read your students' results and see your visitors. The easiest way is the Google button.": "سجّل الدخول لإنشاء الاختبارات ومتابعة نتائج طلابك وزوار موقعك. أسهل طريقة هي زر جوجل.",
    "Continue with Google": "المتابعة بحساب جوجل", "or": "أو", "Password": "كلمة المرور", "Sign in": "دخول", "This page is for the teacher. Students don't need to sign in here.": "هذه الصفحة للمعلم. لا يحتاج الطلاب إلى الدخول من هنا.",
    "Unavailable": "غير متاح", "Redirecting…": "جارٍ التحويل…", "Signing in…": "جارٍ الدخول…", "Signing in": "جارٍ الدخول", "Working": "جارٍ العمل", "Already signed in…": "أنت مسجل بالفعل…", "Checking access…": "جارٍ التحقق من الصلاحية…",
    "Redirecting to Google…": "جارٍ التحويل إلى جوجل…", "Couldn't load sign-in configuration.": "تعذر تحميل إعدادات الدخول.", "Couldn't load sign-in configuration. Please try again shortly.": "تعذر تحميل إعدادات الدخول. حاول بعد قليل.",
    "That account isn't authorized for this dashboard.": "هذا الحساب غير مصرح له بالدخول.", "Couldn't reach the server. Check your connection and try again.": "تعذر الاتصال بالخادم. تحقق من الإنترنت وحاول مجددًا.",
    "Couldn't start Google sign-in.": "تعذر بدء الدخول بجوجل.", "Incorrect email or password.": "البريد أو كلمة المرور غير صحيحة.", "Couldn't sign in. Please try again.": "تعذر الدخول. حاول مرة أخرى.",
  };
  var ar = !!(window.adminPrefs && window.adminPrefs.ar);
  function T(s) {
    var args = arguments;
    return String((ar && AR[s]) || s).replace(/\{(\d)\}/g, function (m, i) { return args[+i + 1] === undefined ? m : args[+i + 1]; });
  }
  window.T = T;
  window.adminLocale = ar ? "ar-EG-u-nu-latn" : undefined;
  if (!ar) return;

  var ATTRS = ["placeholder", "aria-label", "title", "data-label"];
  var SKIP = "script,style,textarea,code,[data-no-i18n]";
  function find(s) {
    var key = s.replace(/\s+/g, " ").trim();
    return key && AR[key] && AR[key] !== key ? AR[key] : null;
  }
  function text(n) {
    if (!n.parentElement || n.parentElement.closest(SKIP)) return;
    var out = find(n.nodeValue);
    if (out) n.nodeValue = (/^\s/.test(n.nodeValue) ? " " : "") + out + (/\s$/.test(n.nodeValue) ? " " : "");
  }
  function attrs(el) {
    if (el.closest("[data-no-i18n]")) return;
    ATTRS.forEach(function (a) {
      var out = el.hasAttribute(a) && find(el.getAttribute(a));
      if (out) el.setAttribute(a, out);
    });
  }
  function walk(root) {
    if (root.nodeType === 3) return text(root);
    if (root.nodeType !== 1) return;
    attrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) (n.nodeType === 3 ? text : attrs)(n);
  }
  function start() {
    var t = find(document.title);
    if (t) document.title = t;
    walk(document.body);
    new MutationObserver(function (list) {
      list.forEach(function (m) {
        if (m.type === "childList") m.addedNodes.forEach(walk);
        else if (m.type === "characterData") text(m.target);
        else attrs(m.target);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
