// Arabic for the student pages' buttons and instructions. Test questions and answers stay in English.
(function () {
  var AR = {
  "English Language Quizzes": "اختبارات اللغة الإنجليزية",
  "← Back to website": "العودة إلى الموقع",
  "Back to website": "العودة إلى الموقع",
  "Practice quizzes": "اختبارات تدريبية",
  "Pick a quiz to start. You can sign in with Google or just type your name.": "اختر اختبارًا لتبدأ. يمكنك الدخول بحساب جوجل أو كتابة اسمك فقط.",
  "Loading quizzes…": "جارٍ تحميل الاختبارات…",
  "No quizzes are open right now. Please check back soon.": "لا توجد اختبارات متاحة الآن. عد قريبًا.",
  "Looking for a quiz your teacher sent you? Open the link they gave you.": "تبحث عن اختبار أرسله معلمك؟ افتح الرابط الذي أرسله إليك.",
  "All quizzes": "كل الاختبارات",
  "Loading quiz…": "جارٍ تحميل الاختبار…",
  "Continue with Google": "المتابعة بحساب جوجل",
  "or": "أو",
  "Signed in as": "مسجل الدخول باسم",
  "Not you?": "لست أنت؟",
  "Your name": "اسمك",
  "Your phone / WhatsApp number": "رقم الهاتف / واتساب",
  "Start quiz": "ابدأ الاختبار",
  "← Back": "السابق",
  "Next →": "التالي",
  "Submit": "إرسال",
  "Submitting…": "جارٍ الإرسال…",
  "Thank you!": "شكرًا لك!",
  "Your result": "نتيجتك",
  "Your English level": "مستواك في الإنجليزية",
  "More quizzes": "اختبارات أخرى",
  "Your answers were submitted.": "تم إرسال إجاباتك.",
  "Time is up — your answers were submitted automatically.": "انتهى الوقت وتم إرسال إجاباتك تلقائيًا.",
  "Your answers were submitted. Your teacher will review your answers.": "تم إرسال إجاباتك وسيراجعها معلمك.",
  "Review": "المراجعة",
  "Correct": "صحيح",
  "Incorrect": "خطأ",
  "Partly correct": "صحيح جزئيًا",
  "Your answer:": "إجابتك:",
  "Correct answer:": "الإجابة الصحيحة:",
  "Explanation:": "الشرح:",
  "Show the reading text": "اعرض نص القراءة",
  "No answer": "لا توجد إجابة",
  "Select all the correct answers.": "اختر كل الإجابات الصحيحة.",
  "Please type your name first.": "اكتب اسمك أولًا.",
  "Please type your phone number.": "اكتب رقم هاتفك.",
  "Read each question carefully, then press Submit at the end.": "اقرأ كل سؤال بعناية ثم اضغط إرسال في النهاية.",
  "Type your full name": "اكتب اسمك بالكامل"
};
  var PATTERNS = [
    [/^Question (\d+) of (\d+)$/, "السؤال $1 من $2"],
    [/^Question (\d+)$/, "السؤال $1"],
    [/^([\d.]+) points?$/, "الدرجة: $1"],
    [/^(\d+) unanswered$/, "بدون إجابة: $1"],
    [/^(\d+) questions? · (\d+) min$/, "الأسئلة: $1 · الوقت: $2 دقيقة"],
    [/^(\d+) questions?$/, "الأسئلة: $1"],
    [/^(\d+) questions? · ([\d.]+) points?(?: · (\d+) minutes? once you start)?$/, function (m, q, p, t) {
      return "الأسئلة: " + q + " · الدرجات: " + p + (t ? " · الوقت: " + t + " دقيقة" : "");
    }],
  ];
  // Never translate what belongs to the test itself.
  var SKIP = "script,style,.q-prompt,.choice,#s-title,.quiz-card h3,.quiz-card p,[dir=ltr]";
  var ar = false;
  try { ar = localStorage.getItem("lang") === "ar"; } catch (e) {}

  function translate(s) {
    var k = s.trim();
    if (!k) return null;
    if (AR[k]) return s.replace(k, AR[k]);
    for (var i = 0; i < PATTERNS.length; i++) if (PATTERNS[i][0].test(k)) return s.replace(k, k.replace(PATTERNS[i][0], PATTERNS[i][1]));
    return null;
  }
  function walk() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      if (!n.parentElement || n.parentElement.closest(SKIP)) continue;
      var out = translate(n.nodeValue);
      if (out !== null && out !== n.nodeValue) n.nodeValue = out;
    }
    document.querySelectorAll("input[placeholder]").forEach(function (el) {
      if (AR[el.placeholder]) el.placeholder = AR[el.placeholder];
    });
  }

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "link-btn";
  btn.textContent = ar ? "English" : "العربية";
  btn.onclick = function () {
    try { localStorage.setItem("lang", ar ? "en" : "ar"); } catch (e) {}
    location.reload();
  };
  document.querySelector(".topbar-right").prepend(btn);
  if (!ar) return;
  document.documentElement.lang = "ar";
  document.documentElement.dir = "rtl";
  walk();
  new MutationObserver(walk).observe(document.body, { childList: true, subtree: true, characterData: true });
})();
