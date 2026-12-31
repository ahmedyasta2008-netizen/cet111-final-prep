// =========================================================================
// CET111 — Complete Fall 2023 Final Exam (All 75 Official Questions, Q1–Q75)
// Verified against Python execution & official answer key
// =========================================================================

const FALL_2023_FINAL = [
  {
    id: "f23_1", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: "What function do you use to convert Python data into a JSON string?",
    ltrOptions: true,
    options: ["json.dump()", "json.dumps()", "json.writes()", "json.save()"],
    answer: 1,
    explanation: "json.dumps() (الـ s اختصار لـ string) تحوّل بيانات بايثون إلى نص JSON. أما json.dump() فتكتب مباشرة داخل ملف.",
    rule: "json.dumps() → JSON string | json.dump() → writes to file.",
    source: "Fall 2023 Final — Q1"
  },
  {
    id: "f23_2", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "The output of the following program is:",
    code: "print(int(9.9))",
    ltrOptions: true,
    options: ["9", "9.9", "10", "Error"],
    answer: 0,
    explanation: "دالة int() تحذف الكسر العشري بدون تقريب (Truncation)، لذلك int(9.9) تساوي 9 وليس 10!",
    rule: "int() truncates decimals toward zero (never rounds): int(9.9) == 9.",
    source: "Fall 2023 Final — Q2"
  },
  {
    id: "f23_3", lecture: "past_finals", type: "output", trick: false, repeated: true,
    question: "Considering the following code, what is the output?",
    code: 'num = 8\nwhile num > 0:\n    print(num, end=" ")\n    num = num - 2',
    ltrOptions: true,
    options: ["8 6 4 2", "8 7 6 5 4 3 2 1", "8 5 2", "2 4 6 8"],
    answer: 0,
    explanation: "num تبدأ بـ 8 وتنقص 2 كل لفة طول ما num > 0: تطبع 8 ثم 6 ثم 4 ثم 2، وعندما تصبح 0 يتوقف اللوب.",
    rule: "Trace step -2 while num > 0: 8, 6, 4, 2 (0 stops the loop).",
    source: "Fall 2023 Final — Q3"
  },
  {
    id: "f23_4", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "..... is an example of volatile memory:",
    options: ["ROM", "Register", "Flash Memory", "Punched Cards"],
    answer: 1,
    explanation: "الذاكرة المتطايرة (Volatile) التي تفقد بياناتها بانقطاع الكهرباء هي: Registers و Cache و RAM. أما ROM و Flash و Punched Cards فدائمة.",
    rule: "Volatile memory = Registers, Cache, RAM.",
    source: "Fall 2023 Final — Q4"
  },
  {
    id: "f23_5", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "1GB is exactly equivalent to:",
    ltrOptions: true,
    options: ["1024 KB", "1000 MB", "1024*1024 KB", "1024 TB"],
    answer: 2,
    explanation: "1 GB = 1024 MB، وكل 1 MB = 1024 KB، إذن 1 GB = 1024 * 1024 KB.",
    rule: "1 GB = 1024 MB = 1024 * 1024 KB.",
    source: "Fall 2023 Final — Q5"
  },
  {
    id: "f23_6", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: "What is the correct way to empty a list in Python?",
    ltrOptions: true,
    options: ["list = []", "list = {}", "list = ()", "del list"],
    answer: 0,
    explanation: "[] هي قائمة فارغة (أو list.clear()). أما {} فقاموس فارغ، () فـ tuple فارغ، و del list تحذف المتغير نفسه تماماً.",
    rule: "Empty list: [] (or L.clear()).",
    source: "Fall 2023 Final — Q6"
  },
  {
    id: "f23_7", lecture: "past_finals", type: "error", trick: false, repeated: true,
    question: "The following program will not work because:",
    code: "x = 8483784; print(y)",
    options: ["Undefined variable", "Value out of range", "Missing brackets", "Each call must be in separate line"],
    answer: 0,
    explanation: "المتغير المعرّف هو x لكن الكود يحاول طباعة y غير المعرّفة (NameError: Undefined variable). والفاصلة المنقوطة ; مسموحة لكتابة أمرين في نفس السطر.",
    rule: "Printing an undefined variable raises NameError.",
    source: "Fall 2023 Final — Q7"
  },
  {
    id: "f23_8", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "How do you access the third element in a list named my_list?",
    ltrOptions: true,
    options: ["my_list(2)", "my_list[3]", "my_list[2]", "my_list.third"],
    answer: 2,
    explanation: "الفهرسة في بايثون تبدأ من 0 وتستخدم أقواس مربعة [ ]: الأول [0]، الثاني [1]، الثالث [2].",
    rule: "Third element = index 2 → my_list[2].",
    source: "Fall 2023 Final — Q8"
  },
  {
    id: "f23_9", lecture: "past_finals", type: "error", trick: true, repeated: true,
    question: "If the user types Ahmed, the output of the following program will be:",
    code: 'name = input("Enter name:");\nprint("Hello", x)',
    options: ["Hello Ahmed", "HelloAhmed", "Hello, Ahmed", "Gives Error"],
    answer: 3,
    explanation: "انتبه لاسم المتغير! المدخل اتخزن في name، لكن print بتحاول تطبع x الغير معرّفة → NameError (Gives Error)!",
    rule: "Always check variable names carefully: name != x.",
    source: "Fall 2023 Final — Q9"
  },
  {
    id: "f23_10", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "Which of the following variable names is incorrect?",
    ltrOptions: true,
    options: ["vALUe", "first name", "x1182", "a_b_c_d"],
    answer: 1,
    explanation: "أسماء المتغيرات في Python ممنوع تحتوي على مسافة (space)! إذن first name غير صحيح.",
    rule: "Variable names cannot contain spaces.",
    source: "Fall 2023 Final — Q10"
  },
  {
    id: "f23_11", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "The output of the following program is:",
    code: 'x = 100; x += 200; x = "Ahmed";\nprint(x)',
    ltrOptions: true,
    options: ["100200Ahmed", "300Ahmed", "Ahmed", "Error message"],
    answer: 2,
    explanation: "في Python المتغيرات ديناميكية ويمكن إعادة تعيينها لنوع آخر. آخر تعيين هو x = 'Ahmed' فيمسح القيمة القديمة ويطبع Ahmed.",
    rule: "Reassigning x = 'Ahmed' overwrites the previous numeric value.",
    source: "Fall 2023 Final — Q11"
  },
  {
    id: "f23_12", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: 'In Python, how is the code block under an "if" statement indicated?',
    options: ["Using parentheses", "Using square brackets", "Using curly braces", "Using indentation"],
    answer: 3,
    explanation: "Python تعتمد على المسافات البادئة (Indentation) لتحديد نطاق البلوك، وليس الأقواس المعقوفة { }.",
    rule: "Python uses indentation (usually 4 spaces) to define code blocks.",
    source: "Fall 2023 Final — Q12"
  },
  {
    id: "f23_13", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: "For a list with length equals 8, the statement x[-3] is equivalent to:",
    ltrOptions: true,
    options: ["x[4]", "x[5]", "x[6]", "x[7]"],
    answer: 1,
    explanation: "لأي قائمة طولها n، الفهرس السالب x[-k] يساوي x[n - k]. هنا 8 - 3 = 5 إذن x[5].",
    rule: "x[-k] == x[len(x) - k] → 8 - 3 = 5.",
    source: "Fall 2023 Final — Q13"
  },
  {
    id: "f23_14", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: "Which of the following functions is used to read the entire contents of a file into a string?",
    ltrOptions: true,
    options: ["read()", "readlines()", "readline()", "getlines()"],
    answer: 0,
    explanation: "read() تقرأ الملف بالكامل في String واحد. أما readlines() فترجع List من السطور، و readline() تقرأ سطراً واحداً.",
    rule: "read() → whole file as str | readlines() → list of lines | readline() → one line.",
    source: "Fall 2023 Final — Q14"
  },
  {
    id: "f23_15", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "What data type does the json.loads() function return (for a JSON object)?",
    options: ["A string", "A list", "A dictionary", "A JSON object"],
    answer: 2,
    explanation: "json.loads() تحوّل نص كائن JSON (مثل '{\"a\": 1}') إلى Dictionary في Python.",
    rule: "json.loads() converts a JSON object string into a Python dictionary.",
    source: "Fall 2023 Final — Q15"
  },
  {
    id: "f23_16", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "f(x) calculates a mathematical expression; what is the missing line?",
    code: "def f(x):\n    result = (x**2 + 2*x + 3) / (x + 1)\n    # missing line\nprint(f(5))",
    ltrOptions: true,
    options: ["print(result)", "return result", "pushback(result)", "output(result)"],
    answer: 1,
    explanation: "عشان print(f(5)) تطبع النتيجة، لازم الدالة تُرجع القيمة باستخدام return result.",
    rule: "Use return result to send a computed value back from a function.",
    source: "Fall 2023 Final — Q16"
  },
  {
    id: "f23_17", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: "Which of the following situations is considered recursion?",
    options: [
      "Function A calls function B, then function B calls function A",
      "Function A calls function B many times",
      "Function A calls function B then calls function C",
      "Function A and function B call function C"
    ],
    answer: 0,
    explanation: "دي اسمها Mutual / Indirect Recursion: لما A تنادي B و B ترجع تنادي A، فكده A بتستدعي نفسها بشكل غير مباشر.",
    rule: "Recursion can be direct (A → A) or indirect/mutual (A → B → A).",
    source: "Fall 2023 Final — Q17"
  },
  {
    id: "f23_18", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: "What function do you use to load JSON data from a string?",
    ltrOptions: true,
    options: ["json.load()", "json.loads()", "json.read()", "json.open()"],
    answer: 1,
    explanation: "json.loads() (حرف s = string) لقراءة JSON من نص، بينما json.load() لقراءته من ملف.",
    rule: "json.loads() reads from a string | json.load() reads from a file.",
    source: "Fall 2023 Final — Q18"
  },
  {
    id: "f23_19", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "Consider the following code; what will be the output?",
    code: 'for i in [8, 13, 22, 28, 33, 60]:\n    if ((i + 1) % 2) == 0:\n        print(i, end=" ")',
    ltrOptions: true,
    options: ["13 22 28 33 60", "8 22 28 60", "13 33", "8 60"],
    answer: 2,
    explanation: "(i + 1) % 2 == 0 يتحقق فقط عندما يكون i عدداً فردياً! الأعداد الفردية في القائمة هي 13 و 33 فقط.",
    rule: "(i + 1) % 2 == 0 selects ODD numbers.",
    source: "Fall 2023 Final — Q19"
  },
  {
    id: "f23_20", lecture: "past_finals", type: "output", trick: false, repeated: true,
    question: "What is the output of the following program?",
    code: "x = 5; f = 1\nwhile x > 0:\n    f *= x; x -= 1\nprint(f)",
    ltrOptions: true,
    options: ["1", "45", "120", "Nothing"],
    answer: 2,
    explanation: "يحسب مضروب 5: 5 × 4 × 3 × 2 × 1 = 120 (قارنه بـ Q68 اللي فيها x += 1!).",
    rule: "5! = 5 * 4 * 3 * 2 * 1 = 120.",
    source: "Fall 2023 Final — Q20"
  },
  {
    id: "f23_21", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "The following prints the length of x (a multi-value variable); what is the output?",
    code: "x = {1, 2, 2, 6, 2, 4, 1, 4}\nprint(len(x))",
    ltrOptions: true,
    options: ["4", "6", "8", "10"],
    answer: 0,
    explanation: "x عبارة عن Set (أقواس معقوفة بدون مفاتيح)، والـ Set تزيل التكرارات تلقائياً فتبقى {1, 2, 6, 4} وطولها 4!",
    rule: "Sets remove duplicates automatically: {1, 2, 2, 6, 2, 4, 1, 4} has length 4.",
    source: "Fall 2023 Final — Q21"
  },
  {
    id: "f23_22", lecture: "past_finals", type: "output", trick: false, repeated: true,
    question: "What is the output of the following program?",
    code: "x = [12, 22, 15, 13, 11, 14, 7, 3]\nprint(x[4:7])",
    ltrOptions: true,
    options: ["[14, 7, 3]", "[11, 14, 7, 3]", "[11, 14, 7]", "[13, 11, 14, 7]"],
    answer: 2,
    explanation: "index 4 = 11، index 5 = 14، index 6 = 7 (و index 7 غير مشمول في x[4:7]) → [11, 14, 7].",
    rule: "Slicing [4:7] takes indexes 4, 5, and 6 only.",
    source: "Fall 2023 Final — Q22"
  },
  {
    id: "f23_23", lecture: "past_finals", type: "output", trick: false, repeated: true,
    question: "What is the output of the following program?",
    code: "x = [12, 22, 15, 13, 11, 14, 7, 3]\nprint(x[-6])",
    ltrOptions: true,
    options: ["22", "15", "13", "11"],
    answer: 1,
    explanation: "طول القائمة 8، إذن x[-6] == x[8 - 6] == x[2] == 15.",
    rule: "x[-6] on length 8 is x[2] = 15.",
    source: "Fall 2023 Final — Q23"
  },
  {
    id: "f23_24", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "Which method is used to add an element at the end of a list?",
    ltrOptions: true,
    options: ["add()", "insert()", "append()", "extend()"],
    answer: 2,
    explanation: "append() تضيف عنصراً واحداً في نهاية القائمة.",
    rule: "List add at end = append().",
    source: "Fall 2023 Final — Q24"
  },
  {
    id: "f23_25", lecture: "past_finals", type: "error", trick: true, repeated: true,
    question: "For a tuple x of length 4, which of the following statements is NOT allowed?",
    ltrOptions: true,
    options: ["print(x[3])", "z = x[2]", "x += [4]", "print(x[-3:-1])"],
    answer: 2,
    explanation: "لا يمكن جمع Tuple مع List باستخدام += ([4] هي list)! لو عايز تضيف لـ tuple لازم تجمع مع tuple: x += (4,).",
    rule: "Can only concatenate tuple to tuple (not list): x += [4] raises TypeError.",
    source: "Fall 2023 Final — Q25"
  },
  {
    id: "f23_26", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "The output of the following program is:",
    code: 'print("%0.3e" % (2/3))',
    ltrOptions: true,
    options: ["0.667", "0.667e-00", "6.667e-01", "0.6666666667"],
    answer: 2,
    explanation: "%0.3e يطبع الرقم بالصيغة العلمية بـ 3 أرقام عشرية بعد الفاصلة: 2/3 = 0.6666... = 6.667e-01.",
    rule: "%0.3e formats as scientific notation: 6.667e-01.",
    source: "Fall 2023 Final — Q26"
  },
  {
    id: "f23_27", lecture: "past_finals", type: "output", trick: false, repeated: true,
    question: "The output of the following program is:",
    code: 'print("({2}+{0})/({0}*{1})".format(2, 3, 5))',
    ltrOptions: true,
    options: ["(5+2)/(2*3)", "(3+2)/(5*3)", "(5+3)/(3*2)", "(2+5)/(5*3)"],
    answer: 0,
    explanation: "{0}=2، {1}=3، {2}=5 → الناتج (5+2)/(2*3).",
    rule: "Substitute {0}→2, {1}→3, {2}→5.",
    source: "Fall 2023 Final — Q27"
  },
  {
    id: "f23_28", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "Consider the following code; what will be the output?",
    code: "def getPercentage(degree, max_degree):\n    percentage = int(100 * degree / max_degree)\n    return percentage\n\np = getPercentage(80, 90)\nprint(p)",
    ltrOptions: true,
    options: ["88.89", "8090", "88", "88%"],
    answer: 2,
    explanation: "100 * 80 / 90 = 88.888...، و int() تحذف الكسر بدون تقريب فتصبح 88!",
    rule: "int(88.888) == 88 (truncation, not rounding).",
    source: "Fall 2023 Final — Q28"
  },
  {
    id: "f23_29", lecture: "past_finals", type: "concept", trick: false, repeated: false,
    question: "What is the data type of the variable x in the statement x = 'Hello'?",
    options: ["Integer", "String", "Float", "Boolean"],
    answer: 1,
    explanation: "أي قيمة بين علامتي تنصيص ' ' أو \" \" نوعها String.",
    rule: "'Hello' is a String (str).",
    source: "Fall 2023 Final — Q29"
  },
  {
    id: "f23_30", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: "How do you remove the last element from a list?",
    ltrOptions: true,
    options: ["list.remove(-1)", "del list[-1]", "del list[len(list)]", "list.clear(-1)"],
    answer: 1,
    explanation: "del list[-1] (أو list.pop()) تحذف آخر عنصر. أما del list[len(list)] فترفع IndexError، و remove(-1) تبحث عن القيمة -1.",
    rule: "Remove last item: del L[-1] or L.pop().",
    source: "Fall 2023 Final — Q30"
  },
  {
    id: "f23_31", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "Drivers are used by the Operating System to manage:",
    options: ["Hardware", "Software", "Security", "Files"],
    answer: 0,
    explanation: "الـ Drivers هي برامج نظام يستخدمها نظام التشغيل للتحكم في مكونات الهاردوير.",
    rule: "Drivers allow the OS to communicate with Hardware.",
    source: "Fall 2023 Final — Q31"
  },
  {
    id: "f23_32", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: 'To remove folder "data" using Windows command line:',
    ltrOptions: true,
    options: ["remove data", "rmdir data", "delete data", "rmfolder data"],
    answer: 1,
    explanation: "الأمر rmdir data يحذف المجلد في سطر أوامر ويندوز (CMD).",
    rule: "rmdir removes a folder in Windows CMD.",
    source: "Fall 2023 Final — Q32"
  },
  {
    id: "f23_33", lecture: "past_finals", type: "concept", trick: false, repeated: false,
    question: "Which of the following is an example of an input device?",
    options: ["Printer", "Monitor", "Keyboard", "Speaker"],
    answer: 2,
    explanation: "الـ Keyboard وحدة إدخال (Input)، بينما الطابعة والشاشة والسماعات وحدات إخراج (Output).",
    rule: "Input devices: Keyboard, Mouse | Output devices: Monitor, Printer, Speaker.",
    source: "Fall 2023 Final — Q33"
  },
  {
    id: "f23_34", lecture: "past_finals", type: "error", trick: false, repeated: true,
    question: "The output of the following program is:",
    code: "x = 5 + 6; print(y)",
    options: ["11", "56", "0", "Error message"],
    answer: 3,
    explanation: "المتغير y غير معرّف (المعرّف هو x) → يرفع NameError (Error message).",
    rule: "Printing an undefined variable produces an Error message (NameError).",
    source: "Fall 2023 Final — Q34"
  },
  {
    id: "f23_35", lecture: "past_finals", type: "output", trick: false, repeated: true,
    question: "The output of the following program is:",
    code: "x = 100; x += 200; x = 500;\nprint(x)",
    ltrOptions: true,
    options: ["800", "500", "100200500", "Error message"],
    answer: 1,
    explanation: "آخر جملة x = 500 تعيّن قيمة جديدة تماماً لـ x فتلغي الـ 300 السابقة وتطبع 500.",
    rule: "x = 500 overwrites any previous value of x.",
    source: "Fall 2023 Final — Q35"
  },
  {
    id: "f23_36", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "Consider the following code; what will be the output?",
    code: 'calculate = lambda a, b, c: a + b * c\nprint("add:", calculate(2, 3, 4))',
    ltrOptions: true,
    options: ["14", "234", "16", "2 + 3 * 4"],
    answer: 0,
    explanation: "الضرب له أولوية على الجمع: 2 + (3 * 4) = 2 + 12 = 14.",
    rule: "Operator precedence inside lambda: 2 + (3 * 4) = 14.",
    source: "Fall 2023 Final — Q36"
  },
  {
    id: "f23_37", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "In order to use the minMax function defined in moremath.py, which statement can be used?",
    ltrOptions: true,
    options: [
      "import minMax from moremath",
      "from moremath import function minMax",
      "from moremath import everything",
      "from moremath import minMax"
    ],
    answer: 3,
    explanation: "الصياغة الصحيحة في Python لاستيراد دالة من ملف هي: from moremath import minMax.",
    rule: "Syntax: from module_name import function_name.",
    source: "Fall 2023 Final — Q37"
  },
  {
    id: "f23_38", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "Which module is used to work with JSON data in Python?",
    ltrOptions: true,
    options: ["jsonlib", "jsonhandler", "jsonparser", "json"],
    answer: 3,
    explanation: "الموديول المدمج في بايثون للتعامل مع JSON اسمه json.",
    rule: "Built-in module: import json.",
    source: "Fall 2023 Final — Q38"
  },
  {
    id: "f23_39", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "Consider the following code; what will be the output?",
    code: "def f(x):\n    return x + x\n\nprint(f(f(f(5))))",
    ltrOptions: true,
    options: ["5", "10", "20", "40"],
    answer: 3,
    explanation: "من الداخل للخارج: f(5)=10 → f(10)=20 → f(20)=40.",
    rule: "Nested calls: f(5)=10 → f(10)=20 → f(20)=40.",
    source: "Fall 2023 Final — Q39"
  },
  {
    id: "f23_40", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "Consider the following code; what will be the output?",
    code: "names = ['ali', 'Abdelrahman', 'sAfaa', 'Sara']\nnames = sorted(names, key=lambda k: len(k.lower()))\nprint(names)",
    ltrOptions: true,
    options: [
      "['ali', 'Sara', 'sAfaa', 'Abdelrahman']",
      "['Abdelrahman', 'ali', 'sAfaa', 'Sara']",
      "['Abdelrahman', 'Sara', 'ali', 'sAfaa']",
      "['abdelrahman', 'ali', 'safaa', 'sara']"
    ],
    answer: 0,
    explanation: "key يحسب الطول len(...)، فيرتب من الأقصر للأطول بدون تغيير حالة الحروف: ali(3), Sara(4), sAfaa(5), Abdelrahman(11).",
    rule: "key=lambda k: len(...) sorts by length and keeps original strings unchanged.",
    source: "Fall 2023 Final — Q40"
  },
  {
    id: "f23_41", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "Consider the following code; what will be the output?",
    code: "numbers = [20, 130, 40, 70, 12, 77, 15]\nnumbers = filter(lambda value: value > 50, numbers)\nnumbers = list(numbers); print(numbers)",
    ltrOptions: true,
    options: [
      "[70, 77, 130]",
      "[20, 40, 12, 15]",
      "[130, 70, 77]",
      "[12, 15, 20, 40, 70, 77, 130]"
    ],
    answer: 2,
    explanation: "filter() تحافظ على الترتيب الأصلي ولا ترتّب العناصر: 130 ثم 70 ثم 77 → [130, 70, 77].",
    rule: "filter() preserves original order (does NOT sort).",
    source: "Fall 2023 Final — Q41"
  },
  {
    id: "f23_42", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "Which of the following functions is used to open a file in Python?",
    ltrOptions: true,
    options: ["file.open()", "open()", "create()", "read()"],
    answer: 1,
    explanation: "الدالة المدمجة لفتح الملفات في Python هي open().",
    rule: "Use open(filename, mode) to open a file.",
    source: "Fall 2023 Final — Q42"
  },
  {
    id: "f23_43", lecture: "past_finals", type: "output", trick: false, repeated: false,
    question: "Considering the following code, what is the output?",
    code: "x = 5; y = 10\nif x > 3: y = y + 5\nelse: y = y - 5\nprint(y)",
    ltrOptions: true,
    options: ["5", "10", "15", "20"],
    answer: 2,
    explanation: "5 > 3 صحيحة، فيتنفذ y = 10 + 5 = 15.",
    rule: "x > 3 is True → y becomes 15.",
    source: "Fall 2023 Final — Q43"
  },
  {
    id: "f23_44", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "Considering the following code, what is the output?",
    code: "x = 7\nif x < 10 and x > 8: x = x * 2\nelif x < 10 or x > 8: x = x / 2\nelif x < 10 and x > 5: x = x - 2\nelse: x = x + 3\nprint(x)",
    ltrOptions: true,
    options: ["14", "3.5", "5", "10"],
    answer: 1,
    explanation: "أول شرط False (لأن 7 ليست > 8). تاني شرط True (لأن 7 < 10 مع or) فيحسب 7 / 2 = 3.5 ويخرج من السلسلة.",
    rule: "First True elif wins: 7 / 2 = 3.5.",
    source: "Fall 2023 Final — Q44"
  },
  {
    id: "f23_45", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "Given the student variable below, which line of code prints the third degree?",
    code: "student = {'name': 'ahmed', 'degrees': [44, 55, 12]}",
    ltrOptions: true,
    options: [
      "print(student['degrees'][3])",
      "print(student['degrees':3])",
      "print(student.degrees[2])",
      "print(student['degrees'][2])"
    ],
    answer: 3,
    explanation: "نصل للقائمة بالمفتاح student['degrees'] ثم العنصر الثالث بالـ index 2 → student['degrees'][2].",
    rule: "Nested dict + list access: student['degrees'][2] → 12.",
    source: "Fall 2023 Final — Q45"
  },
  {
    id: "f23_46", lecture: "past_finals", type: "concept", trick: false, repeated: false,
    question: "What does the len() function return when applied to a list?",
    options: [
      "The sum of elements in the list",
      "The number of elements in the list",
      "The average of elements in the list",
      "The maximum value in the list"
    ],
    answer: 1,
    explanation: "len() تُرجع عدد العناصر في القائمة.",
    rule: "len(L) = number of elements.",
    source: "Fall 2023 Final — Q46"
  },
  {
    id: "f23_47", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of the following program?",
    code: 'if 5 != 5 or 7 > 7: print("A")\nelif not (5 != 5) and 7 > 7: print("B")\nelif 5 != 5 or -7 > -8: print("C")\nelse: print("D")',
    ltrOptions: true,
    options: ["A", "B", "C", "D"],
    answer: 2,
    explanation: "أول شرط: False or False → False. التاني: True and False → False. التالت: False or (-7 > -8 وهي True!) → True → يطبع C!",
    rule: "On the negative number line, -7 > -8 is True!",
    source: "Fall 2023 Final — Q47"
  },
  {
    id: "f23_48", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "What mode do you use to open a file for writing?",
    ltrOptions: true,
    options: ["'r'", "'w'", "'a'", "'write'"],
    answer: 1,
    explanation: "الوضع 'w' لفتح الملف للكتابة (Write).",
    rule: "'w' = write mode.",
    source: "Fall 2023 Final — Q48"
  },
  {
    id: "f23_49", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of the following program?",
    code: "x = 15; y = 12; z = -17\nprint(x < 15 and y > 13, not (y < x) or z > -20)",
    ltrOptions: true,
    options: ["False False", "False True", "True False", "True True"],
    answer: 1,
    explanation: "الأول: (15<15) False → False. التاني: not(12<15) = False، لكن (-17 > -20) True → مع or النتيجة True!",
    rule: "False or (-17 > -20) evaluates to True.",
    source: "Fall 2023 Final — Q49"
  },
  {
    id: "f23_50", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: "Select the Python code that correctly evaluates y = (3 + 4x) / 5:",
    ltrOptions: true,
    options: ["y = 3 + 4 * x / 5", "y = (3 + 4x) / 5", "y = (3 + 4 * x) / 5", "y = 3 + (4 * x / 5)"],
    answer: 2,
    explanation: "لازم علامة الضرب * بين 4 و x، ولازم أقواس حول البسط (3 + 4 * x) قبل القسمة على 5.",
    rule: "y = (3 + 4 * x) / 5.",
    source: "Fall 2023 Final — Q50"
  },
  {
    id: "f23_51", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "How is a tuple defined in Python?",
    options: ["Using square brackets []", "Using curly braces {}", "Using parentheses ()", "Using angle brackets <>"],
    answer: 2,
    explanation: "الـ Tuple يُعرّف باستخدام الأقواس الدائرية ( ).",
    rule: "Tuple = ( ) | List = [ ] | Dict/Set = { }.",
    source: "Fall 2023 Final — Q51"
  },
  {
    id: "f23_52", lecture: "past_finals", type: "error", trick: true, repeated: true,
    question: "The following program prints list items; there is a program error in which line?",
    code: "1: x = [1, 2, 3, 4, 5]\n2: print(x[5])\n3: print(x[-5])\n4: print(x[1:3])\n5: print(x[len(x)-1])",
    options: ["Line 1", "Line 2", "Line 3", "Line 4"],
    answer: 1,
    explanation: "القائمة طولها 5، فالفهارس الموجبة الصحيحة من 0 لـ 4 فقط! السطر 2 يحاول الوصول لـ x[5] فيرفع IndexError (بينما x[-5] صحيحة وتساوي 1).",
    rule: "For length 5, valid positive indexes are 0..4; x[5] raises IndexError!",
    source: "Fall 2023 Final — Q52"
  },
  {
    id: "f23_53", lecture: "past_finals", type: "output", trick: false, repeated: true,
    question: "Considering the following code, what is the output?",
    code: 'value = 5\nwhile value > 1:\n    print(value, end=", ")\n    value -= 1',
    ltrOptions: true,
    options: ["5, 4, 3, 2, 1, 0", "5, 4, 3, 2, 1", "5, 4, 3, 2", "4, 3, 2"],
    answer: 2,
    explanation: "الشرط value > 1 يطبع 5, 4, 3, 2 وعندما تصل لـ 1 يصبح الشرط False ويتوقف.",
    rule: "while value > 1 stops when value reaches 1.",
    source: "Fall 2023 Final — Q53"
  },
  {
    id: "f23_54", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "What is the primary characteristic of a set in Python?",
    options: [
      "Ordered collection of elements",
      "Immutable collection of elements",
      "Unordered collection of unique elements",
      "Mutable collection of key-value pairs"
    ],
    answer: 2,
    explanation: "الـ Set هي مجموعة غير مرتبة من العناصر الفريدة (بدون تكرار).",
    rule: "Set = unordered collection of unique elements.",
    source: "Fall 2023 Final — Q54"
  },
  {
    id: "f23_55", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: 'In order to print: Hello "World" , which code can be used?',
    ltrOptions: true,
    options: [
      'print("Hello World")',
      'print("Hello \'World\'")',
      'print("Hello "World"")',
      'print(\'Hello "World"\')'
    ],
    answer: 3,
    explanation: "لطباعة علامات تنصيص مزدوجة داخل نص بدون خطأ، نحيط النص بعلامتي تنصيص مفردة: print('Hello \"World\"').",
    rule: "Use single quotes outside to print double quotes inside.",
    source: "Fall 2023 Final — Q55"
  },
  {
    id: "f23_56", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "The output of the following program is:",
    code: "import math\nprint(math.ceil(-9.8))",
    ltrOptions: true,
    options: ["-9.8", "-9", "-10", "9.8"],
    answer: 1,
    explanation: "math.ceil() تقرب لأعلى (باتجاه موجب ما لا نهاية): أقرب عدد صحيح أكبر من -9.8 هو -9!",
    rule: "math.ceil(-9.8) == -9 (rounds UP toward +∞).",
    source: "Fall 2023 Final — Q56"
  },
  {
    id: "f23_57", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "The output of the following program is:",
    code: 's = "7 + 8 + 15"; print(s)',
    ltrOptions: true,
    options: ["7 + 8 + 15", "30", "s = 30", "Error message"],
    answer: 0,
    explanation: "لأن التعبير مكتوب بين علامتي تنصيص فهو نص عادي (String) وليس عملية حسابية! فيطبع 7 + 8 + 15 حرفياً.",
    rule: "Expressions inside quotes are strings and are NOT evaluated.",
    source: "Fall 2023 Final — Q57"
  },
  {
    id: "f23_58", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "The output of the following program is:",
    code: "import math\nprint(math.floor(-2.8))",
    ltrOptions: true,
    options: ["-2", "-2.8", "-3", "2.8"],
    answer: 2,
    explanation: "math.floor() تقرب لأسفل (باتجاه سالب ما لا نهاية): أقرب عدد صحيح أصغر من -2.8 هو -3!",
    rule: "math.floor(-2.8) == -3 (rounds DOWN toward -∞).",
    source: "Fall 2023 Final — Q58"
  },
  {
    id: "f23_59", lecture: "past_finals", type: "error", trick: true, repeated: true,
    question: "The output of the following program is:",
    code: "x += 5; print(x)",
    options: ["10", "5", "0", "Error: undefined variable"],
    answer: 3,
    explanation: "x += 5 تعني x = x + 5، وبما إن x لم تُعرّف مسبقاً، يرفع بايثون NameError (undefined variable)!",
    rule: "Always initialize a variable before using +=.",
    source: "Fall 2023 Final — Q59"
  },
  {
    id: "f23_60", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "The output of the following program is:",
    code: "x = 5; x += x + x; print(x)",
    ltrOptions: true,
    options: ["5", "10", "15", "20"],
    answer: 2,
    explanation: "x += x + x تعادل x = x + (x + x) = 5 + (5 + 5) = 15!",
    rule: "x += x + x → 5 + 10 = 15.",
    source: "Fall 2023 Final — Q60"
  },
  {
    id: "f23_61", lecture: "past_finals", type: "output", trick: false, repeated: true,
    question: "The output of the following program is:",
    code: "x = 19 % 7; print(x)",
    ltrOptions: true,
    options: ["5", "4", "2.713", "2"],
    answer: 0,
    explanation: "19 = 7 × 2 + 5، إذن باقي القسمة (19 % 7) يساوي 5.",
    rule: "19 % 7 == 5.",
    source: "Fall 2023 Final — Q61"
  },
  {
    id: "f23_62", lecture: "past_finals", type: "concept", trick: false, repeated: false,
    question: "The data type 'list' in Python is used for:",
    options: [
      "Storing a sequence of characters",
      "Representing a collection of values",
      "Storing only numeric values",
      "Performing mathematical operations"
    ],
    answer: 1,
    explanation: "القائمة (list) تُستخدم لتخزين مجموعة من القيم من أي نوع.",
    rule: "list represents an ordered, mutable collection of values.",
    source: "Fall 2023 Final — Q62"
  },
  {
    id: "f23_63", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "The following program is not written correctly; what is the output if the user supplies 55?",
    code: 'percentage = int(input("Enter degree of 100:"))\nif percentage < 50: print("Failed")\nelif percentage < 85: print("V. Good")\nelif percentage < 75: print("Good")\nelif percentage < 65: print("Passed")\nelse: print("Excellent")',
    ltrOptions: true,
    options: ["Excellent", "V. Good", "Good", "Passed"],
    answer: 1,
    explanation: "55 ليست < 50، لكنها < 85 (الشرط الثاني True فوراً!) فيطبع V. Good ويتجاهل باقي الشروط!",
    rule: "The first True elif executes; ordering < 85 before < 65 catches 55 as 'V. Good'.",
    source: "Fall 2023 Final — Q63"
  },
  {
    id: "f23_64", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of the following program?",
    code: "x = 15; y = 12; z = -17\nprint(x < 20 and not (y > 12), y < x or z > -20)",
    ltrOptions: true,
    options: ["False False", "False True", "True False", "True True"],
    answer: 3,
    explanation: "الأول: (15<20) True و not(12>12) = not(False) = True → True. التاني: (12<15) True → True. الناتج: True True!",
    rule: "True and not(False) == True; True or True == True.",
    source: "Fall 2023 Final — Q64"
  },
  {
    id: "f23_65", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of the following program?",
    code: "x = 0; s = 0\nwhile x < 10:\n    s += x; x += 2\nprint(s)",
    ltrOptions: true,
    options: ["0", "20", "25", "45"],
    answer: 1,
    explanation: "x تأخذ القيم 0, 2, 4, 6, 8 (10 غير مشمولة). المجموع s = 0 + 2 + 4 + 6 + 8 = 20!",
    rule: "Sum of even numbers < 10 = 0 + 2 + 4 + 6 + 8 = 20.",
    source: "Fall 2023 Final — Q65"
  },
  {
    id: "f23_66", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "Which of the following functions is used to write a string to a file?",
    ltrOptions: true,
    options: ["write()", "print()", "create()", "append()"],
    answer: 0,
    explanation: "الدالة f.write() هي المستخدمة لكتابة نص داخل ملف.",
    rule: "Use f.write(text) to write to a file.",
    source: "Fall 2023 Final — Q66"
  },
  {
    id: "f23_67", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of the following program?",
    code: "x = 0; s = 0\nwhile x > 10:\n    s += x; x += 1\nprint(s)",
    ltrOptions: true,
    options: ["0", "20", "25", "45"],
    answer: 0,
    explanation: "الشرط x > 10 غير متحقق من البداية (0 > 10 هي False)، فاللوب لا يعمل ولا مرة ويطبع 0.",
    rule: "A while loop with an initially False condition runs 0 times.",
    source: "Fall 2023 Final — Q67"
  },
  {
    id: "f23_68", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of the following program? (Watch x += 1!)",
    code: "x = 5; f = 1\nwhile x > 0:\n    f *= x; x += 1\nprint(f)",
    options: ["1", "45", "120", "Nothing"],
    answer: 3,
    explanation: "فخ رهيب! مكتوب x += 1 بدل x -= 1، فـ x تزيد للأبد وتظل > 0 (Infinite Loop) ولا يصل أبداً لـ print(f) → Nothing!",
    rule: "x += 1 with while x > 0 creates an infinite loop → prints Nothing!",
    source: "Fall 2023 Final — Q68"
  },
  {
    id: "f23_69", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "What happens if you try to open a file that doesn't exist in read mode ('r')?",
    options: [
      "An error occurs",
      "The file is created automatically",
      "The program continues without any issues",
      "None of the above"
    ],
    answer: 0,
    explanation: "فتح ملف غير موجود بوضع القراءة 'r' يرفع FileNotFoundError (An error occurs).",
    rule: "open('missing.txt', 'r') raises FileNotFoundError.",
    source: "Fall 2023 Final — Q69"
  },
  {
    id: "f23_70", lecture: "past_finals", type: "concept", trick: false, repeated: false,
    question: 'What is the purpose of the "if" statement in Python?',
    options: [
      "To define a function",
      "To perform action when certain condition is true",
      "To create a loop if certain condition is satisfied",
      "To iterate over a sequence of values"
    ],
    answer: 1,
    explanation: "جملة if تُستخدم لتنفيذ كود معين عندما يكون الشرط صحيحاً (True).",
    rule: "if executes a block only when its condition is True.",
    source: "Fall 2023 Final — Q70"
  },
  {
    id: "f23_71", lecture: "past_finals", type: "output", trick: false, repeated: true,
    question: "Considering the following code, what is the output?",
    code: "num = 11\nif num % 2 == 0: num = num / 2\nprint(num)",
    ltrOptions: true,
    options: ["11", "5.5", "5", "0"],
    answer: 0,
    explanation: "11 % 2 = 1 (لا يساوي 0)، فالشرط False وتظل num كما هي 11.",
    rule: "11 is odd so the if body is skipped → prints 11.",
    source: "Fall 2023 Final — Q71"
  },
  {
    id: "f23_72", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: "For a list with length equals 6, the statement x[-3] is equivalent to:",
    ltrOptions: true,
    options: ["x[3]", "x[4]", "x[5]", "x[6]"],
    answer: 0,
    explanation: "لأي قائمة طولها 6، x[-3] == x[6 - 3] == x[3]!",
    rule: "x[-k] == x[len(x) - k] → 6 - 3 = 3.",
    source: "Fall 2023 Final — Q72"
  },
  {
    id: "f23_73", lecture: "past_finals", type: "output", trick: false, repeated: true,
    question: "Given a list of numbers = [1, 2, 3, 4, 5], what does numbers[1:4] return?",
    ltrOptions: true,
    options: ["[2, 3, 4]", "[1, 2, 3, 4]", "[2, 3]", "[3, 4, 5]"],
    answer: 0,
    explanation: "index 1 = 2، index 2 = 3، index 3 = 4 (و index 4 غير مشمول) → [2, 3, 4].",
    rule: "numbers[1:4] returns indexes 1, 2, 3 → [2, 3, 4].",
    source: "Fall 2023 Final — Q73"
  },
  {
    id: "f23_74", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: "In a dictionary, what is the purpose of a key?",
    options: [
      "To store values",
      "To specify the data type",
      "To provide an index",
      "To uniquely identify a value"
    ],
    answer: 3,
    explanation: "وظيفة المفتاح (Key) في القاموس هي تعريف وتحديد كل قيمة بشكل فريد (uniquely identify a value).",
    rule: "Dictionary keys uniquely identify each stored value.",
    source: "Fall 2023 Final — Q74"
  },
  {
    id: "f23_75", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "How do you iterate over the elements of a list named my_list in a for loop?",
    ltrOptions: true,
    options: [
      "for element in my_list:",
      "for i in range(my_list):",
      "for my_list in element:",
      "foreach element in my_list:"
    ],
    answer: 0,
    explanation: "الطريقة الصحيحة في Python للمرور على عناصر قائمة هي: for element in my_list:.",
    rule: "Iterate list elements with: for element in my_list:.",
    source: "Fall 2023 Final — Q75"
  }
];

if (typeof QUESTIONS !== "undefined" && Array.isArray(QUESTIONS)) {
  QUESTIONS.push(...FALL_2023_FINAL);
}
