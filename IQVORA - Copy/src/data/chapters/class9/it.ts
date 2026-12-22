
import type { ChapterContent, StudyNote, StudyQuestion } from "../../types";

const note = (
  id: string,
  title: string,
  content: string,
  keyPoints: string[]
): StudyNote => ({ id, title, content, keyPoints });

const question = (
  id: string,
  questionText: string,
  answer: string,
  marks: number,
  type: StudyQuestion["type"],
  explanation?: string
): StudyQuestion => ({
  id,
  question: questionText,
  answer,
  marks,
  type,
  explanation,
});

export const itChapters: ChapterContent[] = [
  {
    id: "it-its-industry",
    title: "Introduction to IT–ITeS Industry",
    introduction:
      "Information Technology (IT) and Information Technology-enabled Services (ITeS) are important parts of the modern economy. This chapter introduces computers, information processing, the IT industry, its services, career opportunities and the role of technology in everyday life.",

    notes: [
      note(
        "it-its-industry-note-1",
        "Meaning of Information Technology",
        "Information Technology (IT) refers to the use of computers, software, networks and electronic systems to collect, store, process, retrieve and communicate information. IT helps people and organisations perform tasks efficiently and accurately. Examples include online banking, digital education, railway reservations, business management and communication.",
        [
          "IT uses hardware, software and communication networks.",
          "It supports the collection, processing, storage and sharing of information.",
          "IT is used in education, healthcare, banking, transport and business."
        ]
      ),
      note(
        "it-its-industry-note-2",
        "Data and Information",
        "Data refers to raw facts and figures that have not yet been organised or interpreted. Information is data that has been processed and presented in a meaningful form. For example, the marks 75, 82 and 90 are data. Calculating their average and presenting the result as a student's average score produces information.",
        [
          "Data consists of raw facts.",
          "Information is processed and meaningful data.",
          "Information helps people make decisions."
        ]
      ),
      note(
        "it-its-industry-note-3",
        "Information Processing Cycle",
        "A computer generally works through an information processing cycle. Input is the data entered into the system. Processing involves performing operations on that data. Output is the result produced. Storage keeps data and results for future use. For example, when a student enters marks into a spreadsheet, the computer calculates the total and displays the result.",
        [
          "Input: entering data into a computer.",
          "Processing: performing operations on data.",
          "Output: presenting the processed result.",
          "Storage: saving data and information for later use."
        ]
      ),
      note(
        "it-its-industry-note-4",
        "IT and ITeS Industry",
        "The IT industry develops, maintains and provides computer hardware, software, applications and technology infrastructure. ITeS stands for Information Technology-enabled Services. These are services delivered or improved using IT. Examples include customer support centres, data processing, online ticket booking, medical transcription and digital payment services.",
        [
          "IT focuses on technology products and solutions.",
          "ITeS uses technology to provide services.",
          "ITeS can support customers and organisations across different locations.",
          "BPO is a common service area associated with ITeS."
        ]
      ),
      note(
        "it-its-industry-note-5",
        "Major Applications and Career Opportunities",
        "IT is used in hospitals for maintaining patient records, in banks for digital transactions, in schools for online learning, and in businesses for accounting and communication. Career opportunities include software developer, web designer, computer operator, IT support technician, data entry operator, network administrator and cybersecurity professional. Different roles require different levels of education and practical skills.",
        [
          "Healthcare: electronic records and diagnostic systems.",
          "Education: digital classrooms and learning platforms.",
          "Banking: online transactions and account management.",
          "Business: inventory, accounting and communication.",
          "IT careers require technical knowledge, communication and problem-solving."
        ]
      ),
      note(
        "it-its-industry-note-6",
        "Benefits and Challenges of IT",
        "IT improves speed, accuracy, communication and access to information. It can reduce paperwork and support remote collaboration. However, it also creates challenges such as cybercrime, privacy risks, misinformation, excessive screen use and unequal access to technology. Responsible use, digital literacy and cybersecurity practices help reduce these risks.",
        [
          "Benefits include speed, efficiency and improved communication.",
          "Risks include data theft, privacy violations and cybercrime.",
          "Digital literacy helps users make safe and informed decisions.",
          "Technology should be used responsibly."
        ]
      )
    ],

    questions: [
      question(
        "it-its-industry-q1",
        "Define Information Technology (IT).",
        "Information Technology is the use of computers, software, networks and electronic systems to collect, process, store, retrieve and communicate information.",
        2,
        "Short Answer"
      ),
      question(
        "it-its-industry-q2",
        "Differentiate between data and information with an example.",
        "Data means raw facts that have not been processed. Information is processed data that has meaning. For example, individual marks such as 70, 80 and 90 are data, while their calculated average of 80 is information.",
        3,
        "Short Answer"
      ),
      question(
        "it-its-industry-q3",
        "Explain the four stages of the information processing cycle.",
        "The four stages are input, processing, output and storage. Input is the entry of data, processing involves calculations or operations, output is the result, and storage saves data or results for future use.",
        3,
        "Long Answer"
      ),
      question(
        "it-its-industry-q4",
        "What is ITeS? Give three examples.",
        "ITeS means Information Technology-enabled Services. It refers to services delivered or improved with the help of information technology. Examples include customer support, online ticket booking and data processing.",
        3,
        "Short Answer"
      ),
      question(
        "it-its-industry-q5",
        "A hospital stores patient records digitally and allows doctors to access them when required. Explain how IT helps the hospital.",
        "IT helps the hospital store, organise, retrieve and update patient records efficiently. It can improve access to information, reduce paperwork and support better coordination. Access must be protected to maintain patient privacy.",
        3,
        "Case Based"
      ),
      question(
        "it-its-industry-q6",
        "Explain four benefits and two challenges of using IT.",
        "Benefits include faster communication, improved accuracy, efficient storage and easy access to information. Challenges include cybercrime, privacy risks, misinformation and unequal access to technology.",
        5,
        "Long Answer"
      )
    ]
  },

  {
    id: "data-entry-keyboarding",
    title: "Data Entry and Keyboarding Skills",
    introduction:
      "Keyboarding is an essential computer skill used to enter text and data accurately. This chapter covers keyboard layout, correct typing posture, home-row technique, typing speed, accuracy, numeric keypads and safe working habits.",

    notes: [
      note(
        "data-entry-note-1",
        "Keyboard and Its Sections",
        "A keyboard is an input device used to enter letters, numbers, symbols and commands into a computer. Common sections include the alphanumeric keys, function keys, control keys, navigation keys and numeric keypad. The alphanumeric section contains letters, numbers and punctuation marks. Function keys are commonly labelled F1 to F12. Navigation keys help move through documents and screens.",
        [
          "Alphanumeric keys enter letters, numbers and symbols.",
          "Function keys are labelled F1 to F12.",
          "Control keys include Ctrl, Alt, Shift and Esc.",
          "Navigation keys include arrow keys, Home, End, Page Up and Page Down.",
          "The numeric keypad is useful for entering numbers."
        ]
      ),
      note(
        "data-entry-note-2",
        "Home Row and Finger Placement",
        "Touch typing is the method of typing without continuously looking at the keyboard. It uses a fixed finger position for each group of keys. On a standard QWERTY keyboard, the left-hand home-row keys are A, S, D and F, while the right-hand home-row keys are J, K, L and semicolon. The thumbs are generally used for the spacebar. The raised marks on F and J help users locate the home row by touch.",
        [
          "Left-hand home row: A, S, D, F.",
          "Right-hand home row: J, K, L, ;",
          "Thumbs are generally used for the spacebar.",
          "Return fingers to the home row after reaching other keys.",
          "Touch typing improves efficiency with regular practice."
        ]
      ),
      note(
        "data-entry-note-3",
        "Correct Typing Posture",
        "Correct posture reduces discomfort during computer work. Sit with your back supported, shoulders relaxed and feet resting comfortably. Keep the keyboard near elbow level and position the monitor at a comfortable viewing distance. Wrists should remain relaxed rather than being bent sharply. Take short breaks during extended typing sessions.",
        [
          "Sit upright with back support.",
          "Keep shoulders relaxed.",
          "Position the screen at a comfortable distance.",
          "Avoid excessive bending of wrists.",
          "Take regular short breaks."
        ]
      ),
      note(
        "data-entry-note-4",
        "Typing Speed and Accuracy",
        "Typing speed is commonly measured in words per minute (WPM). Accuracy measures how correctly the text is typed. A typist should focus on accuracy before trying to increase speed. A common formula for gross typing speed is total words typed divided by time in minutes. Net speed may account for errors, depending on the method used by the typing software.",
        [
          "WPM means words per minute.",
          "Accuracy measures correct typing.",
          "Correctness is more important than rushing.",
          "Regular practice improves both speed and accuracy.",
          "Typing tests may use different methods to calculate net speed."
        ]
      ),
      note(
        "data-entry-note-5",
        "Numeric Keypad and Data Entry",
        "A numeric keypad is a separate group of keys, usually found on the right side of a full-size keyboard. It helps users enter numbers and perform calculations quickly. The Num Lock key controls whether the keypad enters numbers or performs navigation functions on many keyboards. Numeric data entry is useful in accounting, banking, record keeping and spreadsheet work.",
        [
          "The numeric keypad supports fast number entry.",
          "Num Lock changes the keypad's operating mode on many keyboards.",
          "The Enter key can confirm an entry or move to another field.",
          "Accuracy is important when entering financial or personal data."
        ]
      ),
      note(
        "data-entry-note-6",
        "Keyboard Shortcuts",
        "Keyboard shortcuts allow users to perform common tasks quickly. Ctrl+C commonly copies selected content, Ctrl+V pastes it, Ctrl+X cuts it, Ctrl+Z undoes an action and Ctrl+S saves a file. Shortcuts can vary between applications and operating systems, so users should learn the shortcuts relevant to the software they use.",
        [
          "Ctrl+C: Copy.",
          "Ctrl+V: Paste.",
          "Ctrl+X: Cut.",
          "Ctrl+Z: Undo.",
          "Ctrl+S: Save.",
          "Ctrl+A: Select all."
        ]
      )
    ],

    questions: [
      question(
        "data-entry-q1",
        "What is touch typing?",
        "Touch typing is a typing technique in which a person types without looking continuously at the keyboard, using the correct finger positions.",
        2,
        "Short Answer"
      ),
      question(
        "data-entry-q2",
        "Name the home-row keys for both hands on a standard QWERTY keyboard.",
        "The left-hand home-row keys are A, S, D and F. The right-hand home-row keys are J, K, L and semicolon.",
        2,
        "Short Answer"
      ),
      question(
        "data-entry-q3",
        "Why is correct sitting posture important during typing?",
        "Correct posture helps reduce physical discomfort and strain. It supports comfortable typing and helps users work safely for longer periods.",
        2,
        "Short Answer"
      ),
      question(
        "data-entry-q4",
        "A student types 240 words in 4 minutes. Calculate the gross typing speed.",
        "Gross typing speed = Total words typed / Time in minutes = 240 / 4 = 60 WPM.",
        2,
        "Short Answer"
      ),
      question(
        "data-entry-q5",
        "Explain the functions of any five common keyboard shortcuts.",
        "Ctrl+C copies selected content; Ctrl+V pastes it; Ctrl+X cuts it; Ctrl+Z undoes the last action; Ctrl+S saves the current file.",
        5,
        "Long Answer"
      ),
      question(
        "data-entry-q6",
        "A data entry operator enters customer account numbers. Why should the operator prioritise accuracy?",
        "An incorrect account number may cause information to be stored against the wrong record or may lead to transaction errors. Accurate entry protects data quality and helps prevent mistakes.",
        3,
        "Case Based"
      )
    ]
  },

  {
    id: "digital-documentation",
    title: "Digital Documentation",
    introduction:
      "Digital documentation involves creating, editing, formatting and managing text documents using word-processing software. This chapter introduces document editing, formatting, page layout, tables, images, styles and document management using tools such as LibreOffice Writer.",

    notes: [
      note(
        "digital-documentation-note-1",
        "Word Processing Software",
        "Word-processing software is used to create and edit text-based documents. LibreOffice Writer, Microsoft Word and Google Docs are examples. Such software allows users to enter text, correct mistakes, format paragraphs, insert images and tables, save files and print documents. It is used for letters, reports, assignments, notices and resumes.",
        [
          "Word processors create and edit documents.",
          "They support text formatting and page layout.",
          "Images, tables and other objects can be inserted.",
          "Documents can be saved, shared and printed."
        ]
      ),
      note(
        "digital-documentation-note-2",
        "Creating, Opening and Saving Documents",
        "A new document can be created through the File menu or the application's new-document command. Existing documents can be opened for editing. Save stores changes in the current file, while Save As creates a file with a new name, location or format. LibreOffice Writer commonly uses the ODT format, while DOCX is a widely used Microsoft Word format.",
        [
          "New creates a document.",
          "Open loads an existing document.",
          "Save updates the current file.",
          "Save As saves a new copy or a different format.",
          "ODT is the native OpenDocument Text format."
        ]
      ),
      note(
        "digital-documentation-note-3",
        "Editing Text",
        "Editing means making changes to document content. Common editing tasks include inserting text, deleting text, selecting content, copying, cutting, pasting, finding words and replacing them. Undo reverses a recent action, while Redo restores an action that was undone. Proofreading helps identify spelling, grammar and punctuation errors.",
        [
          "Select text before applying many editing commands.",
          "Cut removes selected content and places it on the clipboard.",
          "Copy places a duplicate on the clipboard.",
          "Paste inserts clipboard content.",
          "Find and Replace helps locate and change repeated text."
        ]
      ),
      note(
        "digital-documentation-note-4",
        "Text and Paragraph Formatting",
        "Formatting changes the appearance of text and paragraphs. Character formatting includes font family, size, colour, bold, italic and underline. Paragraph formatting includes alignment, indentation, line spacing and spacing before or after paragraphs. Left, right, centre and justified are common paragraph alignment options. Consistent formatting improves readability.",
        [
          "Bold, italic and underline are character formatting options.",
          "Font size controls the size of characters.",
          "Paragraph alignment controls how text is positioned.",
          "Indentation changes the distance of a paragraph from the margin.",
          "Line spacing controls vertical space between lines."
        ]
      ),
      note(
        "digital-documentation-note-5",
        "Page Formatting and Layout",
        "Page formatting controls the overall appearance of a document. Page settings include margins, orientation, paper size, headers, footers and page numbering. Portrait orientation is taller than it is wide, while landscape orientation is wider than it is tall. Headers appear in the upper page area and footers appear in the lower page area.",
        [
          "Margins define the blank space around page content.",
          "Portrait is vertical page orientation.",
          "Landscape is horizontal page orientation.",
          "Headers appear at the top of pages.",
          "Footers appear at the bottom of pages."
        ]
      ),
      note(
        "digital-documentation-note-6",
        "Tables, Images and Styles",
        "Tables arrange information in rows and columns. A cell is the intersection of a row and a column. Images can be inserted to support or illustrate document content. Styles are predefined sets of formatting settings that can be applied consistently to headings, paragraphs and other document elements. Styles help maintain a uniform appearance and make long documents easier to organise.",
        [
          "A table consists of rows, columns and cells.",
          "Images can make a document more informative.",
          "Styles apply consistent formatting.",
          "Heading styles help organise long documents.",
          "Objects should be positioned so they do not make the document difficult to read."
        ]
      )
    ],

    questions: [
      question(
        "digital-documentation-q1",
        "What is word-processing software? Give two examples.",
        "Word-processing software is an application used to create, edit, format and print text documents. Examples include LibreOffice Writer and Microsoft Word.",
        2,
        "Short Answer"
      ),
      question(
        "digital-documentation-q2",
        "Differentiate between Save and Save As.",
        "Save updates the current document. Save As creates a new copy or saves the document with a different name, location or file format.",
        2,
        "Short Answer"
      ),
      question(
        "digital-documentation-q3",
        "Explain the difference between character formatting and paragraph formatting.",
        "Character formatting changes the appearance of selected characters, such as font, size, bold and italic. Paragraph formatting changes paragraph layout, such as alignment, indentation and line spacing.",
        3,
        "Short Answer"
      ),
      question(
        "digital-documentation-q4",
        "What are headers and footers?",
        "A header is content placed in the upper area of a page, while a footer is content placed in the lower area. They may contain titles, dates, page numbers or other repeated information.",
        2,
        "Short Answer"
      ),
      question(
        "digital-documentation-q5",
        "Explain five useful features of word-processing software.",
        "Word processors allow users to create and save documents, edit text, format characters and paragraphs, insert tables and images, and set page layouts. They also provide tools such as spell checking, Find and Replace and printing.",
        5,
        "Long Answer"
      ),
      question(
        "digital-documentation-q6",
        "A student is preparing a school report with a title, headings, a table and page numbers. Which word-processing features should the student use?",
        "The student should use character formatting for the title, heading styles for section headings, the table tool for structured data, and page-number or footer options for numbering. Page layout settings can be used to adjust margins and orientation.",
        3,
        "Case Based"
      )
    ]
  },

  {
    id: "electronic-spreadsheet",
    title: "Electronic Spreadsheet",
    introduction:
      "An electronic spreadsheet is used to organise data in rows and columns, perform calculations, analyse information and create charts. This chapter covers cells, worksheets, formulas, functions, cell references, formatting and data visualisation.",

    notes: [
      note(
        "spreadsheet-note-1",
        "Introduction to Spreadsheets",
        "Spreadsheet software stores and works with data in a grid of rows and columns. LibreOffice Calc, Microsoft Excel and Google Sheets are examples. A spreadsheet file is commonly called a workbook, and it may contain one or more worksheets. Spreadsheets are useful for budgets, marksheets, attendance, calculations and data analysis.",
        [
          "A workbook contains worksheets.",
          "A worksheet is made up of rows and columns.",
          "Spreadsheets can perform automatic calculations.",
          "They can create charts and organise data."
        ]
      ),
      note(
        "spreadsheet-note-2",
        "Rows, Columns and Cells",
        "Rows run horizontally and are identified by numbers. Columns run vertically and are identified by letters in common spreadsheet applications. A cell is formed where a row and column meet. A cell address combines its column letter and row number, such as A1 or C5. The currently selected cell is called the active cell.",
        [
          "Rows are horizontal.",
          "Columns are vertical.",
          "A cell is the intersection of a row and a column.",
          "A1 means column A, row 1.",
          "The active cell is the currently selected cell."
        ]
      ),
      note(
        "spreadsheet-note-3",
        "Entering and Editing Data",
        "A spreadsheet cell can contain text, numbers, dates or formulas. To enter data, select a cell, type the value and confirm the entry. Data can be edited by selecting the cell and changing its contents. Copying and filling data can save time when the same pattern or formula is required across multiple cells.",
        [
          "Text labels describe data.",
          "Numbers can be used in calculations.",
          "Dates can be stored as date values.",
          "Formulas perform calculations.",
          "Always check entries for accuracy."
        ]
      ),
      note(
        "spreadsheet-note-4",
        "Formulas and Operators",
        "A formula is an expression used to calculate a result. In spreadsheet applications, formulas generally begin with an equals sign (=). Operators include + for addition, - for subtraction, * for multiplication and / for division. For example, =A1+B1 adds the values in cells A1 and B1. If referenced cell values change, the formula result is normally recalculated automatically.",
        [
          "Formulas generally begin with =.",
          "+ performs addition.",
          "- performs subtraction.",
          "* performs multiplication.",
          "/ performs division.",
          "Cell references allow formulas to use other cell values."
        ]
      ),
      note(
        "spreadsheet-note-5",
        "Common Spreadsheet Functions",
        "Functions are predefined formulas that perform common calculations. SUM adds values, AVERAGE calculates the arithmetic mean, MIN returns the smallest value, MAX returns the largest value and COUNT counts cells containing numbers. For example, =SUM(B2:B6) adds the numeric values in the range B2 through B6.",
        [
          "SUM(range) adds values.",
          "AVERAGE(range) calculates the mean.",
          "MIN(range) returns the smallest value.",
          "MAX(range) returns the largest value.",
          "COUNT(range) counts numeric entries."
        ]
      ),
      note(
        "spreadsheet-note-6",
        "Cell References",
        "A cell reference identifies a cell used in a formula. A relative reference, such as A1, changes when the formula is copied to another location. An absolute reference, such as $A$1, remains fixed when copied. A mixed reference fixes either the column or the row, such as $A1 or A$1. These references help create formulas that can be reused correctly.",
        [
          "Relative reference: A1.",
          "Absolute reference: $A$1.",
          "Mixed references: $A1 and A$1.",
          "Dollar signs fix the row or column in a reference."
        ]
      ),
      note(
        "spreadsheet-note-7",
        "Formatting and Charts",
        "Spreadsheet formatting makes data easier to read. Users can change number formats, fonts, borders, alignment and cell colours. Charts present data visually. Common chart types include column, bar, line and pie charts. A suitable chart makes patterns and comparisons easier to understand. The chart type should match the kind of data being presented.",
        [
          "Formatting improves readability.",
          "Number formats can display currency, percentages and dates.",
          "Column and bar charts compare categories.",
          "Line charts show changes over time.",
          "Pie charts show parts of a whole."
        ]
      )
    ],

    questions: [
      question(
        "spreadsheet-q1",
        "What is a spreadsheet? Give two examples of spreadsheet software.",
        "A spreadsheet is an application that organises data in rows and columns and allows calculations and analysis. Examples include LibreOffice Calc and Microsoft Excel.",
        2,
        "Short Answer"
      ),
      question(
        "spreadsheet-q2",
        "What is a cell address? Give an example.",
        "A cell address identifies a cell using its column letter and row number. For example, B4 refers to the cell in column B and row 4.",
        2,
        "Short Answer"
      ),
      question(
        "spreadsheet-q3",
        "Write a formula to add the values in cells A1 and B1.",
        "=A1+B1",
        1,
        "Short Answer"
      ),
      question(
        "spreadsheet-q4",
        "Differentiate between a formula and a function.",
        "A formula is an expression created to perform a calculation, such as =A1+B1. A function is a predefined formula that performs a particular operation, such as =SUM(A1:A5).",
        3,
        "Short Answer"
      ),
      question(
        "spreadsheet-q5",
        "Explain relative, absolute and mixed cell references with examples.",
        "A relative reference such as A1 changes when copied. An absolute reference such as $A$1 keeps both the column and row fixed. A mixed reference such as $A1 fixes the column, while A$1 fixes the row.",
        5,
        "Long Answer"
      ),
      question(
        "spreadsheet-q6",
        "A teacher stores marks in cells B2 to B6. Write formulas to calculate their total, average, highest and lowest marks.",
        "Total: =SUM(B2:B6). Average: =AVERAGE(B2:B6). Highest: =MAX(B2:B6). Lowest: =MIN(B2:B6).",
        4,
        "Case Based"
      ),
      question(
        "spreadsheet-q7",
        "Which chart would be suitable for showing how a student's marks change over several examinations? Explain.",
        "A line chart is suitable because it shows changes and trends over time or across a sequence of examinations.",
        2,
        "Short Answer"
      )
    ]
  },

  {
    id: "digital-presentation",
    title: "Digital Presentation",
    introduction:
      "Digital presentations communicate ideas using slides containing text, images, diagrams, tables, charts, audio and video. This chapter covers presentation software, slide design, layouts, themes, transitions, animations and effective presentation techniques.",

    notes: [
      note(
        "presentation-note-1",
        "Presentation Software",
        "Presentation software is used to create and display information through a sequence of slides. LibreOffice Impress, Microsoft PowerPoint and Google Slides are examples. Presentations are used in classrooms, meetings, seminars, training sessions and project demonstrations.",
        [
          "A presentation contains a sequence of slides.",
          "Impress, PowerPoint and Google Slides are examples.",
          "Slides can contain text, images, charts and multimedia.",
          "Presentations support visual communication."
        ]
      ),
      note(
        "presentation-note-2",
        "Slides and Layouts",
        "A slide is an individual page of a digital presentation. A slide layout defines the arrangement of placeholders for titles, text, pictures and other objects. Common layouts include title slide, title and content, two-content and blank slide. Choosing an appropriate layout helps organise information clearly.",
        [
          "A slide is one page of a presentation.",
          "Layouts arrange content placeholders.",
          "The title slide introduces the presentation.",
          "Consistent layouts improve organisation."
        ]
      ),
      note(
        "presentation-note-3",
        "Themes and Templates",
        "A theme is a coordinated set of design elements such as colours, fonts and effects. A template is a ready-made presentation design that may include layouts and sample content. Themes and templates help maintain a consistent visual style and reduce the time needed to design slides.",
        [
          "Themes provide coordinated visual design.",
          "Templates provide a ready-made starting point.",
          "Consistent fonts and colours improve readability.",
          "Design should support the message rather than distract from it."
        ]
      ),
      note(
        "presentation-note-4",
        "Inserting and Formatting Objects",
        "Slides can include text boxes, pictures, shapes, tables, charts, audio and video. Objects can be resized, moved, aligned and formatted. Images should be relevant and clear. Text should be concise, readable and arranged in a logical order. Too many objects can make a slide confusing.",
        [
          "Text boxes display written information.",
          "Pictures and diagrams explain ideas visually.",
          "Tables and charts organise data.",
          "Objects can be moved, resized and aligned.",
          "Avoid overcrowding slides."
        ]
      ),
      note(
        "presentation-note-5",
        "Transitions and Animations",
        "A transition is a visual effect that occurs when moving from one slide to another. Animation is an effect applied to an object within a slide, such as text or an image. Animations may control how an object appears, is emphasised or disappears. Effects should be used carefully so that they support the presentation rather than distract the audience.",
        [
          "Transitions occur between slides.",
          "Animations affect objects on a slide.",
          "Use effects consistently and purposefully.",
          "Excessive effects can distract the audience."
        ]
      ),
      note(
        "presentation-note-6",
        "Presentation Delivery and Good Design",
        "An effective presentation has a clear purpose, logical structure and readable slides. Use short points instead of long paragraphs, choose suitable font sizes and maintain sufficient contrast between text and background. Practise before presenting, speak clearly, maintain audience engagement and check the equipment in advance.",
        [
          "Begin with a clear introduction.",
          "Arrange information in a logical sequence.",
          "Use readable fonts and good colour contrast.",
          "Avoid unnecessary text and decorative effects.",
          "Practise speaking and manage time."
        ]
      )
    ],

    questions: [
      question(
        "presentation-q1",
        "What is presentation software? Give two examples.",
        "Presentation software is used to create and display information through slides. Examples include LibreOffice Impress and Microsoft PowerPoint.",
        2,
        "Short Answer"
      ),
      question(
        "presentation-q2",
        "What is a slide layout?",
        "A slide layout is a predefined arrangement of placeholders for content such as titles, text, images and other objects.",
        2,
        "Short Answer"
      ),
      question(
        "presentation-q3",
        "Differentiate between a transition and an animation.",
        "A transition is an effect that occurs when moving from one slide to another. An animation is an effect applied to an object within a slide.",
        2,
        "Short Answer"
      ),
      question(
        "presentation-q4",
        "What is the purpose of a theme in presentation software?",
        "A theme provides a coordinated design using elements such as colours, fonts and effects. It helps maintain a consistent appearance throughout the presentation.",
        2,
        "Short Answer"
      ),
      question(
        "presentation-q5",
        "Explain five principles of designing an effective presentation.",
        "Use a clear structure, concise text, readable fonts, suitable colour contrast and relevant images. Maintain consistency between slides and avoid unnecessary animations or overcrowding.",
        5,
        "Long Answer"
      ),
      question(
        "presentation-q6",
        "A student creates a slide containing several long paragraphs, many colours and multiple animations. Suggest improvements.",
        "The student should shorten the text into key points, use a consistent colour scheme, select readable fonts, remove unnecessary animations and use relevant visuals. The slide should focus on one main idea.",
        3,
        "Case Based"
      )
    ]
  },

  {
    id: "it-employability-skills",
    title: "Employability Skills",
    introduction:
      "Employability skills are the personal, social and professional abilities that help individuals work effectively and responsibly. This chapter introduces communication, self-management, basic ICT skills, entrepreneurial thinking and green skills.",

    notes: [
      note(
        "employability-note-1",
        "Communication Skills",
        "Communication is the process of exchanging information, ideas and feelings. It may be verbal, non-verbal or written. Effective communication requires clear language, active listening, suitable body language and feedback. A communication cycle generally includes a sender, message, channel, receiver and feedback.",
        [
          "Verbal communication uses spoken words.",
          "Non-verbal communication includes gestures and facial expressions.",
          "Written communication includes emails, letters and reports.",
          "Active listening improves understanding.",
          "Feedback helps confirm whether a message was understood."
        ]
      ),
      note(
        "employability-note-2",
        "Self-Management Skills",
        "Self-management means managing one's behaviour, time, emotions and responsibilities. It includes identifying personal strengths, setting goals, maintaining a positive attitude and working with discipline. Time management involves planning tasks, setting priorities and avoiding unnecessary delays. Stress-management techniques may include taking breaks, planning work and seeking support when needed.",
        [
          "Self-awareness means understanding one's strengths and areas for improvement.",
          "Goal setting gives direction to work.",
          "Time management helps complete tasks efficiently.",
          "A positive attitude supports learning.",
          "Healthy routines help manage stress."
        ]
      ),
      note(
        "employability-note-3",
        "Basic ICT Skills",
        "ICT stands for Information and Communication Technology. It involves using digital devices, software and communication networks to create, process, store and share information. Basic ICT skills include operating a computer, managing files, using applications, searching for information and communicating online safely.",
        [
          "ICT combines information technology and communication technology.",
          "File management includes creating, naming, saving and organising files.",
          "Digital tools support communication and productivity.",
          "Online information should be checked for reliability.",
          "Personal information should be protected."
        ]
      ),
      note(
        "employability-note-4",
        "Entrepreneurial Skills",
        "Entrepreneurship involves identifying opportunities, developing ideas and organising resources to create a product or service. Entrepreneurs often demonstrate creativity, initiative, problem-solving, planning and willingness to learn from setbacks. Entrepreneurship can create employment and help address customer or community needs.",
        [
          "Entrepreneurs identify opportunities.",
          "Creativity helps generate new ideas.",
          "Planning helps organise resources.",
          "Problem-solving supports decision-making.",
          "Entrepreneurship can create jobs and provide useful services."
        ]
      ),
      note(
        "employability-note-5",
        "Green Skills",
        "Green skills are the knowledge, values and abilities that support environmental protection and sustainable development. They include conserving energy and water, reducing waste, reusing materials and recycling. Sustainable practices aim to meet present needs without damaging the ability of future generations to meet their needs.",
        [
          "Save electricity and water.",
          "Reduce, reuse and recycle materials.",
          "Avoid unnecessary waste.",
          "Use resources responsibly.",
          "Sustainable development considers future generations."
        ]
      ),
      note(
        "employability-note-6",
        "Professional Behaviour and Teamwork",
        "Professional behaviour includes punctuality, responsibility, honesty, respect and willingness to learn. Teamwork involves cooperating with others to achieve a shared goal. Good team members listen to different viewpoints, complete their responsibilities, communicate clearly and resolve disagreements respectfully.",
        [
          "Be punctual and responsible.",
          "Respect other people's opinions.",
          "Complete assigned tasks.",
          "Share information clearly.",
          "Work together to solve problems."
        ]
      )
    ],

    questions: [
      question(
        "employability-q1",
        "What are employability skills?",
        "Employability skills are personal, social and professional abilities that help a person work effectively, communicate well and perform responsibilities in a workplace.",
        2,
        "Short Answer"
      ),
      question(
        "employability-q2",
        "Name three forms of communication.",
        "The three forms are verbal communication, non-verbal communication and written communication.",
        1,
        "Short Answer"
      ),
      question(
        "employability-q3",
        "What is active listening?",
        "Active listening means paying full attention to a speaker, understanding the message, asking relevant questions and responding appropriately.",
        2,
        "Short Answer"
      ),
      question(
        "employability-q4",
        "Explain any four self-management skills.",
        "Self-awareness helps identify strengths and weaknesses. Goal setting gives direction. Time management helps organise tasks. A positive attitude supports learning and persistence.",
        4,
        "Long Answer"
      ),
      question(
        "employability-q5",
        "What is entrepreneurship? Mention three qualities of an entrepreneur.",
        "Entrepreneurship is the process of identifying an opportunity and organising resources to create a product or service. Important qualities include creativity, initiative and problem-solving.",
        3,
        "Short Answer"
      ),
      question(
        "employability-q6",
        "Explain the importance of green skills with examples.",
        "Green skills encourage environmentally responsible behaviour and sustainable use of resources. Examples include saving electricity, conserving water, recycling materials and reducing waste.",
        3,
        "Short Answer"
      ),
      question(
        "employability-q7",
        "A group of students is preparing a project. One student does not listen to others and misses deadlines. Which employability skills should the student improve?",
        "The student should improve active listening, communication, teamwork, time management and responsibility. These skills help the group coordinate work and complete the project successfully.",
        3,
        "Case Based"
      )
    ]
  }
];

export default itChapters;
