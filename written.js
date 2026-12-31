// =========================================================================
// CET111 Written / Essay & Coding Exam Questions (26 Questions)
// Merged directly into QUESTIONS so they appear inline with MCQ!
// =========================================================================

const WRITTEN_QUESTIONS = [
  // ---- REAL FALL 2026 QUIZZES (SAMPLES 1–9) ----
  {
    id: "w_s2", lecture: "samples", type: "written", trick: true, repeated: true,
    marks: "4 Marks",
    source: "Sample 2 — Quiz Model 6 (4 Marks)",
    title: "Stock Inventory Dictionary with while True",
    question: 'Write a Python program using a while True loop that repeatedly asks the user to enter an item name and its quantity in stock. Stop the loop when the user enters "done" as the item name. Store each item and its quantity in a dictionary only if the quantity is greater than 0. At the end, print the dictionary and the total sum of all stored quantities.',
    hint: 'ابدأ بـ stock = {}، وجوه while True اسأل عن item أولاً، ولو item == "done" اعمل break قبل ما تطلب الكمية! وبعدين خزّن فقط لو qty > 0، وفي الآخر احسب المجموع بـ sum(stock.values()).',
    modelAnswer: `stock = {}

while True:
    item = input("Enter item name (or 'done' to stop): ")
    if item == "done":
        break
    qty = int(input("Enter quantity: "))
    if qty > 0:
        stock[item] = qty

print("Stock dictionary:", stock)
print("Total quantity:", sum(stock.values()))`,
    expectedOutput: `Stock dictionary: {'Pen': 10, 'Notebook': 5}
Total quantity: 15`,
    rubric: [
      "Setup (1 mark): إنشاء قاموس فارغ stock = {}",
      "Loop & Stop (1 mark): استخدام while True والتوقف بـ break فور إدخال 'done'",
      "Condition & Store (1 mark): تخزين العنصر في القاموس فقط عندما qty > 0",
      "Calc & Print (1 mark): طباعة القاموس ومجموع الكميات sum(stock.values())"
    ],
    explanation: "أهم تريكتين بينقصوا درجات في السؤال ده: (1) لازم تفحص if item == 'done': break قبل ما تطلب الـ quantity! (2) لجمع القيم استخدم sum(stock.values()) مش sum(stock).",
    rule: "Check break BEFORE reading qty, and sum values with sum(stock.values())."
  },
  {
    id: "w_s3", lecture: "samples", type: "written", trick: true, repeated: true,
    marks: "4 Marks",
    source: "Sample 3 — Quiz Model 10 (4 Marks)",
    title: "Filter Attendance Dictionary (>= 10 Classes)",
    question: 'Given the dictionary attendance = {"Ahmed": 14, "Nour": 9, "Youssef": 12, "Heba": 7, "Karim": 15}, write a Python program using a for loop to create a new dictionary containing only the students who attended 10 or more classes. At the end, print the new dictionary and the total number of eligible students.',
    hint: "اعمل قاموس فاضي eligible = {}، ولف بـ for name, days in attendance.items(): ولو days >= 10 ضيفه للقاموس الجديد، وفي الآخر اطبع القاموس و len(eligible).",
    modelAnswer: `attendance = {"Ahmed": 14, "Nour": 9, "Youssef": 12, "Heba": 7, "Karim": 15}
eligible = {}

for name, days in attendance.items():
    if days >= 10:
        eligible[name] = days

print("Eligible students:", eligible)
print("Total eligible students:", len(eligible))`,
    expectedOutput: `Eligible students: {'Ahmed': 14, 'Youssef': 12, 'Karim': 15}
Total eligible students: 3`,
    rubric: [
      "Setup (1 mark): تعريف القاموس الأصلي وقاموس جديد فارغ eligible = {}",
      "Loop (1 mark): الدوران على القاموس باستخدام attendance.items()",
      "Condition & Store (1 mark): شرط days >= 10 وتخزين eligible[name] = days",
      "Calc & Print (1 mark): طباعة القاموس الجديد وعدد الطلاب len(eligible)"
    ],
    explanation: "انتبه للشرط '10 or more' معناه >= 10 مش > 10! واستخدام .items() بيديك المفتاح والقيمة معاً بسهولة.",
    rule: "Filter a dict with: for k, v in d.items(): if condition: new_d[k] = v."
  },
  {
    id: "w_s1_q2", lecture: "samples", type: "written", trick: true, repeated: true,
    marks: "4 Marks",
    source: "Sample 1 — Quiz 5 Model 7 (Q2)",
    title: "Count & Sum Odd Numbers Until 0",
    question: "Write a Python program using a while (or while True) loop that repeatedly asks the user to enter an integer number until they enter 0. Count how many odd numbers were entered and calculate their sum. After the loop stops, print both the count and the sum of the odd numbers.",
    hint: "عرّف count = 0 و total = 0 قبل اللوب. جوه while True اقرأ الرقم بـ int(input(...))، ولو n == 0 اعمل break، ولو n % 2 != 0 زود count و total.",
    modelAnswer: `count = 0
total = 0

while True:
    n = int(input("Enter an integer (0 to stop): "))
    if n == 0:
        break
    if n % 2 != 0:
        count += 1
        total += n

print("Odd count:", count)
print("Odd sum:", total)`,
    expectedOutput: `Odd count: 2
Odd sum: 8`,
    rubric: [
      "Initialization: تهيئة count = 0 و total = 0 قبل اللوب",
      "Loop & Stop: قراءة الرقم بـ int(input()) والتوقف بـ break عند 0",
      "Condition: التحقق من الفردي بـ n % 2 != 0",
      "Output: طباعة count و total بعد انتهاء اللوب (خارج اللوب!)"
    ],
    explanation: "تأكد إن جملتي print بره اللوب (بدون indentation) عشان يطبعوا النتيجة النهائية مرة واحدة بس بعد ما اللوب يخلص!",
    rule: "Check n == 0: break FIRST, then n % 2 != 0 for odd numbers."
  },
  {
    id: "w_s4_q2", lecture: "samples", type: "written", trick: true, repeated: true,
    marks: "4 Marks",
    source: "Sample 4 — Quiz 5 Model 12 (Q2)",
    title: "Count Adults & Minors with Invalid Age Validation",
    question: 'Write a Python program using a while (or while True) loop that repeatedly asks the user to enter a person\'s age until they enter 0. Count how many people are adults (age >= 18) and how many are minors (age > 0 and age < 18), ignoring any negative age with the message "Invalid age". After the loop ends, print both counts.',
    hint: 'ابدأ بـ adults = 0 و minors = 0. جوه اللوب: افحص age == 0 (break) أولاً، ثم elif age < 0 (اطبع "Invalid age")، ثم elif age >= 18، ثم else للـ minors.',
    modelAnswer: `adults = 0
minors = 0

while True:
    age = int(input("Enter age (0 to stop): "))
    if age == 0:
        break
    elif age < 0:
        print("Invalid age")
    elif age >= 18:
        adults += 1
    else:
        minors += 1

print("Adults:", adults)
print("Minors:", minors)`,
    expectedOutput: `Invalid age
Adults: 2
Minors: 1`,
    rubric: [
      "Initialization: تهيئة adults = 0 و minors = 0",
      "Sentinel Stop: التوقف عند age == 0 بـ break",
      "Validation: رفض السالب بـ elif age < 0 وطباعة 'Invalid age'",
      "Classification & Output: عد >= 18 كـ adults والباقي كـ minors وطباعتهم بعد اللوب"
    ],
    explanation: "أكبر غلطة هنا إن الطالب يحط if age < 18 قبل age < 0، ساعتها الرقم السالب هيتعد مع الـ minors! لازم تفحص 0 ثم السالب الأول.",
    rule: "Always validate sentinel (0) and invalid (< 0) BEFORE valid ranges."
  },
  {
    id: "w_s1_q1", lecture: "samples", type: "written", trick: true, repeated: true,
    marks: "2 Marks",
    source: "Sample 1 — Quiz 5 Model 7 (Q1)",
    title: "Nested Loop Tracing (Checkerboard 1 / 0)",
    question: 'Trace the nested loop below and answer: (a) How many times does the inner loop run in total? (b) How many times is "1" printed? (c) Write the exact output.',
    code: `for r in range(1, 4):
    for c in range(1, 4):
        if (r + c) % 2 == 0:
            print("1", end=" ")
        else:
            print("0", end=" ")
    print()`,
    hint: "range(1, 4) فيها 3 أرقام: 1, 2, 3. اعمل جدول 3×3 لـ (r + c) وشوف إمتى المجموع زوجي (1) وإمتى فردي (0).",
    modelAnswer: `(a) Inner loop runs: 3 * 3 = 9 times in total.
(b) "1" is printed: 5 times.
(c) Exact output:
1 0 1
0 1 0
1 0 1`,
    expectedOutput: `1 0 1 
0 1 0 
1 0 1 `,
    rubric: [
      "a) 0.5 mark: إجمالي مرات الـ inner loop = 9",
      "b) 0.5 mark: عدد مرات طباعة '1' = 5",
      "c) 1.0 mark: كتابة الـ 3 صفوف بالترتيب الصحيح"
    ],
    explanation: "ركز إن كل سطر بيخلص بـ print() فاضية بتنزل سطر جديد، فالناتج 3 صفوف مش سطر واحد!",
    rule: "Inner loop total runs = outer iterations × inner iterations."
  },
  {
    id: "w_s4_q1", lecture: "samples", type: "written", trick: true, repeated: true,
    marks: "2 Marks",
    source: "Sample 4 — Quiz 5 Model 12 (Q1)",
    title: "Nested Loop Tracing (Multiplication >= 4)",
    question: 'Trace the nested loop below and answer: (a) How many times does the outer loop run? (b) How many times is "-" printed? (c) Write the exact output.',
    code: `for r in range(1, 4):
    for c in range(1, 4):
        if r * c >= 4:
            print(r * c, end=" ")
        else:
            print("-", end=" ")
    print()`,
    hint: "انتبه في (a) طالب عدد مرات الـ OUTER loop مش الـ inner! وفي الجدول أي ناتج ضرب >= 4 يتطبع كرقم، وأقل من 4 يتطبع '-'.",
    modelAnswer: `(a) Outer loop runs: 3 times (r = 1, 2, 3).
(b) "-" is printed: 5 times.
(c) Exact output:
- - -
- 4 6
- 6 9`,
    expectedOutput: `- - - 
- 4 6 
- 6 9 `,
    rubric: [
      "a) 0.5 mark: عدد مرات الـ outer loop = 3",
      "b) 0.5 mark: عدد مرات طباعة '-' = 5",
      "c) 1.0 mark: كتابة الـ 3 صفوف بالترتيب الصحيح"
    ],
    explanation: "خد بالك من الفخ: في Sample 1 سأل عن الـ inner loop (9)، لكن في Sample 4 سأل عن الـ outer loop (3)!",
    rule: "Read carefully whether the question asks for outer loop count or inner loop total."
  },
  {
    id: "w_s5_q2", lecture: "samples", type: "written", trick: true, repeated: true,
    marks: "3 Marks",
    source: "Sample 5 & 6 — Quiz 4 Model 12 (Q2)",
    title: "At Most 5 Numbers — Stop on Negative with break",
    question: 'Write a Python program that allows the user to enter at most 5 numbers. If the user enters a negative number, stop the loop immediately using break and print "Negative number detected, stopping.".',
    hint: 'استخدم for i in range(5): واقرأ الرقم بـ float أو int، ولو num < 0 اطبع الرسالة الأول وبعدين break!',
    modelAnswer: `for i in range(5):
    num = float(input("Enter a number: "))
    if num < 0:
        print("Negative number detected, stopping.")
        break`,
    expectedOutput: `Negative number detected, stopping.`,
    rubric: [
      "Loop (1 mark): استخدام for i in range(5) للسماح بـ 5 أرقام كحد أقصى",
      "Condition (1 mark): شرط num < 0",
      "Print & Break (1 mark): طباعة الرسالة ثم break (مش العكس!)"
    ],
    explanation: "تريكة قاتلة: لازم print(...) تكون قبل break! لأن أي كود بعد break في نفس البلوك عمره ما هيتنفذ.",
    rule: "Always print the exit message BEFORE executing break!"
  },
  {
    id: "w_s7_q1", lecture: "samples", type: "written", trick: true, repeated: true,
    marks: "3 Marks",
    source: "Sample 7 — Quiz 4 Model 5 (Q1)",
    title: "Purchase Discount Calculator (> 500 LE)",
    question: "Write a Python program that prompts the user to enter the total purchase amount. If the amount is greater than 500 LE, apply a 10% discount; otherwise, apply a 5% discount. Display the final price to pay.",
    hint: "استخدم float(input(...))، ولو amount > 500 احسب amount * 0.90، وإلا amount * 0.95.",
    modelAnswer: `amount = float(input("Enter total purchase amount (LE): "))

if amount > 500:
    final_price = amount * 0.90
else:
    final_price = amount * 0.95

print("Final price to pay:", final_price)`,
    expectedOutput: `Final price to pay: 540.0`,
    rubric: [
      "Input (1 mark): قراءة المبلغ وتحويله لـ float",
      "Condition (1 mark): if amount > 500 (أكبر من وليس >=) و else",
      "Calculation & Print (1 mark): تطبيق خصم 10% أو 5% وطباعة السعر النهائي"
    ],
    explanation: "ممكن تكتبها final_price = amount * 0.90 أو amount - amount * 0.10، الاتنين صح تماماً!",
    rule: "Greater than 500 means > 500 (not >= 500)."
  },
  {
    id: "w_s5_q1", lecture: "samples", type: "written", trick: false, repeated: true,
    marks: "3 Marks",
    source: "Sample 5 & 6 — Quiz 4 Model 12 (Q1)",
    title: "Potential Leap Year Checker",
    question: 'Write a Python program that asks the user to enter a year. If the year is divisible by 4, print "Potential Leap Year"; otherwise, print "Standard Year".',
    hint: "قابلية القسمة على 4 معناها year % 4 == 0.",
    modelAnswer: `year = int(input("Enter a year: "))

if year % 4 == 0:
    print("Potential Leap Year")
else:
    print("Standard Year")`,
    expectedOutput: `Potential Leap Year`,
    rubric: [
      "Input (1 mark): year = int(input(...))",
      "Condition (1 mark): if year % 4 == 0:",
      "Output (1 mark): طباعة الرسالتين بنفس الصياغة المطلوبة"
    ],
    explanation: "تأكد إنك حوّلت المدخل بـ int() قبل استخدام باقي القسمة %.",
    rule: "Divisibility by 4 is checked via year % 4 == 0."
  },
  {
    id: "w_s7_q2", lecture: "samples", type: "written", trick: false, repeated: true,
    marks: "3 Marks",
    source: "Sample 7 — Quiz 4 Model 5 (Q2)",
    title: "For Loop 1 to 10 — Stop at 7",
    question: "Write a Python program that uses a for loop to print numbers from 1 to 10. If the number reaches 7, terminate (stop) the loop immediately using a break statement.",
    hint: "استخدم for i in range(1, 11): وضع if i == 7: break قبل print(i).",
    modelAnswer: `for i in range(1, 11):
    if i == 7:
        break
    print(i)`,
    expectedOutput: `1
2
3
4
5
6`,
    rubric: [
      "Range (1 mark): range(1, 11) (تبدأ من 1 وتنتهي بـ 10)",
      "Break condition (1 mark): if i == 7: break",
      "Print (1 mark): print(i)"
    ],
    explanation: "range(1, 10) غلطة شائعة لأنها بتقف عند 9 مش 10! الصح range(1, 11).",
    rule: "range(1, 11) generates 1..10 inclusive."
  },
  {
    id: "w_s8_q1", lecture: "samples", type: "written", trick: false, repeated: true,
    marks: "2 Marks",
    source: "Sample 8 — Quiz 2 Model 5 (Q1)",
    title: "Sum, Product, and Power of 3",
    question: "Write a Python program that reads two numbers from the user and prints their sum, product, and the first number raised to power 3.",
    hint: "اقرأ رقمين بـ float(input()) واستخدم + و * و ** 3.",
    modelAnswer: `a = float(input("Enter first number: "))
b = float(input("Enter second number: "))

print("Sum:", a + b)
print("Product:", a * b)
print("First number cubed:", a ** 3)`,
    expectedOutput: `Sum: 7.0
Product: 10.0
First number cubed: 8.0`,
    rubric: [
      "Input (0.5 mark): قراءة رقمين وتحويلهم لـ float أو int",
      "Operations (1.5 marks): الجمع a+b، الضرب a*b، والأس a**3"
    ],
    explanation: "في بايثون الأس هو ** مش ^ (لأن ^ في بايثون bitwise XOR مش أس!).",
    rule: "Use ** for exponentiation in Python (never ^)."
  },
  {
    id: "w_s9_q1", lecture: "samples", type: "written", trick: true, repeated: true,
    marks: "2 Marks",
    source: "Sample 9 — Quiz 2 Model 1 (Q1)",
    title: "Average of Three Integers",
    question: "Write a Python program that reads three integers from the user and prints their average.",
    hint: "لازم تحط أقواس حول الجمع قبل القسمة على 3: (a + b + c) / 3.",
    modelAnswer: `a = int(input("Enter first integer: "))
b = int(input("Enter second integer: "))
c = int(input("Enter third integer: "))

average = (a + b + c) / 3
print("Average:", average)`,
    expectedOutput: `Average: 75.0`,
    rubric: [
      "Input (1 mark): قراءة 3 أعداد صحيحة باستخدام int(input())",
      "Formula & Print (1 mark): (a + b + c) / 3 مع الأقواس وطباعة الناتج"
    ],
    explanation: "بدون الأقواس a + b + c / 3 هتعمل خطأ منطقي (Logical Error) لأن القسمة هتتعمل على c بس!",
    rule: "Always wrap the sum in parentheses before dividing: (a + b + c) / 3."
  },

  // ---- REVISION.PDF OFFICIAL MODEL QUESTIONS (Q1–Q4) ----
  {
    id: "w_rev_q1", lecture: "rev", type: "written", trick: true, repeated: true,
    marks: "Revision Q1",
    source: "Revision.pdf — Slides 9–11",
    title: "Library Book Titles List Operations",
    question: 'Given books = ["Algorithms", "Databases", "Networking", "Security", "Python"], write a Python program to: (1) Add "Machine Learning" to the end. (2) Insert "Operating Systems" at the third position (index 2). (3) Change "Networking" to "Cloud Computing". (4) Remove "Python". (5) Display the updated list and total number of books. (6) Sort in ascending alphabetical order and display.',
    hint: 'انتبه للخطوة 3: بعد ما عملت insert عند index 2، كلمة "Networking" اتزاحت لـ index 3! الأأمن تستخدم books[books.index("Networking")] = "Cloud Computing".',
    modelAnswer: `books = ["Algorithms", "Databases", "Networking", "Security", "Python"]

books.append("Machine Learning")
books.insert(2, "Operating Systems")
books[books.index("Networking")] = "Cloud Computing"
books.remove("Python")

print("Updated books:", books)
print("Total number of books:", len(books))

books.sort()
print("Sorted books:", books)`,
    expectedOutput: `Updated books: ['Algorithms', 'Databases', 'Operating Systems', 'Cloud Computing', 'Security', 'Machine Learning']
Total number of books: 6
Sorted books: ['Algorithms', 'Cloud Computing', 'Databases', 'Machine Learning', 'Operating Systems', 'Security']`,
    rubric: [
      "append() لإضافة عنصر في الآخر",
      "insert(2, ...) للإدراج عند الموضع الثالث (index 2)",
      "تعديل 'Networking' بالـ index الجديد (3) أو books.index('Networking')",
      "remove('Python') + len(books) + books.sort()"
    ],
    explanation: "أهم تريكة في السؤال ده إن بعد insert(2, ...) كل العناصر من index 2 اتزاحت يمين، فلو كتبت books[2] = 'Cloud Computing' هتغلط وتمسح 'Operating Systems'!",
    rule: "Use L[L.index(old)] = new after insert() so shifted indexes never break your code."
  },
  {
    id: "w_rev_q2", lecture: "rev", type: "written", trick: true, repeated: true,
    marks: "Revision Q2",
    source: "Revision.pdf — Slides 12–14",
    title: "Student Names List (Descending Sort)",
    question: 'Given students = ["Ahmed", "Mona", "Omar", "Sara", "Ali"], write a Python program to: (1) Add "Nour" to the end. (2) Insert "Hana" at the second position (index 1). (3) Change "Omar" to "Youssef". (4) Remove "Ali". (5) Display the final list and total number of students. (6) Sort in descending alphabetical order and display.',
    hint: "الترتيب التنازلي بيتعمل بـ students.sort(reverse=True)، والموضع الثاني هو index 1!",
    modelAnswer: `students = ["Ahmed", "Mona", "Omar", "Sara", "Ali"]

students.append("Nour")
students.insert(1, "Hana")
students[students.index("Omar")] = "Youssef"
students.remove("Ali")

print("Final students list:", students)
print("Total number of students:", len(students))

students.sort(reverse=True)
print("Sorted students (descending):", students)`,
    expectedOutput: `Final students list: ['Ahmed', 'Hana', 'Mona', 'Youssef', 'Sara', 'Nour']
Total number of students: 6
Sorted students (descending): ['Youssef', 'Sara', 'Nour', 'Mona', 'Hana', 'Ahmed']`,
    rubric: [
      "append('Nour') و insert(1, 'Hana')",
      "استبدال 'Omar' بـ 'Youssef' (بعد الإزاحة بقى عند index 3)",
      "remove('Ali') و len(students)",
      "sort(reverse=True) للترتيب التنازلي"
    ],
    explanation: "ركز: 'second position' معناها index 1 (مش 2!) لأن الترقيم في بايثون بيبدأ من 0.",
    rule: "Position k in 1-based English corresponds to index k - 1 in Python."
  },
  {
    id: "w_rev_q3", lecture: "rev", type: "written", trick: false, repeated: true,
    marks: "Revision Q3",
    source: "Revision.pdf — Slides 15–17",
    title: "Store Inventory Dictionary Management",
    question: 'Given inventory = {"Laptop": 12, "Mouse": 45, "Keyboard": 30}, write a Python program to: (1) Add "Monitor" with quantity 18. (2) Update "Keyboard" quantity to 25. (3) Remove "Laptop". (4) Check whether "Mouse" exists in the dictionary and display an appropriate message including its quantity if found.',
    hint: 'للإضافة والتعديل استخدم inventory[key] = value، للحذف del inventory["Laptop"] أو pop()، وللفحص if "Mouse" in inventory:',
    modelAnswer: `inventory = {"Laptop": 12, "Mouse": 45, "Keyboard": 30}

inventory["Monitor"] = 18
inventory["Keyboard"] = 25
del inventory["Laptop"]

if "Mouse" in inventory:
    print(f"Mouse is in stock. Quantity: {inventory['Mouse']}")
else:
    print("Mouse is not found in the inventory.")`,
    expectedOutput: `Mouse is in stock. Quantity: 45`,
    rubric: [
      "إضافة مفتاح جديد inventory['Monitor'] = 18",
      "تحديث مفتاح موجود inventory['Keyboard'] = 25",
      "حذف مفتاح بـ del أو pop()",
      "التحقق بـ if 'Mouse' in inventory: وطباعة الكمية"
    ],
    explanation: "لاحظ إن نفس الصياغة d[key] = val بتعمل إضافة لو المفتاح جديد وبتعمل تحديث لو المفتاح موجود بالفعل!",
    rule: "d[k] = v adds or updates; del d[k] or d.pop(k) removes; k in d checks keys."
  },
  {
    id: "w_rev_q4", lecture: "rev", type: "written", trick: false, repeated: true,
    marks: "Revision Q4",
    source: "Revision.pdf — Slides 18–20",
    title: "Students' Grades Dictionary Management",
    question: 'Given grades = {"Ahmed": 85, "Mona": 90, "Omar": 78}, write a Python program to: (1) Add a new student "Sara" with grade 95. (2) Update "Omar"\'s grade to 88. (3) Remove "Ahmed". (4) Check whether "Mona" exists in the dictionary and display an appropriate message.',
    hint: 'بنفس نمط Q3 تماماً: إضافة، تعديل، حذف بـ del أو pop، ثم التحقق بـ in.',
    modelAnswer: `grades = {"Ahmed": 85, "Mona": 90, "Omar": 78}

grades["Sara"] = 95
grades["Omar"] = 88
del grades["Ahmed"]

if "Mona" in grades:
    print(f"Mona exists in the dictionary with a grade of {grades['Mona']}.")
else:
    print("Mona does not exist in the dictionary.")`,
    expectedOutput: `Mona exists in the dictionary with a grade of 90.`,
    rubric: [
      "grades['Sara'] = 95",
      "grades['Omar'] = 88",
      "del grades['Ahmed'] أو grades.pop('Ahmed')",
      "if 'Mona' in grades: وطباعة الدرجة"
    ],
    explanation: "أسئلة Dictionary CRUD دي من أضمن الأسئلة المقالية في الفاينل — سهلة ومضمونة لو حفظت الأربع عمليات الأساسية!",
    rule: "Dictionary CRUD: Add/Update with d[k]=v, Remove with del/pop, Check with in."
  },

  // ---- EXTRA HIGH-YIELD WRITTEN QUESTIONS FROM LECTURES 4–10 & LAB 05 (10 MORE = 26 TOTAL!) ----
  {
    id: "w_lab5_grade", lecture: "lec4", type: "written", trick: false, repeated: true,
    marks: "Lab 05 — C.2",
    source: "Lab 05 — Slides 27–28 & Lecture 4 — Slide 22",
    title: "Student Grade Calculator (Formatted to 2 Decimal Places)",
    question: "Write a Python program that reads three subject marks (Math, Physics, English) as floats, calculates their total and average, and prints both results formatted to 2 decimal places.",
    hint: "اقرأ الدرجات بـ float(input())، ونسّق الناتج بـ {:.2f}.format(...) أو f'{average:.2f}'.",
    modelAnswer: `math = float(input("Math: "))
physics = float(input("Physics: "))
english = float(input("English: "))

total = math + physics + english
average = total / 3

print(f"Total: {total:.2f}")
print(f"Average: {average:.2f}")`,
    expectedOutput: `Total: 245.00
Average: 81.67`,
    rubric: [
      "قراءة 3 درجات بـ float(input())",
      "حساب total و average = total / 3",
      "تنسيق الناتج لرقمين عشريين باستخدام :.2f"
    ],
    explanation: ":.2f بيقرّب 81.666... لـ 81.67 وبيطبع 245 كـ 245.00 (رقمين بعد العلامة دائماً).",
    rule: "Use {:.2f} or f'{val:.2f}' to format floats to exactly 2 decimal places."
  },
  {
    id: "w_lab5_str", lecture: "lec4", type: "written", trick: true, repeated: true,
    marks: "Lab 05 — C.3",
    source: "Lab 05 — Slides 29–30",
    title: "String Processing & Membership Check",
    question: 'Write a Python program that reads a sentence from the user, then prints: its length, uppercase version, lowercase version, the first 5 characters, and whether "Python" is found in the sentence.',
    hint: 'استخدم len(s), s.upper(), s.lower(), s[:5]، وشرط if "Python" in s:',
    modelAnswer: `sentence = input("Enter a sentence: ")

print("Length:", len(sentence))
print("Uppercase:", sentence.upper())
print("Lowercase:", sentence.lower())
print("First five:", sentence[:5])

if "Python" in sentence:
    print("Python found")
else:
    print("Python not found")`,
    expectedOutput: `Length: 14
Uppercase: PYTHON IS EASY
Lowercase: python is easy
First five: Pytho
Python found`,
    rubric: [
      "len(sentence) و upper() و lower()",
      "sentence[:5] لأول 5 حروف",
      'if "Python" in sentence: مع الانتباه إن البحث Case-sensitive'
    ],
    explanation: "انتبه: أول 5 حروف هي sentence[:5] (الفهارس 0, 1, 2, 3, 4)، والبحث بـ in حساس لحالة الحروف.",
    rule: "First 5 characters = s[:5]; membership test 'Python' in s is case-sensitive."
  },
  {
    id: "w_lec5_grade", lecture: "lec5", type: "written", trick: true, repeated: true,
    marks: "Lecture 5 Ex",
    source: "Lecture 5 — Slide 39",
    title: "Student Letter Grade Classifier (if / elif / else)",
    question: "Write a Python program that reads a student's name and percentage mark, then prints their grade: Above 90% → A, 80% to 90% → B, 70% to 80% → C, 60% to 70% → D, Below 60% → E.",
    hint: "استخدم سلسلة if / elif / else بالترتيب من الأعلى للأقل (> 90 ثم >= 80 ثم >= 70 ثم >= 60 ثم else).",
    modelAnswer: `name = input("Enter student name: ")
pct = float(input("Enter percentage: "))

if pct > 90:
    grade = "A"
elif pct >= 80:
    grade = "B"
elif pct >= 70:
    grade = "C"
elif pct >= 60:
    grade = "D"
else:
    grade = "E"

print(f"{name}: Grade {grade}")`,
    expectedOutput: `Ali: Grade B`,
    rubric: [
      "قراءة الاسم والنسبة المئوية كـ float",
      "سلسلة if / elif / else مرتبة تنازلياً",
      "طباعة اسم الطالب والتقدير"
    ],
    explanation: "الترتيب التنازلي مع elif بيضمن إن كل درجة تدخل في فئة واحدة بس (لو استخدمت if منفصلة بدل elif هيتطبع أكتر من تقدير!).",
    rule: "Use mutually exclusive if / elif / else chains for grade ranges."
  },
  {
    id: "w_lec5_largest", lecture: "lec5", type: "written", trick: true, repeated: false,
    marks: "Lecture 2 Lab 6",
    source: "Lecture 2 — Slide 57",
    title: "Find the Largest of Three Numbers (Handling Ties)",
    question: "Write a Python program that reads three numbers from the user and prints the largest one. Make sure your code handles ties correctly (e.g., 7, 7, 3).",
    hint: "استخدم >= بدل > في المقارنات (مثلاً if a >= b and a >= c) عشان لو فيه رقمين متساويين (7, 7, 3) يطبع 7 صح!",
    modelAnswer: `a = float(input("Enter first number: "))
b = float(input("Enter second number: "))
c = float(input("Enter third number: "))

if a >= b and a >= c:
    largest = a
elif b >= a and b >= c:
    largest = b
else:
    largest = c

print("Largest:", largest)`,
    expectedOutput: `Largest: 7.0`,
    rubric: [
      "قراءة 3 أرقام",
      "استخدام >= مع and للتعامل مع حالة التساوي (Ties)",
      "طباعة الرقم الأكبر"
    ],
    explanation: "لو استخدمت > بدل >= وجربت (7, 7, 3)، أول شرطين هيبقوا False وهيخش في else ويطبع 3 بالغلط!",
    rule: "Always use >= when comparing for maximum so ties like (7, 7, 3) work correctly."
  },
  {
    id: "w_lec6_even", lecture: "lec6", type: "written", trick: false, repeated: true,
    marks: "Lecture 6 Ex",
    source: "Lecture 6 — Slide 15",
    title: "Sum of Even Numbers from 0 to 100",
    question: "Write a Python program using a loop to calculate and print the sum of all even numbers between 0 and 100 (inclusive).",
    hint: "ممكن تستخدم for i in range(0, 101, 2): وتجمع total += i (لاحظ 101 عشان 100 تكون داخلة!).",
    modelAnswer: `total = 0
for i in range(0, 101, 2):
    total += i

print("Sum of even numbers (0 to 100):", total)`,
    expectedOutput: `Sum of even numbers (0 to 100): 2550`,
    rubric: [
      "تهيئة total = 0",
      "range(0, 101, 2) لتشمل 100 بخطوة 2",
      "تراكم المجموع total += i وطباعته خارج اللوب"
    ],
    explanation: "تقدر برضه تحلها بـ while i <= 100: total += i; i += 2، والاتنين بيطلعوا 2550.",
    rule: "To include 100 in range(), the stop value must be 101."
  },
  {
    id: "w_lec6_fact", lecture: "lec6", type: "written", trick: true, repeated: true,
    marks: "Lecture 6 Ex",
    source: "Lecture 6 — Slides 31–33",
    title: "Factorial of N & Count Digits of an Integer",
    question: "Write a Python program that reads a positive integer n, calculates its factorial (n!), and also counts how many digits are in n using a for loop.",
    hint: "للمضروب ابدأ fact = 1 ولف على range(1, n + 1). ولعدّ الخانات حوّل n لنص str(n) الأول عشان تقدر تلف عليه بـ for!",
    modelAnswer: `n = int(input("Enter a positive integer: "))

# 1. Factorial
fact = 1
for i in range(1, n + 1):
    fact *= i

# 2. Count digits
digits = 0
for ch in str(n):
    digits += 1

print("Factorial:", fact)
print("Number of digits:", digits)`,
    expectedOutput: `Factorial: 120
Number of digits: 1`,
    rubric: [
      "fact = 1 (مش 0!) و range(1, n + 1)",
      "تحويل n إلى str(n) قبل الـ for loop لعد الخانات",
      "طباعة النتيجتين"
    ],
    explanation: "تريكتين مهمين: (1) المضروب يبدأ بـ 1 مش 0 وإلا الناتج دايماً 0! (2) مينفعش تعمل for ch in n على int مباشرة → لازم str(n).",
    rule: "Factorial starts at 1; convert int to str(n) before iterating over digits."
  },
  {
    id: "w_lec7_remove", lecture: "lec7", type: "written", trick: true, repeated: true,
    marks: "Lecture 7 Ex",
    source: "Lecture 7 — Slides 20, 32",
    title: "Remove All Occurrences + List Comprehension",
    question: 'Write a Python program that: (1) Removes ALL occurrences of "banana" from fruits = ["apple", "banana", "cherry", "banana", "kiwi"]. (2) Uses list comprehension to create a list of squares of all even numbers greater than 2 in range(1, 11).',
    hint: 'لحذف كل التكرارات استخدم while "banana" in fruits: fruits.remove("banana"). وللـ comprehension: [x**2 for x in range(1, 11) if x % 2 == 0 and x > 2].',
    modelAnswer: `fruits = ["apple", "banana", "cherry", "banana", "kiwi"]

# 1. Remove ALL occurrences of "banana"
while "banana" in fruits:
    fruits.remove("banana")
print("Fruits:", fruits)

# 2. List comprehension for squares of even numbers > 2
squares = [x**2 for x in range(1, 11) if x % 2 == 0 and x > 2]
print("Squares:", squares)`,
    expectedOutput: `Fruits: ['apple', 'cherry', 'kiwi']
Squares: [16, 36, 64, 100]`,
    rubric: [
      "استخدام while 'banana' in fruits: fruits.remove('banana') لأن remove() واحدة تحذف أول ظهور فقط",
      "List comprehension صحيحة تعيد [16, 36, 64, 100]"
    ],
    explanation: "استدعاء fruits.remove('banana') مرة واحدة بس هيحذف أول 'banana' ويسيب التانية! عشان كده بنحطها جوه while.",
    rule: "L.remove(x) deletes only the first match; wrap in while x in L: to delete all."
  },
  {
    id: "w_lec8_freq", lecture: "lec8", type: "written", trick: true, repeated: true,
    marks: "Lecture 8 Ex",
    source: "Lecture 8 — Slide 10",
    title: "Word Frequency Counter Using dict.get()",
    question: "Given words = ['a', 'b', 'a', 'c', 'b', 'a'], write a Python program using a dictionary and the get() method to count the frequency of each word and print the resulting dictionary.",
    hint: "استخدم النمط القياسي: count[w] = count.get(w, 0) + 1 جوه for w in words:.",
    modelAnswer: `words = ['a', 'b', 'a', 'c', 'b', 'a']
count = {}

for w in words:
    count[w] = count.get(w, 0) + 1

print(count)`,
    expectedOutput: `{'a': 3, 'b': 2, 'c': 1}`,
    rubric: [
      "إنشاء قاموس فارغ count = {}",
      "استخدام count.get(w, 0) + 1 لتجنب KeyError",
      "طباعة القاموس النهائي"
    ],
    explanation: "استخدام count[w] += 1 مباشرة بدون get() هيرفع KeyError في أول ظهور للحرف لأنه لسه مش موجود في القاموس!",
    rule: "count[w] = count.get(w, 0) + 1 safely initializes and increments counts."
  },
  {
    id: "w_lec9_tupset", lecture: "lec9", type: "written", trick: true, repeated: true,
    marks: "Lecture 9 Ex",
    source: "Lecture 9 — Slides 11, 36, 45",
    title: "Modify a Tuple & Compute Set Operations",
    question: 'Write a Python program that: (1) Changes "banana" to "kiwi" in t = ("apple", "banana", "cherry") using the list workaround. (2) Given A = {1, 2, 3} and B = {3, 4, 5}, prints their union, intersection, difference (A - B), and symmetric difference.',
    hint: "حوّل t لـ list وعدّل [1] ورجّعها tuple. وللمجموعات استخدم | و & و - و ^.",
    modelAnswer: `# 1. Modify tuple via list workaround
t = ("apple", "banana", "cherry")
temp = list(t)
temp[1] = "kiwi"
t = tuple(temp)
print("Updated tuple:", t)

# 2. Set operations
A = {1, 2, 3}
B = {3, 4, 5}
print("Union:", A | B)
print("Intersection:", A & B)
print("Difference:", A - B)
print("Symmetric Difference:", A ^ B)`,
    expectedOutput: `Updated tuple: ('apple', 'kiwi', 'cherry')
Union: {1, 2, 3, 4, 5}
Intersection: {3}
Difference: {1, 2}
Symmetric Difference: {1, 2, 4, 5}`,
    rubric: [
      "تحويل الـ tuple لـ list وتعديله وإرجاعه tuple",
      "استخدام | و & و - و ^ (أو الدوال المقابلة) بشكل صحيح"
    ],
    explanation: "لو كتبت t[1] = 'kiwi' مباشرة هترفع TypeError لأن الـ Tuple غير قابل للتعديل (Immutable).",
    rule: "Tuple edit = list(t) → edit → tuple(temp); Set ops = |, &, -, ^."
  },
  {
    id: "w_lec10_filejson", lecture: "lec10", type: "written", trick: true, repeated: true,
    marks: "Lecture 10 Ex",
    source: "Lecture 10 — Slides 15, 17, 29–30",
    title: "Read Lines from File & Parse/Dump JSON Safely",
    question: 'Write a Python program that: (1) Uses with open("names.txt", "r") to read all lines and print each line stripped of newlines. (2) Parses the JSON string s = \'{"name": "Sara", "age": 25}\' into a Python dict, adds "city": "Cairo", and converts it back to an indented JSON string.',
    hint: "استخدم with open('names.txt', 'r') as f: و line.strip(). ولـ JSON اعمل import json واستخدم json.loads(s) ثم json.dumps(obj, indent=4).",
    modelAnswer: `import json

# 1. Read lines safely with context manager
with open("names.txt", "r") as f:
    for line in f:
        print(line.strip())

# 2. Parse and dump JSON
s = '{"name": "Sara", "age": 25}'
obj = json.loads(s)
obj["city"] = "Cairo"
out_json = json.dumps(obj, indent=4)
print(out_json)`,
    expectedOutput: `{
    "name": "Sara",
    "age": 25,
    "city": "Cairo"
}`,
    rubric: [
      "استخدام with open(...) as f: لإغلاق الملف تلقائياً و strip() لإزالة \\n",
      "استخدام json.loads() لتحويل النص لقاموس و json.dumps(..., indent=4) لتحويله لنص JSON"
    ],
    explanation: "تذكر: في نص الـ JSON لازم Double Quotes (\" \") للمفاتيح والنصوص، و with open بتقفل الملف أوتوماتيك بدون f.close().",
    rule: "Use with open() + strip() for text files; json.loads() parses string, json.dumps() serializes."
  },

  // ---- EXPECTED FINAL: FUNCTIONS, LAMBDA & FLOWCHARTS (8 NEW WRITTEN QUESTIONS = 34 TOTAL!) ----
  {
    id: "w_fn_rec_fact", lecture: "expected", type: "written", trick: true, repeated: true,
    marks: "Expected Final",
    source: "Python_Functions_Lambda.pdf — Page 10",
    title: "Recursive Factorial Function fact(n)",
    question: "Write a recursive Python function fact(n) that calls itself to return n! (with a proper base/stop case), then print fact(4).",
    hint: "اعمل base case: if n <= 1: return 1، وإلا return n * fact(n - 1).",
    modelAnswer: `def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)

print(fact(4))`,
    expectedOutput: `24`,
    rubric: [
      "تعريف الدالة def fact(n):",
      "شرط التوقف (Base case): if n <= 1: return 1",
      "الاستدعاء الذاتي: return n * fact(n - 1)",
      "استدعاء الدالة وطباعة الناتج"
    ],
    explanation: "بدون شرط التوقف if n <= 1: return 1 الدالة هترفع RecursionError!",
    rule: "Recursive factorial: base case n <= 1 returns 1; recursive step returns n * fact(n - 1)."
  },
  {
    id: "w_fn_fib", lecture: "expected", type: "written", trick: true, repeated: true,
    marks: "Expected Final",
    source: "Python_Functions_Lambda.pdf — Page 11 & Flowcharts — Page 8",
    title: "Fibonacci Sequence Function fib(n)",
    question: "Write a Python function fib(n) that returns a list containing the first n Fibonacci numbers (starting from 0, 1), then print fib(6).",
    hint: "ابدأ بـ L = [] و a, b = 0, 1، ولف n مرة (أو while len(L) < n): ضيف a للقائمة وبعدين a, b = b, a + b، وفي الآخر return L.",
    modelAnswer: `def fib(n):
    L = []
    a, b = 0, 1
    while len(L) < n:
        L.append(a)
        a, b = b, a + b
    return L

print(fib(6))`,
    expectedOutput: `[0, 1, 1, 2, 3, 5]`,
    rubric: [
      "تعريف def fib(n): وتهيئة a, b = 0, 1 وقائمة فارغة",
      "الحلقة وإضافة a للقائمة بـ append()",
      "التحديث المتزامن a, b = b, a + b",
      "إرجاع القائمة بـ return L وطباعة fib(6)"
    ],
    explanation: "التحديث المتزامن a, b = b, a + b بيخليك متحتاجش متغير مؤقت temp!",
    rule: "Fibonacci update pattern: a, b = b, a + b."
  },
  {
    id: "w_fn_prime", lecture: "expected", type: "written", trick: true, repeated: true,
    marks: "Expected Final",
    source: "Python_Functions_Lambda.pdf — Page 12",
    title: "Prime Number Checker Function prime(n)",
    question: "Write a Python function prime(n) that returns True if n is a prime number and False otherwise (remember numbers < 2 are not prime), then print prime(9).",
    hint: "لو n < 2 رجّع False. وبعدين لف for i in range(2, n): لو n % i == 0 رجّع False. وبعد انتهاء اللوب رجّع True!",
    modelAnswer: `def prime(n):
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True

print(prime(9))`,
    expectedOutput: `False`,
    rubric: [
      "فحص n < 2 وإرجاع False",
      "حلقة من 2 إلى n-1 (أو جذر n) وفحص n % i == 0 → return False",
      "return True بعد انتهاء الحلقة بالكامل (خارج اللوب!)"
    ],
    explanation: "أشهر غلطة: وضع return True جوه اللوب في else! ده هيخلي 9 ترجع True لأنها متقبلش على 2! لازم return True تكون بره اللوب بعد ما تختبر كل القواسم.",
    rule: "Put return True OUTSIDE the loop after checking all divisors!"
  },
  {
    id: "w_fn_lambda_ops", lecture: "expected", type: "written", trick: true, repeated: true,
    marks: "Expected Final",
    source: "Python_Functions_Lambda.pdf — Pages 15–17",
    title: "Lambda with filter, map, and sorted",
    question: 'Write Python code using lambda to: (1) Filter even numbers from n = [1, 2, 3, 4, 5, 6]. (2) Square every number in [1, 2, 3] using map. (3) Sort s = [("Ali", 70), ("Sara", 95), ("Omar", 82)] by grade from highest to lowest.',
    hint: "استخدم list(filter(lambda x: x % 2 == 0, n)) و list(map(lambda x: x**2, ...)) و sorted(s, key=lambda x: x[1], reverse=True).",
    modelAnswer: `n = [1, 2, 3, 4, 5, 6]
evens = list(filter(lambda x: x % 2 == 0, n))
print(evens)

squares = list(map(lambda x: x ** 2, [1, 2, 3]))
print(squares)

s = [("Ali", 70), ("Sara", 95), ("Omar", 82)]
s_sorted = sorted(s, key=lambda x: x[1], reverse=True)
print(s_sorted)`,
    expectedOutput: `[2, 4, 6]
[1, 4, 9]
[('Sara', 95), ('Omar', 82), ('Ali', 70)]`,
    rubric: [
      "list(filter(lambda x: x % 2 == 0, ...))",
      "list(map(lambda x: x ** 2, ...))",
      "sorted(s, key=lambda x: x[1], reverse=True)"
    ],
    explanation: "متنساش تحط list(...) حول filter و map عشان تطبع العناصر نفسها مش عنوان الكائن!",
    rule: "Wrap map() and filter() in list(); sort tuples by 2nd item with key=lambda x: x[1]."
  },
  {
    id: "w_fl_triangle", lecture: "expected", type: "written", trick: true, repeated: true,
    marks: "Flowcharts Ex 9",
    source: "Python_Flowcharts.pdf — Page 10",
    title: "Nested Loop: Star Triangle Pattern",
    question: "Write a Python program that reads an integer n (number of rows) and prints a right triangle of stars where row i has i stars (using a nested loop or string repetition).",
    hint: 'في الـ nested loop: for i in range(1, n + 1): for j in range(1, i + 1): print("*", end="") ثم print(). (أو اختصاراً print("*" * i)!)',
    modelAnswer: `n = int(input("Rows: "))

for i in range(1, n + 1):
    for j in range(1, i + 1):
        print("*", end="")
    print()`,
    expectedOutput: `*
**
***
****`,
    rubric: [
      "قراءة عدد الصفوف n بـ int(input())",
      "حلقة من 1 إلى n (range(1, n + 1))",
      'طباعة i نجوم في كل صف (بـ nested loop أو "*" * i)'
    ],
    explanation: 'ممكن تحلها بـ nested loop زي الـ Flowchart أو باختصار بايثون الذكي print("*" * i) جوه loop واحد — الاتنين صح 100%!',
    rule: "Row i has i stars: inner loop range(1, i + 1) or print('*' * i)."
  },
  {
    id: "w_fl_vowels", lecture: "expected", type: "written", trick: false, repeated: true,
    marks: "Flowcharts Ex 10",
    source: "Python_Flowcharts.pdf — Page 11",
    title: "Count Vowels in a Word",
    question: "Write a Python program that reads a word from the user and counts how many vowels (a, e, i, o, u — case-insensitive) it contains, then prints the count.",
    hint: 'حوّل الكلمة لـ lower()، ولف على كل حرف ch، ولو ch in "aeiou" زود count += 1.',
    modelAnswer: `word = input("Word: ")
count = 0

for ch in word.lower():
    if ch in "aeiou":
        count += 1

print(count)`,
    expectedOutput: `3`,
    rubric: [
      "قراءة الكلمة وتهيئة count = 0",
      "تحويل لحروف صغيرة .lower() (أو فحص 'aeiouAEIOU')",
      "التحقق بـ in وزيادة العداد وطباعة الناتج"
    ],
    explanation: "استخدام word.lower() بيضمن إن الحروف الكبيرة زي A و E تتعد صح!",
    rule: 'Use word.lower() and check ch in "aeiou".'
  },
  {
    id: "w_fl_search", lecture: "expected", type: "written", trick: true, repeated: true,
    marks: "Flowcharts Ex 12",
    source: "Python_Flowcharts.pdf — Page 13",
    title: "Search List with for ... break ... else",
    question: 'Given L = [7, 3, 9, 5], write a Python program that reads an integer x and searches for it in L. If found, print "Found at" followed by its index and stop immediately with break; otherwise, print "Not found".',
    hint: "استخدم for i in range(len(L)): if L[i] == x: print('Found at', i); break وبعد اللوب else: print('Not found').",
    modelAnswer: `x = int(input("x: "))
L = [7, 3, 9, 5]

for i in range(len(L)):
    if L[i] == x:
        print("Found at", i)
        break
else:
    print("Not found")`,
    expectedOutput: `Found at 2`,
    rubric: [
      "قراءة x بـ int(input())",
      "الدوران بالـ index باستخدام range(len(L))",
      "طباعة الموقع والتوقف بـ break عند إيجاده",
      "طباعة 'Not found' فقط إذا لم يُوجد (باستخدام else أو flag)"
    ],
    explanation: "بلوك else مع for loop بيتنفذ فقط لو اللوب خلص بدون ما يحصل break (يعني العنصر مش موجود).",
    rule: "for ... break ... else executes else ONLY if break was never triggered."
  },
  {
    id: "w_fl_files", lecture: "expected", type: "written", trick: true, repeated: true,
    marks: "Flowcharts Ex 16",
    source: "Python_Flowcharts.pdf — Page 17",
    title: "Save Names to File Until Empty & Count Lines",
    question: 'Write a Python program that opens "names.txt" for writing, repeatedly asks the user for a name and writes each name on a new line until the user enters an empty string "", closes the file, then reopens it to print the total number of saved lines.',
    hint: 'افتح الملف بـ "w" واكتب name + "\\n" طول ما name != ""، وبعدين اقفله وافتحه بـ with open("names.txt") as f: واطبع len(f.readlines()).',
    modelAnswer: `with open("names.txt", "w") as f:
    while True:
        name = input("Name: ")
        if name == "":
            break
        f.write(name + "\\n")

with open("names.txt", "r") as f:
    print(len(f.readlines()))`,
    expectedOutput: `2`,
    rubric: [
      'فتح "names.txt" بوضع "w" وكتابة كل اسم مع "\\n"',
      'التوقف عند إدخال نص فارغ "" وإغلاق الملف',
      "إعادة فتح الملف للقراءة وحساب عدد السطور بـ len(f.readlines()) أو len(list(f))"
    ],
    explanation: 'متنساش تضيف "\\n" بعد كل اسم في f.write() وإلا كل الأسماء هتتلزق في سطر واحد بس ويطلع عدد السطور 1!',
    rule: 'f.write() does NOT add a newline automatically — always append "\\n"!'
  }
];

// Merge all 26 written questions directly into the unified QUESTIONS bank!
if (typeof QUESTIONS !== "undefined" && Array.isArray(QUESTIONS)) {
  QUESTIONS.push(...WRITTEN_QUESTIONS);
}
