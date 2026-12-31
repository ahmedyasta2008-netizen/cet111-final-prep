// =========================================================================
// CET111 Smart Semantic Python Auto-Grader
// Evaluates student code for functional correctness (accepting shorthand,
// alternative valid idioms, and any variable names) and returns 0–100%.
// =========================================================================

function stripComments(code) {
  return code
    .split("\n")
    .map(line => {
      // Remove # comments outside quotes (simple heuristic)
      let inSingle = false, inDouble = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === "'" && !inDouble) inSingle = !inSingle;
        else if (ch === '"' && !inSingle) inDouble = !inDouble;
        else if (ch === "#" && !inSingle && !inDouble) return line.slice(0, i);
      }
      return line;
    })
    .join("\n");
}

function checkPythonSyntax(rawCode) {
  const clean = stripComments(rawCode);
  const lines = clean.split("\n");
  const issues = [];

  // 1. Check balanced (), [], {}
  let p = 0, b = 0, c = 0;
  let inS = false, inD = false;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (ch === "\\" && (inS || inD)) { i++; continue; }
    if (ch === "'" && !inD) inS = !inS;
    else if (ch === '"' && !inS) inD = !inD;
    else if (!inS && !inD) {
      if (ch === "(") p++; else if (ch === ")") p--;
      if (ch === "[") b++; else if (ch === "]") b--;
      if (ch === "{") c++; else if (ch === "}") c--;
    }
  }
  if (inS || inD) issues.push("فيه علامة تنصيص (Quote) مفتوحة ومش مقفولة.");
  if (p !== 0) issues.push("الأقواس الدائرية ( ) غير متوازنة.");
  if (b !== 0) issues.push("الأقواس المربعة [ ] غير متوازنة.");
  if (c !== 0) issues.push("الأقواس المعقوفة { } غير متوازنة.");

  // 2. Check missing colons & single '=' in if/elif/while
  const blockStarter = /^\s*(if|elif|else|for|while|def|with)\b/;
  for (let idx = 0; idx < lines.length; idx++) {
    const ln = lines[idx].trim();
    if (!ln) continue;
    // Skip ternary expressions like `x = a if cond else b` or comprehensions `[x for x in ...]`
    if (blockStarter.test(ln)) {
      // Must contain ':' somewhere (either at end or inline `if cond: stmt`)
      if (!ln.includes(":")) {
        issues.push(`السطر ${idx + 1}: نسيت النقطتين (:) في نهاية جملة ${ln.split(/\s+/)[0]}.`);
      }
      // Check single '=' in if/elif/while condition (before ':')
      if (/^(if|elif|while)\b/.test(ln)) {
        const condPart = ln.split(":")[0];
        // Replace ==, !=, <=, >=, := first
        const strippedOps = condPart.replace(/(==|!=|<=|>=|:=)/g, "");
        if (/=/.test(strippedOps)) {
          issues.push(`السطر ${idx + 1}: استخدمت (=) بدل (==) للمقارنة داخل الشرط!`);
        }
      }
    }
  }

  return issues;
}

