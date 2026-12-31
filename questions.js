// =========================================================================
// CET111 — Introduction to Computer & Programming (Fall 2026/2027)
// English Exam Questions Bank + Arabic Explanations + Full EN-AR Word Dict
// =========================================================================

const LECTURES_META = [
  { id: "past_finals", label: "🏆 فاينل سنين فاتت", title: "Real Past Finals (Fall 23 & Spring 23)", desc: "أهم 30 سؤال وتريكة متكررة من امتحانات الفاينل الحقيقية السابقة (السويدي)" },
  { id: "expected", label: "⭐ متوقع للفاينل", title: "Functions, Lambda, Errors & Flowcharts", desc: "من أحدث 3 ملفات متوقعة: Functions, *args, Recursion, Lambda, All Python Errors" },
  { id: "samples", label: "🔥 نماذج فعلية", title: "Real Past Quizzes (Samples 1–9)", desc: "أسئلة كويزات Fall 2026 الحقيقية: Nested Loops, Tracing, Errors & Dicts" },
  { id: "lec1", label: "المحاضرة 1", title: "Introduction to Computers", desc: "Hardware, CPU, Buses, Memory Hierarchy, Networks, OS" },
  { id: "lec2", label: "المحاضرة 2", title: "Programming, Flowcharts & Errors", desc: "Compiler vs Interpreter, Flowchart Symbols, Loops, 3 Error Types" },
  { id: "lec3", label: "المحاضرة 3", title: "Syntax, Variables & Scope", desc: "Indentation, Naming Rules, Global/Local, Casting, input()" },
  { id: "lec4", label: "المحاضرة 4 + Lab 05", title: "Data Types, Strings & Formatting", desc: "int/round/floor/ceil, %, .format(), Slicing, String Methods" },
  { id: "lec5", label: "المحاضرة 5", title: "Booleans, Operators & If/Else", desc: "Truthy/Falsy, is vs ==, // vs /, Short-hand if, pass" },
  { id: "lec6", label: "المحاضرة 6", title: "While & For Loops", desc: "break, continue, range(), loop-else trap, nested loops" },
  { id: "lec7", label: "المحاضرة 7", title: "Python Lists", desc: "Indexing/Slicing, append vs extend, sort vs sorted, Copy vs Ref" },
  { id: "lec8", label: "المحاضرة 8", title: "Python Dictionaries", desc: "Hashable Keys, get() vs setdefault(), Views, pop vs popitem" },
  { id: "lec9", label: "المحاضرة 9", title: "Tuples & Sets", desc: "Single-item tuple, Unpacking *, {} vs set(), discard vs remove, | & - ^" },
  { id: "lec10", label: "المحاضرة 10", title: "Files, OS, CSV & JSON", desc: "open() modes, read/readline, with, os.remove, JSON double quotes" },
  { id: "rev", label: "Revision", title: "مقارنات شاملة وتريكات الفاينل", desc: "جدول الـ Methods بين الأنواع الأربعة وأشهر أسئلة المراجعة" }
];

const TOP_TRAPS = [
  { title: '1) فخ bool("False")', body: 'النتيجة <code>True</code> مش False! لأن أي String مش فاضي قيمته Truthy حتى لو جواه كلمة "False". الفاضي بس <code>""</code> هو اللي False.' },
  { title: '2) فخ {} فاضية', body: '<code>s = {}</code> بيعمل <strong>Dictionary</strong> مش Set! عشان تعمل Set فاضية لازم تكتب <code>s = set()</code>، وإلا <code>s.add(1)</code> هيعمل <code>AttributeError</code>.' },
  { title: '3) Tuple بعنصر واحد', body: '<code>("apple")</code> نوعها <code>str</code> مش tuple! عشان تبقى tuple لازم فاصلة: <code>("apple",)</code>.' },
  { title: '4) list.sort() بترجع None', body: '<code>x = nums.sort()</code> بتخلي <code>x</code> قيمتها <code>None</code>! لو عايز list جديدة مرتبة استخدم <code>sorted(nums)</code>.' },
  { title: '5) sort() حساس لحالة الحروف', body: 'في <code>sort()</code> الحروف الكبيرة (A-Z) بتيجي قبل الصغيرة (a-z)! عشان ترتب بدون حساسية استخدم <code>key=str.lower</code>.' },
  { title: '6) append() vs extend()', body: '<code>L.append([4,5])</code> بتضيف القائمة كعنصر واحد متداخل، أما <code>L.extend([4,5])</code> بتضيف كل عنصر لوحده.' },
  { title: '7) النسخ b = a vs a.copy()', body: '<code>b = a</code> مش بيعمل نسخة! الاتنين بيشاوروا على نفس الـ list في الذاكرة. للتعديل المستقل استخدم <code>a.copy()</code> أو <code>list(a)</code> أو <code>a[:]</code>.' },
  { title: '8) is vs ==', body: '<code>==</code> بتقارن القيم (المحتوى)، أما <code>is</code> بتقارن هل هما نفس الكائن في الذاكرة (نفس العنوان). لقائمتين بنفس المحتوى: <code>x == y</code> هي True لكن <code>x is y</code> هي False!' },
  { title: '9) int() vs floor() على السالب', body: '<code>int(-8.7)</code> بتشيل الكسر بس → <code>-8</code>، أما <code>math.floor(-8.2)</code> بتنزل لتحت → <code>-9</code>، و <code>math.ceil(-8.2)</code> → <code>-8</code>.' },
  { title: '10) input() دايماً String', body: '<code>input()</code> بترجع <code>str</code> دايماً. جمع ناتج اتنين <code>input()</code> بدون <code>int()</code> بيلزقهم جنب بعض (<code>"5"+"6" = "56"</code>).' },
  { title: '11) else مع for / while و break', body: 'بلوك الـ <code>else</code> اللي بعد اللوب بيشتغل بس لو اللوب خلص طبيعي. لو اللوب وقف بـ <code>break</code>، الـ <code>else</code> <strong>مش بتتنفذ</strong>!' },
  { title: '12) True == 1 و False == 0 في الـ Set', body: 'في الـ Set، <code>True</code> و <code>1</code> بيتعتبروا نفس العنصر المكرر (ونفس الكلام لـ <code>False</code> و <code>0</code>).' },
  { title: '13) remove() vs discard() في الـ Set', body: 'لو العنصر مش موجود: <code>s.remove(x)</code> بتطلع <code>KeyError</code>، أما <code>s.discard(x)</code> بتعديها بهدوء بدون أي خطأ.' },
  { title: '14) مفاتيح Dictionary وعناصر Set', body: 'لازم تكون <strong>Immutable (Hashable)</strong> زي <code>str, int, tuple</code>. ممنوع تستخدم <code>list</code> أو <code>dict</code> كمفتاح أو عنصر في Set → <code>TypeError: unhashable type</code>.' },
  { title: '15) Dictionary Views ديناميكية', body: '<code>k = d.keys()</code> مش نسخة ثابتة! لو ضفت مفتاح جديد للـ dict بعد كده، <code>k</code> بيتحدث تلقائياً.' },
  { title: '16) Slicing عمره ما يطلع IndexError', body: '<code>L[100]</code> بيطلع <code>IndexError</code>، لكن <code>L[100:200]</code> بيرجع <code>[]</code> (أو <code>()</code> للـ tuple) بدون أي خطأ!' },
  { title: '17) JSON لازم Double Quotes', body: 'في JSON لازم علامات تنصيص مزدوجة <code>" "</code> للمفاتيح والنصوص. استخدام single quotes <code>\' \'</code> مع <code>json.loads()</code> بيطلع <code>JSONDecodeError</code>.' },
  { title: '18) global داخل الدالة', body: 'تعيين قيمة لمتغير جوه دالة بينشئ متغير <strong>Local</strong> ومش بيغير الـ Global، إلا لو كتبت <code>global x</code> الأول.' }
];

