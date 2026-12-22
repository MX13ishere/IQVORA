
import type { ChapterContent } from "../../types";

export const computerScienceChapters: ChapterContent[] = [
  {
    id: "python-revision",
    title: "Python Programming Revision",
    introduction: "Revise Python fundamentals required for advanced programming and problem-solving.",
    notes: [
      {
        id: "python-basics",
        title: "Python Fundamentals",
        content: "Python is a high-level, interpreted programming language. Variables store values, and data types include int, float, str, bool and complex. Python supports arithmetic, relational, logical and assignment operators.",
        keyPoints: ["Python is case-sensitive.", "Variables do not require explicit type declarations.", "input() reads user input as a string.", "type() identifies an object's type."]
      },
      {
        id: "control-flow",
        title: "Control Flow and Functions",
        content: "Conditional statements execute code based on conditions. for and while loops repeat instructions. Functions are reusable blocks defined using def. Parameters receive values, and return sends a result back to the caller.",
        keyPoints: ["if, elif and else handle decisions.", "for and while implement iteration.", "Functions improve modularity.", "return gives a result to the caller."]
      }
    ],
    questions: [
      { id: "cs1", question: "What is the difference between a parameter and an argument?", answer: "A parameter is a variable listed in a function definition, while an argument is the actual value supplied when the function is called.", marks: 2, type: "Short Answer" },
      { id: "cs2", question: "What is the purpose of the return statement?", answer: "It sends a value from a function back to the statement that called the function.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "functions",
    title: "Functions",
    introduction: "Understand function definitions, arguments, return values, scope and modular programming.",
    notes: [
      {
        id: "function-types",
        title: "Function Definition and Calling",
        content: "A function is defined using the def keyword followed by its name and parameters. A function is executed when called. Functions may accept arguments and return values. A function without an explicit return statement returns None.",
        keyPoints: ["def defines a function.", "A function call executes it.", "Parameters receive arguments.", "A function can return multiple values as a tuple."]
      },
      {
        id: "scope",
        title: "Variable Scope",
        content: "A local variable is defined inside a function and is normally accessible only there. A global variable is defined outside functions. The global keyword allows a function to reassign a global variable.",
        keyPoints: ["Local variables belong to a function's scope.", "Global variables are defined outside functions.", "Avoid unnecessary global variables.", "Variable scope affects accessibility."]
      },
      {
        id: "arguments",
        title: "Types of Arguments",
        content: "Python supports positional arguments, keyword arguments and default arguments. Positional arguments are matched by order, keyword arguments by parameter name, and default arguments provide values when an argument is omitted.",
        keyPoints: ["Positional arguments depend on order.", "Keyword arguments use parameter names.", "Default arguments provide fallback values.", "Required parameters must be supplied."]
      }
    ],
    questions: [
      { id: "cs3", question: "What is a function in Python?", answer: "A function is a named, reusable block of code designed to perform a particular task.", marks: 2, type: "Short Answer" },
      { id: "cs4", question: "Differentiate between local and global variables.", answer: "A local variable is defined inside a function and has local scope. A global variable is defined outside functions and can be accessed throughout the module, subject to scope rules.", marks: 3, type: "Short Answer" }
    ]
  },
  {
    id: "exception-handling",
    title: "Exception Handling",
    introduction: "Learn how to handle runtime errors using Python's exception-handling mechanism.",
    notes: [
      {
        id: "exceptions",
        title: "Errors and Exceptions",
        content: "An exception is an error detected during program execution. Examples include ZeroDivisionError, ValueError, TypeError, IndexError and FileNotFoundError. Exception handling allows a program to respond without abruptly terminating.",
        keyPoints: ["Syntax errors prevent successful parsing.", "Exceptions occur during execution.", "Different exceptions indicate different problems.", "Handling improves program reliability."]
      },
      {
        id: "try-except",
        title: "try, except, else and finally",
        content: "The try block contains statements that may raise an exception. The except block handles matching exceptions. The else block runs if no exception occurs in try. The finally block executes whether an exception occurs or not.",
        keyPoints: ["try contains risky code.", "except handles an exception.", "else runs when try succeeds.", "finally is used for cleanup."]
      }
    ],
    questions: [
      { id: "cs5", question: "What is exception handling?", answer: "Exception handling is a mechanism used to detect and manage runtime errors so that a program can respond appropriately.", marks: 2, type: "Short Answer" },
      { id: "cs6", question: "Differentiate between except and finally.", answer: "The except block handles a matching exception, while the finally block executes regardless of whether an exception occurred.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "file-handling",
    title: "File Handling",
    introduction: "Study text and binary files, file modes, reading, writing and file operations.",
    notes: [
      {
        id: "file-basics",
        title: "Opening and Closing Files",
        content: "The open() function opens a file and returns a file object. Common modes include r for reading, w for writing, a for appending, and b for binary mode. Closing a file releases associated resources. The with statement closes a file automatically.",
        keyPoints: ["open() opens a file.", "r means read.", "w creates or overwrites a file.", "a appends data.", "with handles automatic closing."]
      },
      {
        id: "file-methods",
        title: "Reading and Writing",
        content: "read() reads file content, readline() reads one line, and readlines() returns lines as a list. write() writes a string, while writelines() writes a sequence of strings. The seek() method changes the file position.",
        keyPoints: ["read() reads content.", "readline() reads one line.", "readlines() returns a list of lines.", "write() writes a string.", "seek() changes the file pointer position."]
      },
      {
        id: "binary-files",
        title: "Binary Files",
        content: "Binary files store data in binary form. Python's pickle module can serialize Python objects using dump() and reconstruct them using load(). Files should be opened in binary modes such as rb and wb.",
        keyPoints: ["Binary modes include rb and wb.", "pickle.dump() stores an object.", "pickle.load() retrieves an object.", "Always close files or use with."]
      }
    ],
    questions: [
      { id: "cs7", question: "Differentiate between write() and writelines().", answer: "write() writes a single string to a file. writelines() writes a sequence of strings without automatically adding newline characters.", marks: 2, type: "Short Answer" },
      { id: "cs8", question: "What is the advantage of using with open()?", answer: "It automatically closes the file after the block finishes, even if an exception occurs.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "binary-files",
    title: "Binary File Operations",
    introduction: "Learn how to create, read, search, append and update records in binary files using pickle.",
    notes: [
      {
        id: "pickle",
        title: "Pickle Module",
        content: "The pickle module converts Python objects into a byte stream for storage and reconstructs them when needed. dump(object, file) writes an object, while load(file) reads the next stored object.",
        keyPoints: ["Import pickle before use.", "dump() serializes objects.", "load() deserializes objects.", "Use binary file modes."]
      },
      {
        id: "binary-records",
        title: "Record Operations",
        content: "A binary file can store multiple records, such as dictionaries or lists. Records can be read sequentially and searched using a field such as an ID. Updating a record often involves reading records, modifying the required record and writing the updated records to a file.",
        keyPoints: ["Records can be stored as dictionaries.", "Search using a unique field when possible.", "Handle EOFError when reading until the end.", "Use a temporary file when safely updating records."]
      }
    ],
    questions: [
      { id: "cs9", question: "What is the purpose of pickle.dump()?", answer: "It serializes a Python object and writes the resulting byte stream to a binary file.", marks: 2, type: "Short Answer" },
      { id: "cs10", question: "Which exception commonly indicates the end of a sequence of pickled objects?", answer: "EOFError indicates that no more stored objects are available to load.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "csv-files",
    title: "CSV File Handling",
    introduction: "Understand how to store and retrieve tabular data using Python's csv module.",
    notes: [
      {
        id: "csv-reading",
        title: "Reading CSV Files",
        content: "CSV stands for Comma-Separated Values. The csv module provides reader() and DictReader() for reading rows. Each row from reader() is generally returned as a list of strings, while DictReader() maps fields to column names.",
        keyPoints: ["Import the csv module.", "reader() reads rows as lists.", "DictReader() uses column headers.", "CSV files are commonly used for tabular data."]
      },
      {
        id: "csv-writing",
        title: "Writing CSV Files",
        content: "writer() creates a writer object. writerow() writes one row, and writerows() writes multiple rows. DictWriter() writes dictionaries using specified field names. The newline parameter is commonly set to an empty string when opening CSV files for writing.",
        keyPoints: ["writer() creates a CSV writer.", "writerow() writes one row.", "writerows() writes multiple rows.", "DictWriter() works with dictionaries."]
      }
    ],
    questions: [
      { id: "cs11", question: "What is the difference between reader() and DictReader()?", answer: "reader() returns each row as a list, while DictReader() returns each row as a dictionary using column headings as keys.", marks: 2, type: "Short Answer" },
      { id: "cs12", question: "What is the purpose of writerows()?", answer: "It writes multiple rows of data to a CSV file in one operation.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "stack",
    title: "Stack",
    introduction: "Learn the stack data structure and implement its basic operations using Python lists.",
    notes: [
      {
        id: "stack-concept",
        title: "Stack Fundamentals",
        content: "A stack is a linear data structure that follows LIFO, meaning Last In, First Out. Elements are inserted and removed from the same end called the top. Common operations include push, pop, peek and isEmpty.",
        keyPoints: ["Stack follows LIFO.", "push inserts an element.", "pop removes the top element.", "peek returns the top element without removing it."]
      },
      {
        id: "stack-python",
        title: "Stack Using a List",
        content: "A Python list can implement a stack. append() performs push, pop() removes the top element, and checking whether the list is empty determines whether a pop operation is valid.",
        keyPoints: ["append() implements push.", "pop() implements pop.", "Check for an empty stack.", "The last list element is the stack top."]
      }
    ],
    questions: [
      { id: "cs13", question: "What is LIFO?", answer: "LIFO means Last In, First Out. The most recently inserted element is removed first.", marks: 2, type: "Short Answer" },
      { id: "cs14", question: "Write the Python statement used to push an item onto a list-based stack.", answer: "stack.append(item)", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "computer-networks",
    title: "Computer Networks",
    introduction: "Study network types, communication devices, transmission media and common protocols.",
    notes: [
      {
        id: "network-types",
        title: "Network Types and Topologies",
        content: "A computer network connects devices to share data and resources. PAN covers a very small personal area, LAN covers a limited local area, MAN covers a city-sized area and WAN covers large geographical areas. Common topologies include star, bus, ring and mesh.",
        keyPoints: ["PAN: personal area network.", "LAN: local area network.", "MAN: metropolitan area network.", "WAN: wide area network.", "Topology describes network arrangement."]
      },
      {
        id: "network-devices",
        title: "Networking Devices",
        content: "A modem converts signals for communication over transmission systems. A switch connects devices within a LAN. A router forwards packets between networks. A repeater regenerates signals, and a gateway connects networks using different protocols.",
        keyPoints: ["Switch connects devices in a LAN.", "Router connects different networks.", "Repeater regenerates signals.", "Modem modulates and demodulates signals."]
      },
      {
        id: "protocols",
        title: "Protocols and Transmission Media",
        content: "Protocols define communication rules. HTTP and HTTPS are used for web communication, FTP transfers files, SMTP sends email, and TCP/IP supports network communication. Transmission media can be guided, such as fibre optic cable, or unguided, such as radio waves.",
        keyPoints: ["HTTP and HTTPS support web access.", "FTP transfers files.", "SMTP sends email.", "TCP/IP is a core communication protocol suite.", "Fibre optic uses light."]
      }
    ],
    questions: [
      { id: "cs15", question: "Differentiate between a switch and a router.", answer: "A switch connects devices within a local network, while a router forwards data between different networks.", marks: 2, type: "Short Answer" },
      { id: "cs16", question: "What is the difference between LAN and WAN?", answer: "LAN covers a relatively small geographical area, while WAN connects networks over large geographical distances.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "database-management",
    title: "Database Management System",
    introduction: "Understand relational databases, tables, keys and SQL operations.",
    notes: [
      {
        id: "database-basics",
        title: "Database Concepts",
        content: "A database is an organised collection of related data. A DBMS is software used to create, store, retrieve and manage databases. In a relational database, data is organised into tables containing rows and columns.",
        keyPoints: ["DBMS manages databases.", "A table contains rows and columns.", "A row is a record or tuple.", "A column is a field or attribute."]
      },
      {
        id: "keys",
        title: "Keys in a Relational Database",
        content: "A primary key uniquely identifies each record and cannot contain NULL values. A candidate key can uniquely identify records. A foreign key references a key in another or the same table and helps maintain referential integrity.",
        keyPoints: ["Primary key uniquely identifies records.", "Candidate keys are possible primary keys.", "Foreign keys establish relationships.", "Referential integrity maintains valid references."]
      },
      {
        id: "sql",
        title: "SQL Commands",
        content: "SQL is used to define and manipulate relational databases. CREATE creates database objects, INSERT adds records, SELECT retrieves records, UPDATE modifies records and DELETE removes records. WHERE filters rows.",
        keyPoints: ["CREATE defines database objects.", "INSERT adds records.", "SELECT retrieves records.", "UPDATE modifies records.", "DELETE removes records.", "WHERE applies a condition."]
      }
    ],
    questions: [
      { id: "cs17", question: "What is a primary key?", answer: "A primary key is a field or combination of fields that uniquely identifies each record in a table and cannot contain NULL values.", marks: 2, type: "Short Answer" },
      { id: "cs18", question: "Differentiate between DELETE and DROP.", answer: "DELETE removes selected rows from a table, while DROP removes an entire database object such as a table.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "sql-functions",
    title: "SQL Queries and Functions",
    introduction: "Practise SQL filtering, sorting, grouping, aggregate functions and table operations.",
    notes: [
      {
        id: "sql-queries",
        title: "SELECT Queries",
        content: "SELECT retrieves data from tables. WHERE filters rows, ORDER BY sorts results, DISTINCT removes duplicate output rows, and LIKE performs pattern matching. AND, OR and NOT combine or reverse conditions.",
        keyPoints: ["SELECT specifies columns.", "WHERE filters rows.", "ORDER BY sorts results.", "DISTINCT removes duplicate result rows.", "LIKE matches patterns."]
      },
      {
        id: "aggregate",
        title: "Aggregate Functions",
        content: "COUNT() counts rows or non-NULL values depending on its argument. SUM() calculates a total, AVG() calculates an average, MIN() returns the smallest value and MAX() returns the largest. GROUP BY creates groups, while HAVING filters groups.",
        keyPoints: ["COUNT() counts values or rows.", "SUM() calculates totals.", "AVG() calculates averages.", "MIN() and MAX() find extremes.", "HAVING filters grouped results."]
      },
      {
        id: "joins",
        title: "Table Relationships and Joins",
        content: "A join combines related rows from two or more tables. A common equi-join matches rows using equality between related columns. Table aliases provide shorter names in queries.",
        keyPoints: ["Joins combine related table data.", "Equi-joins use equality conditions.", "Aliases simplify queries.", "Related columns commonly connect tables."]
      }
    ],
    questions: [
      { id: "cs19", question: "Differentiate between WHERE and HAVING.", answer: "WHERE filters individual rows before grouping, while HAVING filters groups after GROUP BY.", marks: 2, type: "Short Answer" },
      { id: "cs20", question: "What is the purpose of GROUP BY?", answer: "GROUP BY groups rows with matching values so aggregate functions can calculate results for each group.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "cyber-safety",
    title: "Societal Impacts and Cyber Safety",
    introduction: "Explore digital footprints, cybercrime, intellectual property, privacy and safe digital practices.",
    notes: [
      {
        id: "cybercrime",
        title: "Cybercrime and Safety",
        content: "Cybercrime includes phishing, identity theft, online fraud and unauthorised access. Safe practices include using strong unique passwords, enabling multi-factor authentication, checking website addresses and avoiding suspicious links or attachments.",
        keyPoints: ["Phishing attempts to steal sensitive information.", "Use strong and unique passwords.", "Enable multi-factor authentication.", "Avoid suspicious links and attachments."]
      },
      {
        id: "digital-rights",
        title: "Digital Footprints and Intellectual Property",
        content: "A digital footprint is the trail of information created through online activities. Intellectual property includes creations such as software, writing and inventions. Copyright, patents and trademarks protect different forms of intellectual property.",
        keyPoints: ["Digital footprints can be active or passive.", "Copyright protects original creative work.", "Patents protect qualifying inventions.", "Trademarks identify goods or services."]
      },
      {
        id: "privacy",
        title: "Privacy and Responsible Technology Use",
        content: "Personal information should be shared carefully. Data privacy involves appropriate collection, storage and use of information. Responsible technology use includes respecting others, avoiding cyberbullying and following applicable laws.",
        keyPoints: ["Protect personal information.", "Respect others online.", "Avoid cyberbullying.", "Understand privacy settings and permissions."]
      }
    ],
    questions: [
      { id: "cs21", question: "What is phishing?", answer: "Phishing is a fraudulent attempt to obtain sensitive information by pretending to be a trustworthy person or organisation through messages or websites.", marks: 2, type: "Short Answer" },
      { id: "cs22", question: "What is a digital footprint?", answer: "A digital footprint is the record or trail of information left by a person's online activities.", marks: 2, type: "Short Answer" }
    ]
  }
];

export default computerScienceChapters;