// Per-question semantic rubric evaluators (each check accepts shorthand & alternative valid ways)
const QUESTION_GRADERS = {
  w_s2: (c) => ({
    checks: [
      { label: "إنشاء قاموس (Dictionary) لتخزين الأصناف", weight: 15, pass: /=\s*\{\s*\}|=\s*dict\s*\(/.test(c) },
      { label: 'حلقة while تتوقف عند إدخال "done"', weight: 30, pass: /\bwhile\b/.test(c) && /['"]done['"]/i.test(c) && (/\bbreak\b/.test(c) || /!=\s*['"]done['"]/i.test(c)) },
      { label: "تخزين الصنف في القاموس فقط إذا كانت الكمية > 0", weight: 25, pass: />\s*0/.test(c) && /\[.+\]\s*=|\.update\s*\(/.test(c) },
      { label: "طباعة القاموس وحساب مجموع الكميات (values)", weight: 30, pass: /\bprint\s*\(/.test(c) && (/sum\s*\([^)]*\.values\s*\(\s*\)/.test(c) || /\+=/.test(c)) }
    ],
    traps: [
      { test: /sum\s*\(\s*[a-zA-Z_]\w*\s*\)/.test(c) && !/\.values\s*\(\s*\)/.test(c), msg: "⚠️ انتبه: sum(stock) بتحاول تجمع الـ Keys (النصوص) وترفع TypeError! الصح sum(stock.values()).", penalty: 15 }
    ]
  }),

  w_s3: (c) => ({
    checks: [
      { label: "تعريف أو استخدام قاموس الحضور attendance", weight: 15, pass: /attendance|\{[^}]*['"]Ahmed['"]/.test(c) },
      { label: "الدوران على القاموس (for loop أو Dict Comprehension)", weight: 30, pass: /\bfor\b/.test(c) && (/\.items\s*\(\s*\)|\bin\s+[a-zA-Z_]\w*/.test(c)) },
      { label: "شرط الحضور >= 10 وتكوين القاموس الجديد", weight: 30, pass: />=\s*10|>\s*9/.test(c) && (/\[.+\]\s*=|\{[^}]+for\b/.test(c)) },
      { label: "طباعة القاموس الجديد وعدد الطلاب المؤهلين", weight: 25, pass: /\bprint\s*\(/.test(c) && (/len\s*\(/.test(c) || /\+=\s*1/.test(c)) }
    ],
    traps: [
      { test: />\s*10\b/.test(c) && !/>=\s*10/.test(c), msg: "⚠️ انتبه: السؤال بيقول '10 or more' يعني >= 10 مش > 10!", penalty: 10 }
    ]
  }),

  w_s1_q2: (c) => ({
    checks: [
      { label: "قراءة أعداد صحيحة باستخدام int(input(...))", weight: 20, pass: /int\s*\(\s*input\s*\(/.test(c) },
      { label: "حلقة while تتوقف عند إدخال 0", weight: 25, pass: /\bwhile\b/.test(c) && (/==\s*0/.test(c) && /\bbreak\b/.test(c) || /!=\s*0/.test(c)) },
      { label: "التحقق من العدد الفردي (% 2 != 0 أو % 2 == 1)", weight: 30, pass: /%\s*2\s*!=\s*0|%\s*2\s*==\s*1|if\s+\w+\s*%\s*2\s*:/.test(c) },
      { label: "حساب العدد والمجموع وطباعتهما", weight: 25, pass: /\bprint\s*\(/.test(c) && (/\+=\s*1|=\s*\w+\s*\+\s*1|len\s*\(/.test(c)) && (/\+=|sum\s*\(/.test(c)) }
    ],
    traps: []
  }),

  w_s4_q2: (c) => ({
    checks: [
      { label: "قراءة الأعمار في حلقة while والتوقف عند 0", weight: 25, pass: /\bwhile\b/.test(c) && /int\s*\(\s*input/.test(c) && (/==\s*0/.test(c) || /!=\s*0/.test(c)) },
      { label: 'تجاهل الأعمار السالبة (< 0) وطباعة "Invalid age"', weight: 25, pass: /<\s*0/.test(c) && /invalid/i.test(c) },
      { label: "عد البالغين (age >= 18)", weight: 25, pass: />=\s*18/.test(c) },
      { label: "عد القُصّر وطباعة العددين في النهاية", weight: 25, pass: (/\belse\s*:|<\s*18/.test(c)) && /\bprint\s*\(/.test(c) }
    ],
    traps: []
  }),

  w_s1_q1: (c) => ({
    isTrace: true,
    checks: [
      { label: "(a) إجمالي مرات تنفيذ الـ inner loop = 9", weight: 25, pass: /\b9\b/.test(c) },
      { label: '(b) عدد مرات طباعة "1" = 5', weight: 25, pass: /\b5\b/.test(c) },
      { label: "(c) الصف الأول والثالث: 1 0 1", weight: 25, pass: /1\s+0\s+1/.test(c) },
      { label: "(c) الصف الثاني: 0 1 0", weight: 25, pass: /0\s+1\s+0/.test(c) }
    ],
    traps: []
  }),

  w_s4_q1: (c) => ({
    isTrace: true,
    checks: [
      { label: "(a) عدد مرات الـ outer loop = 3", weight: 25, pass: /\b3\b/.test(c) },
      { label: '(b) عدد مرات طباعة "-" = 5', weight: 25, pass: /\b5\b/.test(c) },
      { label: "(c) الصف الأول والثاني: - - - ثم - 4 6", weight: 25, pass: /-\s+-\s+-/.test(c) && /-\s+4\s+6/.test(c) },
      { label: "(c) الصف الثالث: - 6 9", weight: 25, pass: /-\s+6\s+9/.test(c) }
    ],
    traps: []
  }),

  w_s5_q2: (c) => ({
    checks: [
      { label: "السماح بحد أقصى 5 أرقام (range(5) أو عداد حتى 5)", weight: 30, pass: /range\s*\(\s*5\s*\)|range\s*\(\s*1\s*,\s*6\s*\)|range\s*\(\s*0\s*,\s*5\s*\)|<\s*5|<=\s*5/.test(c) },
      { label: "قراءة رقم من المستخدم (int أو float)", weight: 20, pass: /(int|float)\s*\(\s*input\s*\(/.test(c) },
      { label: "فحص الرقم السالب (< 0) والتوقف بـ break", weight: 30, pass: /<\s*0/.test(c) && /\bbreak\b/.test(c) },
      { label: "طباعة رسالة التوقف قبل break", weight: 20, pass: /\bprint\s*\(/.test(c) && c.indexOf("print") < c.lastIndexOf("break") }
    ],
    traps: [
      { test: /\bbreak\b/.test(c) && /\bprint\s*\(/.test(c) && c.indexOf("break") < c.lastIndexOf("print"), msg: "⚠️ تريكة: لازم print(...) تكون قبل break مش بعدها، وإلا الرسالة مش هتتطبع!", penalty: 15 }
    ]
  }),

  w_s7_q1: (c) => ({
    checks: [
      { label: "قراءة مبلغ الشراء كرقم (float/int)", weight: 20, pass: /(float|int)\s*\(\s*input\s*\(/.test(c) },
      { label: "شرط المبلغ > 500 (أكبر من وليس >=)", weight: 25, pass: />\s*500\b/.test(c) },
      { label: "تطبيق خصم 10% (× 0.9 أو - 0.1) و 5% (× 0.95 أو - 0.05)", weight: 35, pass: /(0?\.90?|0?\.10?|10\s*\/\s*100|90\s*\/\s*100)/.test(c) && /(0?\.95|0?\.05|5\s*\/\s*100|95\s*\/\s*100)/.test(c) },
      { label: "طباعة السعر النهائي", weight: 20, pass: /\bprint\s*\(/.test(c) }
    ],
    traps: [
      { test: />=\s*500/.test(c), msg: "⚠️ فخ Boundary: السؤال بيقول greater than 500 (> 500) وليس >= 500!", penalty: 10 }
    ]
  }),

  w_s5_q1: (c) => ({
    checks: [
      { label: "قراءة السنة كعدد صحيح int(input(...))", weight: 25, pass: /int\s*\(\s*input\s*\(/.test(c) },
      { label: "فحص قابلية القسمة على 4 (% 4 == 0)", weight: 35, pass: /%\s*4\s*==\s*0/.test(c) },
      { label: 'طباعة "Potential Leap Year" و "Standard Year"', weight: 40, pass: /leap/i.test(c) && /standard/i.test(c) && /\bprint\s*\(/.test(c) }
    ],
    traps: []
  }),

  w_s7_q2: (c) => ({
    checks: [
      { label: "حلقة for من 1 إلى 10 باستخدام range(1, 11)", weight: 35, pass: /\bfor\b/.test(c) && /range\s*\(\s*1\s*,\s*11\s*\)/.test(c) },
      { label: "التوقف الفوري عند 7 باستخدام break", weight: 35, pass: /==\s*7/.test(c) && /\bbreak\b/.test(c) },
      { label: "طباعة الأرقام بـ print()", weight: 30, pass: /\bprint\s*\(/.test(c) }
    ],
    traps: [
      { test: /range\s*\(\s*1\s*,\s*10\s*\)/.test(c), msg: "⚠️ انتبه: range(1, 10) بتقف عند 9 مش 10! الصح range(1, 11).", penalty: 15 }
    ]
  }),

  w_s8_q1: (c) => ({
    checks: [
      { label: "قراءة رقمين من المستخدم", weight: 25, pass: (c.match(/input\s*\(/g) || []).length >= 2 },
      { label: "حساب وطباعة المجموع (+)", weight: 25, pass: /\+/.test(c) && /\bprint\s*\(/.test(c) },
      { label: "حساب وطباعة حاصل الضرب (*)", weight: 25, pass: /[^*]\*[^*]/.test(c) },
      { label: "رفع الرقم الأول للأس 3 (** 3 أو pow)", weight: 25, pass: /\*\*\s*3|pow\s*\([^,]+,\s*3\s*\)/.test(c) }
    ],
    traps: [
      { test: /\^\s*3/.test(c), msg: "⚠️ في Python الأس هو ** وليس ^ !", penalty: 15 }
    ]
  }),

  w_s9_q1: (c) => ({
    checks: [
      { label: "قراءة 3 أعداد صحيحة int(input(...))", weight: 30, pass: (c.match(/input\s*\(/g) || []).length >= 3 && /\bint\s*\(/.test(c) },
      { label: "جمع الـ 3 أرقام ثم القسمة على 3 بشكل صحيح", weight: 50, pass: /\([^)]*\+[^)]*\+[^)]*\)\s*\/\s*3|sum\s*\([^)]+\)\s*\/\s*3|\/\s*3\b/.test(c) },
      { label: "طباعة المتوسط", weight: 20, pass: /\bprint\s*\(/.test(c) }
    ],
    traps: [
      { test: /\w+\s*\+\s*\w+\s*\+\s*\w+\s*\/\s*3/.test(c) && !/\([^)]*\+[^)]*\)\s*\/\s*3/.test(c), msg: "⚠️ خطأ منطقي (Logical Error): نسيت الأقواس حول الجمع! لازم (a + b + c) / 3.", penalty: 25 }
    ]
  }),

  w_rev_q1: (c) => ({
    checks: [
      { label: 'إضافة "Machine Learning" في الآخر بـ append()', weight: 20, pass: /\.append\s*\(\s*['"]Machine Learning['"]\s*\)/i.test(c) },
      { label: 'إدراج "Operating Systems" عند index 2 بـ insert(2, ...)', weight: 20, pass: /\.insert\s*\(\s*2\s*,\s*['"]Operating Systems['"]\s*\)/i.test(c) },
      { label: 'تغيير "Networking" إلى "Cloud Computing"', weight: 20, pass: /['"]Cloud Computing['"]/i.test(c) && (/\.index\s*\(\s*['"]Networking['"]\s*\)|\[\s*3\s*\]/.test(c)) },
      { label: 'حذف "Python" بـ remove()', weight: 15, pass: /\.remove\s*\(\s*['"]Python['"]\s*\)/i.test(c) },
      { label: "طباعة العدد len() وترتيب القائمة تصاعدياً sort() / sorted()", weight: 25, pass: /len\s*\(/.test(c) && (/\.sort\s*\(\s*\)|sorted\s*\(/.test(c)) && /\bprint\s*\(/.test(c) }
    ],
    traps: [
      { test: /\[\s*2\s*\]\s*=\s*['"]Cloud Computing['"]/i.test(c), msg: '⚠️ تريكة: بعد insert(2, "Operating Systems")، كلمة "Networking" اتزاحت لـ index 3 مش 2!', penalty: 15 }
    ]
  }),

  w_rev_q2: (c) => ({
    checks: [
      { label: 'إضافة "Nour" بـ append()', weight: 20, pass: /\.append\s*\(\s*['"]Nour['"]\s*\)/i.test(c) },
      { label: 'إدراج "Hana" في الموضع الثاني بـ insert(1, ...)', weight: 20, pass: /\.insert\s*\(\s*1\s*,\s*['"]Hana['"]\s*\)/i.test(c) },
      { label: 'تغيير "Omar" إلى "Youssef"', weight: 20, pass: /['"]Youssef['"]/i.test(c) && (/\.index\s*\(\s*['"]Omar['"]\s*\)|\[\s*3\s*\]/.test(c)) },
      { label: 'حذف "Ali" بـ remove()', weight: 15, pass: /\.remove\s*\(\s*['"]Ali['"]\s*\)/i.test(c) },
      { label: "طباعة العدد len() والترتيب التنازلي reverse=True", weight: 25, pass: /len\s*\(/.test(c) && /reverse\s*=\s*True/.test(c) && /\bprint\s*\(/.test(c) }
    ],
    traps: []
  }),

  w_rev_q3: (c) => ({
    checks: [
      { label: 'إضافة "Monitor": 18', weight: 25, pass: /['"]Monitor['"]\s*\]\s*=\s*18|\.update\s*\([^)]*['"]Monitor['"]\s*:\s*18/i.test(c) },
      { label: 'تحديث "Keyboard" إلى 25', weight: 25, pass: /['"]Keyboard['"]\s*\]\s*=\s*25|\.update\s*\([^)]*['"]Keyboard['"]\s*:\s*25/i.test(c) },
      { label: 'حذف "Laptop" بـ del أو pop()', weight: 25, pass: /del\s+\w+\s*\[\s*['"]Laptop['"]\s*\]|\.pop\s*\(\s*['"]Laptop['"]\s*\)/i.test(c) },
      { label: 'التحقق من وجود "Mouse" بـ in وطباعة الرسالة', weight: 25, pass: /['"]Mouse['"]\s+in\b/i.test(c) && /\bprint\s*\(/.test(c) }
    ],
    traps: []
  }),

  w_rev_q4: (c) => ({
    checks: [
      { label: 'إضافة "Sara": 95', weight: 25, pass: /['"]Sara['"]\s*\]\s*=\s*95|\.update\s*\([^)]*['"]Sara['"]\s*:\s*95/i.test(c) },
      { label: 'تحديث "Omar" إلى 88', weight: 25, pass: /['"]Omar['"]\s*\]\s*=\s*88|\.update\s*\([^)]*['"]Omar['"]\s*:\s*88/i.test(c) },
      { label: 'حذف "Ahmed" بـ del أو pop()', weight: 25, pass: /del\s+\w+\s*\[\s*['"]Ahmed['"]\s*\]|\.pop\s*\(\s*['"]Ahmed['"]\s*\)/i.test(c) },
      { label: 'التحقق من وجود "Mona" بـ in وطباعة الرسالة', weight: 25, pass: /['"]Mona['"]\s+in\b/i.test(c) && /\bprint\s*\(/.test(c) }
    ],
    traps: []
  }),

  w_lab5_grade: (c) => ({
    checks: [
      { label: "قراءة 3 درجات كـ float", weight: 25, pass: (c.match(/input\s*\(/g) || []).length >= 3 && /float\s*\(/.test(c) },
      { label: "حساب المجموع والمتوسط (/ 3)", weight: 25, pass: /\+/.test(c) && /\/\s*3/.test(c) },
      { label: "تنسيق الناتج لرقمين عشريين (.2f)", weight: 30, pass: /\.2f/.test(c) },
      { label: "طباعة الناتج", weight: 20, pass: /\bprint\s*\(/.test(c) }
    ],
    traps: []
  }),

  w_lab5_str: (c) => ({
    checks: [
      { label: "قراءة جملة وحساب طولها len()", weight: 25, pass: /input\s*\(/.test(c) && /len\s*\(/.test(c) },
      { label: "تحويل لأحرف كبيرة upper() وصغيرة lower()", weight: 25, pass: /\.upper\s*\(\s*\)/.test(c) && /\.lower\s*\(\s*\)/.test(c) },
      { label: "استخراج أول 5 حروف [:5] أو [0:5]", weight: 25, pass: /\[\s*0?\s*:\s*5\s*\]/.test(c) },
      { label: 'التحقق من وجود "Python" باستخدام in', weight: 25, pass: /['"]Python['"]\s+in\b/.test(c) }
    ],
    traps: []
  }),

  w_lec5_grade: (c) => ({
    checks: [
      { label: "قراءة الاسم والنسبة المئوية", weight: 20, pass: (c.match(/input\s*\(/g) || []).length >= 2 },
      { label: "شرط A (> 90) و B (>= 80)", weight: 30, pass: /90/.test(c) && /80/.test(c) && /['"]A['"]/.test(c) && /['"]B['"]/.test(c) },
      { label: "شروط C (70) و D (60) و E (else)", weight: 30, pass: /70/.test(c) && /60/.test(c) && /['"]E['"]/.test(c) },
      { label: "استخدام سلسلة if / elif / else و print", weight: 20, pass: /\belif\b/.test(c) && /\belse\s*:/.test(c) && /\bprint\s*\(/.test(c) }
    ],
    traps: []
  }),

  w_lec5_largest: (c) => ({
    checks: [
      { label: "قراءة 3 أرقام من المستخدم", weight: 25, pass: (c.match(/input\s*\(/g) || []).length >= 3 },
      { label: "إيجاد الأكبر مع معالجة التساوي (>= أو max())", weight: 55, pass: /\bmax\s*\(/.test(c) || (/>=/.test(c) && /\band\b/.test(c)) },
      { label: "طباعة الرقم الأكبر", weight: 20, pass: /\bprint\s*\(/.test(c) }
    ],
    traps: [
      { test: !/\bmax\s*\(/.test(c) && />\s*\w+/.test(c) && !/>=/.test(c), msg: "⚠️ انتبه: استخدام > بدون >= بيفشل في حالة التساوي زي (7, 7, 3)!", penalty: 15 }
    ]
  }),

  w_lec6_even: (c) => ({
    checks: [
      { label: "حلقة أو دالة sum على الأرقام حتى 100 شاملة 100", weight: 40, pass: /101|<=\s*100/.test(c) },
      { label: "اختيار الأرقام الزوجية فقط (خطوة 2 أو % 2 == 0)", weight: 40, pass: /range\s*\([^)]*,\s*2\s*\)|%\s*2\s*==\s*0|\+=\s*2/.test(c) },
      { label: "جمع وطباعة الناتج", weight: 20, pass: (/\+=|\bsum\s*\(/.test(c)) && /\bprint\s*\(/.test(c) }
    ],
    traps: []
  }),

  w_lec6_fact: (c) => ({
    checks: [
      { label: "قراءة العدد الصحيح n", weight: 15, pass: /int\s*\(\s*input\s*\(/.test(c) },
      { label: "حساب المضروب (fact = 1 + range(1, n+1) أو math.factorial)", weight: 45, pass: /factorial\s*\(/.test(c) || (/=\s*1\b/.test(c) && /\*=|=\s*\w+\s*\*/.test(c) && /\+\s*1/.test(c)) },
      { label: "عدّ الخانات بتحويل العدد لنص str(n)", weight: 40, pass: /str\s*\(/.test(c) && (/\bfor\b|len\s*\(\s*str/.test(c)) }
    ],
    traps: []
  }),

  w_lec7_remove: (c) => ({
    checks: [
      { label: 'حذف كل تكرارات "banana" (while + remove أو list comprehension)', weight: 50, pass: (/\bwhile\b/.test(c) && /\.remove\s*\(\s*['"]banana['"]\s*\)/i.test(c)) || (/\[.*for\b.*!=\s*['"]banana['"]/i.test(c)) },
      { label: "List comprehension لمربعات الأعداد الزوجية > 2", weight: 50, pass: /\[.*(\*\*\s*2|\*\s*\w+).*for\b.*range\s*\(\s*1\s*,\s*11\s*\)/.test(c) && /%\s*2\s*==\s*0/.test(c) && />\s*2/.test(c) }
    ],
    traps: [
      { test: /\.remove\s*\(\s*['"]banana['"]\s*\)/i.test(c) && !/\bwhile\b/.test(c), msg: '⚠️ remove("banana") مرة واحدة بتحذف أول ظهور بس! لازم تحطها جوه while.', penalty: 20 }
    ]
  }),

  w_lec8_freq: (c) => ({
    checks: [
      { label: "إنشاء قاموس فارغ {}", weight: 20, pass: /=\s*\{\s*\}|=\s*dict\s*\(/.test(c) },
      { label: "الدوران على قائمة الكلمات بـ for", weight: 25, pass: /\bfor\b.*\bin\b/.test(c) },
      { label: "استخدام .get(w, 0) + 1 للعدّ الآمن", weight: 40, pass: /\.get\s*\([^,]+,\s*0\s*\)\s*\+\s*1/.test(c) },
      { label: "طباعة قاموس التكرارات", weight: 15, pass: /\bprint\s*\(/.test(c) }
    ],
    traps: []
  }),

  w_lec9_tupset: (c) => ({
    checks: [
      { label: 'تعديل الـ Tuple عبر list() ثم "kiwi" ثم tuple()', weight: 45, pass: /list\s*\(/.test(c) && /['"]kiwi['"]/i.test(c) && /tuple\s*\(/.test(c) },
      { label: "عمليات الاتحاد (|) والتقاطع (&)", weight: 25, pass: /(\||\bunion\s*\()/.test(c) && (/(&|\bintersection\s*\()/.test(c)) },
      { label: "عمليات الفرق (-) والفرق المتماثل (^)", weight: 30, pass: /(-|\bdifference\s*\()/.test(c) && (/(\^|\bsymmetric_difference\s*\()/.test(c)) }
    ],
    traps: [
      { test: /\bt\s*\[\s*1\s*\]\s*=/.test(c), msg: "⚠️ ممنوع t[1] = 'kiwi' مباشرة لأن الـ Tuple غير قابل للتعديل (TypeError)!", penalty: 25 }
    ]
  }),

  w_lec10_filejson: (c) => ({
    checks: [
      { label: "قراءة الملف بـ with open(...) و strip()", weight: 45, pass: /\bwith\s+open\s*\(/.test(c) && /\.strip\s*\(\s*\)/.test(c) },
      { label: "استيراد json وتحويل النص بـ json.loads()", weight: 30, pass: /import\s+json/.test(c) && /json\.loads\s*\(/.test(c) },
      { label: 'إضافة "city": "Cairo" والتحويل بـ json.dumps()', weight: 25, pass: /['"]city['"]/i.test(c) && /['"]Cairo['"]/i.test(c) && /json\.dumps\s*\(/.test(c) }
    ],
    traps: []
  }),

  w_fn_rec_fact: (c) => ({
    checks: [
      { label: "تعريف دالة def fact(n):", weight: 20, pass: /\bdef\s+\w+\s*\(\s*\w+\s*\)\s*:/.test(c) },
      { label: "وجود شرط توقف (Base case: n <= 1 أو n == 0/1 → return 1)", weight: 30, pass: /(<=\s*1|==\s*0|==\s*1)/.test(c) && /\breturn\s+1\b/.test(c) },
      { label: "الاستدعاء الذاتي (n * fact(n - 1))", weight: 35, pass: /\breturn\b.*\*.*\w+\s*\(\s*\w+\s*-\s*1\s*\)/.test(c) },
      { label: "طباعة ناتج استدعاء الدالة", weight: 15, pass: /\bprint\s*\(/.test(c) }
    ],
    traps: []
  }),

  w_fn_fib: (c) => ({
    checks: [
      { label: "تعريف دالة fib(n) وقائمة لتخزين النتيجة", weight: 25, pass: /\bdef\s+\w+\s*\(/.test(c) && (/=\s*\[\s*\]/.test(c) || /\.append\s*\(/.test(c)) },
      { label: "تهيئة أول رقمين (0 و 1)", weight: 20, pass: /0/.test(c) && /1/.test(c) },
      { label: "حلقة وتحديث فيبوناتشي (a, b = b, a + b أو ما يعادله)", weight: 35, pass: (/\bwhile\b|\bfor\b/.test(c)) && /\+/.test(c) && /\.append\s*\(/.test(c) },
      { label: "إرجاع القائمة بـ return وطباعة الناتج", weight: 20, pass: /\breturn\b/.test(c) && /\bprint\s*\(/.test(c) }
    ],
    traps: []
  }),

  w_fn_prime: (c) => ({
    checks: [
      { label: "تعريف دالة prime(n) وفحص n < 2 → return False", weight: 30, pass: /\bdef\s+\w+\s*\(/.test(c) && /(<\s*2|<=\s*1)/.test(c) && /\breturn\s+False\b/.test(c) },
      { label: "حلقة لفحص القواسم من 2 مع شرط n % i == 0 → return False", weight: 45, pass: /\bfor\b|\bwhile\b/.test(c) && /%\s*\w+\s*==\s*0/.test(c) },
      { label: "إرجاع True إذا لم يوجد قاسم وطباعة الناتج", weight: 25, pass: /\breturn\s+True\b/.test(c) && /\bprint\s*\(/.test(c) }
    ],
    traps: []
  }),

  w_fn_lambda_ops: (c) => ({
    checks: [
      { label: "استخدام filter مع lambda للأعداد الزوجية (% 2 == 0)", weight: 35, pass: /\bfilter\s*\(\s*lambda\b/.test(c) && /%\s*2\s*==\s*0/.test(c) },
      { label: "استخدام map مع lambda للتربيع (** 2 أو x * x)", weight: 30, pass: /\bmap\s*\(\s*lambda\b/.test(c) && /(\*\*\s*2|\*\s*\w+)/.test(c) },
      { label: "استخدام sorted مع key=lambda x: x[1] و reverse=True", weight: 35, pass: /\bsorted\s*\(/.test(c) && /key\s*=\s*lambda\b/.test(c) && (/reverse\s*=\s*True|-\s*\w+\s*\[\s*1\s*\]/.test(c)) }
    ],
    traps: []
  }),

  w_fl_triangle: (c) => ({
    checks: [
      { label: "قراءة عدد الصفوف n بـ int(input())", weight: 25, pass: /int\s*\(\s*input\s*\(/.test(c) },
      { label: "حلقة على الصفوف من 1 إلى n", weight: 35, pass: /\bfor\b.*\brange\s*\(|\bwhile\b/.test(c) },
      { label: 'طباعة i نجوم في كل صف (nested loop أو "*" * i)', weight: 40, pass: /['"]\*['"]/.test(c) && /\bprint\s*\(/.test(c) }
    ],
    traps: []
  }),

  w_fl_vowels: (c) => ({
    checks: [
      { label: "قراءة الكلمة وتهيئة العداد (أو sum/comprehension)", weight: 25, pass: /input\s*\(/.test(c) },
      { label: "مراعاة حالة الحروف (.lower() أو .upper() أو aeiouAEIOU)", weight: 25, pass: /\.lower\s*\(\s*\)|\.upper\s*\(\s*\)|AEIOU/.test(c) },
      { label: 'التحقق من الحروف المتحركة (in "aeiou") وطباعة العدد', weight: 50, pass: /aeiou/i.test(c) && /\bin\b/.test(c) && /\bprint\s*\(/.test(c) }
    ],
    traps: []
  }),

  w_fl_search: (c) => ({
    checks: [
      { label: "قراءة الرقم x بـ int(input())", weight: 20, pass: /int\s*\(\s*input\s*\(/.test(c) },
      { label: "البحث في القائمة بالـ index (range(len(L)) أو enumerate أو .index)", weight: 30, pass: /range\s*\(\s*len\s*\(|enumerate\s*\(|\.index\s*\(/.test(c) },
      { label: 'طباعة "Found at" والتوقف بـ break', weight: 25, pass: /found/i.test(c) && (/\bbreak\b|\bin\b/.test(c)) },
      { label: 'طباعة "Not found" إذا لم يُوجد (else مع for أو flag)', weight: 25, pass: /not\s+found/i.test(c) && /\belse\s*:/.test(c) }
    ],
    traps: []
  }),

  w_fl_files: (c) => ({
    checks: [
      { label: 'فتح "names.txt" للكتابة ("w") وكتابة الأسماء مع "\\n"', weight: 40, pass: /open\s*\([^)]*['"]names\.txt['"][^)]*['"]w['"]/.test(c) && /\.write\s*\(/.test(c) && /\\n/.test(c) },
      { label: 'التوقف عند إدخال نص فارغ ""', weight: 30, pass: /\bwhile\b/.test(c) && (/['"]{2}|not\s+\w+|len\s*\([^)]+\)\s*==\s*0/.test(c)) },
      { label: "إعادة فتح الملف للقراءة وطباعة عدد السطور", weight: 30, pass: /(readlines\s*\(\s*\)|list\s*\(\s*\w+\s*\)|sum\s*\()/.test(c) && /\bprint\s*\(/.test(c) }
    ],
    traps: [
      { test: /\.write\s*\(/.test(c) && !/\\n/.test(c), msg: '⚠️ انتبه: لازم تضيف "\\n" في f.write(name + "\\n") وإلا كل الأسماء هتتلزق في سطر واحد!', penalty: 15 }
    ]
  })
};

function gradeWrittenCode(questionObj, rawCode) {
  const trimmed = (rawCode || "").trim();
  if (!trimmed) {
    return {
      empty: true,
      score: 0,
      checks: [],
      syntaxIssues: [],
      trapWarnings: []
    };
  }

  const evaluator = QUESTION_GRADERS[questionObj.id];
  if (!evaluator) {
    return { empty: false, score: 100, checks: [], syntaxIssues: [], trapWarnings: [] };
  }

  const cleanCode = stripComments(trimmed);
  const res = evaluator(cleanCode);
  const isTrace = !!res.isTrace;

  let score = 0;
  res.checks.forEach(ch => {
    if (ch.pass) score += ch.weight;
  });

  // Syntax check only on Python code questions (not trace-output questions)
  const syntaxIssues = isTrace ? [] : checkPythonSyntax(trimmed);
  if (syntaxIssues.length > 0) {
    score = Math.max(0, score - Math.min(20, syntaxIssues.length * 10));
  }

  // Trap warnings
  const trapWarnings = [];
  (res.traps || []).forEach(tr => {
    if (tr.test) {
      trapWarnings.push(tr.msg);
      score = Math.max(0, score - (tr.penalty || 10));
    }
  });

  score = Math.min(100, Math.max(0, Math.round(score)));

  return {
    empty: false,
    score,
    checks: res.checks,
    syntaxIssues,
    trapWarnings
  };
}