const QUESTIONS = [
  // ==================== LECTURE 1: INTRO TO COMPUTERS ====================
  {
    id: "l1_1", lecture: "lec1", type: "concept", trick: false, repeated: true,
    question: "What is the correct difference between Data and Information?",
    options: [
      "Data is processed facts, while Information is raw facts",
      "Data is raw facts, while Information is processed data with meaning",
      "Both have the exact same meaning in computer science",
      "Data is stored only in ROM, while Information is stored only in RAM"
    ],
    answer: 1,
    explanation: "البيانات (Data) هي حقائق خام (Raw Facts) زي أرقام أو نصوص أو صور قبل المعالجة، أما المعلومات (Information) فهي الناتج بعد معالجة وتحليل البيانات لإعطائها معنى (مثل حساب متوسط درجات الحرارة الأسبوعي).",
    rule: "Data (Raw Facts) → Processing → Information (Processed Data with meaning).",
    source: "Lecture 1 - Slides 16–17"
  },
  {
    id: "l1_2", lecture: "lec1", type: "concept", trick: false, repeated: true,
    question: "How many Bytes are in 1 Kilobyte (KB), and how many Bits are in 1 Byte?",
    options: [
      "1 KB = 1000 Bytes, and 1 Byte = 16 Bits",
      "1 KB = 1024 Bytes, and 1 Byte = 8 Bits",
      "1 KB = 512 Bytes, and 1 Byte = 8 Bits",
      "1 KB = 1024 Bits, and 1 Byte = 4 Bits"
    ],
    answer: 1,
    explanation: "الـ Bit هي أصغر وحدة بيانات (0 أو 1)، وكل 1 Byte = 8 Bits. وفي وحدات التخزين الثنائية: 1 KB = 1024 Bytes، و 1 MB = 1024 KB، و 1 GB = 1024 MB.",
    rule: "1 Byte = 8 Bits | 1 KB = 1024 Bytes | 1 MB = 1024 KB | 1 GB = 1024 MB.",
    source: "Lecture 1 - Slides 19, 23"
  },
  {
    id: "l1_3", lecture: "lec1", type: "concept", trick: true, repeated: true,
    question: "Which motherboard bus is responsible for selecting memory addresses?",
    options: [
      "Data Bus",
      "Control Bus",
      "Address Bus",
      "Power Bus"
    ],
    answer: 2,
    explanation: "اللوحة الأم فيها 3 نواقل أساسية: الـ Data Bus لنقل البيانات، والـ Address Bus لتحديد العناوين (Select addresses)، والـ Control Bus لتنفيذ الأوامر الخارجية وإشارات التحكم.",
    rule: "Data Bus = exchange data | Address Bus = select addresses | Control Bus = execute external commands.",
    source: "Lecture 1 - Slide 37"
  },
  {
    id: "l1_4", lecture: "lec1", type: "concept", trick: true, repeated: true,
    question: "Which order correctly ranks storage types from FASTEST to SLOWEST?",
    options: [
      "RAM → Cache → Registers → Hard Disk",
      "Registers → Cache (L1/L2) → RAM → ROM → Flash Memory → Disk Drives",
      "Cache → Registers → ROM → RAM → Disk Drives",
      "ROM → RAM → Cache → Registers"
    ],
    answer: 1,
    explanation: "أسرع ذاكرة على الإطلاق هي الـ Registers (جوه المعالج، حجمها 4-8 bytes)، يليها الـ Cache (L1, L2)، ثم RAM، ثم ROM، ثم Flash Memory، ثم Disk Drives، وأبطأ حاجة تاريخياً هي Punched Cards.",
    rule: "Speed order: Registers (1) > Cache (2) > RAM (3) > ROM (4) > Flash (5) > Disk Drives (6).",
    source: "Lecture 1 - Slide 49"
  },
  {
    id: "l1_5", lecture: "lec1", type: "concept", trick: true, repeated: true,
    question: "Which of the following storage types are VOLATILE (lose their data when power is turned off)?",
    options: [
      "ROM and Flash Memory",
      "Registers, Cache, and RAM",
      "Hard Disk and Optical Drives",
      "ROM and RAM only"
    ],
    answer: 1,
    explanation: "الذاكرة المتطايرة (Volatile) هي اللي بتفقد محتواها لما الجهاز يطفي، وهي: Registers و Cache و RAM. أما ROM فهي دائمة (Permanent) وتحتوي على برنامج بدء التشغيل (BIOS) وهي Read Only.",
    rule: "Volatile = Registers, Cache, RAM | Permanent = ROM (BIOS), Flash, Disk Drives.",
    source: "Lecture 1 - Slides 47, 49"
  },
  {
    id: "l1_6", lecture: "lec1", type: "concept", trick: false, repeated: true,
    question: "What is the primary role of DNS in a Wide Area Network (Internet)?",
    options: [
      "Protecting the network from external attacks",
      "Determining the best route for messages between devices",
      "Translating domain names (e.g., www.google.com) into IP addresses",
      "Connecting computers inside a local office only"
    ],
    answer: 2,
    explanation: "الـ DNS (Domain Name Server) وظيفته ترجمة اسم الموقع (مثل www.google.com) إلى عنوان IP الخاص به (مثل 142.250.201.14). أما الـ Router بيحدد أفضل مسار، والـ Firewall بيحمي الشبكة حسب قواعد الأمان.",
    rule: "DNS = Domain to IP | Router = best route | Firewall = security rules & traffic filtering.",
    source: "Lecture 1 - Slides 55–56"
  },
  {
    id: "l1_7", lecture: "lec1", type: "concept", trick: true, repeated: false,
    question: "Which computer type is embedded inside cars, medical devices, and machines with very low power consumption and cost ($1 to $20)?",
    options: [
      "Supercomputer",
      "Mainframe",
      "Industrial Computer (Embedded)",
      "Personal Computer (Microcomputer)"
    ],
    answer: 2,
    explanation: "الـ Industrial / Embedded Computer بيكون شريحة صغيرة فيها معالج وذاكرة مدمجة، استهلاكه للطاقة قليل جداً وسعره 1–20 دولار، ويُستخدم داخل السيارات والألعاب والأجهزة الطبية. بينما Supercomputer للتنبؤ بالطقس والمحاكاة وبيكلف ملايين.",
    rule: "Embedded = small & cheap inside machines | Supercomputer = weather/simulation (millions of USD).",
    source: "Lecture 1 - Slides 27–28"
  },
  {
    id: "l1_8", lecture: "lec1", type: "concept", trick: false, repeated: true,
    question: "How does an Operating System (OS) operate hardware resources like display, sound, network, and mouse?",
    options: [
      "Using Application Software",
      "Using special system software called a Driver",
      "Using a Compiler directly",
      "Using DNS servers"
    ],
    answer: 1,
    explanation: "نظام التشغيل بيستخدم برنامج نظام خاص اسمه Driver عشان يشغّل ويتواصل مع كل قطعة هاردوير (شاشة، كارت صوت، شبكة، هارد ديسك، ماوس...).",
    rule: "OS uses special system software called Drivers to operate hardware resources.",
    source: "Lecture 1 - Slide 60"
  },
  {
    id: "l1_9", lecture: "lec1", type: "concept", trick: true, repeated: false,
    question: "Why is a Command Line Interface (CLI) preferred over a GUI for servers?",
    options: [
      "It requires no prior knowledge of commands",
      "It is required to edit images and videos",
      "It consumes very few system resources and is suitable for remote administration",
      "Servers cannot run Linux operating systems"
    ],
    answer: 2,
    explanation: "الـ CLI بتستهلك موارد قليلة جداً (مثال المحاضرة: Linux Server بيحتاج 0.5 GB بينما Linux Desktop بيحتاج 2 GB) ومناسبة لمديري السيرفرات اللي بيدخلوا عن بُعد، لكنها بتحتاج معرفة مسبقة بالأوامر.",
    rule: "CLI = very small resources (servers) | GUI = user-friendly but consumes more resources.",
    source: "Lecture 1 - Slide 64"
  },
  {
    id: "ex_1", lecture: "lec1", type: "concept", trick: false, repeated: true,
    question: "How are binary digits (1 and 0) represented in Optical storage and Electronic memory?",
    options: [
      "Optical: 1 = Pit, 0 = Land | Electronic: 1 = Charged (3.3/5V), 0 = Not charged",
      "Optical: 1 = Magnetized, 0 = Not magnetized | Electronic: 1 = Hole, 0 = No hole",
      "Optical: 1 = Land, 0 = Pit",
      "All storage media use the exact same physical representation"
    ],
    answer: 0,
    explanation: "في المحاضرة 1: Magnetic (1 ممغنط، 0 غير ممغنط)، Electronic (1 مشحون 3.3/5V أو بوابة مغلقة، 0 غير مشحون أو بوابة مفتوحة)، Optical (1 Pit، 0 Land)، Paper (1 ثقب، 0 لا ثقب).",
    rule: "Optical: 1 = Pit, 0 = Land | Magnetic: 1 = Magnetized | Electronic: 1 = Charged (3.3/5V).",
    source: "Lecture 1 - Slide 22"
  },
  {
    id: "ex_2", lecture: "lec1", type: "concept", trick: false, repeated: false,
    question: "Which operating systems are specifically used for Industrial / Embedded computers?",
    options: [
      "Windows 11 and macOS",
      "Android and iOS",
      "Embedded Linux and RTOS",
      "DOS only"
    ],
    answer: 2,
    explanation: "تصنيف أنظمة التشغيل في Lecture 1 Slide 61: للكمبيوتر والسيرفر (Windows, Linux, macOS)، للموبايل والتابلت (Android, iOS)، وللكمبيوتر الصناعي (Embedded Linux, RTOS).",
    rule: "Industrial OS = Embedded Linux, RTOS (Real-Time Operating System).",
    source: "Lecture 1 - Slide 61"
  },

  // ==================== LECTURE 2: PROGRAMMING, FLOWCHARTS & ERRORS ====================
  {
    id: "l2_1", lecture: "lec2", type: "concept", trick: false, repeated: true,
    question: "What is the main difference between a Compiler and an Interpreter?",
    options: [
      "A compiler translates line by line and is slower; an interpreter translates the entire program at once",
      "A compiler translates the whole source code into an object/executable file (faster, larger); an interpreter executes line by line (slower, smaller)",
      "Python uses a compiler only and never uses an interpreter",
      "An interpreter is always faster and more efficient than a compiler"
    ],
    answer: 1,
    explanation: "الـ Compiler بيترجم الكود كله لـ object file وبعدين الـ Linker يحوله لـ executable، فبيكون أسرع وأكثر كفاءة لكنه أكبر حجماً. الـ Interpreter (زي Python) بيحلل وينفذ الكود سطر بسطر on-the-fly، فبيكون أبطأ لكنه أصغر.",
    rule: "Compiler: faster, more efficient, larger | Interpreter (Python): line by line, slower, smaller.",
    source: "Lecture 2 - Slides 8–12"
  },
  {
    id: "l2_2", lecture: "lec2", type: "concept", trick: false, repeated: true,
    question: "In flowcharts, which symbol represents Input/Output, and which symbol represents a Decision?",
    options: [
      "Rectangle for Input/Output, Diamond for Decision",
      "Parallelogram for Input/Output, Diamond for Decision",
      "Oval (Terminator) for Input/Output, Rectangle for Decision",
      "Diamond for Input/Output, Parallelogram for Decision"
    ],
    answer: 1,
    explanation: "أشكال الـ Flowchart الأساسية الأربعة: Terminator (بيضاوي) للـ Start/End، و Parallelogram (متوازي أضلاع) للـ Input/Output، و Rectangle (مستطيل) للـ Process/الحسابات، و Diamond (معين) للـ Decision (YES/NO).",
    rule: "Oval = Start/End | Parallelogram = Input/Output | Rectangle = Process | Diamond = Decision.",
    source: "Lecture 2 - Slide 18"
  },
  {
    id: "l2_3", lecture: "lec2", type: "concept", trick: true, repeated: true,
    question: "What is the difference between a While loop and a Do-While loop in flowcharts?",
    options: [
      "A While loop always runs at least once, whereas Do-While checks the condition first",
      "A Do-While loop executes the task once before testing the condition, whereas While tests the condition before executing",
      "There is no difference between them",
      "A For loop never requires a stopping condition"
    ],
    answer: 1,
    explanation: "في الـ While Loop الشرط بيتفحص قبل تنفيذ الكود (فلو الشرط غلط من البداية مش هتتنفذ ولا مرة). أما Do-While بتنفذ الكود مرة واحدة على الأقل وبعدين تفحص الشرط.",
    rule: "While = check before running | Do-While = run at least once, then check | For = known repetitions.",
    source: "Lecture 2 - Slide 29"
  },
  {
    id: "l2_4", lecture: "lec2", type: "error", trick: true, repeated: true,
    question: "What type of error occurs in the following Python statement?",
    code: 'num = int("hello")',
    options: [
      "Syntax Error",
      "Runtime Error (ValueError)",
      "Logical Error",
      "Indentation Error"
    ],
    answer: 1,
    explanation: "الكود مكتوب صح من ناحية القواعد (Syntax) فبايثون هيبدأ ينفذه، لكن وقت التشغيل (Runtime) هيحاول يحول الكلمة \"hello\" لرقم صحيح ويفشل، فيطلع Runtime Error من نوع ValueError.",
    rule: "Syntax Error = parsing fails | Runtime Error = fails during execution | Logical Error = runs with wrong result.",
    source: "Lecture 2 - Slides 42, 44"
  },
  {
    id: "l2_5", lecture: "lec2", type: "error", trick: true, repeated: true,
    question: "A student wrote the following code to calculate the area of a rectangle. What type of error is this?",
    code: "length = 5\nwidth = 3\narea = length + width\nprint(area)",
    options: [
      "Syntax Error",
      "Runtime Error",
      "Logical Error",
      "TypeError"
    ],
    answer: 2,
    explanation: "البرنامج هيشتغل بدون أي Error وهيطلع 8، لكن الناتج غلط لأن مساحة المستطيل هي length * width (الضرب مش الجمع). ده تعريف الـ Logical Error بالظبط!",
    rule: "Logical Error: the program executes without raising an exception, but produces an incorrect result.",
    source: "Lecture 2 - Slides 43–44"
  },
  {
    id: "l2_6", lecture: "lec2", type: "output", trick: true, repeated: true,
    question: "What is the output of the following four expressions in order?",
    code: "print(7 + 3 * 2)\nprint((7 + 3) * 2)\nprint(17 // 5)\nprint(17 % 5)",
    ltrOptions: true,
    options: [
      "20, 20, 3.4, 2",
      "13, 20, 3, 2",
      "13, 20, 3.4, 3",
      "13, 16, 3, 1"
    ],
    answer: 1,
    explanation: "أولاً: الضرب له أولوية على الجمع فـ 7 + (3*2) = 13. ثانياً: الأقواس أولاً فـ 10 * 2 = 20. ثالثاً: 17 // 5 هي القسمة الصحيحة = 3. رابعاً: 17 % 5 هو باقي القسمة = 2 (لأن 17 = 5*3 + 2).",
    rule: "Operator precedence: () → ** → * / // % → + -.",
    source: "Lecture 2 - Slide 50 & Lab 05 - Slide 40"
  },
  {
    id: "ex_3", lecture: "lec2", type: "concept", trick: false, repeated: true,
    question: "According to the Testing Rule in Lecture 2, which three test cases should be used to verify a program?",
    options: [
      "A normal case, a boundary case, and an invalid-input case",
      "A single normal case is always sufficient",
      "A syntax case and a runtime case only",
      "A positive case and a float case only"
    ],
    answer: 0,
    explanation: "قاعدة الاختبار (Testing Rule): اختبر دائماً بـ Normal case (مثلاً درجة 70)، و Boundary case (مثلاً 50 عند شرط >= 50)، و Invalid-input case (مثلاً قيمة سالبة لطول ضلع مربع).",
    rule: "Testing rule: Normal case + Boundary case + Invalid-input case.",
    source: "Lecture 2 - Slides 44, 62 & Lab 05 - Slide 44"
  },

  // ==================== LECTURE 3: SYNTAX, VARIABLES & SCOPE ====================
  {
    id: "l3_1", lecture: "lec3", type: "error", trick: true, repeated: true,
    question: "Which of the following is an ILLEGAL variable name in Python?",
    ltrOptions: true,
    options: [
      "_my_var",
      "myVar2",
      "student-name",
      "MY_VAR"
    ],
    answer: 2,
    explanation: "اسم المتغير في Python لا يجوز أن يحتوي على شرطة (-) لأن بايثون بيفهمها علامة طرح! المسموح فقط حروف وأرقام وشرطة سفلية (_) ولا يبدأ برقم ولا يكون كلمة محجوزة (keyword).",
    rule: "Variable names: start with letter or _ | only A-z, 0-9, _ | no spaces, hyphens, leading digits, or keywords.",
    source: "Lecture 3 - Slide 19 & Lab 05 - Slide 16"
  },
  {
    id: "l3_2", lecture: "lec3", type: "error", trick: true, repeated: true,
    question: "What happens when you run the following code in Python?",
    code: "int x = 5\nprint(x)",
    options: [
      "It prints 5",
      "It prints <class 'int'>",
      "It raises a SyntaxError because Python has no command for declaring a variable type",
      "It raises a ValueError"
    ],
    answer: 2,
    explanation: "عكس C و Java، بايثون لغة Dynamically Typed ومفيش فيها تعريف نوع قبل اسم المتغير. المتغير بيتعمل تلقائياً أول ما تديله قيمة: x = 5.",
    rule: "In Python, write x = 5 directly, never int x = 5.",
    source: "Lecture 3 - Slide 15"
  },
  {
    id: "l3_3", lecture: "lec3", type: "concept", trick: false, repeated: true,
    question: "Which variable naming style is known as Snake Case?",
    ltrOptions: true,
    options: [
      "MyVariableName",
      "myVariableName",
      "my_variable_name",
      "MYVARIABLENAME"
    ],
    answer: 2,
    explanation: "الـ Snake Case بيفصل بين الكلمات بـ underscore (_) زي my_variable_name. أما PascalCase كل كلمة تبدأ بحرف كبير (MyVariableName)، و camelCase كل كلمة ما عدا الأولى تبدأ بحرف كبير (myVariableName).",
    rule: "PascalCase = MyVar | camelCase = myVar | snake_case = my_var.",
    source: "Lecture 3 - Slide 21"
  },
  {
    id: "l3_4", lecture: "lec3", type: "output", trick: true, repeated: true,
    question: "What is the output of the following code? (Scope Trick!)",
    code: 'x = "awesome"\ndef myfunc():\n    x = "fantastic"\n    print("Python is " + x)\n\nmyfunc()\nprint("Python is " + x)',
    ltrOptions: true,
    options: [
      "Python is fantastic\nPython is fantastic",
      "Python is fantastic\nPython is awesome",
      "Python is awesome\nPython is awesome",
      "NameError"
    ],
    answer: 1,
    explanation: "لما عملنا x = 'fantastic' جوه الدالة myfunc بدون كلمة global، بايثون عمل متغير محلي (Local) جديد اسمه x جوه الدالة بس! أما المتغير الـ Global اللي بره فضل زي ما هو 'awesome'.",
    rule: "Assigning a variable inside a function creates a Local variable unless declared global.",
    source: "Lecture 3 - Slide 25"
  },
  {
    id: "l3_5", lecture: "lec3", type: "output", trick: true, repeated: true,
    question: "What is the output of the following code when the global keyword is used?",
    code: 'x = "awesome"\ndef myfunc():\n    global x\n    x = "fantastic"\n\nmyfunc()\nprint("Python is " + x)',
    ltrOptions: true,
    options: [
      "Python is awesome",
      "Python is fantastic",
      "SyntaxError",
      "None"
    ],
    answer: 1,
    explanation: "كلمة global x بتقول لبايثون: لما أعدّل على x جوه الدالة، عدّل على المتغير الـ Global اللي بره مش تعمل واحد محلي جديد. عشان كده القيمة اتغيرت وبقت 'fantastic'.",
    rule: "Use global x inside a function to create or modify a variable in the global scope.",
    source: "Lecture 3 - Slide 27"
  },
  {
    id: "l3_6", lecture: "lec3", type: "error", trick: true, repeated: true,
    question: "What happens when the following Python code is executed?",
    code: 'x = 5\ny = "John"\nprint(x + y)',
    options: [
      "It prints 5John",
      "It prints 5 John",
      "It raises a TypeError because int and str cannot be combined with +",
      "It prints John5"
    ],
    answer: 2,
    explanation: "علامة + مع الأرقام بتجمع، ومع النصوص بتعمل Concatenation، لكن ممنوع تجمع رقم مع نص بـ + (بيطلع TypeError). الحل: إما print(x, y) بالفاصلة، أو print(str(x) + y).",
    rule: "Never use + between str and int → convert with str() or separate with commas in print().",
    source: "Lecture 3 - Slide 29 & Lab 05 - Slide 20"
  },
  {
    id: "l3_7", lecture: "lec3", type: "error", trick: true, repeated: false,
    question: "What happens if you add leading spaces to the very first line of a Python program?",
    code: "    x = 10\nprint(x)",
    options: [
      "Python ignores the spaces and prints 10",
      "It raises IndentationError: unexpected indent",
      "It raises NameError",
      "It prints x = 10"
    ],
    answer: 1,
    explanation: "في بايثون المسافات البادئة (Indentation) بتحدد الـ code blocks. مينفعش تحط مسافة في بداية أول سطر من غير ما تكون جوه بلوك (زي if أو def أو for)، وإلا هيطلع IndentationError: unexpected indent.",
    rule: "Unexpected leading spaces raise IndentationError; all lines in the same block must share the same indentation.",
    source: "Lecture 3 - Slides 7–9"
  },
  {
    id: "l3_8", lecture: "lec3", type: "output", trick: true, repeated: true,
    question: "If the user enters 20, what is the output of the following code?",
    code: 'age = input("Enter your age: ")\nprint(type(age))',
    ltrOptions: true,
    options: [
      "<class 'int'>",
      "<class 'float'>",
      "<class 'str'>",
      "<class 'number'>"
    ],
    answer: 2,
    explanation: "دالة input() بترجع String (str) دايماً مهما كان اللي كتبه المستخدم (حتى لو كتب أرقام!). لو عايزه رقم لازم تحوله بـ int(input(...)) أو float(input(...)).",
    rule: "Golden Rule: input() ALWAYS returns a string (<class 'str'>).",
    source: "Lecture 3 - Slide 34 & Lab 05 - Slide 3"
  },
  {
    id: "ex_4", lecture: "lec3", type: "output", trick: true, repeated: false,
    question: "What is the output when a variable is reassigned to a different data type?",
    code: 'x = 4\nx = "Sally"\nprint(x, type(x))',
    ltrOptions: true,
    options: [
      "TypeError because x was already an int",
      "Sally <class 'str'>",
      "4 <class 'int'>",
      "4Sally <class 'str'>"
    ],
    answer: 1,
    explanation: "في Python المتغيرات لا تُقيّد بنوع ثابت، ويمكن لنفس المتغير أن يتغير نوعه من int إلى str بمجرد إعادة تعيينه.",
    rule: "Python variables are dynamically typed and can change type after being set.",
    source: "Lecture 3 - Slide 16"
  },

  // ==================== LECTURE 4 + LAB 05: DATA TYPES, STRINGS & FORMATTING ====================
  {
    id: "l4_1", lecture: "lec4", type: "output", trick: true, repeated: true,
    question: "What is the exact output of the following three print statements?",
    code: 'x = "12"\ny = 5\nprint(int(x) + y)\nprint(x + str(y))\nprint(float(x) / y)',
    ltrOptions: true,
    options: [
      "17\n125\n2.4",
      "125\n17\n2",
      "17\n17\n2.4",
      "TypeError"
    ],
    answer: 0,
    explanation: "السطر الأول: int('12') + 5 = 12 + 5 = 17 (جمع أرقام). السطر الثاني: '12' + str(5) = '12' + '5' = '125' (دمج نصوص). السطر الثالث: 12.0 / 5 = 2.4.",
    rule: "int(x) + y performs numeric addition; x + str(y) performs string concatenation.",
    source: "Lab 05 - Slides 7–8 & Lecture 4 - Slide 11"
  },
  {
    id: "l4_2", lecture: "lec4", type: "output", trick: true, repeated: true,
    question: "Negative number rounding trap! What is the output of the following code?",
    code: "import math\nprint(int(-8.7), math.floor(-8.2), math.ceil(-8.2))",
    ltrOptions: true,
    options: [
      "-9 -9 -8",
      "-8 -9 -8",
      "-8 -8 -9",
      "-9 -8 -8"
    ],
    answer: 1,
    explanation: "ركز جداً في التريكة دي! int(-8.7) بتشيل الكسر بس فبتدي -8. أما math.floor(-8.2) بتقرب لتحت (اتجاه سالب ما لا نهاية) فبتدي -9! و math.ceil(-8.2) بتقرب لفوق (اتجاه موجب ما لا نهاية) فبتدي -8.",
    rule: "int(-8.7) → -8 | round(-8.7) → -9 | floor(-8.2) → -9 | ceil(-8.2) → -8.",
    source: "Lecture 4 - Slides 8–9"
  },
  {
    id: "l4_3", lecture: "lec4", type: "output", trick: true, repeated: true,
    question: "Pay attention to leading and trailing spaces! What is the output?",
    code: 'text = " Python Programming "\nprint(len(text))\nprint(text[2:8])',
    options: [
      '18 and "Python"',
      '20 and "Python"',
      '20 and "ython "',
      '22 and "ython "'
    ],
    answer: 2,
    explanation: "دي تريكة متصححة مخصوص في Lab 05 Slide 12! النص فيه مسافة في الأول (index 0) ومسافة في الآخر (index 19)، فطوله 20 حرف (المسافات بتتعد!). Index 0=' ', 1='P', 2='y', 3='t', 4='h', 5='o', 6='n', 7=' '. إذن text[2:8] يطلع 'ython '!",
    rule: "len() counts spaces! Slicing [start:stop] includes start and excludes stop.",
    source: "Lab 05 - Slides 11–12"
  },
  {
    id: "l4_4", lecture: "lec4", type: "output", trick: true, repeated: true,
    question: "What is the exact output (including padding spaces and decimal rounding)?",
    code: 'x = 7\nz = 3.756\nprint("x = %5d" % x)\nprint("z = %.2f" % z)',
    options: [
      "x =     7 (5 spaces before 7) and z = 3.75",
      "x =    7 (4 padding spaces before 7, total width 5) and z = 3.76",
      "x = 7 and z = 3.76",
      "x = 00007 and z = 3.756"
    ],
    answer: 1,
    explanation: "في %5d العرض الكلي 5 خانات شاملة الرقم نفسه، وبما إن الرقم 7 خانة واحدة بيتحط قبله 4 مسافات. وفي %.2f بيقرّب لأقرب رقمين عشريين فـ 3.756 تبقى 3.76.",
    rule: "%5d = minimum width 5 including digits | %.2f = rounds to 2 decimal places.",
    source: "Lab 05 - Slides 4, 9–10 & Lecture 4 - Slides 18–20"
  },
  {
    id: "l4_5", lecture: "lec4", type: "output", trick: true, repeated: true,
    question: "What is the exact output of the following string split code?",
    code: 'a = "Hello, World!"\nb = a.split(",")\nprint(b[1])',
    options: [
      '"Hello"',
      '"World!" (no leading space)',
      '" World!" (with a leading space)',
      '"Hello, World!"'
    ],
    answer: 2,
    explanation: "دالة split(',') بتقسم النص عند الفاصلة فبترجع القائمة ['Hello', ' World!']. العنصر b[0] هو 'Hello' والعنصر b[1] هو ' World!' (لاحظ المسافة اللي كانت بعد الفاصلة لسه موجودة!).",
    rule: "split(sep) returns a list of substrings and preserves any spaces around the separator.",
    source: "Lecture 4 - Slide 40"
  },
  {
    id: "l4_6", lecture: "lec4", type: "output", trick: true, repeated: false,
    question: "What is the output of the following code? (String immutability trick)",
    code: 'a = " Hello, World! "\na.strip()\nprint(len(a))',
    ltrOptions: true,
    options: [
      "13",
      "15",
      "12",
      "Error"
    ],
    answer: 1,
    explanation: "تريكة ذكية! الـ Strings في Python غير قابلة للتعديل (Immutable). استدعاء a.strip() لوحده بيرجع نسخة جديدة بدون مسافات لكن مش بيعدل على a الأصلية إلا لو كتبت a = a.strip(). إذن طول a لسه 15!",
    rule: "String methods like strip(), upper(), and replace() return a new string and do not modify the original.",
    source: "Lecture 4 - Slide 40"
  },
  {
    id: "l4_7", lecture: "lec4", type: "output", trick: false, repeated: true,
    question: "What is the output of the following .format() call with positional index numbers?",
    code: 'quantity = 3\nitemno = 567\nprice = 49.95\nmyorder = "Pay {2} for {0} of {1}"\nprint(myorder.format(quantity, itemno, price))',
    ltrOptions: true,
    options: [
      "Pay 3 for 567 of 49.95",
      "Pay 49.95 for 3 of 567",
      "Pay 567 for 3 of 49.95",
      "IndexError"
    ],
    answer: 1,
    explanation: "في format(quantity, itemno, price): index 0 = quantity (3)، index 1 = itemno (567)، index 2 = price (49.95). بالتالي {2} = 49.95، {0} = 3، {1} = 567.",
    rule: "In .format(), positional indices {0}, {1}, {2} map to arguments in order.",
    source: "Lecture 4 - Slides 21, 43"
  },
  {
    id: "l4_8", lecture: "lec4", type: "error", trick: true, repeated: true,
    question: "What are the TWO independent errors in the following code?",
    code: 'total += 50\nscore = "80"\ntotal = total + score\nprint(total)',
    options: [
      "There are no errors and it prints 130",
      "total is not initialized before += (NameError), and score is a str that cannot be added to int (TypeError)",
      "The += operator is invalid in Python",
      "print(total) requires quotation marks"
    ],
    answer: 1,
    explanation: "أول خطأ: total += 50 معناها total = total + 50، وبما إن total مش متعرّف قبلها هيرفع NameError (الحل: total = 0). تاني خطأ: score = '80' نص، فجمعه مع رقم هيرفع TypeError (الحل: int(score)).",
    rule: "Initialize variables before using +=, and cast numeric strings with int()/float() before addition.",
    source: "Lab 05 - Slides 22–23 & Lecture 4 - Slide 12"
  },
  {
    id: "l4_9", lecture: "lec4", type: "concept", trick: true, repeated: false,
    question: "How are complex numbers written in Python?",
    ltrOptions: true,
    options: [
      "x = 3 + 5i",
      "x = 3 + 5j",
      "x = complex(3, 5i)",
      "Python does not support complex numbers"
    ],
    answer: 1,
    explanation: "في Python، الجزء التخيلي للأعداد المركبة يُكتب بالحرف j (مثل 3+5j أو 5j) وليس i!",
    rule: "The three numeric types in Python are int, float, and complex (using j for imaginary part).",
    source: "Lecture 4 - Slides 29–30"
  },
  {
    id: "l4_10", lecture: "lec4", type: "output", trick: true, repeated: false,
    question: "What is the output of the following string membership test?",
    code: 'sentence = "python is easy"\nprint("Python" in sentence)',
    ltrOptions: true,
    options: [
      "True",
      "False",
      "None",
      "ValueError"
    ],
    answer: 1,
    explanation: "اختبار العضوية (in) في النصوص حساس لحالة الحروف (Case-sensitive)! الكلمة 'Python' تبدأ بحرف كبير بينما النص فيه 'python' بحرف صغير، فالنتيجة False.",
    rule: "String membership (in) is case-sensitive: 'Python' != 'python'.",
    source: "Lab 05 - Slide 30"
  },
  {
    id: "ex_5", lecture: "lec4", type: "output", trick: true, repeated: true,
    question: "What is the output of the following code?",
    code: 'x = "88.6"\nx += "15.5"\nprint(x)',
    ltrOptions: true,
    options: [
      "104.1",
      "88.615.5",
      "TypeError",
      "104"
    ],
    answer: 1,
    explanation: "لأن الاتنين محطوطين بين علامتي تنصيص فهم Strings مش أرقام! فـ += بتعمل Concatenation وتلزقهم في بعض: '88.615.5'. أما لو كانت x += 15.5 (رقم بدون تنصيص) فكانت هترفع TypeError!",
    rule: 'str += str concatenates strings ("88.615.5") | str += float raises TypeError!',
    source: "Lecture 4 - Slides 12–13"
  },
  {
    id: "ex_6", lecture: "lec4", type: "output", trick: false, repeated: true,
    question: "What is the output of the following string slices?",
    code: 'b = "Hello, World!"\nprint(b[:5])\nprint(b[2:])',
    ltrOptions: true,
    options: [
      "Hello,  and  llo, World!",
      "Hello  and  llo, World!",
      "Hell  and  lo, World!",
      "Hello  and  Hello"
    ],
    answer: 1,
    explanation: "b[:5] يبدأ من index 0 حتى 4 (5 غير مشمولة) → 'Hello'. و b[2:] يبدأ من index 2 ('l') حتى آخر النص → 'llo, World!'.",
    rule: "b[:n] takes the first n characters | b[n:] takes from index n to the end.",
    source: "Lecture 4 - Slide 37"
  },

  // ==================== LECTURE 5: BOOLEANS, OPERATORS & IF/ELSE ====================
  {
    id: "l5_1", lecture: "lec5", type: "output", trick: true, repeated: true,
    question: "What is the output of the following bool() evaluations? (Classic Exam Trap!)",
    code: 'print(bool("False"))\nprint(bool(""))\nprint(bool(0))',
    ltrOptions: true,
    options: [
      "False, False, False",
      "True, False, False",
      "True, True, False",
      "False, True, False"
    ],
    answer: 1,
    explanation: "أي String مش فاضي قيمته في bool() هي True، حتى لو كان مكتوب جواه 'False' أو '0'! القيم الوحيدة اللي بتدي False هي: False, None, 0, '', (), [], {}.",
    rule: 'bool("False") == True | Falsy values only: False, None, 0, "", (), [], {}.',
    source: "Lecture 5 - Slide 6 & Lab 05 - Slides 3, 14"
  },
  {
    id: "l5_2", lecture: "lec5", type: "output", trick: true, repeated: true,
    question: "What is the output of the following Identity (is) vs Equality (==) comparison?",
    code: 'x = ["apple", "banana"]\ny = ["apple", "banana"]\nz = x\nprint(x is z)\nprint(x is y)\nprint(x == y)',
    ltrOptions: true,
    options: [
      "True, True, True",
      "True, False, True",
      "False, False, True",
      "True, False, False"
    ],
    answer: 1,
    explanation: "x و z بيشاوروا على نفس الـ list في الذاكرة فـ (x is z) هي True. لكن y هي list تانية اتعملت في مكان تاني في الذاكرة حتى لو نفس المحتوى، فـ (x is y) هي False، بينما (x == y) بتقارن المحتوى فبتدي True!",
    rule: "== compares values/content | is compares object identity (same memory location).",
    source: "Lecture 5 - Slides 17–19"
  },
  {
    id: "l5_3", lecture: "lec5", type: "output", trick: true, repeated: true,
    question: "What is the output of the following is not vs != comparison?",
    code: 'x = ["apple", "banana"]\ny = ["apple", "banana"]\nprint(x is not y)\nprint(x != y)',
    ltrOptions: true,
    options: [
      "True, False",
      "False, False",
      "True, True",
      "False, True"
    ],
    answer: 0,
    explanation: "لأن x و y كائنان مختلفان في الذاكرة، فـ (x is not y) هي True. ولأن محتواهما متساوي، فـ (x != y) هي False!",
    rule: "is not checks different memory objects | != checks different values.",
    source: "Lecture 5 - Slide 19"
  },
  {
    id: "l5_4", lecture: "lec5", type: "output", trick: false, repeated: true,
    question: "What is the output of print(10 // 3) and print(10 % 3)?",
    code: "print(10 // 3)\nprint(10 % 3)",
    ltrOptions: true,
    options: [
      "3.33 and 1",
      "3 and 1",
      "3.0 and 0",
      "4 and 1"
    ],
    answer: 1,
    explanation: "10 // 3 هي القسمة الصحيحة (Floor Division) وتساوي 3 (int). و 10 % 3 هو باقي القسمة وتساوي 1 (لأن 3*3 = 9 والباقي 1).",
    rule: "// gives integer quotient (3) | % gives remainder (1) | / always gives float.",
    source: "Lecture 5 - Slide 40"
  },
  {
    id: "l5_5", lecture: "lec5", type: "output", trick: true, repeated: false,
    question: "What is the output of this Short-Hand if...else statement?",
    code: 'a = 330\nb = 330\nprint("A") if a > b else print("=") if a == b else print("B")',
    ltrOptions: true,
    options: [
      "A",
      "=",
      "B",
      "SyntaxError"
    ],
    answer: 1,
    explanation: "بايثون بيفحص الشرط الأول (a > b) وهو False، فبيروح لـ else اللي بعدها شرط تاني (a == b) وهو True، فيطبع '='.",
    rule: "Short-hand if...else can chain multiple conditions on a single line.",
    source: "Lecture 5 - Slide 31"
  },
  {
    id: "l5_6", lecture: "lec5", type: "concept", trick: true, repeated: true,
    question: "What is the purpose of the pass statement inside an if or for block?",
    code: "if b > a:\n    pass",
    options: [
      "It terminates the entire program immediately",
      "It exits the current loop (like break)",
      "It acts as a null placeholder statement to avoid an error when a block has no content",
      "It skips the current iteration (like continue)"
    ],
    answer: 2,
    explanation: "في بايثون مينفعش تسيب بلوك if أو for أو def فاضي، هيرفع IndentationError/SyntaxError. فبنكتب pass كـ null statement عشان الكود يشتغل بدون خطأ.",
    rule: "pass = null statement (does nothing) used to prevent errors in empty code blocks.",
    source: "Lecture 5 - Slide 36 & Lecture 6 - Slide 29"
  },
  {
    id: "l5_7", lecture: "lec5", type: "output", trick: false, repeated: false,
    question: "What is the output of the following logical expressions?",
    code: "x = 8\ny = 12\nprint(x > 5 and y < 10)\nprint(x == 8 or y == 5)\nprint(not(x > y))",
    ltrOptions: true,
    options: [
      "True, True, False",
      "False, True, True",
      "False, False, True",
      "True, False, True"
    ],
    answer: 1,
    explanation: "أولاً: (8>5) True و (12<10) False → مع and النتيجة False. ثانياً: (8==8) True → مع or يكفي شرط واحد صح فالنتيجة True. ثالثاً: (8>12) False → مع not تتعكس وتبقى True.",
    rule: "and requires both True | or requires at least one True | not reverses the boolean.",
    source: "Lab 05 - Slides 13–14"
  },
  {
    id: "l5_8", lecture: "lec5", type: "output", trick: false, repeated: false,
    question: "What is the output of the following isinstance() calls?",
    code: "print(isinstance(200, int), isinstance(0.2, str))",
    ltrOptions: true,
    options: [
      "True True",
      "True False",
      "False False",
      "False True"
    ],
    answer: 1,
    explanation: "الدالة isinstance(obj, type) بتتأكد هل الكائن من النوع المحدد ولا لأ. 200 هو int (True)، بينما 0.2 هو float مش str (False).",
    rule: "isinstance(value, type) returns True if value is an instance of type.",
    source: "Lecture 5 - Slide 7"
  },
  {
    id: "ex_7", lecture: "lec5", type: "output", trick: true, repeated: false,
    question: "What does the following code print for the boundary case mark = 50?",
    code: 'mark = 50\nif mark >= 50:\n    print("Pass")\nelse:\n    print("Fail")',
    ltrOptions: true,
    options: [
      "Pass",
      "Fail",
      "Nothing is printed",
      "Error"
    ],
    answer: 0,
    explanation: "الشرط >= 50 يشمل القيمة الحدّية 50 نفسها، لذا mark = 50 تطبع Pass، بينما 49 تطبع Fail.",
    rule: "Always check boundary conditions carefully (> vs >=).",
    source: "Lab 05 - Slide 44"
  },

  // ==================== LECTURE 6: WHILE & FOR LOOPS ====================
  {
    id: "l6_1", lecture: "lec6", type: "output", trick: true, repeated: true,
    question: "Watch the position of i += 1! What is the exact output?",
    code: "i = 0\nwhile i < 6:\n    i += 1\n    if i == 3:\n        continue\n    print(i, end=' ')",
    ltrOptions: true,
    options: [
      "0 1 2 4 5",
      "1 2 4 5",
      "1 2 4 5 6",
      "1 2 3 4 5 6"
    ],
    answer: 2,
    explanation: "تريكة جامدة من Lecture 6 Slide 7! لأن i += 1 بتتنفذ قبل الطباعة: لما i=0 بتزيد وتبقى 1 ويطبع 1... لما i=2 بتزيد لـ 3 ويعمل continue وميطبعش 3... ولما i=5 الشرط (5<6) صح، فبتزيد وتبقى 6 ويطبع 6! وبعدها (6<6) غلط ويقف.",
    rule: "Always trace whether i += 1 happens before or after print(i)!",
    source: "Lecture 6 - Slide 7"
  },
  {
    id: "l6_2", lecture: "lec6", type: "output", trick: true, repeated: true,
    question: "What is the output of this for...else loop when break is triggered?",
    code: 'for x in range(6):\n    if x == 3:\n        break\n    print(x, end=" ")\nelse:\n    print("Done")',
    ltrOptions: true,
    options: [
      "0 1 2 Done",
      "0 1 2",
      "0 1 2 3 Done",
      "0 1 2 3"
    ],
    answer: 1,
    explanation: "تريكة مشهورة جداً في الامتحانات! بلوك else اللي بعد for أو while مش بيتنفذ أبداً لو اللوب اتكسر بجملة break! هنا اللوب طبع 0 1 2، ولما x == 3 عمل break فمطبعتش 'Done'.",
    rule: "Golden Rule: The else block of a loop is NOT executed if the loop is stopped by break!",
    source: "Lecture 6 - Slides 26–27"
  },
  {
    id: "l6_3", lecture: "lec6", type: "output", trick: false, repeated: true,
    question: "What is the output of the following range(2, 15, 3) loop?",
    code: 'for x in range(2, 15, 3):\n    print(x, end=" ")',
    ltrOptions: true,
    options: [
      "2 5 8 11 14",
      "2 5 8 11 14 15",
      "0 3 6 9 12",
      "2 4 6 8 10 12 14"
    ],
    answer: 0,
    explanation: "range(start, stop, step) تبدأ من 2 وتزيد بمقدار 3 كل مرة وتقف قبل 15 (15 غير مشمولة): 2، 5، 8، 11، 14.",
    rule: "range(start, stop, step): the stop value is always excluded.",
    source: "Lecture 6 - Slide 25"
  },
  {
    id: "l6_4", lecture: "lec6", type: "output", trick: true, repeated: true,
    question: "What is the output when break appears BEFORE print(x)?",
    code: 'fruits = ["apple", "banana", "cherry"]\nfor x in fruits:\n    if x == "banana":\n        break\n    print(x)',
    ltrOptions: true,
    options: [
      "apple\nbanana",
      "apple",
      "apple\ncherry",
      "banana"
    ],
    answer: 1,
    explanation: "لأن if x == 'banana': break مكتوبة قبل print(x)، أول ما يوصل لـ 'banana' بيخرج من اللوب فوراً قبل ما يطبعها! فاللي بيتطبع 'apple' فقط.",
    rule: "break before print exits before printing the item; break after print prints it first.",
    source: "Lecture 6 - Slides 20–21"
  },
  {
    id: "l6_5", lecture: "lec6", type: "output", trick: false, repeated: true,
    question: "What is the output of the following loop using continue?",
    code: 'fruits = ["apple", "banana", "cherry"]\nfor x in fruits:\n    if x == "banana":\n        continue\n    print(x, end=" ")',
    ltrOptions: true,
    options: [
      "apple",
      "apple banana",
      "apple cherry",
      "banana cherry"
    ],
    answer: 2,
    explanation: "جملة continue بتتخطى باقي التكرار الحالي بس وتكمل اللوب من العنصر اللي بعده. فهيتخطى 'banana' ويطبع 'apple' و 'cherry'.",
    rule: "break terminates the loop | continue skips only the current iteration.",
    source: "Lecture 6 - Slide 22"
  },
  {
    id: "l6_6", lecture: "lec6", type: "error", trick: true, repeated: true,
    question: "What happens when you iterate directly over an integer with a for loop?",
    code: "num = 129475\ncount = 0\nfor i in num:\n    count += 1\nprint(count)",
    options: [
      "It prints 6",
      "It prints 129475",
      "It raises TypeError: 'int' object is not iterable",
      "It prints 0"
    ],
    answer: 2,
    explanation: "لا يمكن الدوران بـ for مباشرة على رقم صحيح (int) لأنه ليس Iterable! لازم تحوله لنص الأول باستخدام str(num) زي ما اتشرح في المحاضرة 6.",
    rule: "Convert an integer to a string first before looping over its digits: for i in str(num).",
    source: "Lecture 6 - Slide 31"
  },
  {
    id: "l6_7", lecture: "lec6", type: "output", trick: false, repeated: false,
    question: "How many lines will the following nested loop print?",
    code: 'adj = ["red", "big", "tasty"]\nfruits = ["apple", "banana", "cherry"]\nfor x in adj:\n    for y in fruits:\n        print(x, y)',
    ltrOptions: true,
    options: [
      "3",
      "6",
      "9",
      "12"
    ],
    answer: 2,
    explanation: "في الـ Nested Loop، الحلقة الداخلية بتتنفذ بالكامل لكل تكرار واحد من الحلقة الخارجية: 3 × 3 = 9 سطور.",
    rule: "Total nested loop iterations = outer count × inner count.",
    source: "Lecture 6 - Slide 28"
  },
  {
    id: "l6_8", lecture: "lec6", type: "output", trick: true, repeated: false,
    question: "What is the output of the following factorial program?",
    code: "n = 5\nfact = 1\nfor i in range(1, n + 1):\n    fact = fact * i\nprint(fact)",
    ltrOptions: true,
    options: [
      "24",
      "120",
      "15",
      "25"
    ],
    answer: 1,
    explanation: "range(1, 6) بتمر على الأرقام 1, 2, 3, 4, 5. إذن fact = 1 * 1 * 2 * 3 * 4 * 5 = 120. (لو كانت range(1, n) بس كانت هتطلع 24!).",
    rule: "For factorial of n, use range(1, n + 1) starting with fact = 1.",
    source: "Lecture 6 - Slide 33"
  },
  {
    id: "ex_8", lecture: "lec6", type: "output", trick: true, repeated: true,
    question: "What is the output of this while...else loop (with no break)?",
    code: 'i = 1\nwhile i < 4:\n    print(i, end=" ")\n    i += 1\nelse:\n    print("End")',
    ltrOptions: true,
    options: [
      "1 2 3 End",
      "1 2 3",
      "1 2 3 4 End",
      "SyntaxError"
    ],
    answer: 0,
    explanation: "اللوب طبع 1 2 3، ولما i بقت 4 الشرط (i < 4) بقى False بشكل طبيعي (بدون break)، فبلوك else اتنفذ وطبع 'End'!",
    rule: "The else block after while runs once when the condition becomes False normally.",
    source: "Lecture 6 - Slide 8"
  },

  // ==================== LECTURE 7: PYTHON LISTS ====================
  {
    id: "l7_1", lecture: "lec7", type: "output", trick: true, repeated: true,
    question: "What is the output of the following code? (append vs extend trap!)",
    code: 'L = ["apple", "banana"]\nL.append(["kiwi", "fig"])\nprint(len(L), L)',
    ltrOptions: true,
    options: [
      "4 ['apple', 'banana', 'kiwi', 'fig']",
      "3 ['apple', 'banana', ['kiwi', 'fig']]",
      "TypeError",
      "2 ['apple', 'banana']"
    ],
    answer: 1,
    explanation: "أشهر غلطة في الـ Lists! دالة append() بتضيف عنصر واحد بس في الآخر، فلو إديتها list بتضيفها كـ nested list واحدة، فيبقى طول القائمة 3 مش 4! لو عايز تضيف كل عنصر لوحده استخدم extend().",
    rule: "append(x) adds ONE item (even a nested list) | extend(iterable) adds EACH item separately.",
    source: "Lecture 7 - Slide 18"
  },
  {
    id: "l7_2", lecture: "lec7", type: "output", trick: true, repeated: true,
    question: "What is the output of the following code? (Reference vs Copy trap!)",
    code: "a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)",
    ltrOptions: true,
    options: [
      "[1, 2, 3]",
      "[1, 2, 3, 4]",
      "[4]",
      "Error"
    ],
    answer: 1,
    explanation: "الأمر b = a مش بيعمل نسخة جديدة! ده بيخلي b و a اسمان لنفس القائمة في الذاكرة. فأي تعديل في b بيسمّع فوراً في a! لعمل نسخة مستقلة استخدم b = a.copy() أو list(a) أو a[:].",
    rule: "b = a creates a reference to the same list | a.copy(), list(a), or a[:] creates an independent copy.",
    source: "Lecture 7 - Slides 34, 39, 41"
  },
  {
    id: "l7_3", lecture: "lec7", type: "error", trick: true, repeated: true,
    question: "What error occurs in the following code and why?",
    code: "nums = [3, 1, 2]\nsorted_nums = nums.sort()\nprint(sorted_nums[0])",
    options: [
      "IndexError because index 0 does not exist",
      "TypeError because sort() sorts in place and returns None",
      "ValueError because the list is unsorted",
      "No error; it prints 1"
    ],
    answer: 1,
    explanation: "تريكة فاينل مضمونة! الدالة nums.sort() بترتب القائمة الأصلية (in-place) وبترجع None! فلما تعمل sorted_nums[0] بتحاول تعمل indexing على None فبيطلع TypeError. الحل: استخدم sorted(nums) اللي بترجع list جديدة.",
    rule: "L.sort() modifies in place and returns None | sorted(L) returns a new sorted list.",
    source: "Lecture 7 - Slides 31, 43"
  },
  {
    id: "l7_4", lecture: "lec7", type: "output", trick: true, repeated: true,
    question: "What is the output of default case-sensitive sorting on the following list?",
    code: 'L = ["banana", "Orange", "Kiwi", "cherry"]\nL.sort()\nprint(L)',
    ltrOptions: true,
    options: [
      "['banana', 'cherry', 'Kiwi', 'Orange']",
      "['Kiwi', 'Orange', 'banana', 'cherry']",
      "['Orange', 'Kiwi', 'cherry', 'banana']",
      "['banana', 'Orange', 'Kiwi', 'cherry']"
    ],
    answer: 1,
    explanation: "دالة sort() حساسة لحالة الحروف (Case-sensitive) افتراضياً، فكل الحروف الكبيرة (Capital) بتترتب قبل الحروف الصغيرة (Small)! لذلك 'Kiwi' و 'Orange' بيجوا قبل 'banana' و 'cherry'. وللتغلب على ده بنستخدم L.sort(key=str.lower).",
    rule: "sort() places uppercase letters before lowercase by default; use key=str.lower for case-insensitive sorting.",
    source: "Lecture 7 - Slides 30–31"
  },
  {
    id: "l7_5", lecture: "lec7", type: "output", trick: true, repeated: true,
    question: "What is the output when a slice of length 1 is replaced by 2 items?",
    code: 'L = ["apple", "banana", "cherry"]\nL[1:2] = ["blackcurrant", "watermelon"]\nprint(L)',
    ltrOptions: true,
    options: [
      "['apple', 'blackcurrant', 'watermelon']",
      "['apple', 'blackcurrant', 'watermelon', 'cherry']",
      "['apple', ['blackcurrant', 'watermelon'], 'cherry']",
      "IndexError"
    ],
    answer: 1,
    explanation: "L[1:2] بيشير لعنصر واحد فقط وهو 'banana'. لما نستبدله بقائمة فيها عنصرين، بايثون بيشيل 'banana' ويحط العنصرين مكانها ويزيح 'cherry' لليمين! فالنتيجة 4 عناصر.",
    rule: "Replacing a slice with more items expands the list; replacing with fewer items shrinks it.",
    source: "Lecture 7 - Slide 14"
  },
  {
    id: "l7_6", lecture: "lec7", type: "output", trick: false, repeated: true,
    question: "What is the output of the following list comprehension?",
    code: "nums = [1, 2, 3, 4, 5, 6]\nprint([x * 2 for x in nums if x > 3])",
    ltrOptions: true,
    options: [
      "[2, 4, 6, 8, 10, 12]",
      "[8, 10, 12]",
      "[6, 8, 10, 12]",
      "[4, 5, 6]"
    ],
    answer: 1,
    explanation: "الشرط if x > 3 بيختار الأرقام 4, 5, 6 فقط، وبعدين التعبير x * 2 بيضرب كل رقم في 2 فالنتيجة [8, 10, 12].",
    rule: "[expression for item in iterable if condition] — filters first, then applies expression.",
    source: "Lecture 7 - Slide 40"
  },
  {
    id: "l7_7", lecture: "lec7", type: "output", trick: true, repeated: true,
    question: "What is the output of the following step-slicing expressions?",
    code: "L = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]\nprint(L[1:7:2])\nprint(L[::-1][:3])",
    ltrOptions: true,
    options: [
      "[1, 3, 5]  and  [9, 8, 7]",
      "[1, 3, 5, 7]  and  [9, 8, 7]",
      "[2, 4, 6]  and  [0, 1, 2]",
      "[1, 3, 5]  and  [7, 8, 9]"
    ],
    answer: 0,
    explanation: "L[1:7:2] يبدأ من index 1 ويقف قبل 7 بخطوة 2 → [1, 3, 5]. و L[::-1] يعكس القائمة [9, 8, 7, ... , 0] ثم [:3] يأخذ أول 3 عناصر → [9, 8, 7].",
    rule: "L[::-1] returns a reversed copy of the list, tuple, or string.",
    source: "Lecture 7 - Slide 13"
  },
  {
    id: "l7_8", lecture: "lec7", type: "error", trick: true, repeated: true,
    question: "What error is raised by the following code?",
    code: 'thislist = ["apple", "banana"]\nthislist.add("orange")\nprint(thislist)',
    options: [
      "ValueError",
      "AttributeError because lists have no add() method",
      "TypeError",
      "No error; 'orange' is added"
    ],
    answer: 1,
    explanation: "دالة add() خاصة بالـ Set فقط! في الـ List بنستخدم append() للإضافة في الآخر أو insert() للإضافة في موقع محدد.",
    rule: "List uses append() / insert() / extend() | Set uses add() / update().",
    source: "Lecture 7 - Slide 42 & Revision - Slide 8"
  },
  {
    id: "l7_9", lecture: "lec7", type: "concept", trick: true, repeated: true,
    question: 'What does L.remove("banana") do if "banana" appears twice in the list?',
    options: [
      'Removes all occurrences of "banana"',
      'Removes only the first occurrence of "banana" and returns None',
      'Removes the last occurrence and returns "banana"',
      "Raises ValueError because of duplicates"
    ],
    answer: 1,
    explanation: "دالة remove(x) بتحذف أول ظهور (first occurrence) فقط وبترجع None (وترفع ValueError لو العنصر مش موجود). لو عايز تحذف كل التكرارات بتستخدم while x in L: L.remove(x).",
    rule: "L.remove(x) removes only the first match | L.pop(i) removes by index and returns the item.",
    source: "Lecture 7 - Slides 19–20, 23"
  },
  {
    id: "l7_10", lecture: "lec7", type: "output", trick: true, repeated: true,
    question: "Watch how insert() shifts indexes! What is the output?",
    code: 'books = ["Algorithms", "Databases", "Networking", "Security"]\nbooks.insert(2, "OS")\nprint(books.index("Networking"))',
    ltrOptions: true,
    options: [
      "2",
      "3",
      "1",
      "ValueError"
    ],
    answer: 1,
    explanation: "في البداية 'Networking' كانت عند index 2. لما عملنا insert(2, 'OS')، الـ insert مش بيستبدل العنصر، ده بيدخله ويزيح الباقي لليمين! فتصبح 'Networking' عند index 3.",
    rule: "insert(i, x) does NOT replace the item at index i; it shifts existing items to the right.",
    source: "Revision.pdf - Slides 9–10 & Lecture 7 - Slide 39"
  },
  {
    id: "l7_11", lecture: "lec7", type: "output", trick: false, repeated: false,
    question: "What is the output of accessing the following nested list?",
    code: 'mixed = [42, "hello", 3.14, True, [1, 2, 3]]\nprint(mixed[4][1])',
    ltrOptions: true,
    options: [
      "1",
      "2",
      "[1, 2, 3]",
      "IndexError"
    ],
    answer: 1,
    explanation: "mixed[4] هي القائمة الداخلية [1, 2, 3]، ثم [1] يجلب العنصر الثاني فيها وهو 2.",
    rule: "Nested list elements are accessed with consecutive brackets: L[i][j].",
    source: "Lecture 7 - Slide 6"
  },
  {
    id: "l7_12", lecture: "lec7", type: "error", trick: true, repeated: false,
    question: "What error occurs when running the following loop?",
    code: 'fruits = ["apple", "banana"]\nfor i in range(len(fruits) + 1):\n    print(fruits[i])',
    options: [
      "Prints apple and banana with no error",
      "Raises IndexError when i reaches 2",
      "Raises SyntaxError",
      "Runs an infinite loop"
    ],
    answer: 1,
    explanation: "طول القائمة 2، فالفهارس الصحيحة هي 0 و 1 فقط. range(len(fruits) + 1) هي range(3) اللي بتولد 0, 1, 2. لما i = 2 هيحاول يجيب fruits[2] ويرفع IndexError! الحل: range(len(fruits)).",
    rule: "Valid indexes for a list of length n are 0 to n - 1, so always use range(len(L)).",
    source: "Lecture 7 - Slide 43"
  },
  {
    id: "ex_9", lecture: "lec7", type: "output", trick: true, repeated: true,
    question: "What is the output when sorting a list with key=len?",
    code: "words = ['banana', 'apple', 'kiwi', 'strawberry']\nwords.sort(key=len)\nprint(words)",
    ltrOptions: true,
    options: [
      "['apple', 'banana', 'kiwi', 'strawberry']",
      "['kiwi', 'apple', 'banana', 'strawberry']",
      "['strawberry', 'banana', 'apple', 'kiwi']",
      "TypeError"
    ],
    answer: 1,
    explanation: "المعامل key=len يرتب الكلمات حسب طولها (عدد حروفها) تصاعدياً: kiwi (4) → apple (5) → banana (6) → strawberry (10).",
    rule: "L.sort(key=len) sorts elements from shortest to longest.",
    source: "Lecture 7 - Slide 38"
  },
  {
    id: "ex_10", lecture: "lec7", type: "output", trick: true, repeated: false,
    question: "What is the output of the following list comprehension with two if conditions?",
    code: "result = [x**2 for x in range(1, 11) if x % 2 == 0 if x > 2]\nprint(result)",
    ltrOptions: true,
    options: [
      "[4, 16, 36, 64, 100]",
      "[16, 36, 64, 100]",
      "[4, 6, 8, 10]",
      "[9, 25, 49, 81]"
    ],
    answer: 1,
    explanation: "الأرقام الزوجية الأكبر من 2 في range(1, 11) هي: 4, 6, 8, 10 (لاحظ 2 مستبعدة لأن x > 2). مربعها هو [16, 36, 64, 100].",
    rule: "Multiple if clauses in a list comprehension act like logical AND.",
    source: "Lecture 7 - Slide 32"
  },

  // ==================== LECTURE 8: PYTHON DICTIONARIES ====================
  {
    id: "l8_1", lecture: "lec8", type: "output", trick: true, repeated: true,
    question: "What is the output when a dictionary has duplicate keys?",
    code: 'd = {"a": 1, "b": 5, "a": 2}\nprint(d["a"], len(d))',
    ltrOptions: true,
    options: [
      "1 3",
      "2 2",
      "[1, 2] 2",
      "KeyError"
    ],
    answer: 1,
    explanation: "الـ Dictionary لا يسمح بتكرار المفاتيح (Keys). إذا تكرر مفتاح، القيمة الأخيرة بتكتب فوق القيمة القديمة (last value wins)، وبالتالي d تصبح {'a': 2, 'b': 5} وطولها 2.",
    rule: "Duplicate keys in a dictionary overwrite earlier values (last value wins).",
    source: "Lecture 8 - Slides 8, 11, 31"
  },
  {
    id: "l8_2", lecture: "lec8", type: "concept", trick: true, repeated: true,
    question: "Which of the following CANNOT be used as a dictionary key?",
    ltrOptions: true,
    options: [
      '"name"',
      "42",
      "(1, 2)",
      "[1, 2]"
    ],
    answer: 3,
    explanation: "مفاتيح الـ Dictionary لازم تكون Immutable (Hashable) زي str, int, float, tuple. القائمة [1, 2] قابلة للتعديل (Mutable) وبالتالي غير قابلة للـ hashing فترفع TypeError: unhashable type: 'list'.",
    rule: "Dictionary keys must be immutable (str, int, float, tuple); lists and dicts CANNOT be keys!",
    source: "Lecture 8 - Slides 11, 32"
  },
  {
    id: "l8_3", lecture: "lec8", type: "output", trick: true, repeated: true,
    question: "What is the output comparing get() and setdefault() on a missing key?",
    code: 'd = {"a": 1}\nprint(d.get("z"), d.get("z", 0))\nprint("z" in d)\nprint(d.setdefault("z", 0), "z" in d)',
    ltrOptions: true,
    options: [
      "None 0 / False / 0 True",
      "KeyError",
      "None 0 / True / 0 True",
      "0 0 / False / None False"
    ],
    answer: 0,
    explanation: "d.get('z') ترجع None بدون خطأ ولا تعدل القاموس. d.get('z', 0) ترجع 0 ولا تضيف المفتاح (لذلك 'z' in d تكون False). أما d.setdefault('z', 0) فتُضيف المفتاح 'z': 0 للقاموس وتُرجع 0 (لذلك 'z' in d تصبح True)!",
    rule: "d[k] → KeyError | get(k, def) → returns def without inserting | setdefault(k, def) → inserts and returns def.",
    source: "Lecture 8 - Slides 13, 32"
  },
  {
    id: "l8_4", lecture: "lec8", type: "output", trick: true, repeated: true,
    question: "What is the output of the following code? (Dynamic Dictionary Views!)",
    code: 'd = {"a": 1, "b": 2}\nx = d.keys()\nd["c"] = 3\nprint(list(x))',
    ltrOptions: true,
    options: [
      "['a', 'b']",
      "['a', 'b', 'c']",
      "['c']",
      "Error"
    ],
    answer: 1,
    explanation: "الدوال keys() و values() و items() بترجع View Object ديناميكي مرتبط بالقاموس الأصلي (مش نسخة ثابتة!). فلما ضفنا 'c': 3 بعدين، المتغير x اتحدث تلقائياً وبقى فيه ['a', 'b', 'c']!",
    rule: "d.keys(), d.values(), and d.items() return LIVE dynamic views that reflect later updates.",
    source: "Lecture 8 - Slides 15–16, 34"
  },
  {
    id: "l8_5", lecture: "lec8", type: "error", trick: true, repeated: true,
    question: "What error occurs in the following dictionary code?",
    code: 'car = {"brand": "Ford", "year": 1964}\nprint(car[0])',
    options: [
      "It prints Ford",
      "It prints brand",
      "It raises KeyError because dictionaries use keys, not positional indexes",
      "It raises IndexError"
    ],
    answer: 2,
    explanation: "القاموس مش بيتعامل بالـ position index (0, 1, 2). لما تكتب car[0] بايثون بيدوّر على مفتاح اسمه الرقم 0، ومبيلاقيهوش فيرفع KeyError! الصحيح car['brand'].",
    rule: "Dictionaries are accessed by key, never by positional index.",
    source: "Lecture 8 - Slide 35"
  },
  {
    id: "l8_6", lecture: "lec8", type: "output", trick: true, repeated: true,
    question: "What is the output of the following frequency-counting pattern?",
    code: "words = ['a', 'b', 'a', 'c', 'b', 'a']\ncount = {}\nfor w in words:\n    count[w] = count.get(w, 0) + 1\nprint(count)",
    ltrOptions: true,
    options: [
      "{'a': 1, 'b': 1, 'c': 1}",
      "{'a': 3, 'b': 2, 'c': 1}",
      "KeyError",
      "{'a': 2, 'b': 2, 'c': 1}"
    ],
    answer: 1,
    explanation: "في أول ظهور لأي حرف، count.get(w, 0) بترجع 0 فبيتخزن 0+1 = 1. ومع كل تكرار بيجيب القيمة القديمة ويزود 1. النتيجة النهائية: 'a' اتكررت 3، 'b' اتكررت 2، 'c' مرة واحدة.",
    rule: "count[w] = count.get(w, 0) + 1 is the standard counting pattern without raising KeyError.",
    source: "Lecture 8 - Slide 10"
  },
  {
    id: "l8_7", lecture: "lec8", type: "output", trick: true, repeated: true,
    question: "What does the in operator check when used directly on a dictionary?",
    code: 'car = {"brand": "Ford", "year": 1964}\nprint("Ford" in car)\nprint("brand" in car)',
    ltrOptions: true,
    options: [
      "True then True",
      "False then True",
      "True then False",
      "False then False"
    ],
    answer: 1,
    explanation: "المعامل in على القاموس بيدور في الـ Keys فقط، مش في الـ Values! كلمة 'Ford' هي Value مش Key فـ 'Ford' in car ترجع False! (لو عايز تدور في القيم اكتب 'Ford' in car.values()).",
    rule: "x in d checks KEYS only! To check values, use x in d.values().",
    source: "Lecture 8 - Slide 18 & Revision - Slide 3"
  },
  {
    id: "l8_8", lecture: "lec8", type: "output", trick: false, repeated: true,
    question: "What is the output of pop() and popitem() on the following dictionary?",
    code: "d = {'a': 1, 'b': 2, 'c': 3}\nv = d.pop('b')\nlast = d.popitem()\nprint(v, last)",
    ltrOptions: true,
    options: [
      "2 ('c', 3)",
      "('b', 2) 3",
      "2 ('a', 1)",
      "None ('c', 3)"
    ],
    answer: 0,
    explanation: "d.pop('b') تحذف المفتاح 'b' وترجع قيمته فقط (2). ثم d.popitem() تحذف آخر زوج تم إدخاله (LIFO) وترجعه كـ tuple وهو ('c', 3).",
    rule: "d.pop(k) removes key k and returns its value | d.popitem() removes the last inserted (key, value) pair.",
    source: "Lecture 8 - Slides 21–22"
  },
  {
    id: "l8_9", lecture: "lec8", type: "output", trick: false, repeated: false,
    question: "What is the output of the following dictionary comprehension?",
    code: "scores = {'A': 85, 'B': 60, 'C': 92}\nhigh = {k: v for k, v in scores.items() if v >= 80}\nprint(high)",
    ltrOptions: true,
    options: [
      "{'A': 85, 'B': 60, 'C': 92}",
      "{'A': 85, 'C': 92}",
      "['A', 'C']",
      "{85: 'A', 92: 'C'}"
    ],
    answer: 1,
    explanation: "الـ Dict comprehension يمر على كل (k, v) في scores.items() ويحتفظ فقط باللي قيمته >= 80، فالناتج {'A': 85, 'C': 92}.",
    rule: "Dict comprehension: {k: v for k, v in d.items() if condition}.",
    source: "Lecture 8 - Slide 7"
  },
  {
    id: "l8_10", lecture: "lec8", type: "output", trick: false, repeated: false,
    question: 'How do you access the value "Tobias" in the following nested dictionary?',
    code: 'myfamily = {\n    "child1": {"name": "Emil", "year": 2004},\n    "child2": {"name": "Tobias", "year": 2007}\n}',
    ltrOptions: true,
    options: [
      'myfamily["child2", "name"]',
      'myfamily["child2"]["name"]',
      'myfamily[1]["name"]',
      'myfamily.name("child2")'
    ],
    answer: 1,
    explanation: "للوصول لقيمة داخل Nested Dictionary نستخدم المفتاح الخارجي ثم المفتاح الداخلي بين قوسين مربعين متتاليين: myfamily['child2']['name'].",
    rule: "Nested dictionary access: d[outer_key][inner_key].",
    source: "Lecture 8 - Slide 25"
  },
  {
    id: "ex_11", lecture: "lec8", type: "output", trick: false, repeated: true,
    question: "What does iterating directly over a dictionary with for x in thisdict print?",
    code: 'thisdict = {"brand": "Ford", "model": "Mustang"}\nfor x in thisdict:\n    print(x, end=" ")',
    ltrOptions: true,
    options: [
      "Ford Mustang",
      "brand model",
      "('brand', 'Ford') ('model', 'Mustang')",
      "0 1"
    ],
    answer: 1,
    explanation: "الدوران المباشر for x in d بيمر على الـ Keys فقط! لو عايز الـ Values استخدم d.values() أو d[x]، ولو عايز الاتنين استخدم d.items().",
    rule: "for x in d iterates over KEYS only!",
    source: "Lecture 8 - Slide 23"
  },

  // ==================== LECTURE 9: TUPLES & SETS ====================
  {
    id: "l9_1", lecture: "lec9", type: "output", trick: true, repeated: true,
    question: "Single-item tuple trap! What is the output of the following code?",
    code: 't1 = ("apple")\nt2 = ("apple",)\nprint(type(t1), type(t2))',
    ltrOptions: true,
    options: [
      "<class 'tuple'> <class 'tuple'>",
      "<class 'str'> <class 'tuple'>",
      "<class 'str'> <class 'str'>",
      "SyntaxError"
    ],
    answer: 1,
    explanation: "عشان تعمل Tuple فيه عنصر واحد فقط، لازم تحط فاصلة (,) بعد العنصر! بدون فاصلة، الأقواس بتتعامل كأقواس تجميع عادية و t1 بيكون نوعها str، أما t2 فهي tuple!",
    rule: 'Single-item tuple MUST have a trailing comma: ("apple",) or (42,).',
    source: "Lecture 9 - Slides 6–7, 18 & Revision - Slide 2"
  },
  {
    id: "l9_2", lecture: "lec9", type: "output", trick: true, repeated: true,
    question: "What is the output of star (*) unpacking on a tuple, and what is the type of b?",
    code: "a, *b = (1, 2, 3, 4)\nprint(a, b, type(b))",
    ltrOptions: true,
    options: [
      "1 (2, 3, 4) <class 'tuple'>",
      "1 [2, 3, 4] <class 'list'>",
      "[1] (2, 3, 4) <class 'tuple'>",
      "ValueError"
    ],
    answer: 1,
    explanation: "تريكة مهمة! عند استخدام النجمة (*b) في الـ Unpacking لتجميع باقي العناصر، بايثون دايماً بيحطها في List حتى لو الأصل كان Tuple! لذلك b = [2, 3, 4] ونوعها list.",
    rule: "In unpacking with *, the starred variable ALWAYS collects remaining items into a list!",
    source: "Lecture 9 - Slides 17, 22"
  },
  {
    id: "l9_3", lecture: "lec9", type: "error", trick: true, repeated: true,
    question: "Which exceptions are raised by Code 1 and Code 2 respectively?",
    code: "# Code 1:\nt = (1, 2, 3)\nt[0] = 99\n\n# Code 2:\na, b = (1, 2, 3)",
    options: [
      "Code 1: TypeError | Code 2: ValueError",
      "Code 1: ValueError | Code 2: TypeError",
      "Code 1: AttributeError | Code 2: IndexError",
      "Code 1: IndexError | Code 2: KeyError"
    ],
    answer: 0,
    explanation: "الـ Tuple غير قابل للتعديل (Immutable)، فتعيين t[0] = 99 يرفع TypeError. وفي Unpacking عدد المتغيرات (2) أقل من عدد القيم (3) فيرفع ValueError: too many values to unpack.",
    rule: "Modifying/deleting a tuple item → TypeError | Mismatched unpacking count → ValueError.",
    source: "Lecture 9 - Slides 23–24"
  },
  {
    id: "l9_4", lecture: "lec9", type: "concept", trick: false, repeated: true,
    question: "What are the ONLY two built-in methods available on a Python tuple?",
    ltrOptions: true,
    options: [
      "append() and remove()",
      "count() and index()",
      "sort() and copy()",
      "add() and pop()"
    ],
    answer: 1,
    explanation: "لأن الـ Tuple غير قابل للتعديل (Immutable)، مفيش عليه أي method للتعديل. الـ Methods الوحيدة فيه هما count() لعد تكرار عنصر و index() لمعرفة موقع أول ظهور له.",
    rule: "Tuple has ONLY two built-in methods: count() and index().",
    source: "Lecture 9 - Slides 8, 16 & Revision - Slide 8"
  },
  {
    id: "l9_5", lecture: "lec9", type: "output", trick: true, repeated: false,
    question: "What is the output of slicing out of range on a tuple?",
    code: "t = (10, 20, 30, 40)\nprint(t[100:200])",
    ltrOptions: true,
    options: [
      "IndexError",
      "None",
      "()",
      "(40,)"
    ],
    answer: 2,
    explanation: "قاعدة مهمة اتكررت في محاضرة 7 و 9: الـ Indexing خارج النطاق (t[100]) يرفع IndexError، أما الـ Slicing خارج النطاق (t[100:200]) عمره ما بيرفع خطأ وبيرجع tuple فاضي ()!",
    rule: "Out of range: Indexing raises IndexError, Slicing NEVER raises IndexError (returns empty).",
    source: "Lecture 9 - Slide 10 & Lecture 7 - Slide 11"
  },
  {
    id: "l9_6", lecture: "lec9", type: "error", trick: true, repeated: true,
    question: "Empty set trap! What error occurs in the following code?",
    code: "s = {}\ns.add(1)\nprint(s)",
    options: [
      "No error; it prints {1}",
      "AttributeError because {} creates a dictionary, not a set, and dicts have no add()",
      "TypeError because 1 is unhashable",
      "SyntaxError"
    ],
    answer: 1,
    explanation: "الأقواس {} الفاضية تعمل Dictionary مش Set! لإنشاء Set فاضية لازم تستخدم s = set(). القاموس مفيهوش method اسمها add() فبيطلع AttributeError.",
    rule: "{} = Empty Dictionary | set() = Empty Set!",
    source: "Lecture 9 - Slides 27, 46 & Revision - Slide 2"
  },
  {
    id: "l9_7", lecture: "lec9", type: "output", trick: true, repeated: true,
    question: "What is the output of print(len(s)) for the following set?",
    code: 's = {"apple", True, 1, False, 0, "apple"}\nprint(len(s))',
    ltrOptions: true,
    options: [
      "6",
      "5",
      "3",
      "4"
    ],
    answer: 2,
    explanation: "في الـ Set: التكرار ممنوع، و True و 1 بيتعتبروا نفس القيمة (فبيتحفظ واحد بس)، و False و 0 بيتعتبروا نفس القيمة (فبيتحفظ واحد بس)، و 'apple' المكررة بتتحذف! إذن اللي هيفضل 3 عناصر فقط: 'apple', True, False.",
    rule: "In a Set: True == 1 and False == 0 are treated as duplicates!",
    source: "Lecture 9 - Slide 26 & Revision - Slide 2"
  },
  {
    id: "l9_8", lecture: "lec9", type: "concept", trick: true, repeated: true,
    question: "What is the difference between s.remove(x) and s.discard(x) when x is NOT in the set?",
    options: [
      "Both raise KeyError",
      "remove(x) raises KeyError, while discard(x) does nothing (no error)",
      "discard(x) raises KeyError, while remove(x) does nothing",
      "discard(x) removes an arbitrary item"
    ],
    answer: 1,
    explanation: "لو العنصر مش موجود في الـ Set: الدالة remove(x) بتوقف البرنامج بـ KeyError، أما discard(x) بتتجاهل الأمر بهدوء بدون أي خطأ! (و pop() بتحذف عنصر عشوائي).",
    rule: "s.remove(missing) → KeyError | s.discard(missing) → No error | s.pop() → Arbitrary item.",
    source: "Lecture 9 - Slides 33, 35, 43"
  },
  {
    id: "l9_9", lecture: "lec9", type: "output", trick: true, repeated: true,
    question: "Given A = {1, 2, 3} and B = {3, 4, 5}, what are the outputs of A & B, A - B, and A ^ B?",
    code: "A = {1, 2, 3}\nB = {3, 4, 5}\nprint(A & B)\nprint(A - B)\nprint(A ^ B)",
    ltrOptions: true,
    options: [
      "{3}  |  {1, 2}  |  {1, 2, 4, 5}",
      "{1, 2, 3, 4, 5}  |  {1, 2}  |  {3}",
      "{3}  |  {4, 5}  |  {1, 2, 3, 4, 5}",
      "{3}  |  {1, 2}  |  {3}"
    ],
    answer: 0,
    explanation: "التقاطع (A & B) = العناصر المشتركة فقط {3}. الفرق (A - B) = الموجود في A ومش في B وهو {1, 2}. الفرق المتماثل (A ^ B) = كل العناصر ما عدا المشترك {1, 2, 4, 5}. (والاتحاد A | B = {1, 2, 3, 4, 5}).",
    rule: "| Union | & Intersection | - Difference | ^ Symmetric Difference.",
    source: "Lecture 9 - Slides 36, 43–44 & Revision - Slide 7"
  },
  {
    id: "l9_10", lecture: "lec9", type: "error", trick: true, repeated: true,
    question: "What errors occur in Code 1 and Code 2 below?",
    code: '# Code 1:\ns = {"a", "b", "c"}\nprint(s[0])\n\n# Code 2:\ns2 = {[1, 2], [3, 4]}',
    options: [
      "Code 1: IndexError | Code 2: ValueError",
      "Code 1: TypeError (sets are unindexed) | Code 2: TypeError (unhashable type: 'list')",
      "Code 1: prints 'a' | Code 2: TypeError",
      "No errors in either snippet"
    ],
    answer: 1,
    explanation: "الـ Set غير مرتب وغير مفهرس، فـ s[0] ترفع TypeError. وعناصر الـ Set لازم تكون Hashable (Immutable) زي Tuples مش Lists، فـ {[1, 2]} ترفع TypeError: unhashable type: 'list'.",
    rule: "Sets: unindexed (no s[0]), and elements must be immutable/hashable only!",
    source: "Lecture 9 - Slides 46–47"
  },
  {
    id: "l9_11", lecture: "lec9", type: "output", trick: true, repeated: false,
    question: "What is the output of calling s.update('ab') on a set?",
    code: "s = {1, 2}\ns.update('ab')\nprint(len(s))",
    options: [
      "3 (adds 'ab' as a single item)",
      "4 (adds 'a' and 'b' separately because strings are iterable)",
      "TypeError",
      "2"
    ],
    answer: 1,
    explanation: "دالة update() بتاخد أي Iterable وتضيف كل عنصر فيه لوحده! وبما إن الـ String عبارة عن Iterable من حروف، فـ s.update('ab') بتضيف 'a' و 'b' منفصلين (أما s.add('ab') فكانت هتضيف 'ab' كعنصر واحد).",
    rule: "s.add(item) adds ONE item | s.update(iterable) adds EACH element of the iterable.",
    source: "Lecture 9 - Slide 31"
  },
  {
    id: "l9_12", lecture: "lec9", type: "output", trick: false, repeated: false,
    question: "What is the output of the following set comparison methods?",
    code: "a = {1, 2}\nb = {1, 2, 3, 4}\nc = {5, 6}\nprint(a.issubset(b), b.issuperset(a), a.isdisjoint(c))",
    ltrOptions: true,
    options: [
      "True True True",
      "True False True",
      "False True False",
      "True True False"
    ],
    answer: 0,
    explanation: "كل عناصر a موجودة في b → issubset = True. و b تحتوي كل عناصر a → issuperset = True. ولا يوجد أي عنصر مشترك بين a و c → isdisjoint = True.",
    rule: "issubset (<=) | issuperset (>=) | isdisjoint = no common items.",
    source: "Lecture 9 - Slides 40–41 & Revision - Slide 7"
  },
  {
    id: "ex_12", lecture: "lec9", type: "output", trick: true, repeated: false,
    question: "What is the output of t.index(3, 2) and t.count(99)?",
    code: "t = (1, 3, 5, 3, 7, 3, 9)\nprint(t.index(3, 2), t.count(99))",
    ltrOptions: true,
    options: [
      "1 0",
      "3 0",
      "3 ValueError",
      "5 0"
    ],
    answer: 1,
    explanation: "t.index(3, 2) بتدور على الرقم 3 بدايةً من index 2، فأول 3 بتقابلها موجودة عند index 3! و t.count(99) بترجع 0 بدون أي Error لما العنصر مش موجود.",
    rule: "t.index(val, start) searches starting from index start | t.count(missing) returns 0 with no error.",
    source: "Lecture 9 - Slide 21"
  },
  {
    id: "ex_13", lecture: "lec9", type: "output", trick: true, repeated: false,
    question: "What is the output of the following set comprehension?",
    code: "s = {x**2 for x in range(-3, 4)}\nprint(sorted(s))",
    ltrOptions: true,
    options: [
      "[9, 4, 1, 0, 1, 4, 9]",
      "[0, 1, 4, 9]",
      "[-9, -4, -1, 0, 1, 4, 9]",
      "[1, 4, 9]"
    ],
    answer: 1,
    explanation: "range(-3, 4) هي -3, -2, -1, 0, 1, 2, 3. مربعاتها: 9, 4, 1, 0, 1, 4, 9. وبما إنها Set فالتكرارات بتتحذف فيفضل {0, 1, 4, 9}، و sorted() بترجعها كقائمة مرتبة [0, 1, 4, 9].",
    rule: "Set comprehension {expr for x in iterable} automatically removes duplicates.",
    source: "Lecture 9 - Slide 28"
  },

  // ==================== LECTURE 10: FILES, OS, CSV & JSON ====================
  {
    id: "l10_1", lecture: "lec10", type: "concept", trick: false, repeated: true,
    question: "What is the default mode when calling open('demofile.txt') with no second argument?",
    ltrOptions: true,
    options: [
      "'w' (write)",
      "'rt' (read + text)",
      "'a' (append)",
      "'rb' (read + binary)"
    ],
    answer: 1,
    explanation: "الوضع الافتراضي في open() هو 'r' للقراءة (Read) و 't' للنص (Text)، يعني 'rt'. وإذا لم يكن الملف موجوداً يرفع FileNotFoundError.",
    rule: "open('file.txt') is equivalent to open('file.txt', 'rt').",
    source: "Lecture 10 - Slides 5–6, 31"
  },
  {
    id: "l10_2", lecture: "lec10", type: "concept", trick: true, repeated: true,
    question: "What is the difference between modes 'w', 'a', and 'x' when the target file ALREADY exists?",
    options: [
      "'w' appends to the end, 'a' overwrites content, 'x' reads the file",
      "'w' overwrites (truncates) existing content, 'a' appends to the end, 'x' raises FileExistsError",
      "All three overwrite the existing content",
      "'x' deletes the old file and creates a new one without error"
    ],
    answer: 1,
    explanation: "الثلاثة بينشئوا الملف لو مش موجود، لكن لو الملف موجود بالفعل: 'w' بتمسح (truncate) كل اللي فيه وتكتب من جديد، 'a' بتحافظ على القديم وتضيف في الآخر، و 'x' بترفع خطأ لأن وظيفتها إنشاء ملف جديد فقط!",
    rule: "'w' = overwrite | 'a' = append | 'x' = create only (error if exists) | 'r' = read (error if missing).",
    source: "Lecture 10 - Slides 5, 7, 12–14, 31"
  },
  {
    id: "l10_3", lecture: "lec10", type: "error", trick: true, repeated: true,
    question: "What error occurs when running the following file-handling code?",
    code: "f = open('data.txt', 'w')\nf.write('hello')\nprint(f.read())",
    options: [
      "It prints hello",
      "It raises io.UnsupportedOperation: not readable because mode 'w' is write-only",
      "It raises FileNotFoundError",
      "It prints an empty string"
    ],
    answer: 1,
    explanation: "الوضع 'w' للكتابة فقط (Write-only)! لو حاولت تعمل f.read() عليه هيرفع io.UnsupportedOperation: not readable. الحل: اقفله وافتحه بوضع 'r'، أو افتحه بوضع 'w+' / 'r+'.",
    rule: "Mode 'w' is write-only; use 'r+' or 'w+' or reopen in 'r' mode to read.",
    source: "Lecture 10 - Slide 35"
  },
  {
    id: "l10_4", lecture: "lec10", type: "error", trick: true, repeated: true,
    question: "What happens if you open a binary image file (image.png) in text mode 'r' and read it?",
    code: "with open('image.png', 'r') as f:\n    data = f.read()",
    options: [
      "It reads the image normally",
      "It raises UnicodeDecodeError because binary files must be opened with 'rb'",
      "It always raises FileNotFoundError",
      "It converts the image into JSON text"
    ],
    answer: 1,
    explanation: "الصور والفيديوهات ملفات Binary مش نصوص. قراءتها بوضع النص 'r' تخلي بايثون يحاول يفكها كحروف نصية فيرفع UnicodeDecodeError! لازم نستخدم 'rb' (read binary).",
    rule: "Binary files (images, audio, etc.) must be opened with 'rb' or 'wb'.",
    source: "Lecture 10 - Slides 7, 35"
  },
  {
    id: "l10_5", lecture: "lec10", type: "error", trick: true, repeated: true,
    question: "JSON syntax trap! What error occurs in the following code?",
    code: "import json\ns = \"{'name': 'Ali', 'age': 30}\"\nobj = json.loads(s)\nprint(obj['name'])",
    options: [
      "It prints Ali",
      'It raises json.decoder.JSONDecodeError because JSON requires DOUBLE quotes (" "), not single quotes',
      "It raises KeyError",
      "It raises NameError"
    ],
    answer: 1,
    explanation: "تريكة فاينل ممتازة! في صيغة JSON القياسية، لازم كل المفاتيح والنصوص تكون بين Double Quotes (\" \")! استخدام Single Quotes جوه نص JSON بيرفع JSONDecodeError. الصحيح: s = '{\"name\": \"Ali\", \"age\": 30}'.",
    rule: 'JSON requires DOUBLE quotes (" "), NEVER single quotes (\' \')!',
    source: "Lecture 10 - Slide 36"
  },
  {
    id: "l10_6", lecture: "lec10", type: "output", trick: false, repeated: true,
    question: "If data.txt contains 'Hello World!', what does the following code print?",
    code: "with open('data.txt', 'r') as f:\n    print(f.read(5))",
    ltrOptions: true,
    options: [
      "Hello World!",
      "Hello",
      "5",
      "World"
    ],
    answer: 1,
    explanation: "الدالة read(n) تقرأ أول n حرف فقط من الملف. هنا read(5) ترجع أول 5 حروف وهي 'Hello'.",
    rule: "f.read() reads the whole file | f.read(5) reads the first 5 characters | f.readline() reads one line.",
    source: "Lecture 10 - Slides 9, 33"
  },
  {
    id: "l10_7", lecture: "lec10", type: "concept", trick: false, repeated: true,
    question: "What is the main advantage of using with open(...) as f: instead of f = open(...)?",
    options: [
      "It parses JSON files without importing json",
      "It automatically closes the file when the block exits, preventing resource leaks",
      "It automatically deletes the file after reading",
      "It never raises an exception if the file is missing"
    ],
    answer: 1,
    explanation: "جملة with (Context Manager) بتضمن إن الملف يتقفل تلقائياً بمجرد انتهاء البلوك حتى لو حصل Error في النص، وده بيمنع تسريب الموارد (File Leak) بدون الحاجة لكتابة f.close().",
    rule: "Always prefer with open(...) as f: so Python closes the file automatically.",
    source: "Lecture 10 - Slides 3, 36"
  },
  {
    id: "l10_8", lecture: "lec10", type: "concept", trick: false, repeated: true,
    question: "How do you safely delete a file and remove a folder in Python?",
    options: [
      "Call delete('file.txt') and rmdir('folder') directly",
      "Import os, check with os.path.exists(), then use os.remove() for files and os.rmdir() for folders",
      "Call f.delete() on the file object",
      "Call open('file.txt', 'd')"
    ],
    answer: 1,
    explanation: "لحذف ملف أو مجلد بنعمل import os، ونتأكد الأول بـ os.path.exists('file.txt') عشان مناخدش Error، وبعدين os.remove() لحذف الملف و os.rmdir() لحذف المجلد.",
    rule: "os.path.exists() to check | os.remove() to delete a file | os.rmdir() to delete a folder.",
    source: "Lecture 10 - Slides 15–16"
  },
  {
    id: "l10_9", lecture: "lec10", type: "concept", trick: true, repeated: true,
    question: "What is the difference between json.loads() and json.dumps()?",
    options: [
      "json.loads() parses a JSON string into a Python object, while json.dumps() converts a Python object into a JSON string",
      "json.dumps() reads a JSON file, while json.loads() writes a JSON file",
      "Both perform the exact same operation",
      "json.loads() only works on CSV files"
    ],
    answer: 0,
    explanation: "احفظ الحرف s يعني String: json.loads(str) بتعمل Load من نص JSON لكائن Python (زي dict أو list)، و json.dumps(obj) بتعمل Dump من كائن Python لنص JSON (وممكن نديها indent=4 للتنسيق).",
    rule: "json.loads() : JSON string → Python object | json.dumps() : Python object → JSON string.",
    source: "Lecture 10 - Slides 29–30, 32, 34"
  },
  {
    id: "l10_10", lecture: "lec10", type: "output", trick: true, repeated: false,
    question: "What is the output of sorting this dictionary by its values using lambda?",
    code: "degrees = {'math': 80, 'physics': 100, 'history': 70}\nitems = sorted(degrees.items(), key=lambda item: item[1])\nprint(dict(items))",
    ltrOptions: true,
    options: [
      "{'history': 70, 'math': 80, 'physics': 100}",
      "{'math': 80, 'history': 70, 'physics': 100}",
      "{'physics': 100, 'math': 80, 'history': 70}",
      "TypeError"
    ],
    answer: 0,
    explanation: "degrees.items() بترجع أزواج (key, value) زي ('math', 80). الدالة lambda item: item[1] بتقول لـ sorted() رتّب حسب العنصر التاني في كل زوج (الدرجة) تصاعدياً: 70 ثم 80 ثم 100!",
    rule: "To sort a dict by values: sorted(d.items(), key=lambda item: item[1]).",
    source: "Lecture 10 - Slide 22"
  },
  {
    id: "ex_14", lecture: "lec10", type: "output", trick: true, repeated: true,
    question: "If lines.txt contains 3 lines (one, two, three), what is the output?",
    code: "with open('lines.txt', 'r') as f:\n    lines = list(f)\nprint(len(lines), lines[1].strip())",
    ltrOptions: true,
    options: [
      "3 one",
      "3 two",
      "2 two",
      "TypeError"
    ],
    answer: 1,
    explanation: "تحويل كائن الملف بـ list(f) يقرأ كل السطور في قائمة ['one\\n', 'two\\n', 'three']. طولها 3، و lines[1] هو السطر التاني 'two\\n'، ومع strip() تتحذف \\n وتطبع two.",
    rule: "Iterating a file yields lines including '\\n'; use strip() to remove newline characters.",
    source: "Lecture 10 - Slides 17, 34"
  },

  // ==================== REVISION: CROSS-TYPE MATRIX & MIXED FINAL TRICKS ====================
  {
    id: "rev_1", lecture: "rev", type: "concept", trick: true, repeated: true,
    question: "Which of the four collection types support the pop() method?",
    options: [
      "List only",
      "List, Dictionary, and Set (all except Tuple)",
      "List, Tuple, and Dictionary",
      "Dictionary and Set only"
    ],
    answer: 1,
    explanation: "الدالة pop() موجودة في التلاتة القابلين للتعديل: List (بالـ index أو الأخير)، و Dict (بالـ key)، و Set (عنصر عشوائي). الـ Tuple بس هو اللي مفيهوش pop() لأنه Immutable!",
    rule: "pop() works on: List ✓ | Tuple ✗ | Dict ✓ | Set ✓.",
    source: "Revision.pdf - Slides 5, 8"
  },
  {
    id: "rev_2", lecture: "rev", type: "concept", trick: true, repeated: true,
    question: "Which collection types support the update() method?",
    options: [
      "List and Dictionary",
      "Dictionary and Set only",
      "List and Set only",
      "All four collection types"
    ],
    answer: 1,
    explanation: "الدالة update() موجودة في Dictionary (لإضافة/تحديث أزواج) وفي Set (لإضافة عناصر من أي iterable). أما في الـ List فالمكافئ لها هو extend().",
    rule: "update() works on: List ✗ | Tuple ✗ | Dict ✓ | Set ✓.",
    source: "Revision.pdf - Slides 4, 8"
  },
  {
    id: "rev_3", lecture: "rev", type: "concept", trick: true, repeated: true,
    question: "Which of the four collection types support slicing (e.g., x[1:3])?",
    options: [
      "List and Tuple only (plus String)",
      "List and Dictionary only",
      "List, Tuple, and Set",
      "All four collection types"
    ],
    answer: 0,
    explanation: "الـ Slicing بيحتاج ترتيب وفهرسة رقمية (0, 1, 2...)، وده موجود في List و Tuple (و String)، ومش مدعوم أبداً في Dictionary أو Set!",
    rule: "Slicing: List ✓ | Tuple ✓ | Dict ✗ | Set ✗.",
    source: "Revision.pdf - Slide 3"
  },
  {
    id: "rev_4", lecture: "rev", type: "concept", trick: true, repeated: true,
    question: "What does sorted(d) return when d is a dictionary?",
    code: 'd = {"c": 3, "a": 1, "b": 2}\nprint(sorted(d))',
    options: [
      "{'a': 1, 'b': 2, 'c': 3}",
      "['a', 'b', 'c'] (a sorted list of its keys)",
      "[1, 2, 3]",
      "TypeError"
    ],
    answer: 1,
    explanation: "الدالة المدمجة sorted() دايماً بترجع List جديدة! ولما تديلها Dictionary بترتّب مفاتيحه (Keys) وبترجعها في List: ['a', 'b', 'c'].",
    rule: "sorted() works on any iterable and always returns a list; for a dict, it sorts the keys.",
    source: "Revision.pdf - Slide 6"
  },
  {
    id: "rev_5", lecture: "rev", type: "concept", trick: true, repeated: true,
    question: "Which collection type does NOT have a copy() method?",
    options: [
      "List",
      "Tuple",
      "Dictionary",
      "Set"
    ],
    answer: 1,
    explanation: "List و Dictionary و Set كلهم عندهم copy() لأنهم قابلين للتعديل. الـ Tuple مفيهوش copy() لأنه Immutable أصلاً ومش بيتغير!",
    rule: "copy(): List ✓ | Tuple ✗ | Dict ✓ | Set ✓.",
    source: "Revision.pdf - Slides 6, 8"
  },
  {
    id: "rev_6", lecture: "rev", type: "concept", trick: true, repeated: true,
    question: "Which group correctly lists methods that belong EXCLUSIVELY to a single collection type?",
    options: [
      "List-only: append/extend/insert/sort/reverse | Set-only: add/discard | Dict-only: get/setdefault/popitem",
      "List-only: remove() | Dict-only: pop()",
      "List-only: clear()",
      "Tuple-only: count()"
    ],
    answer: 0,
    explanation: "دي خريطة ذهبية من Revision.pdf Slide 8: List-only (append, extend, insert, sort, reverse) | Set-only (add, discard, union...) | Dict-only (get, setdefault, popitem, keys, values, items). أما remove() فمشتركة بين List و Set، و count()/index() مشتركة بين List و Tuple!",
    rule: "Shared methods: remove() in List & Set | count() & index() in List & Tuple | clear/copy/pop in all except Tuple.",
    source: "Revision.pdf - Slide 8"
  },
  {
    id: "rev_7", lecture: "rev", type: "output", trick: true, repeated: true,
    question: "Trace this Revision Question! What is the output?",
    code: 'students = ["Ahmed", "Mona", "Omar", "Sara", "Ali"]\nstudents.append("Nour")\nstudents.insert(1, "Hana")\nstudents.remove("Ali")\nstudents.sort(reverse=True)\nprint(students[0], len(students))',
    ltrOptions: true,
    options: [
      "Sara 6",
      "Ahmed 6",
      "Omar 5",
      "Nour 6"
    ],
    answer: 0,
    explanation: "البداية 5 طلاب → append('Nour') بقوا 6 → insert(1, 'Hana') بقوا 7 → remove('Ali') بقوا 6: ['Ahmed', 'Hana', 'Mona', 'Omar', 'Sara', 'Nour']. عند الترتيب التنازلي (reverse=True) أول عنصر أبجدياً من الآخر هو 'Sara' والطول 6!",
    rule: "sort(reverse=True) sorts in descending order (Z to A or largest to smallest).",
    source: "Revision.pdf - Slides 12–14"
  },
  {
    id: "rev_8", lecture: "rev", type: "output", trick: true, repeated: true,
    question: "What is the output of sorted(set(nums))?",
    code: 'nums = [1, 2, 2, 3, 3, 3]\nprint(sorted(set(nums)))',
    ltrOptions: true,
    options: [
      "{1, 2, 3}",
      "[1, 2, 3]",
      "(1, 2, 3)",
      "[1, 2, 2, 3, 3, 3]"
    ],
    answer: 1,
    explanation: "أولاً set(nums) بتشيل كل التكرارات وتطلع {1, 2, 3}. ثانياً sorted(...) بتاخد الـ set وبترجع List مرتبة [1, 2, 3]!",
    rule: "sorted(set(L)) deduplicates a list and returns a sorted list.",
    source: "Lecture 9 - Slide 45"
  },
  {
    id: "rev_9", lecture: "rev", type: "output", trick: true, repeated: true,
    question: "What is the output of tuple concatenation (+) and repetition (*)?",
    code: "a = (1, 2)\nb = (3,)\nprint(a + b)\nprint(a * 2)",
    ltrOptions: true,
    options: [
      "(1, 2, 3)  and  (2, 4)",
      "(1, 2, 3)  and  (1, 2, 1, 2)",
      "TypeError",
      "(4, 2)  and  (1, 2, 1, 2)"
    ],
    answer: 1,
    explanation: "في الـ Tuple (والـ List)، معامل + بيدمج العناصر (1, 2, 3)، ومعامل * بيكرر العناصر مش بيضربها حسابياً! فـ (1, 2) * 2 تساوي (1, 2, 1, 2).",
    rule: "The * operator on lists, tuples, or strings repeats elements rather than multiplying numbers.",
    source: "Lecture 9 - Slides 14–15, 20"
  },
  {
    id: "rev_10", lecture: "rev", type: "output", trick: true, repeated: false,
    question: "What is the output of swapping two variables using tuple unpacking?",
    code: "a, b = 10, 20\na, b = b, a\nprint(a, b)",
    ltrOptions: true,
    options: [
      "10 20",
      "20 20",
      "20 10",
      "10 10"
    ],
    answer: 2,
    explanation: "بايثون بيحسب الطرف اليمين كله الأول كـ tuple (20, 10)، وبعدين يوزعه (unpack) على الطرف الشمال a, b فيتبدلوا فوراً بدون متغير مؤقت (temp)!",
    rule: "a, b = b, a swaps values directly without a temporary variable.",
    source: "Lecture 9 - Slides 15, 17"
  },
  {
    id: "ex_15", lecture: "rev", type: "concept", trick: true, repeated: true,
    question: 'Which is the correct workaround to change the second item of a tuple to "kiwi"?',
    code: 't = ("apple", "banana", "cherry")',
    ltrOptions: true,
    options: [
      't[1] = "kiwi"',
      'y = list(t); y[1] = "kiwi"; t = tuple(y)',
      't.replace("banana", "kiwi")',
      't.update(1, "kiwi")'
    ],
    answer: 1,
    explanation: "لأن الـ Tuple غير قابل للتعديل (Immutable)، الحيلة القياسية هي تحويله إلى list بـ list(t)، تعديل العنصر، ثم تحويله مرة أخرى إلى tuple بـ tuple(y).",
    rule: "To modify a tuple: convert to list → edit → convert back to tuple.",
    source: "Lecture 9 - Slide 11 & Revision - Slide 4"
  },
  {
    id: "ex_16", lecture: "rev", type: "concept", trick: true, repeated: true,
    question: "What is the difference between L.clear() and del L in Python?",
    options: [
      "There is no difference; both delete the variable from memory",
      "L.clear() empties the list keeping [] alive, while del L deletes the variable completely (later access raises NameError)",
      "del L empties the list, while L.clear() deletes the variable",
      "L.clear() removes only the last item"
    ],
    answer: 1,
    explanation: "clear() بتشيل كل العناصر بس بتسيب المتغير موجود فاضي ([] أو {} أو set()). أما del L (أو del s / del d) فبتمسح المتغير نفسه من الذاكرة تماماً، فلو عملت print(L) بعدها هيرفع NameError!",
    rule: "clear() empties content and keeps the object | del obj deletes the object completely.",
    source: "Lecture 7 - Slide 21, Lecture 9 - Slide 33 & Revision - Slide 5"
  },

  // ==================== REAL PAST QUIZZES (SAMPLES 1–9, FALL 2026) ====================
  {
    id: "s1_1", lecture: "samples", type: "output", trick: true, repeated: true,
    question: "How many times does the inner loop run in total, and how many times is \"1\" printed?",
    code: 'for r in range(1, 4):\n    for c in range(1, 4):\n        if (r + c) % 2 == 0:\n            print("1", end=" ")\n        else:\n            print("0", end=" ")\n    print()',
    options: [
      "Inner loop runs 6 times, and \"1\" is printed 3 times",
      "Inner loop runs 9 times, and \"1\" is printed 5 times",
      "Inner loop runs 9 times, and \"1\" is printed 4 times",
      "Inner loop runs 16 times, and \"1\" is printed 8 times"
    ],
    answer: 1,
    explanation: "range(1, 4) بتولد 3 قيم (1, 2, 3) للـ outer loop و 3 قيم للـ inner loop، إذن الـ inner loop بيتنفذ 3 × 3 = 9 مرات. الشرط (r + c) % 2 == 0 يتحقق 5 مرات: (1,1), (1,3), (2,2), (3,1), (3,3)!",
    rule: "3×3 checkerboard with (r+c)%2==0 prints 5 ones (1 0 1 / 0 1 0 / 1 0 1) and 4 zeros.",
    source: "Sample 1 — Quiz 5 Model 7 (Q1)"
  },
  {
    id: "s1_2", lecture: "samples", type: "output", trick: true, repeated: true,
    question: "What is the exact 3-line output of the following nested loop?",
    code: 'for r in range(1, 4):\n    for c in range(1, 4):\n        if (r + c) % 2 == 0:\n            print("1", end=" ")\n        else:\n            print("0", end=" ")\n    print()',
    ltrOptions: true,
    options: [
      "0 1 0\n1 0 1\n0 1 0",
      "1 0 1\n0 1 0\n1 0 1",
      "1 1 1\n0 0 0\n1 1 1",
      "1 0 1 0 1 0 1 0 1"
    ],
    answer: 1,
    explanation: "الصف 1 (r=1): 1+1=2(1), 1+2=3(0), 1+3=4(1) → 1 0 1. الصف 2 (r=2): 2+1=3(0), 2+2=4(1), 2+3=5(0) → 0 1 0. الصف 3 (r=3): 3+1=4(1), 3+2=5(0), 3+3=6(1) → 1 0 1. و print() الفاضية في آخر كل صف بتنزل سطر جديد.",
    rule: 'end=" " يطبع في نفس السطر بمسافة، و print() الفاضية بعد الـ inner loop تنزل سطر جديد.',
    source: "Sample 1 — Quiz 5 Model 7 (Q1c)"
  },
  {
    id: "s1_3", lecture: "samples", type: "concept", trick: true, repeated: true,
    question: "In a while True loop that reads integers until 0 is entered, counting and summing odd numbers, which condition correctly checks and stops?",
    options: [
      "if n == 0: continue; if n % 2 == 0: count += 1",
      "if n == 0: break; if n % 2 != 0: count += 1; total += n",
      "if n == 0: pass; if n // 2 != 0: count += 1; total += n",
      "if n != 0: break; if n % 2 == 1: total += count"
    ],
    answer: 1,
    explanation: "لازم نختبر شرط التوقف (if n == 0: break) أولاً قبل العد والجمع عشان الصفر ميتحسبش. وبعدين العدد الفردي شرطه (n % 2 != 0) أو (n % 2 == 1)، فنزود count += 1 و total += n.",
    rule: "Sentinel loop pattern: check break condition FIRST, then test n % 2 != 0 for odd numbers.",
    source: "Sample 1 — Quiz 5 Model 7 (Q2)"
  },
  {
    id: "s2_1", lecture: "samples", type: "concept", trick: true, repeated: true,
    question: 'A while True loop reads item names and quantities until "done", storing items in a dict only if qty > 0. How do you compute the total sum of all stored quantities?',
    code: 'stock = {}\nwhile True:\n    item = input("Item: ")\n    if item == "done":\n        break\n    qty = int(input("Qty: "))\n    if qty > 0:\n        stock[item] = qty',
    ltrOptions: true,
    options: [
      "sum(stock)",
      "sum(stock.values())",
      "len(stock)",
      "stock.sum()"
    ],
    answer: 1,
    explanation: "تريكة مهمة جداً! sum(stock) هتحاول تجمع الـ Keys (النصوص) وترفع TypeError! الصحيح لجمع كل الكميات المخزنة في القاموس هو sum(stock.values()).",
    rule: "To sum dictionary values, ALWAYS use sum(d.values()), never sum(d)!",
    source: "Sample 2 — Quiz Model 6"
  },
  {
    id: "s3_1", lecture: "samples", type: "output", trick: true, repeated: true,
    question: "Given the attendance dictionary below, what is the filtered dictionary and count of students who attended 10 or more classes?",
    code: 'attendance = {"Ahmed": 14, "Nour": 9, "Youssef": 12, "Heba": 7, "Karim": 15}\neligible = {}\nfor name, days in attendance.items():\n    if days >= 10:\n        eligible[name] = days\nprint(eligible, len(eligible))',
    ltrOptions: true,
    options: [
      "{'Ahmed': 14, 'Youssef': 12, 'Karim': 15} 3",
      "{'Ahmed': 14, 'Nour': 9, 'Youssef': 12, 'Karim': 15} 4",
      "{'Nour': 9, 'Heba': 7} 2",
      "['Ahmed', 'Youssef', 'Karim'] 3"
    ],
    answer: 0,
    explanation: "الشرط days >= 10 بيقبل: Ahmed (14), Youssef (12), Karim (15) فقط، ويستبعد Nour (9) و Heba (7). إذن القاموس الجديد فيه 3 طلاب فقط و len(eligible) = 3.",
    rule: "To filter a dictionary into a new one: loop with for k, v in d.items() and check the condition.",
    source: "Sample 3 — Quiz Model 10"
  },
  {
    id: "s4_1", lecture: "samples", type: "output", trick: true, repeated: true,
    question: "How many times does the outer loop run, and how many times is \"-\" printed?",
    code: 'for r in range(1, 4):\n    for c in range(1, 4):\n        if r * c >= 4:\n            print(r * c, end=" ")\n        else:\n            print("-", end=" ")\n    print()',
    options: [
      "Outer loop runs 3 times, and \"-\" is printed 5 times",
      "Outer loop runs 4 times, and \"-\" is printed 4 times",
      "Outer loop runs 3 times, and \"-\" is printed 4 times",
      "Outer loop runs 9 times, and \"-\" is printed 5 times"
    ],
    answer: 0,
    explanation: "الـ outer loop (r in range(1, 4)) بيلف 3 مرات فقط (1, 2, 3). نواتج الضرب r*c الأقل من 4 هي: الصف الأول (1, 2, 3 → تلات شرطات)، الصف الثاني (2 → شرطة واحدة، أما 4 و 6 >= 4)، الصف الثالث (3 → شرطة واحدة، أما 6 و 9 >= 4). المجموع: 3 + 1 + 1 = 5 شرطات!",
    rule: "Trace every (r, c) pair carefully: r*c >= 4 prints the number, otherwise prints '-'.",
    source: "Sample 4 — Quiz 5 Model 12 (Q1a, Q1b)"
  },
  {
    id: "s4_2", lecture: "samples", type: "output", trick: true, repeated: true,
    question: "What is the exact 3-line output of the following nested loop?",
    code: 'for r in range(1, 4):\n    for c in range(1, 4):\n        if r * c >= 4:\n            print(r * c, end=" ")\n        else:\n            print("-", end=" ")\n    print()',
    ltrOptions: true,
    options: [
      "- - -\n- 4 6\n- 6 9",
      "1 2 3\n2 4 6\n3 6 9",
      "- - -\n- - 6\n- 6 9",
      "- - 4\n- 4 6\n4 6 9"
    ],
    answer: 0,
    explanation: "r=1: 1,2,3 كلهم < 4 → - - -. r=2: 2(<4), 4(>=4), 6(>=4) → - 4 6. r=3: 3(<4), 6(>=4), 9(>=4) → - 6 9.",
    rule: "Remember: 4 >= 4 is True (boundary value included)!",
    source: "Sample 4 — Quiz 5 Model 12 (Q1c)"
  },
  {
    id: "s4_3", lecture: "samples", type: "concept", trick: true, repeated: true,
    question: 'In a loop reading ages until 0, counting adults (age >= 18) and minors (0 < age < 18), and printing "Invalid age" for negatives, which if/elif order is CORRECT?',
    options: [
      'if age == 0: break | elif age < 0: print("Invalid age") | elif age >= 18: adults += 1 | else: minors += 1',
      'if age >= 18: adults += 1 | else: minors += 1 | if age == 0: break',
      'if age < 18: minors += 1 | elif age < 0: print("Invalid age") | elif age == 0: break',
      'if age == 0: continue | elif age < 0: break'
    ],
    answer: 0,
    explanation: "ترتيب الشروط حاسم جداً! لازم تفحص age == 0 (break) الأول، وبعدين age < 0 (Invalid age) قبل أي عد! لأن لو حطيت if age < 18 الأول، الأرقام السالبة والصفر هيتعدّوا كـ minors بالغلط!",
    rule: "Always check sentinel (0) and invalid (< 0) BEFORE valid range branches!",
    source: "Sample 4 — Quiz 5 Model 12 (Q2)"
  },
  {
    id: "s5_1", lecture: "samples", type: "output", trick: true, repeated: true,
    question: "A loop allows entering at most 5 numbers and stops immediately using break if a negative number is entered. If the user enters 4, 9, -2, 7, 1, how many numbers are read?",
    code: 'for i in range(5):\n    n = int(input("Enter number: "))\n    if n < 0:\n        print("Negative number detected, stopping.")\n        break',
    options: [
      "All 5 numbers are read",
      "Only 3 numbers (4, 9, -2) are read, then the loop stops immediately",
      "Only 2 numbers (4, 9) are read",
      "It raises ValueError on -2"
    ],
    answer: 1,
    explanation: "اللوب بيقرأ 4 (موجب)، ثم 9 (موجب)، ثم -2 (سالب < 0) فيطبع رسالة التوقف وينفذ break فوراً، فمش هيطلب الرقم الرابع ولا الخامس!",
    rule: "break exits the for loop immediately even if remaining iterations exist in range(5).",
    source: "Sample 5 & 6 — Quiz 4 Model 12 (Q2)"
  },
  {
    id: "s5_2", lecture: "samples", type: "output", trick: false, repeated: true,
    question: 'If a program prints "Potential Leap Year" when year % 4 == 0 and "Standard Year" otherwise, what does it print for 2026 and 2028?',
    code: 'for year in [2026, 2028]:\n    if year % 4 == 0:\n        print("Potential Leap Year")\n    else:\n        print("Standard Year")',
    options: [
      "Potential Leap Year then Standard Year",
      "Standard Year then Potential Leap Year",
      "Potential Leap Year for both",
      "Standard Year for both"
    ],
    answer: 1,
    explanation: "2026 % 4 = 2 (لا يساوي 0) → Standard Year. أما 2028 % 4 = 0 → Potential Leap Year.",
    rule: "Divisibility by k is always checked using (number % k == 0).",
    source: "Sample 5 & 6 — Quiz 4 Model 12 (Q1)"
  },
  {
    id: "s7_1", lecture: "samples", type: "output", trick: true, repeated: true,
    question: "Boundary Trap! A store gives a 10% discount if amount > 500, otherwise 5%. What is the final price when amount = 500?",
    code: "amount = 500\nif amount > 500:\n    final_price = amount * 0.90\nelse:\n    final_price = amount * 0.95\nprint(final_price)",
    ltrOptions: true,
    options: [
      "450.0",
      "475.0",
      "500.0",
      "25.0"
    ],
    answer: 1,
    explanation: "تريكة الحدّ الفاصل (Boundary)! الشرط amount > 500 (أكبر من وليس أكبر من أو يساوي)، فالمبلغ 500 مش أكبر من 500 وبالتالي بيدخل في else وياخد خصم 5% فقط: 500 × 0.95 = 475.0!",
    rule: "Watch > vs >= carefully: 500 > 500 is False!",
    source: "Sample 7 — Quiz 4 Model 5 (Q1)"
  },
  {
    id: "s7_2", lecture: "samples", type: "output", trick: true, repeated: true,
    question: "What is the exact output of this loop that breaks when i reaches 7?",
    code: 'for i in range(1, 11):\n    if i == 7:\n        break\n    print(i, end=" ")',
    ltrOptions: true,
    options: [
      "1 2 3 4 5 6",
      "1 2 3 4 5 6 7",
      "0 1 2 3 4 5 6",
      "1 2 3 4 5 6 8 9 10"
    ],
    answer: 0,
    explanation: "اللوب يبدأ من 1 ويطبع 1 2 3 4 5 6. أول ما i == 7 بينفذ break قبل print(i)، فالرقم 7 مش بيتطبع!",
    rule: "range(1, 11) generates 1..10; break before print stops before printing 7.",
    source: "Sample 7 — Quiz 4 Model 5 (Q2)"
  },
  {
    id: "s8_1", lecture: "samples", type: "error", trick: true, repeated: true,
    question: "Identify the error type and fix for the following Quiz 2 code:",
    code: "count = 12\nprint(counter)",
    options: [
      "SyntaxError — fix by adding quotes around counter",
      "NameError — counter is not defined; fix by writing print(count)",
      "ValueError — 12 cannot be printed",
      "TypeError — count must be a string"
    ],
    answer: 1,
    explanation: "المتغير اسمه count لكن في print مكتوب counter (اسم مش متعرّف أصلاً)، فبايثون بيرفع NameError. التصحيح: print(count).",
    rule: "Using an undefined or misspelled variable name always raises NameError.",
    source: "Sample 8 — Quiz 2 Model 5 (Q2)"
  },
  {
    id: "s8_2", lecture: "samples", type: "error", trick: true, repeated: true,
    question: "Identify the error type in the following Quiz 2 code:",
    code: "value = 21\nprint(value +)",
    options: [
      "NameError",
      "TypeError",
      "SyntaxError (incomplete expression after + operator)",
      "Runtime Error"
    ],
    answer: 2,
    explanation: "المعامل + يحتاج طرفين (operand شمال وطرف يمين). ترك print(value +) بدون رقم بعد الـ + هو خطأ في قواعد اللغة (SyntaxError) يكتشفه بايثون قبل التشغيل.",
    rule: "Incomplete operators like (value +) always cause a SyntaxError.",
    source: "Sample 8 — Quiz 2 Model 5 (Q3)"
  },
  {
    id: "s8_3", lecture: "samples", type: "output", trick: true, repeated: true,
    question: "Trace the code carefully and find the exact output (Exponentiation & Floor Division!):",
    code: "a = 2\nb = 6\nc = a + b ** 2\nb = c // 5\nprint(c)\nprint(b)",
    ltrOptions: true,
    options: [
      "64\n12",
      "38\n7",
      "38\n7.6",
      "14\n2"
    ],
    answer: 1,
    explanation: "الأس (**) له أولوية أعلى من الجمع (+)! إذن b ** 2 = 6² = 36، ثم c = 2 + 36 = 38. بعدها b = 38 // 5 = 7 (قسمة صحيحة بدون كسر). الناتج: 38 ثم 7!",
    rule: "Exponentiation (**) happens BEFORE addition (+), and // gives integer floor division.",
    source: "Sample 8 — Quiz 2 Model 5 (Q4)"
  },
  {
    id: "s8_4", lecture: "samples", type: "output", trick: false, repeated: true,
    question: "Trace the following Quiz 2 code and find the output:",
    code: "x = 3\ny = 10\nx = y - x\nprint(x)",
    ltrOptions: true,
    options: [
      "3",
      "7",
      "-7",
      "10"
    ],
    answer: 1,
    explanation: "بايثون يحسب الطرف اليمين الأول: y - x = 10 - 3 = 7، وبعدين يخزن 7 في x. فيطبع 7.",
    rule: "In assignment x = expr, the right-hand side is evaluated first using old values.",
    source: "Sample 8 — Quiz 2 Model 5 (Q5)"
  },
  {
    id: "s9_1", lecture: "samples", type: "error", trick: true, repeated: true,
    question: "What error occurs in this Quiz 2 code? (Case-sensitivity trap!)",
    code: "x = 5\nprint(X)",
    options: [
      "Prints 5 because Python is case-insensitive",
      "NameError because variable names are case-sensitive (x != X)",
      "SyntaxError",
      "ValueError"
    ],
    answer: 1,
    explanation: "أسماء المتغيرات في Python حساسة لحالة الحروف (Case-sensitive)! المتغير x (حرف صغير) مختلف تماماً عن X (حرف كبير)، وبما إن X غير معرّف بيرفع NameError. التصحيح: print(x).",
    rule: "Python identifiers are strictly case-sensitive: x and X are different variables.",
    source: "Sample 9 — Quiz 2 Model 1 (Q2)"
  },
  {
    id: "s9_2", lecture: "samples", type: "error", trick: true, repeated: true,
    question: "What error occurs in the following Quiz 2 assignment statement?",
    code: "n = 5\nn + 2 = total\nprint(total)",
    options: [
      "Prints 7",
      "NameError only",
      "SyntaxError: cannot assign to expression (variable must be on the LEFT: total = n + 2)",
      "Logical Error"
    ],
    answer: 2,
    explanation: "تريكة مشهورة في كويزات الفاينل! في البرمجة (عكس الرياضيات) لازم اسم المتغير اللي هتخزن فيه يكون على الشمال، والتعبير الحسابي على اليمين! كتابة n + 2 = total ترفع SyntaxError. التصحيح: total = n + 2.",
    rule: "Assignment syntax is ALWAYS: variable = expression (never expression = variable)!",
    source: "Sample 9 — Quiz 2 Model 1 (Q3)"
  },
  {
    id: "s9_3", lecture: "samples", type: "output", trick: true, repeated: true,
    question: "Trace the following Quiz 2 code and find the exact output:",
    code: "a = 10\nb = a // 3\na = a - b\nprint(a)\nprint(b)",
    ltrOptions: true,
    options: [
      "7\n3",
      "6.67\n3.33",
      "10\n3",
      "7\n2"
    ],
    answer: 0,
    explanation: "أولاً b = 10 // 3 = 3. ثانياً a = 10 - 3 = 7. لاحظ إن b اتخزنت فيها 3 خلاص ومش هتتغير لما a تتغير! إذن يطبع 7 ثم 3.",
    rule: "Trace line by line: b = 10 // 3 → 3, then a = 10 - 3 → 7.",
    source: "Sample 9 — Quiz 2 Model 1 (Q4)"
  },
  {
    id: "s9_4", lecture: "samples", type: "output", trick: true, repeated: true,
    question: "HUGE Tracing Trap! Does changing a = 10 at line 4 retroactively change b or c?",
    code: "a = 3\nb = a + 4\nc = b * 2\na = 10\nprint(a)\nprint(b)\nprint(c)",
    ltrOptions: true,
    options: [
      "10\n14\n28",
      "10\n7\n14",
      "3\n7\n14",
      "10\n7\n28"
    ],
    answer: 1,
    explanation: "أكبر فخ في أسئلة الـ Tracing! في السطر 2 اتحسبت b = 3 + 4 = 7، وفي السطر 3 اتحسبت c = 7 * 2 = 14. لما غيّرنا a = 10 في السطر 4، ده بيغيّر a فقط ومش بيعيد حساب b ولا c (البرمجة مش Excel)! إذن الناتج: 10 ثم 7 ثم 14.",
    rule: "Reassigning a variable later does NOT retroactively recalculate variables computed earlier!",
    source: "Sample 9 — Quiz 2 Model 1 (Q5)"
  },

  // ==================== EXPECTED FINAL: FUNCTIONS, LAMBDA, ERRORS & FLOWCHARTS ====================
  {
    id: "fn_1", lecture: "expected", type: "concept", trick: false, repeated: true,
    question: "What is the difference between a Parameter and an Argument in a Python function?",
    options: [
      "A parameter is the value sent when calling; an argument is the variable name in def",
      "A parameter is the name inside the brackets in def; an argument is the actual value sent when calling",
      "Both mean the exact same thing",
      "Parameters are only used in lambda functions"
    ],
    answer: 1,
    explanation: "الـ Parameter هو الاسم المكتوب بين الأقواس وقت تعريف الدالة def add(a, b)، أما الـ Argument فهو القيمة الحقيقية اللي بتبعتها وقت الاستدعاء add(3, 4).",
    rule: "Parameter = name in def(a, b) | Argument = value passed in call(3, 4).",
    source: "Python_Functions_Lambda.pdf - Page 1"
  },
  {
    id: "fn_2", lecture: "expected", type: "output", trick: true, repeated: true,
    question: "What is the output of *args and **kwargs in the following function call?",
    code: "def f(*args, **kwargs):\n    print(args, kwargs)\n\nf(1, 2, x=3)",
    ltrOptions: true,
    options: [
      "[1, 2] {'x': 3}",
      "(1, 2) {'x': 3}",
      "(1, 2) [('x', 3)]",
      "TypeError"
    ],
    answer: 1,
    explanation: "*args بيجمع القيم الإضافية في Tuple (1, 2)، بينما **kwargs بيجمع المعاملات المسماة (keyword arguments) في Dictionary {'x': 3}!",
    rule: "*args collects positional extras in a tuple | **kwargs collects named extras in a dict.",
    source: "Python_Functions_Lambda.pdf - Page 2"
  },
  {
    id: "fn_3", lecture: "expected", type: "output", trick: true, repeated: true,
    question: "print is NOT return! What is the output of the following code?",
    code: "def show(x):\n    print(x)\n\nr = show(5)\nprint(r)",
    ltrOptions: true,
    options: [
      "5\n5",
      "5\nNone",
      "None\n5",
      "TypeError"
    ],
    answer: 1,
    explanation: "الدالة show(5) بتطبع 5 على الشاشة، لكن لأن مفيش جواها return فبترجع None! بالتالي r بتتخزن فيها None، والسطر التاني بيطبع None.",
    rule: "A function without return always returns None; print() only displays and does NOT return a value.",
    source: "Python_Functions_Lambda.pdf - Page 3"
  },
  {
    id: "fn_4", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "What error occurs when you add 1 to the result of a function that only prints?",
    code: "def f(x):\n    print(x)\n\nprint(f(2) + 1)",
    options: [
      "Prints 2 then 3",
      "TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'",
      "ValueError",
      "NameError"
    ],
    answer: 1,
    explanation: "f(2) تطبع 2 وترجع None! محاولة جمع None + 1 ترفع TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'. التصحيح: استخدم return x بدل print(x).",
    rule: "Adding an int to a function with no return raises TypeError ('NoneType' and 'int').",
    source: "Python_Functions_Lambda.pdf - Page 6"
  },
  {
    id: "fn_5", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "What error occurs in the following function definition with a default parameter?",
    code: "def f(a=1, b):\n    return a + b",
    options: [
      "No error; b defaults to 0",
      "SyntaxError: parameter without a default follows parameter with a default",
      "TypeError",
      "NameError"
    ],
    answer: 1,
    explanation: "في بايثون، الـ Parameters اللي ليها قيمة افتراضية (default) لازم تيجي في الآخر! مينفعش تكتب a=1 وبعدها b بدون قيمة افتراضية → SyntaxError.",
    rule: "Parameters with default values MUST come LAST in def!",
    source: "Python_Functions_Lambda.pdf - Page 5"
  },
  {
    id: "fn_6", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "What exact error is raised by the following code?",
    code: "x = 1\ndef f():\n    x += 1\nf()",
    options: [
      "No error; x becomes 2",
      "NameError",
      "UnboundLocalError: cannot access local variable 'x' before assignment",
      "SyntaxError"
    ],
    answer: 2,
    explanation: "تريكة خطيرة اتكررت في ملفين (Functions و Errors)! لأن x += 1 بتعمل تعيين لـ x جوه الدالة، بايثون بيعتبرها Local variable، فلما يحاول يقرأ قيمتها القديمة عشان يزود 1 بيلاقيها لسه متعرفتش محلياً فيرفع UnboundLocalError! الحل: global x.",
    rule: "Modifying a global variable with += inside a function without global raises UnboundLocalError!",
    source: "Python_Functions_Lambda.pdf - Page 6 & Python_Errors.pdf - Page 2"
  },
  {
    id: "fn_7", lecture: "expected", type: "output", trick: true, repeated: true,
    question: "Mutable default argument trap! What is the output of calling add(1) then add(2)?",
    code: "def add(x, L=[]):\n    L.append(x)\n    return L\n\nprint(add(1))\nprint(add(2))",
    ltrOptions: true,
    options: [
      "[1]\n[2]",
      "[1]\n[1, 2]",
      "[2]\n[2]",
      "TypeError"
    ],
    answer: 1,
    explanation: "تريكة كلاسيكية في بايثون! القائمة الافتراضية L=[] بتتعمل مرة واحدة بس وقت تعريف الدالة وبتتشارك بين كل الاستدعاءات! فـ add(1) ترجع [1]، وبعدها add(2) بتضيف على نفس القائمة وترجع [1, 2]! الحل: L=None ثم if L is None: L = [].",
    rule: "Never use a mutable default like L=[]; use L=None and create [] inside the function.",
    source: "Python_Functions_Lambda.pdf - Page 6"
  },
  {
    id: "fn_8", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "What error occurs when a recursive function has NO base (stop) case?",
    code: "def f(n):\n    return f(n - 1)\n\nf(5)",
    options: [
      "SyntaxError",
      "RecursionError: maximum recursion depth exceeded",
      "ValueError",
      "Returns 0"
    ],
    answer: 1,
    explanation: "أي دالة Recursive (بتنادي نفسها) لازم يكون فيها شرط توقف (base case مثل if n <= 1: return 1)، وإلا هتفضل تنادي نفسها لحد ما ترفع RecursionError!",
    rule: "Every recursive function MUST have a base (stop) case to avoid RecursionError.",
    source: "Python_Functions_Lambda.pdf - Pages 3, 6"
  },
  {
    id: "fn_9", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "Which of the following lambda definitions is VALID in Python?",
    ltrOptions: true,
    options: [
      "f = lambda x: return x + 1",
      "f = lambda x: y = x + 1",
      "f = lambda x x + 1",
      "f = lambda x: x + 1"
    ],
    answer: 3,
    explanation: "الـ Lambda فيها تعبير واحد فقط وبترجع قيمته تلقائياً بدون كلمة return (كتابة return أو تعيين y = ... أو نسيان النقطتين : كلها بترفع SyntaxError!).",
    rule: "lambda parameters: expression — NO return keyword and NO assignment (=) inside lambda!",
    source: "Python_Functions_Lambda.pdf - Pages 3–4, 6"
  },
  {
    id: "fn_10", lecture: "expected", type: "output", trick: true, repeated: true,
    question: "What is the output of map(), filter(), and sorted() with lambda below?",
    code: "n = [3, 1, 4, 2]\nprint(list(map(lambda x: x * 10, n)))\nprint(list(filter(lambda x: x % 2 == 0, n)))\nprint(sorted(n, key=lambda x: -x))",
    ltrOptions: true,
    options: [
      "[30, 10, 40, 20] | [4, 2] | [4, 3, 2, 1]",
      "[10, 20, 30, 40] | [2, 4] | [1, 2, 3, 4]",
      "[30, 10, 40, 20] | [3, 1] | [4, 3, 2, 1]",
      "TypeError"
    ],
    answer: 0,
    explanation: "map بتضرب كل عنصر × 10 بنفس الترتيب [30, 10, 40, 20]. filter بتحتفظ بالزوجي فقط بنفس الترتيب [4, 2]. و sorted(..., key=lambda x: -x) بترتب حسب سالب الرقم يعني تنازلياً [4, 3, 2, 1]!",
    rule: "map transforms each item | filter keeps items where True | key=lambda x: -x sorts descending.",
    source: "Python_Functions_Lambda.pdf - Page 4"
  },
  {
    id: "fn_11", lecture: "expected", type: "output", trick: true, repeated: true,
    question: "Exhausted map iterator trap! What is printed on the last line?",
    code: "m = map(lambda x: x * 2, [1, 2])\nlist(m)\nprint(list(m))",
    ltrOptions: true,
    options: [
      "[2, 4]",
      "[]",
      "[1, 2]",
      "TypeError"
    ],
    answer: 1,
    explanation: "كائن map (و filter) هو Iterator يُستهلك مرة واحدة فقط! أول list(m) استهلكته بالكامل، فلما تعمل list(m) تاني بيكون فاضي []! الحل: احفظ النتيجة في متغير res = list(m).",
    rule: "A map or filter object can only be consumed ONCE; convert and save it in a list variable.",
    source: "Python_Functions_Lambda.pdf - Page 7"
  },
  {
    id: "fn_12", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "What error occurs when you index a map object (m[0]) or call len() on a filter object?",
    code: "m = map(lambda x: x, [1, 2])\nprint(m[0])",
    options: [
      "Prints 1",
      "IndexError",
      "TypeError: 'map' object is not subscriptable",
      "ValueError"
    ],
    answer: 2,
    explanation: "كائنات map و filter ليست قوائم (Lists)، فما ينفعش تعمل عليها m[0] ولا len(f) → بترفع TypeError! لازم تحولها لـ list الأول: list(m)[0] و len(list(f)).",
    rule: "Convert map/filter objects with list(...) before indexing or calling len().",
    source: "Python_Functions_Lambda.pdf - Page 7"
  },
  {
    id: "fn_13", lecture: "expected", type: "output", trick: true, repeated: false,
    question: "Late-binding lambda in loop trap! What does print(f[0]()) output?",
    code: "f = [lambda: i for i in range(3)]\nprint(f[0]())",
    ltrOptions: true,
    options: [
      "0",
      "1",
      "2",
      "TypeError"
    ],
    answer: 2,
    explanation: "كل دوال الـ lambda بتقرأ قيمة i وقت الاستدعاء (بعد ما اللوب خلص وبقت i = 2)، فكلها بترجع 2! عشان تثبت قيمة i في كل لفة بنكتب lambda i=i: i.",
    rule: "Capture loop variable in lambda using a default argument: lambda i=i: i.",
    source: "Python_Functions_Lambda.pdf - Page 7"
  },
  {
    id: "err_1", lecture: "expected", type: "error", trick: true, repeated: true,
    question: 'What error is raised by int("3.5") in Python?',
    code: 'n = int("3.5")',
    options: [
      "Returns 3",
      "ValueError: invalid literal for int() with base 10: '3.5'",
      "TypeError",
      "SyntaxError"
    ],
    answer: 1,
    explanation: "تريكة مهمة جداً من Python_Errors.pdf! int(3.5) (رقم float) بتشتغل وترجع 3، لكن int('3.5') (نص فيه نقطة عشرية!) بترفع ValueError! الحل: float('3.5') أو int(float('3.5')).",
    rule: 'int(3.5) → 3 (OK) | int("3.5") → ValueError! Convert with float("3.5") first.',
    source: "Python_Errors.pdf - Page 2"
  },
  {
    id: "err_2", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "What error occurs in both print(10 / 0) and print(10 % 0)?",
    code: "print(10 % 0)",
    options: [
      "ValueError",
      "ZeroDivisionError",
      "ArithmeticSyntaxError",
      "Returns 0"
    ],
    answer: 1,
    explanation: "القسمة على صفر (/) أو القسمة الصحيحة (//) أو باقي القسمة (%) على صفر كلهم بيرفعوا ZeroDivisionError!",
    rule: "Division (/), floor division (//), and modulo (%) by 0 all raise ZeroDivisionError.",
    source: "Python_Errors.pdf - Page 2"
  },
  {
    id: "err_3", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "What error occurs when you try to modify a character of a string in place?",
    code: 's = "abc"\ns[0] = "A"',
    options: [
      's becomes "Abc"',
      "IndexError",
      "TypeError: 'str' object does not support item assignment",
      "AttributeError"
    ],
    answer: 2,
    explanation: "النصوص (Strings) غير قابلة للتعديل (Immutable) زي الـ Tuples! فمحاولة s[0] = 'A' ترفع TypeError. الحل: بناء نص جديد s = 'A' + s[1:].",
    rule: "Strings are immutable: s[0] = 'A' raises TypeError!",
    source: "Python_Errors.pdf - Page 3"
  },
  {
    id: "err_4", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "What errors are raised by else if and else x < 0: in Python?",
    code: "if x > 1:\n    pass\nelse if x > 0:\n    pass",
    options: [
      "IndentationError",
      "SyntaxError (Python uses elif, and else takes no condition)",
      "NameError",
      "Logic error only"
    ],
    answer: 1,
    explanation: "في Python مفيش else if (الصح elif)، وكلمة else متاخدش شرط بعدها أبداً (else: فقط). الاتنين بيرفعوا SyntaxError.",
    rule: "Use elif (not else if), and else NEVER takes a condition.",
    source: "Python_Errors.pdf - Page 4"
  },
  {
    id: "err_5", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "What error occurs when passing a float to range()?",
    code: "for i in range(2.5):\n    print(i)",
    options: [
      "Prints 0, 1, 2",
      "ValueError",
      "TypeError: 'float' object cannot be interpreted as an integer",
      "SyntaxError"
    ],
    answer: 2,
    explanation: "دالة range() تقبل أعداداً صحيحة (int) فقط! تمرير float زي 2.5 يرفع TypeError.",
    rule: "range() only accepts integers (int); floats raise TypeError.",
    source: "Python_Errors.pdf - Page 5"
  },
  {
    id: "err_6", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "What error occurs when deleting keys from a dict (or adding to a set) while looping over it?",
    code: 'd = {"a": 1}\nfor k in d:\n    del d[k]',
    options: [
      "KeyError",
      "RuntimeError: dictionary changed size during iteration",
      "TypeError",
      "Empties d without error"
    ],
    answer: 1,
    explanation: "تعديل حجم الـ Dictionary أو الـ Set أثناء الدوران عليه مباشرةً بيرفع RuntimeError! الحل: اعمل نسخة مؤقتة من المفاتيح ولف عليها: for k in list(d):.",
    rule: "Never change the size of a dict or set while iterating over it → loop over list(d) or list(s)!",
    source: "Python_Errors.pdf - Pages 5, 7"
  },
  {
    id: "err_7", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "What error occurs when sorting a list containing mixed int and str elements?",
    code: 'L = [1, "a"]\nL.sort()',
    options: [
      'Prints [1, "a"]',
      "ValueError",
      "TypeError: '<' not supported between instances of 'str' and 'int'",
      "AttributeError"
    ],
    answer: 2,
    explanation: "الترتيب بيقارن العناصر بعلامة <، ومينفعش تقارن str مع int في Python 3 فبيرفع TypeError!",
    rule: "Sorting requires comparable types; mixing int and str in sort() raises TypeError.",
    source: "Python_Errors.pdf - Page 6"
  },
  {
    id: "err_8", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "What error is raised by {1} + {2} and (1, 2) + 3?",
    code: "s = {1} + {2}",
    options: [
      "Returns {1, 2}",
      "TypeError (sets use | instead of +, and tuples can only concatenate with tuples)",
      "ValueError",
      "SyntaxError"
    ],
    answer: 1,
    explanation: "الـ Sets لا تدعم معامل + (لازم تستخدم | للاتحاد)، والـ Tuple لا يُدمج إلا مع Tuple (يعني (1, 2) + (3,))! الاتنين بيرفعوا TypeError.",
    rule: "Sets use | (not +) | Tuples use + (3,) (not + 3).",
    source: "Python_Errors.pdf - Pages 8–9"
  },
  {
    id: "err_9", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "What errors occur in f.write(5) and open('a.txt', 'rw')?",
    code: '# 1:\nf = open("a.txt", "w")\nf.write(5)\n\n# 2:\nopen("a.txt", "rw")',
    options: [
      "1: TypeError (write needs str) | 2: ValueError (use 'r+' instead of 'rw')",
      "1: ValueError | 2: TypeError",
      "Both work without error",
      "1: SyntaxError | 2: FileNotFoundError"
    ],
    answer: 0,
    explanation: "دالة f.write() تقبل String فقط (كتابة 5 ترفع TypeError، والصح str(5)). ووضع 'rw' غير موجود في Python ويرفع ValueError (الصح 'r+' أو 'w+').",
    rule: "f.write() requires str | Read+Write mode is 'r+' or 'w+', NEVER 'rw'!",
    source: "Python_Errors.pdf - Page 10"
  },
  {
    id: "err_10", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "What error occurs when calling f.read() on a closed file, or os.rmdir() on a non-empty folder?",
    code: '# 1: f.close(); f.read()\n# 2: os.rmdir("non_empty_folder")',
    options: [
      "1: ValueError (I/O operation on closed file) | 2: OSError (Directory not empty)",
      "1: FileNotFoundError | 2: TypeError",
      "1: TypeError | 2: ValueError",
      "No error in either case"
    ],
    answer: 0,
    explanation: "القراءة من ملف مغلق بترفع ValueError: I/O operation on closed file. وحذف مجلد غير فارغ بـ os.rmdir() بيرفع OSError: Directory not empty (لازم تحذف الملفات جواه الأول).",
    rule: "Closed file I/O → ValueError | os.rmdir() on non-empty directory → OSError.",
    source: "Python_Errors.pdf - Page 10"
  },
  {
    id: "err_11", lecture: "expected", type: "error", trick: true, repeated: true,
    question: "What error occurs when you pass a Python set to json.dumps()?",
    code: "import json\njson.dumps({1, 2})",
    options: [
      'Returns "[1, 2]"',
      "JSONDecodeError",
      "TypeError: Object of type set is not JSON serializable",
      "ValueError"
    ],
    answer: 2,
    explanation: "صيغة JSON لا تحتوي على نوع Set! تمرير Set لـ json.dumps() بيرفع TypeError. الحل: حوّله لـ list الأول: json.dumps(list({1, 2})).",
    rule: "Sets are NOT JSON serializable → convert to list() before json.dumps().",
    source: "Python_Errors.pdf - Page 11"
  },
  {
    id: "fl_1", lecture: "expected", type: "output", trick: true, repeated: true,
    question: "What is the output of this flowchart search example when x = 9 vs when x = 10?",
    code: 'L = [7, 3, 9, 5]\nfor i in range(len(L)):\n    if L[i] == x:\n        print("Found at", i)\n        break\nelse:\n    print("Not found")',
    options: [
      "x = 9 → Found at 2 (only) | x = 10 → Not found",
      "x = 9 → Found at 2 and Not found | x = 10 → Not found",
      "x = 9 → Found at 3 | x = 10 → Nothing",
      "SyntaxError"
    ],
    answer: 0,
    explanation: "لما x = 9 بيلاقيه عند index 2 ويطبع 'Found at 2' ويعمل break (فبلوك else مش بيتنفذ!). أما لما x = 10 اللوب بيخلص بدون break، فبلوك else بيتنفذ ويطبع 'Not found'!",
    rule: "for ... break ... else is Python's cleanest search pattern: else runs ONLY if not found.",
    source: "Python_Flowcharts.pdf - Page 13"
  },
  {
    id: "fl_2", lecture: "expected", type: "output", trick: false, repeated: true,
    question: 'What is the output of counting vowels in "programming"?',
    code: 'word = "programming"\ncount = 0\nfor ch in word.lower():\n    if ch in "aeiou":\n        count += 1\nprint(count)',
    ltrOptions: true,
    options: [
      "2",
      "3",
      "4",
      "5"
    ],
    answer: 1,
    explanation: 'الحروف المتحركة (a, e, i, o, u) في كلمة "programming" هي: o, a, i → عددهم 3 حروف.',
    rule: 'Check vowels cleanly with: if ch in "aeiou": after converting to .lower().',
    source: "Python_Flowcharts.pdf - Page 11"
  },

  // ==================== REAL PAST FINALS (FALL 2023 & SPRING 2023) ====================
  {
    id: "pf_1", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "Exponentiation associativity trap! What is the value of x after executing x = 2 ** 3 ** 2?",
    code: "x = 2 ** 3 ** 2\nprint(x)",
    ltrOptions: true,
    options: [
      "512",
      "64",
      "576",
      "72"
    ],
    answer: 0,
    explanation: "تريكة فظيعة من فاينل Spring 23! معامل الأس (**) بيُحسب من اليمين للشمال (Right-associative)! يعني 2 ** (3 ** 2) = 2 ** 9 = 512، مش (2 ** 3) ** 2 = 64!",
    rule: "Exponentiation (**) is right-to-left: 2 ** 3 ** 2 = 2 ** (3 ** 2) = 512!",
    source: "Spring 2023 Final — Q22"
  },
  {
    id: "pf_2", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "Compound assignment precedence! What are the outputs of Code 1 and Code 2?",
    code: "# Code 1:\nx = 5\nx *= 2 + 3\nprint(x)\n\n# Code 2:\ny = 5\ny += y + y\nprint(y)",
    ltrOptions: true,
    options: [
      "13 and 10",
      "25 and 15",
      "15 and 15",
      "25 and 10"
    ],
    answer: 1,
    explanation: "تريكة اتكررت في فاينل Spring 23 و Fall 23! في المعاملات المركبة (*= و +=) الطرف اليمين كله بيتحسب الأول كأنه بين أقواس! يعني x = 5 * (2 + 3) = 25، و y = 5 + (5 + 5) = 15!",
    rule: "x *= a + b means x = x * (a + b) — the entire right side is evaluated first!",
    source: "Spring 2023 Final Q25 & Fall 2023 Final Q60"
  },
  {
    id: "pf_3", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "Enclosing scope trap! What is the output of the following nested functions?",
    code: "x = 10\ndef foo():\n    x = 5\n    def bar():\n        print(x)\n    bar()\nfoo()",
    ltrOptions: true,
    options: [
      "5",
      "10",
      "Error",
      "None"
    ],
    answer: 0,
    explanation: "الدالة الداخلية bar() بتدور على x في نطاقها المحلي (مفيش)، فبتطلع للنطاق اللي فوقها مباشرةً (Enclosing scope: foo) فتلاقي x = 5 وتطبع 5 (مش 10)!",
    rule: "Python LEGB scope lookup: Local → Enclosing (outer function) → Global → Built-in.",
    source: "Spring 2023 Final — Q12"
  },
  {
    id: "pf_4", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of calling display(emp='Kelly', salary=9000) with **kwargs?",
    code: 'def display(**kwargs):\n    for i in kwargs:\n        print(i)\n\ndisplay(emp="Kelly", salary=9000)',
    ltrOptions: true,
    options: [
      "TypeError",
      "Kelly\n9000",
      "('emp', 'Kelly')\n('salary', 9000)",
      "emp\nsalary"
    ],
    answer: 3,
    explanation: "**kwargs عبارة عن Dictionary، والدوران المباشر for i in kwargs بيمر على الـ Keys فقط، فيطبع emp ثم salary!",
    rule: "**kwargs is a dict, so iterating directly over it prints the parameter NAMES (keys).",
    source: "Spring 2023 Final — Q30"
  },
  {
    id: "pf_5", lecture: "past_finals", type: "error", trick: true, repeated: true,
    question: "What happens when keyword arguments are passed to a function accepting only *args?",
    code: 'def display_person(*args):\n    for i in args:\n        print(i)\n\ndisplay_person(name="Emma", age="25")',
    options: [
      "TypeError (got an unexpected keyword argument 'name')",
      "Prints Emma then 25",
      "Prints name then age",
      "Prints ('name', 'Emma')"
    ],
    answer: 0,
    explanation: "*args بيستقبل Positional arguments فقط (بدون أسماء). لو بعتله keyword arguments زي name='Emma' بيرفع TypeError! (اللي بيستقبلهم هو **kwargs).",
    rule: "*args accepts positional arguments ONLY; keyword arguments require **kwargs.",
    source: "Spring 2023 Final — Q33"
  },
  {
    id: "pf_6", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "Nested function calls! What is the output of print(f(f(f(5))))?",
    code: "def f(x):\n    return x + x\n\nprint(f(f(f(5))))",
    ltrOptions: true,
    options: [
      "5",
      "10",
      "20",
      "40"
    ],
    answer: 3,
    explanation: "بنحسب من جوه لبره: أولاً f(5) = 5 + 5 = 10، ثانياً f(10) = 10 + 10 = 20، ثالثاً f(20) = 20 + 20 = 40!",
    rule: "Evaluate nested calls from innermost to outermost: f(5)=10 → f(10)=20 → f(20)=40.",
    source: "Fall 2023 Final — Q39"
  },
  {
    id: "pf_7", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: "Which of the following situations is considered Recursion?",
    options: [
      "Function A calls function B, then function B calls function A",
      "Function A calls function B many times",
      "Function A calls function B, then B calls function C",
      "Function A and function B both call function C"
    ],
    answer: 0,
    explanation: "دي اسمها Indirect / Mutual Recursion! لما دالة A تنادي B، و B ترجع تنادي A تاني، فكده A بتنادي نفسها بشكل غير مباشر.",
    rule: "Recursion occurs when a function calls itself directly OR indirectly (A → B → A).",
    source: "Fall 2023 Final — Q17"
  },
  {
    id: "pf_8", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "BRUTAL Infinite Loop Trap from Fall 2023! What is the output?",
    code: "x = 5; f = 1\nwhile x > 0:\n    f *= x; x += 1\nprint(f)",
    options: [
      "1",
      "45",
      "120",
      "Nothing (infinite loop because x increases forever and stays > 0)"
    ],
    answer: 3,
    explanation: "فخ رهيب في فاينل Fall 23 (قارنه بـ Q20)! هنا مكتوب x += 1 مش x -= 1! فـ x بتزيد 5, 6, 7, ... وعمرها ما هتبقى <= 0، فاللوب مش هيقف أبداً ومش هيوصل لـ print(f) فالناتج Nothing!",
    rule: "Always check the update direction (+= vs -=) in a while loop!",
    source: "Fall 2023 Final — Q68"
  },
  {
    id: "pf_9", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of this while loop with step -= 2?",
    code: "x = 15\nwhile x >= 0:\n    if x % 5 == 0:\n        print(x, end=' ')\n    x -= 2",
    ltrOptions: true,
    options: [
      "15 10 5 0",
      "15 13 11 9 7 5 3 1",
      "15 10 5",
      "15 5"
    ],
    answer: 3,
    explanation: "تريكة ذكية! x بتبدأ بـ 15 وتنقص 2 كل مرة: 15, 13, 11, 9, 7, 5, 3, 1 (كلها فردية! مفيش 10 ولا 0!). الأرقام اللي بتقبل القسمة على 5 منهم هما 15 و 5 فقط!",
    rule: "Trace the actual values visited by the step (-= 2 skips 10 and 0!).",
    source: "Spring 2023 Final — Q39"
  },
  {
    id: "pf_10", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of the following while loop?",
    code: "x = 1\nwhile x < 20:\n    x *= 3\n    if x < 10:\n        print(x, end=' ')",
    ltrOptions: true,
    options: [
      "3 9",
      "1 3 9",
      "3",
      "3 6 9"
    ],
    answer: 0,
    explanation: "x=1 → تضرب في 3 تبقى 3 (<10 فيطبع 3). اللفة التانية: 3*3 = 9 (<10 فيطبع 9). اللفة التالتة: 9*3 = 27 (مش <10 فميطبعهوش واللوب يقف). الناتج: 3 9.",
    rule: "Trace x *= 3 BEFORE the if check: 1 → 3 → 9 → 27.",
    source: "Spring 2023 Final — Q36"
  },
  {
    id: "pf_11", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of the following while loop summing even numbers < 10?",
    code: "x = 0; s = 0\nwhile x < 10:\n    s += x; x += 2\nprint(s)",
    ltrOptions: true,
    options: [
      "0",
      "20",
      "25",
      "45"
    ],
    answer: 1,
    explanation: "x بتاخد القيم 0, 2, 4, 6, 8 (لاحظ 10 غير داخلة لأن الشرط x < 10). المجموع = 0 + 2 + 4 + 6 + 8 = 20!",
    rule: "Sum of 0 + 2 + 4 + 6 + 8 = 20 (10 is excluded by < 10).",
    source: "Fall 2023 Final — Q65"
  },
  {
    id: "pf_12", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output when the while condition is False from the very start?",
    code: "x = 0; s = 0\nwhile x > 10:\n    s += x; x += 1\nprint(s)",
    ltrOptions: true,
    options: [
      "0",
      "20",
      "25",
      "45"
    ],
    answer: 0,
    explanation: "الشرط x > 10 (يعني 0 > 10) غلط من أول لحظة، فجسم اللوب مش بيتنفذ ولا مرة وتفضل s = 0!",
    rule: "If a while condition is initially False, the loop executes 0 times.",
    source: "Fall 2023 Final — Q67"
  },
  {
    id: "pf_13", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of the following loop checking ((i + 1) % 2) == 0?",
    code: 'for i in [8, 13, 22, 28, 33, 60]:\n    if ((i + 1) % 2) == 0:\n        print(i, end=" ")',
    ltrOptions: true,
    options: [
      "13 22 28 33 60",
      "8 22 28 60",
      "13 33",
      "8 60"
    ],
    answer: 2,
    explanation: "امتى (i + 1) يكون زوجي؟ لما يكون i نفسه فردي! الأرقام الفردية في القائمة هي 13 و 33 فقط.",
    rule: "(i + 1) % 2 == 0 is True if and only if i is ODD!",
    source: "Fall 2023 Final — Q19"
  },
  {
    id: "pf_14", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: "Repeated TWICE in Fall 2023! For a list x of length 8, x[-3] is equivalent to which positive index?",
    options: [
      "x[4]",
      "x[5]",
      "x[6]",
      "x[7]"
    ],
    answer: 1,
    explanation: "القاعدة السريعة: لأي قائمة طولها n، الفهرس السالب x[-k] يساوي x[n - k]! هنا الطول 8، إذن x[-3] == x[8 - 3] == x[5]! (ولو الطول 6، يبقى x[-3] == x[3]).",
    rule: "Formula: x[-k] == x[len(x) - k]. For length 8: 8 - 3 = 5!",
    source: "Fall 2023 Final — Q13 & Q72"
  },
  {
    id: "pf_15", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of sorted() with key = lambda k: len(k.lower())?",
    code: "names = ['ali', 'Abdelrahman', 'sAfaa', 'Sara']\nnames = sorted(names, key=lambda k: len(k.lower()))\nprint(names)",
    ltrOptions: true,
    options: [
      "['ali', 'Sara', 'sAfaa', 'Abdelrahman']",
      "['Abdelrahman', 'ali', 'sAfaa', 'Sara']",
      "['Abdelrahman', 'Sara', 'ali', 'sAfaa']",
      "['abdelrahman', 'ali', 'safaa', 'sara']"
    ],
    answer: 0,
    explanation: "تريكة خبيثة جداً! key هو len(k.lower()) يعني بيرتب حسب الطول (عدد الحروف) مش أبجدياً! وكمان .lower() جوه الـ key مش بتغير الكلمات الأصلية! الأطوال: ali(3), Sara(4), sAfaa(5), Abdelrahman(11).",
    rule: "key=lambda k: len(...) sorts by LENGTH and never mutates the original strings!",
    source: "Fall 2023 Final — Q40"
  },
  {
    id: "pf_16", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "Does filter() sort the elements? What is the exact output?",
    code: "numbers = [20, 130, 40, 70, 12, 77, 15]\nnumbers = list(filter(lambda value: value > 50, numbers))\nprint(numbers)",
    ltrOptions: true,
    options: [
      "[70, 77, 130]",
      "[20, 40, 12, 15]",
      "[130, 70, 77]",
      "[12, 15, 20, 40, 70, 77, 130]"
    ],
    answer: 2,
    explanation: "دالة filter() بتحافظ على الترتيب الأصلي للعناصر ومش بترتبها! العناصر > 50 بترتيبها في القائمة هي: 130 ثم 70 ثم 77 → [130, 70, 77]!",
    rule: "filter() preserves the original order of items; it does NOT sort them!",
    source: "Fall 2023 Final — Q41"
  },
  {
    id: "pf_17", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "Wrong elif order trap! If the user supplies 55, what does this buggy program print?",
    code: 'percentage = 55\nif percentage < 50: print("Failed")\nelif percentage < 85: print("V. Good")\nelif percentage < 75: print("Good")\nelif percentage < 65: print("Passed")\nelse: print("Excellent")',
    ltrOptions: true,
    options: [
      "Excellent",
      "V. Good",
      "Good",
      "Passed"
    ],
    answer: 1,
    explanation: "بسبب ترتيب الشروط الغلط: 55 < 50 (False)، وبعدها فوراً 55 < 85 (True!) فيطبع 'V. Good' ويخرج من الـ if-elif وميوصلش أبداً لـ < 75 أو < 65!",
    rule: "In an if-elif chain, the FIRST True branch executes and all remaining branches are skipped.",
    source: "Fall 2023 Final — Q63"
  },
  {
    id: "pf_18", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of this scientific notation format string?",
    code: 'print("%0.3e" % (2 / 3))',
    ltrOptions: true,
    options: [
      "0.667",
      "0.667e-00",
      "6.667e-01",
      "0.6666666667"
    ],
    answer: 2,
    explanation: "الـ %0.3e بيطبع الرقم بالصيغة العلمية (Scientific Notation) برقم واحد قبل العلامة و 3 أرقام بعدها: 0.6666... = 6.667 × 10⁻¹ = 6.667e-01!",
    rule: "%0.3e formats a float in scientific notation with 3 decimal places (6.667e-01).",
    source: "Fall 2023 Final — Q26"
  },
  {
    id: "pf_19", lecture: "past_finals", type: "output", trick: false, repeated: true,
    question: "What is the output of the following .format() expression?",
    code: 'print("({2}+{0})/({0}*{1})".format(2, 3, 5))',
    ltrOptions: true,
    options: [
      "(5+2)/(2*3)",
      "(3+2)/(5*3)",
      "(5+3)/(3*2)",
      "(2+5)/(5*3)"
    ],
    answer: 0,
    explanation: "index 0 = 2، index 1 = 3، index 2 = 5. نعوض في القالب: ({2}+{0})/({0}*{1}) تصبح (5+2)/(2*3).",
    rule: "Map {0}→2, {1}→3, {2}→5 directly into the format string.",
    source: "Fall 2023 Final — Q27"
  },
  {
    id: "pf_20", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: 'Which statement correctly prints: Hello "World" (including the double quotes)?',
    ltrOptions: true,
    options: [
      'print("Hello World")',
      'print("Hello \'World\'")',
      'print("Hello "World"")',
      'print(\'Hello "World"\')'
    ],
    answer: 3,
    explanation: 'عشان تطبع علامات تنصيص مزدوجة (" ") جوه نص بدون SyntaxError، حط النص كله بين علامات تنصيص مفردة (\' \'): print(\'Hello "World"\').',
    rule: "Wrap a string in single quotes ' ' to safely print double quotes \" \" inside it.",
    source: "Fall 2023 Final — Q55"
  },
  {
    id: "pf_21", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "Boolean precedence & negative comparisons! What is the output?",
    code: "x = 15; y = 12; z = -17\nprint(x < 15 and y > 13, not (y < x) or z > -20)",
    ltrOptions: true,
    options: [
      "False False",
      "False True",
      "True False",
      "True True"
    ],
    answer: 1,
    explanation: "الأول: (15 < 15) False → مع and النتيجة False. التاني: (12 < 15) True فـ not(True) = False، لكن (-17 > -20) هي True! ومع or النتيجة True! إذن: False True.",
    rule: "Remember on the negative number line: -17 > -20 is True (and -7 > -8 is True)!",
    source: "Fall 2023 Final — Q49 & Q47"
  },
  {
    id: "pf_22", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: "What is the exact difference between json.dump() and json.dumps()?",
    options: [
      "json.dump() writes a Python object as JSON directly to a FILE; json.dumps() returns a JSON STRING",
      "json.dumps() writes to a file; json.dump() returns a string",
      "json.dump() parses JSON; json.dumps() deletes JSON",
      "There is no difference"
    ],
    answer: 0,
    explanation: "سؤال اتكرر في فاينل Spring 23 و Fall 23! الحرف s في dumps و loads معناه String: json.dumps() بترجع String، بينما json.dump(obj, file) بتكتب مباشرة جوه ملف!",
    rule: "dump/load → File | dumps/loads (s = string) → String!",
    source: "Spring 2023 Final Q64, Q67 & Fall 2023 Final Q1, Q18"
  },
  {
    id: "pf_23", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of this reverse-indexing loop?",
    code: "items = ['a', 'b', 'c', 'd']\nresult = []\nfor i in range(len(items) - 1, -1, -1):\n    result.append(items[i])\nprint(result)",
    ltrOptions: true,
    options: [
      "['d', 'c', 'b', 'a']",
      "['a', 'b', 'c', 'd']",
      "['d', 'c', 'b']",
      "['c', 'b', 'a']"
    ],
    answer: 0,
    explanation: "range(3, -1, -1) بتولد الفهارس 3, 2, 1, 0 بالترتيب العكسي، فتضيف 'd', 'c', 'b', 'a' إلى result.",
    rule: "range(len(L) - 1, -1, -1) iterates through all indexes in reverse from last to 0.",
    source: "Spring 2023 Final — Q38"
  },
  {
    id: "pf_24", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of getPercentage(80, 90) below?",
    code: "def getPercentage(degree, max_degree):\n    percentage = int(100 * degree / max_degree)\n    return percentage\n\np = getPercentage(80, 90)\nprint(p)",
    ltrOptions: true,
    options: [
      "88.89",
      "8090",
      "88",
      "88%"
    ],
    answer: 2,
    explanation: "100 * 80 / 90 = 88.888... ثم دالة int(...) بتشيل الكسر تماماً (بدون تقريب!) فبتبقى 88!",
    rule: "int(88.888) truncates the decimal part to 88 (it does NOT round to 89!).",
    source: "Fall 2023 Final — Q28"
  },
  {
    id: "pf_25", lecture: "past_finals", type: "error", trick: true, repeated: true,
    question: "What happens when you call my_set.remove(2, 3) with two arguments?",
    code: "my_set = {1, 2, 3, 4}\nmy_set.remove(2, 3)\nprint(my_set)",
    options: [
      "TypeError (remove() takes exactly one argument, 2 given)",
      "{1, 4}",
      "{1, 2, 3}",
      "{1, 3, 4}"
    ],
    answer: 0,
    explanation: "دالة remove() في الـ Set (أو الـ List) بتاخد عنصر واحد فقط! تمرير عنصرين (2, 3) بيرفع TypeError.",
    rule: "remove() accepts ONLY 1 argument!",
    source: "Spring 2023 Final — Q34"
  },
  {
    id: "pf_26", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "1 GB is exactly equivalent to how many KB?",
    options: [
      "1024 KB",
      "1000 MB",
      "1024 * 1024 KB",
      "1024 TB"
    ],
    answer: 2,
    explanation: "1 GB = 1024 MB، وكل 1 MB = 1024 KB، إذن 1 GB = 1024 * 1024 KB!",
    rule: "1 GB = 1024 MB = 1024 * 1024 KB.",
    source: "Fall 2023 Final — Q5"
  },
  {
    id: "pf_27", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: "To import ONLY the minMax function defined in moremath.py, which statement is correct?",
    ltrOptions: true,
    options: [
      "import minMax from moremath",
      "from moremath import function minMax",
      "from moremath import everything",
      "from moremath import minMax"
    ],
    answer: 3,
    explanation: "الصياغة الصحيحة في Python لاستيراد دالة معينة من ملف/موديول هي: from module_name import func_name.",
    rule: "Correct import syntax: from module import name.",
    source: "Fall 2023 Final — Q37"
  },
  {
    id: "pf_28", lecture: "past_finals", type: "concept", trick: true, repeated: true,
    question: "Which Python expression correctly evaluates the formula y = (3 + 4x) / 5?",
    ltrOptions: true,
    options: [
      "y = 3 + 4 * x / 5",
      "y = (3 + 4x) / 5",
      "y = (3 + 4 * x) / 5",
      "y = 3 + (4 * x / 5)"
    ],
    answer: 2,
    explanation: "في بايثون مينفعش تكتب 4x بدون علامة الضرب * (لازم 4 * x)، ولازم تحط البسط كله بين أقواس (3 + 4 * x) قبل القسمة على 5!",
    rule: "Always write explicit * for multiplication and parentheses around numerators.",
    source: "Fall 2023 Final — Q50"
  },
  {
    id: "pf_29", lecture: "past_finals", type: "output", trick: true, repeated: true,
    question: "What is the output of the following elif chain when x = 7?",
    code: "x = 7\nif x < 10 and x > 8: x = x * 2\nelif x < 10 or x > 8: x = x / 2\nelif x < 10 and x > 5: x = x - 2\nelse: x = x + 3\nprint(x)",
    ltrOptions: true,
    options: [
      "14",
      "3.5",
      "5",
      "10"
    ],
    answer: 1,
    explanation: "الشرط الأول: (7<10 and 7>8) → False. الشرط التاني: (7<10 or 7>8) → True! فيتنفذ x = 7 / 2 = 3.5 ويقف وميدخلش في باقي الـ elif!",
    rule: "With or, one True condition is enough; subsequent elif branches are skipped.",
    source: "Fall 2023 Final — Q44"
  },
  {
    id: "pf_30", lecture: "past_finals", type: "concept", trick: false, repeated: true,
    question: 'Which command removes a folder named "data" in Windows Command Line (CMD)?',
    ltrOptions: true,
    options: [
      "remove data",
      "rmdir data",
      "delete data",
      "rmfolder data"
    ],
    answer: 1,
    explanation: "في سطر أوامر ويندوز (وحتى في os.rmdir ببايثون) الأمر المستخدم لحذف مجلد هو rmdir data!",
    rule: "rmdir removes a directory in both Windows CMD and Python's os.rmdir().",
    source: "Fall 2023 Final — Q32"
  }
];
