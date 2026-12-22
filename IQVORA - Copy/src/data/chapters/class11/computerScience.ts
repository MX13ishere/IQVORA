
import type { ChapterContent } from "../../types";

export const computerScienceChapters: ChapterContent[] = [
  {
    id: "computer-system",
    title: "Computer System",
    introduction: "Understand the components, organisation and working principles of a computer system.",
    notes: [
      {
        id: "cs-hardware",
        title: "Hardware and Software",
        content: "Hardware refers to the physical components of a computer, such as the CPU, monitor, keyboard and memory. Software is a collection of programs and instructions that tells hardware what to do. Software is broadly classified into system software and application software.",
        keyPoints: ["Hardware is physically tangible.", "Software consists of programs and instructions.", "System software manages computer operations.", "Application software performs user-oriented tasks."]
      },
      {
        id: "cs-cpu",
        title: "Central Processing Unit",
        content: "The CPU is responsible for processing instructions. Its main components include the Arithmetic Logic Unit (ALU), Control Unit (CU) and registers. The ALU performs arithmetic and logical operations, while the Control Unit coordinates activities.",
        keyPoints: ["CPU is the main processing unit.", "ALU performs calculations and comparisons.", "CU controls instruction execution.", "Registers provide fast temporary storage."]
      },
      {
        id: "cs-memory",
        title: "Memory and Storage",
        content: "Primary memory includes RAM and ROM. RAM is generally volatile, meaning its contents are lost when power is removed. ROM is non-volatile. Secondary storage includes devices such as SSDs, hard disks and optical storage.",
        keyPoints: ["RAM is volatile.", "ROM is non-volatile.", "Cache memory is very fast.", "Secondary storage provides long-term storage."]
      },
      {
        id: "cs-number",
        title: "Number Systems",
        content: "Computers represent information using binary digits. Common number systems include binary (base 2), octal (base 8), decimal (base 10) and hexadecimal (base 16). A binary digit is called a bit, and eight bits form one byte.",
        keyPoints: ["Binary uses 0 and 1.", "Octal uses digits 0–7.", "Decimal uses digits 0–9.", "Hexadecimal uses 0–9 and A–F.", "8 bits = 1 byte."]
      }
    ],
    questions: [
      { id: "cs1", question: "Differentiate between RAM and ROM.", answer: "RAM is generally volatile and stores data temporarily while programs are running. ROM is non-volatile and stores information that remains available even when power is switched off.", marks: 2, type: "Short Answer" },
      { id: "cs2", question: "Explain the main components of a CPU.", answer: "The ALU performs arithmetic and logical operations. The Control Unit directs and coordinates operations. Registers provide small, high-speed storage locations for data and instructions.", marks: 3, type: "Long Answer" },
      { id: "cs3", question: "Convert binary 1010 into decimal.", answer: "1010₂ = 1×2³ + 0×2² + 1×2¹ + 0×2⁰ = 8 + 2 = 10₁₀.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "software-and-operating-system",
    title: "Software and Operating System",
    introduction: "Learn about software categories, operating systems and their role in managing computer resources.",
    notes: [
      {
        id: "os-intro",
        title: "Operating System",
        content: "An operating system is system software that acts as an interface between users, applications and computer hardware. Examples include Windows, Linux, macOS and Android.",
        keyPoints: ["Acts as an interface.", "Manages hardware resources.", "Supports application execution.", "Provides security and user management."]
      },
      {
        id: "os-functions",
        title: "Functions of an Operating System",
        content: "An operating system manages processes, memory, files, devices and security. It allocates resources to programs and helps multiple tasks operate efficiently.",
        keyPoints: ["Process management", "Memory management", "File management", "Device management", "Security and access control"]
      },
      {
        id: "os-types",
        title: "Types of Operating Systems",
        content: "Operating systems may be classified as batch, time-sharing, real-time, distributed and multi-user systems. Each type is designed for different processing and resource-management requirements.",
        keyPoints: ["Batch OS processes groups of jobs.", "Time-sharing OS shares CPU time.", "Real-time OS responds within required time limits.", "Multi-user OS supports multiple users."]
      }
    ],
    questions: [
      { id: "os1", question: "What is an operating system?", answer: "An operating system is system software that manages computer hardware and software resources and provides an interface for users and applications.", marks: 2, type: "Short Answer" },
      { id: "os2", question: "Explain any four functions of an operating system.", answer: "It manages processes, allocates memory, organises files and directories, and controls input/output devices. It also provides security and user access management.", marks: 4, type: "Long Answer" }
    ]
  },
  {
    id: "computational-thinking",
    title: "Computational Thinking and Problem Solving",
    introduction: "Learn how to analyse problems and design systematic solutions that can be implemented using computers.",
    notes: [
      {
        id: "ct-concepts",
        title: "Computational Thinking",
        content: "Computational thinking is a problem-solving approach that involves decomposition, pattern recognition, abstraction and algorithm design. It helps convert complex problems into smaller, manageable tasks.",
        keyPoints: ["Decomposition breaks a problem into smaller parts.", "Pattern recognition identifies similarities.", "Abstraction focuses on relevant information.", "Algorithm design creates a sequence of steps."]
      },
      {
        id: "ct-algorithms",
        title: "Algorithms",
        content: "An algorithm is a finite sequence of clear instructions used to solve a problem. A good algorithm should have well-defined inputs, outputs and steps, and must eventually terminate.",
        keyPoints: ["Must be clear and unambiguous.", "Must terminate after finite steps.", "Can accept zero or more inputs.", "Produces one or more outputs."]
      },
      {
        id: "ct-flowchart",
        title: "Flowcharts and Pseudocode",
        content: "A flowchart represents an algorithm using standard graphical symbols. Pseudocode describes program logic using structured, language-independent statements.",
        keyPoints: ["Oval represents start or end.", "Parallelogram represents input or output.", "Rectangle represents processing.", "Diamond represents a decision.", "Arrows show flow direction."]
      }
    ],
    questions: [
      { id: "ct1", question: "Define an algorithm and state two characteristics.", answer: "An algorithm is a finite sequence of instructions for solving a problem. It should be unambiguous and terminate after a finite number of steps.", marks: 2, type: "Short Answer" },
      { id: "ct2", question: "Explain the four stages of computational thinking.", answer: "Decomposition divides a problem into smaller parts. Pattern recognition identifies similarities. Abstraction removes irrelevant details. Algorithm design creates a logical sequence of solution steps.", marks: 4, type: "Long Answer" }
    ]
  },
  {
    id: "python-introduction",
    title: "Introduction to Python",
    introduction: "Get started with Python syntax, variables, data types, operators and basic input/output.",
    notes: [
      {
        id: "py-intro",
        title: "Python Basics",
        content: "Python is a high-level, general-purpose programming language known for readable syntax. A Python program consists of statements and expressions that are interpreted by the Python interpreter.",
        keyPoints: ["Python is high-level.", "Python is case-sensitive.", "Indentation defines code blocks.", "Comments begin with #."]
      },
      {
        id: "py-variables",
        title: "Variables and Data Types",
        content: "A variable is a named reference used to store a value. Common Python data types include int, float, str and bool. Python determines a variable's type dynamically.",
        keyPoints: ["int represents integers.", "float represents decimal numbers.", "str represents text.", "bool represents True or False.", "Use type() to inspect a value's type."]
      },
      {
        id: "py-io",
        title: "Input and Output",
        content: "The print() function displays output. The input() function accepts user input as a string. Type conversion functions such as int(), float() and str() convert values between compatible types.",
        keyPoints: ["print() displays information.", "input() accepts user input.", "int() converts to an integer.", "float() converts to a floating-point number."]
      }
    ],
    questions: [
      { id: "py1", question: "What is the difference between a variable and a data type?", answer: "A variable is a named reference used to store a value. A data type specifies the kind of value, such as an integer, string or Boolean.", marks: 2, type: "Short Answer" },
      { id: "py2", question: "Write a Python program to accept two numbers and display their sum.", answer: "a = int(input('Enter first number: '))\nb = int(input('Enter second number: '))\nprint('Sum =', a + b)", marks: 3, type: "Long Answer" }
    ]
  },
  {
    id: "python-operators",
    title: "Python Operators and Expressions",
    introduction: "Understand how Python operators work and how expressions are evaluated.",
    notes: [
      {
        id: "op-arithmetic",
        title: "Arithmetic Operators",
        content: "Arithmetic operators perform mathematical calculations. Python supports addition (+), subtraction (-), multiplication (*), division (/), floor division (//), modulus (%) and exponentiation (**).",
        keyPoints: [" / performs division.", " // performs floor division.", " % returns the remainder.", " ** calculates a power."]
      },
      {
        id: "op-other",
        title: "Relational, Logical and Assignment Operators",
        content: "Relational operators compare values and return Boolean results. Logical operators combine conditions. Assignment operators assign or update variable values.",
        keyPoints: ["== checks equality.", "!= checks inequality.", "and requires both conditions to be true.", "or requires at least one condition to be true.", "not reverses a Boolean result."]
      },
      {
        id: "op-precedence",
        title: "Operator Precedence",
        content: "Operator precedence determines the order in which parts of an expression are evaluated. Parentheses can be used to make the intended order explicit.",
        keyPoints: ["Parentheses are evaluated first.", "Exponentiation has high precedence.", "Multiplication and division precede addition and subtraction.", "Use parentheses to avoid ambiguity."]
      }
    ],
    questions: [
      { id: "op1", question: "Differentiate between / and // in Python.", answer: "The / operator performs true division and returns a floating-point result. The // operator performs floor division and returns the quotient rounded down.", marks: 2, type: "Short Answer" },
      { id: "op2", question: "Find the output of print(17 // 5, 17 % 5, 2 ** 3).", answer: "The output is: 3 2 8", marks: 2, type: "MCQ" },
      { id: "op3", question: "Explain logical operators with examples.", answer: "and returns True when both conditions are true. or returns True when at least one condition is true. not reverses a Boolean value. For example, (5 > 2) and (8 > 4) evaluates to True.", marks: 3, type: "Long Answer" }
    ]
  },
  {
    id: "conditional-statements",
    title: "Conditional Statements",
    introduction: "Use decision-making statements to control the execution of Python programs.",
    notes: [
      {
        id: "if-else",
        title: "if, if-else and if-elif-else",
        content: "Conditional statements execute different blocks depending on whether conditions are true or false. Python uses indentation to identify the statements belonging to each block.",
        keyPoints: ["if executes a block when a condition is true.", "else handles the alternative case.", "elif checks another condition.", "Indentation is compulsory."]
      },
      {
        id: "nested-if",
        title: "Nested Conditions",
        content: "A nested conditional statement is an if statement placed inside another conditional block. It is useful when a decision depends on an earlier decision.",
        keyPoints: ["An if can contain another if.", "Indentation indicates nesting.", "Conditions should be logically organised."]
      }
    ],
    questions: [
      { id: "if1", question: "Write a program to check whether a number is positive, negative or zero.", answer: "n = int(input('Enter a number: '))\nif n > 0:\n    print('Positive')\nelif n < 0:\n    print('Negative')\nelse:\n    print('Zero')", marks: 3, type: "Long Answer" },
      { id: "if2", question: "What is the purpose of elif?", answer: "elif allows a program to test another condition when the preceding if or elif condition is false.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "loops",
    title: "Iteration and Loops",
    introduction: "Learn to repeat instructions using for and while loops.",
    notes: [
      {
        id: "loop-for",
        title: "for Loop",
        content: "A for loop iterates over the elements of a sequence or other iterable object. The range() function is commonly used to generate a sequence of integers.",
        keyPoints: ["for iterates over an iterable.", "range(stop) starts at zero.", "range(start, stop) excludes stop.", "range(start, stop, step) controls increments."]
      },
      {
        id: "loop-while",
        title: "while Loop",
        content: "A while loop repeatedly executes a block as long as its condition remains true. The condition should eventually become false to avoid an unintended infinite loop.",
        keyPoints: ["while checks a condition before each iteration.", "The loop may execute zero times.", "Update variables to ensure termination."]
      },
      {
        id: "loop-control",
        title: "Loop Control Statements",
        content: "The break statement terminates the nearest loop. The continue statement skips the remaining statements in the current iteration and proceeds to the next iteration.",
        keyPoints: ["break exits a loop.", "continue skips the current iteration's remaining statements.", "Nested loops can have separate control flows."]
      }
    ],
    questions: [
      { id: "loop1", question: "Differentiate between for and while loops.", answer: "A for loop is commonly used to iterate over a sequence or a known range. A while loop repeats as long as a specified condition remains true.", marks: 2, type: "Short Answer" },
      { id: "loop2", question: "Write a program to display numbers from 1 to 10.", answer: "for i in range(1, 11):\n    print(i)", marks: 2, type: "Short Answer" },
      { id: "loop3", question: "Explain break and continue.", answer: "break immediately terminates the nearest enclosing loop. continue skips the remaining statements in the current iteration and moves to the next iteration.", marks: 3, type: "Long Answer" }
    ]
  },
  {
    id: "strings",
    title: "Strings in Python",
    introduction: "Learn how to create, access, manipulate and process strings in Python.",
    notes: [
      {
        id: "str-basics",
        title: "String Fundamentals",
        content: "A string is an immutable sequence of characters. Strings can be created using single, double or triple quotation marks. Individual characters can be accessed using positive or negative indexing.",
        keyPoints: ["Strings are immutable.", "Indexing starts at zero.", "Negative indexing starts from the end.", "Slicing extracts a portion of a string."]
      },
      {
        id: "str-methods",
        title: "String Operations and Methods",
        content: "Strings support concatenation using + and repetition using *. Common methods include upper(), lower(), title(), strip(), replace(), find() and count().",
        keyPoints: ["upper() converts letters to uppercase.", "lower() converts letters to lowercase.", "strip() removes surrounding whitespace.", "replace() replaces matching text.", "find() searches for a substring."]
      }
    ],
    questions: [
      { id: "str1", question: "Why are strings called immutable?", answer: "Strings are immutable because their characters cannot be changed in place after the string is created. Operations that appear to modify a string produce a new string.", marks: 2, type: "Short Answer" },
      { id: "str2", question: "Find the output: s = 'COMPUTER'; print(s[0], s[-1], s[1:4]).", answer: "The output is: C R OMP", marks: 2, type: "MCQ" }
    ]
  },
  {
    id: "lists",
    title: "Lists in Python",
    introduction: "Understand list creation, indexing, slicing, methods and common list-processing operations.",
    notes: [
      {
        id: "list-basics",
        title: "List Fundamentals",
        content: "A list is an ordered and mutable collection. It can contain duplicate values and elements of different data types. Lists are created using square brackets.",
        keyPoints: ["Lists are mutable.", "Lists preserve order.", "Lists allow duplicate values.", "Lists support indexing and slicing."]
      },
      {
        id: "list-methods",
        title: "List Methods",
        content: "append() adds an item at the end. extend() adds elements from another iterable. insert() adds an item at a specified position. remove() deletes a matching value, pop() removes an item by index, and sort() arranges elements.",
        keyPoints: ["append() adds one element.", "extend() adds multiple elements.", "insert() adds at a position.", "remove() deletes a matching value.", "pop() removes and returns an item.", "sort() sorts the list in place."]
      },
      {
        id: "list-processing",
        title: "Traversing and Processing Lists",
        content: "Lists can be traversed using for loops. Common tasks include calculating sums, finding maximum and minimum values, counting elements and searching for a particular item.",
        keyPoints: ["Use len() to count elements.", "Use sum() for numeric totals.", "Use max() and min() for extremes.", "Use membership operators for searching."]
      }
    ],
    questions: [
      { id: "list1", question: "Differentiate between append() and extend().", answer: "append() adds its argument as a single element. extend() adds each element from the supplied iterable to the list.", marks: 2, type: "Short Answer" },
      { id: "list2", question: "Write a program to find the largest element in a list.", answer: "numbers = [12, 45, 7, 29, 18]\nprint('Largest =', max(numbers))", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "tuples-and-dictionaries",
    title: "Tuples and Dictionaries",
    introduction: "Explore two important Python collection types and understand their differences and uses.",
    notes: [
      {
        id: "tuple-basics",
        title: "Tuples",
        content: "A tuple is an ordered and immutable collection. Tuples can contain duplicate values and different data types. A single-element tuple requires a trailing comma, such as (5,).",
        keyPoints: ["Tuples are immutable.", "Tuples are ordered.", "Tuples allow duplicate elements.", "A single-element tuple needs a comma."]
      },
      {
        id: "dict-basics",
        title: "Dictionaries",
        content: "A dictionary stores data as key-value pairs. Keys must be unique and hashable. Dictionaries are mutable, and values are accessed using their keys.",
        keyPoints: ["Data is stored as key-value pairs.", "Keys are unique.", "Dictionaries are mutable.", "Use dict[key] to access a value."]
      },
      {
        id: "dict-methods",
        title: "Dictionary Methods",
        content: "keys() returns the dictionary's keys, values() returns its values, items() returns key-value pairs, get() safely retrieves a value and update() adds or changes entries.",
        keyPoints: ["keys() returns keys.", "values() returns values.", "items() returns key-value pairs.", "get() supports a default value.", "update() modifies the dictionary."]
      }
    ],
    questions: [
      { id: "td1", question: "Differentiate between a list and a tuple.", answer: "A list is mutable and is written using square brackets. A tuple is immutable and is generally written using parentheses.", marks: 2, type: "Short Answer" },
      { id: "td2", question: "What is a dictionary in Python?", answer: "A dictionary is a mutable collection that stores data as key-value pairs. Keys are unique and are used to retrieve their corresponding values.", marks: 2, type: "Short Answer" },
      { id: "td3", question: "Write a program to display the keys and values of a dictionary.", answer: "student = {'name': 'Aman', 'class': 11, 'marks': 90}\nfor key, value in student.items():\n    print(key, value)", marks: 3, type: "Long Answer" }
    ]
  },
  {
    id: "society-law-and-ethics",
    title: "Society, Law and Ethics",
    introduction: "Understand responsible technology use, cyber safety, intellectual property and the social effects of computing.",
    notes: [
      {
        id: "ethics-cyber",
        title: "Cyber Safety and Security",
        content: "Cyber safety involves protecting personal information, devices and online accounts. Strong unique passwords, multi-factor authentication, software updates and caution with suspicious links help reduce digital risks.",
        keyPoints: ["Use strong, unique passwords.", "Enable multi-factor authentication.", "Avoid suspicious links and attachments.", "Keep software updated.", "Protect personal information."]
      },
      {
        id: "ethics-ipr",
        title: "Intellectual Property Rights",
        content: "Intellectual Property Rights protect creations of the mind. Copyright protects original creative works, patents protect qualifying inventions and trademarks distinguish goods or services. Plagiarism is presenting another person's work or ideas as one's own.",
        keyPoints: ["Copyright protects creative works.", "Patents protect qualifying inventions.", "Trademarks identify goods or services.", "Plagiarism is unethical.", "Respect software licences."]
      },
      {
        id: "ethics-society",
        title: "Technology and Society",
        content: "Computing influences education, communication, healthcare, business and employment. Digital divides, privacy concerns, misinformation, cybercrime and environmental impacts are important social challenges.",
        keyPoints: ["Technology improves access to information.", "Privacy must be protected.", "Digital divides create unequal access.", "Misinformation can spread online.", "E-waste requires responsible disposal."]
      }
    ],
    questions: [
      { id: "eth1", question: "What is phishing?", answer: "Phishing is a cyberattack in which an attacker uses deceptive messages or websites to trick people into revealing sensitive information.", marks: 2, type: "Short Answer" },
      { id: "eth2", question: "Differentiate between copyright, patent and trademark.", answer: "Copyright protects original creative works. A patent protects a qualifying invention. A trademark protects a distinctive sign, name or symbol used to identify goods or services.", marks: 3, type: "Long Answer" },
      { id: "eth3", question: "What is the digital divide?", answer: "The digital divide is the gap between people who have access to digital technologies and the skills to use them and those who do not.", marks: 2, type: "Short Answer" }
    ]
  }
];

export default computerScienceChapters;
