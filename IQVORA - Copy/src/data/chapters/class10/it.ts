
import type { ChapterContent } from "../../types";

const note = (
  id: string,
  title: string,
  content: string,
  keyPoints: string[]
) => ({ id, title, content, keyPoints });

const question = (
  id: string,
  question: string,
  answer: string,
  marks: number,
  type: "MCQ" | "Short Answer" | "Long Answer" | "Case Based",
  explanation?: string
) => ({ id, question, answer, marks, type, explanation });

const chapter = (
  id: string,
  title: string,
  introduction: string,
  notes: ChapterContent["notes"],
  questions: ChapterContent["questions"]
): ChapterContent => ({ id, title, introduction, notes, questions });

export const itChapters: ChapterContent[] = [

  // 1. COMMUNICATION SKILLS

  chapter(
    "communication-skills",
    "Communication Skills",
    "Understand the communication process, its importance, types, barriers and the role of effective verbal and non-verbal communication.",
    [
      note("cs1", "Meaning and Importance of Communication",
        "Communication is the process of exchanging information, ideas, thoughts and feelings between two or more people. It helps individuals understand one another, share knowledge, build relationships and coordinate activities. Effective communication requires a clear message, a suitable medium and proper understanding by the receiver.",
        [
          "Communication involves a sender, message, medium and receiver.",
          "Feedback confirms whether the message was understood.",
          "Effective communication reduces misunderstandings.",
          "Communication is essential in personal and professional life."
        ]),
      note("cs2", "The Communication Cycle",
        "The communication cycle describes how information travels from one person to another. The sender develops an idea, encodes it into a message and sends it through a medium. The receiver decodes and understands the message, then provides feedback. The cycle may be affected by noise or other barriers.",
        [
          "Sender: person who initiates communication.",
          "Encoding: converting an idea into words, symbols or gestures.",
          "Message: information being communicated.",
          "Channel: medium used to send the message.",
          "Receiver: person who receives the message.",
          "Decoding: interpreting the message.",
          "Feedback: response from the receiver.",
          "Noise: anything that disturbs communication."
        ]),
      note("cs3", "Methods of Communication",
        "Verbal communication uses words and can be spoken or written. Non-verbal communication conveys information without words through facial expressions, gestures, posture and eye contact. Visual communication uses images, signs, charts, symbols and diagrams to communicate information.",
        [
          "Oral communication: conversations, meetings and speeches.",
          "Written communication: letters, emails and reports.",
          "Non-verbal communication: gestures, posture and expressions.",
          "Visual communication: graphs, signs and diagrams.",
          "Communication methods should suit the audience and purpose."
        ]),
      note("cs4", "Communication Barriers",
        "Communication barriers are obstacles that prevent a message from being understood correctly. Physical barriers include distance and noise. Linguistic barriers arise from differences in language or vocabulary. Cultural barriers involve differences in beliefs and customs. Emotional barriers may result from fear, anger or lack of confidence.",
        [
          "Physical barriers: noise, distance and poor connectivity.",
          "Language barriers: unfamiliar words and different languages.",
          "Cultural barriers: differences in customs and beliefs.",
          "Emotional barriers: stress, fear and anger.",
          "Organisational barriers: unclear instructions and hierarchy."
        ]),
      note("cs5", "Effective Communication and 7 Cs",
        "Effective communication is clear, concise, concrete, correct, coherent, complete and courteous. These principles help a person deliver information accurately and respectfully. Active listening, suitable body language and asking relevant questions also improve communication.",
        [
          "Clear: easy to understand.",
          "Concise: uses only necessary words.",
          "Concrete: specific and supported by facts.",
          "Correct: accurate information and language.",
          "Coherent: logically organised.",
          "Complete: contains necessary information.",
          "Courteous: respectful and polite."
        ]),
      note("cs6", "Writing Skills and Sentence Construction",
        "Good writing communicates ideas in a structured and understandable way. A sentence normally contains a subject and a predicate. Sentences may be declarative, interrogative, imperative or exclamatory. Proper grammar, punctuation, spelling and paragraph organisation make written communication effective.",
        [
          "Declarative sentences make statements.",
          "Interrogative sentences ask questions.",
          "Imperative sentences give instructions or requests.",
          "Exclamatory sentences express strong feelings.",
          "Use correct punctuation and spelling.",
          "Organise related ideas into paragraphs."
        ])
    ],
    [
      question("cs-q1", "Define communication.", "Communication is the process of exchanging information, ideas, thoughts and feelings between people.", 1, "Short Answer"),
      question("cs-q2", "What is feedback in the communication cycle?", "Feedback is the response given by the receiver to the sender. It helps determine whether the message has been understood.", 2, "Short Answer"),
      question("cs-q3", "Differentiate between verbal and non-verbal communication.", "Verbal communication uses spoken or written words. Non-verbal communication conveys messages through gestures, facial expressions, posture and other actions without relying on words.", 2, "Short Answer"),
      question("cs-q4", "Explain any four barriers to communication.", "Physical barriers include noise and distance. Linguistic barriers arise from differences in language. Cultural barriers result from different beliefs and customs. Emotional barriers include fear, stress and anger. These obstacles can prevent the receiver from understanding the intended message.", 4, "Long Answer"),
      question("cs-q5", "Explain the 7 Cs of effective communication.", "The 7 Cs are Clear, Concise, Concrete, Correct, Coherent, Complete and Courteous. A message should be understandable, brief, specific, accurate, logically organised, sufficiently detailed and respectful.", 5, "Long Answer"),
      question("cs-q6", "A student sends an unclear message to a teacher and receives an incorrect response. Which part of communication should the student improve?", "The student should improve the clarity and completeness of the message. The message should contain accurate details and use language that the receiver can understand.", 3, "Case Based")
    ]
  ),

  // 2. SELF-MANAGEMENT SKILLS

  chapter(
    "self-management-skills",
    "Self-Management Skills",
    "Learn how to manage emotions, develop confidence, set goals, organise time and maintain a positive approach towards challenges.",
    [
      note("sm1", "Meaning of Self-Management",
        "Self-management is the ability to control one's emotions, thoughts and behaviour in different situations. It includes taking responsibility, maintaining discipline, managing time and working towards goals. A person with good self-management skills can handle challenges and make thoughtful decisions.",
        [
          "Control emotions and behaviour.",
          "Take responsibility for actions.",
          "Maintain discipline and motivation.",
          "Set goals and monitor progress.",
          "Adapt to changing situations."
        ]),
      note("sm2", "Stress Management",
        "Stress is the physical or emotional response to challenging or demanding situations. A manageable amount of stress may encourage action, but excessive stress can affect concentration and performance. Healthy stress-management methods include planning, relaxation, exercise, adequate rest and seeking support when needed.",
        [
          "Identify the causes of stress.",
          "Plan tasks realistically.",
          "Use relaxation and breathing exercises.",
          "Maintain a balanced routine.",
          "Talk to a trusted person when necessary."
        ]),
      note("sm3", "Self-Awareness and Self-Motivation",
        "Self-awareness means understanding one's own strengths, weaknesses, interests, values and emotions. Self-motivation is the ability to encourage oneself to take action and continue working towards a goal without depending entirely on external rewards.",
        [
          "Recognise personal strengths and weaknesses.",
          "Understand interests and values.",
          "Develop confidence through preparation.",
          "Use positive thinking.",
          "Learn from mistakes instead of giving up."
        ]),
      note("sm4", "Goal Setting",
        "A goal is a target that a person wants to achieve. Effective goals should follow the SMART framework: Specific, Measurable, Achievable, Realistic or Relevant, and Time-bound. Breaking a large goal into smaller tasks makes it easier to manage and track.",
        [
          "Specific: clearly defines the target.",
          "Measurable: progress can be checked.",
          "Achievable: possible with available resources.",
          "Relevant: meaningful to the person.",
          "Time-bound: has a deadline.",
          "Review progress regularly."
        ]),
      note("sm5", "Time Management",
        "Time management means planning and organising how time is used. It helps people complete important tasks, avoid unnecessary delays and balance different responsibilities. Prioritising tasks, creating schedules and avoiding distractions are useful techniques.",
        [
          "Prepare a daily or weekly timetable.",
          "Prioritise important tasks.",
          "Divide large tasks into smaller steps.",
          "Avoid unnecessary distractions.",
          "Keep time for rest and revision.",
          "Review completed work."
        ]),
      note("sm6", "Self-Confidence and Positive Thinking",
        "Self-confidence is belief in one's ability to perform tasks and face challenges. Positive thinking involves approaching situations with a constructive attitude while remaining realistic. Confidence can develop through preparation, practice, learning and recognising progress.",
        [
          "Accept that mistakes are part of learning.",
          "Prepare before performing a task.",
          "Focus on solutions rather than only problems.",
          "Avoid unfair comparisons.",
          "Recognise personal progress."
        ])
    ],
    [
      question("sm-q1", "What is self-management?", "Self-management is the ability to manage one's emotions, thoughts, behaviour, time and responsibilities effectively.", 1, "Short Answer"),
      question("sm-q2", "What does SMART stand for?", "SMART stands for Specific, Measurable, Achievable, Relevant and Time-bound.", 2, "Short Answer"),
      question("sm-q3", "Mention four techniques for managing stress.", "Planning tasks, practising relaxation, maintaining a balanced routine and seeking support from trusted people are useful stress-management techniques.", 2, "Short Answer"),
      question("sm-q4", "Differentiate between self-awareness and self-motivation.", "Self-awareness means understanding one's strengths, weaknesses, interests and emotions. Self-motivation means encouraging oneself to take action and continue working towards goals.", 3, "Short Answer"),
      question("sm-q5", "Explain the importance of time management.", "Time management helps people organise their activities, complete tasks within deadlines and avoid unnecessary stress. It allows important tasks to receive priority, reduces procrastination and creates a balance between work and rest. Timetables, task lists and regular progress reviews are useful methods.", 5, "Long Answer"),
      question("sm-q6", "A student has several assignments due on the same day. Suggest a self-management strategy.", "The student should list all assignments, identify their deadlines and importance, divide larger assignments into smaller tasks and prepare a realistic timetable. Progress should be reviewed regularly, with breaks included to maintain concentration.", 3, "Case Based")
    ]
  ),

  // 3. ICT SKILLS

  chapter(
    "ict-skills",
    "ICT Skills",
    "Understand information and communication technology, computer hardware and software, operating systems, file management and safe digital practices.",
    [
      note("ict1", "Introduction to ICT",
        "Information and Communication Technology (ICT) refers to technologies used to create, store, process and exchange information. Computers, smartphones, networks, the internet and communication applications are examples of ICT. ICT is used in education, business, healthcare, banking and entertainment.",
        [
          "ICT combines computing and communication technologies.",
          "It helps store and process information.",
          "It supports fast communication.",
          "It is widely used in education and workplaces."
        ]),
      note("ict2", "Computer Hardware and Software",
        "Hardware refers to the physical parts of a computer that can be touched, such as the keyboard, monitor, processor and storage devices. Software consists of programs and instructions that tell the hardware what to do. Hardware and software work together to perform computing tasks.",
        [
          "Input devices: keyboard, mouse and scanner.",
          "Output devices: monitor, printer and speakers.",
          "Processing device: CPU.",
          "Storage devices: HDD, SSD and pen drive.",
          "System software manages computer operations.",
          "Application software performs user-oriented tasks."
        ]),
      note("ict3", "Operating System",
        "An operating system is system software that manages computer hardware and software resources. It provides an interface through which users interact with a computer. Examples include Windows, Linux, macOS, Android and iOS.",
        [
          "Manages memory and processor resources.",
          "Controls input and output devices.",
          "Organises files and folders.",
          "Provides a user interface.",
          "Supports application programs."
        ]),
      note("ict4", "File and Folder Management",
        "A file is a collection of related information stored with a name. A folder is used to organise files and other folders. File management includes creating, saving, renaming, copying, moving, searching and deleting files. File extensions indicate the type or format of a file.",
        [
          "Create meaningful file and folder names.",
          "Use folders to organise related documents.",
          "Save files in appropriate locations.",
          "Use extensions to identify file formats.",
          "Keep backup copies of important files."
        ]),
      note("ict5", "Computer Maintenance",
        "Computer maintenance keeps a system reliable and efficient. It includes keeping software updated, removing unnecessary files, using appropriate security software, maintaining backups and protecting the device from physical damage.",
        [
          "Install updates from trusted sources.",
          "Use suitable antivirus protection.",
          "Back up important information.",
          "Keep devices clean and properly ventilated.",
          "Avoid installing unknown software."
        ]),
      note("ict6", "Internet and Digital Safety",
        "The internet connects computers and devices worldwide. It provides access to information, communication and online services. Safe internet use requires strong passwords, careful sharing of personal information, secure websites and awareness of phishing, malware and suspicious links.",
        [
          "Use unique and strong passwords.",
          "Enable multi-factor authentication where available.",
          "Avoid suspicious links and attachments.",
          "Do not share sensitive personal information unnecessarily.",
          "Use trusted websites and applications.",
          "Log out of shared devices."
        ])
    ],
    [
      question("ict-q1", "What is ICT?", "ICT stands for Information and Communication Technology. It refers to technologies used to create, store, process and exchange information.", 1, "Short Answer"),
      question("ict-q2", "Differentiate between hardware and software.", "Hardware consists of physical computer components such as a keyboard and monitor. Software consists of programs and instructions that control or use the hardware.", 2, "Short Answer"),
      question("ict-q3", "What is an operating system? Give two examples.", "An operating system is system software that manages hardware and software resources and provides an interface for users. Windows and Linux are examples.", 2, "Short Answer"),
      question("ict-q4", "Explain four functions of an operating system.", "An operating system manages memory, controls input and output devices, organises files and folders, and provides a user interface. It also helps applications access system resources.", 4, "Long Answer"),
      question("ict-q5", "Explain five practices for safe internet use.", "Use strong and unique passwords, enable additional authentication, avoid suspicious links, protect personal information and use trusted websites. Users should also keep software updated and log out of shared devices.", 5, "Long Answer"),
      question("ict-q6", "A student receives an email asking for their password through an unfamiliar link. What should the student do?", "The student should not open the suspicious link or share the password. They should verify the sender through an official channel and report the message as phishing if appropriate.", 3, "Case Based")
    ]
  ),

  // 4. ENTREPRENEURIAL SKILLS

  chapter(
    "entrepreneurial-skills",
    "Entrepreneurial Skills",
    "Explore entrepreneurship, the qualities of successful entrepreneurs, business opportunities, risk-taking and the role of enterprises in economic development.",
    [
      note("es1", "Meaning of Entrepreneurship",
        "Entrepreneurship is the process of identifying a business opportunity, organising resources and creating an enterprise to provide products or services. An entrepreneur takes responsibility for planning and managing the enterprise while accepting the risks involved.",
        [
          "Entrepreneurship involves creating and managing an enterprise.",
          "Entrepreneurs identify opportunities.",
          "They organise resources and make decisions.",
          "They take calculated risks.",
          "They aim to create value for customers."
        ]),
      note("es2", "Qualities of an Entrepreneur",
        "Successful entrepreneurs often demonstrate creativity, confidence, leadership, problem-solving ability, decision-making skills and persistence. They are willing to learn from failure and adapt their plans when circumstances change.",
        [
          "Self-confidence.",
          "Creativity and innovation.",
          "Leadership and communication.",
          "Decision-making and problem-solving.",
          "Persistence and willingness to learn.",
          "Ability to take calculated risks."
        ]),
      note("es3", "Functions of an Entrepreneur",
        "An entrepreneur identifies a business opportunity, prepares a plan, arranges finance and other resources, organises operations, recruits people when required and monitors business performance. Entrepreneurs also respond to changing customer needs.",
        [
          "Identifying business opportunities.",
          "Preparing business plans.",
          "Arranging resources and finance.",
          "Organising production or services.",
          "Managing risks and uncertainty.",
          "Monitoring performance."
        ]),
      note("es4", "Entrepreneurship and Society",
        "Entrepreneurship contributes to economic development by creating employment, introducing new products and services, encouraging innovation and improving the availability of goods. Enterprises can also support local communities and generate income.",
        [
          "Creates employment opportunities.",
          "Encourages innovation.",
          "Supports economic growth.",
          "Improves availability of products and services.",
          "Can contribute to community development."
        ]),
      note("es5", "Entrepreneurship Myths",
        "Common myths include the belief that entrepreneurs are born rather than developed, that every entrepreneur must have a completely original idea, or that successful businesses require unlimited money. In reality, entrepreneurial skills can be learned and developed through experience, education and practice.",
        [
          "Entrepreneurs can develop skills through learning.",
          "A business idea need not be completely new.",
          "Planning and resource management matter.",
          "Failure can provide useful lessons.",
          "Success is not guaranteed by taking risks."
        ]),
      note("es6", "Business Opportunities and Risks",
        "A business opportunity exists when a product or service can meet a customer need. Entrepreneurs study customers, competition, available resources and market conditions before making decisions. Risk is the possibility that an outcome may differ from expectations. Calculated risk-taking involves evaluating possible benefits and losses before acting.",
        [
          "Identify a genuine customer need.",
          "Study the target market.",
          "Consider competitors and resources.",
          "Estimate costs and possible returns.",
          "Evaluate risks before making decisions."
        ])
    ],
    [
      question("es-q1", "Who is an entrepreneur?", "An entrepreneur is a person who identifies a business opportunity, organises resources and starts or manages an enterprise while accepting business risks.", 2, "Short Answer"),
      question("es-q2", "Mention four qualities of a successful entrepreneur.", "Creativity, self-confidence, leadership and problem-solving ability are important entrepreneurial qualities.", 2, "Short Answer"),
      question("es-q3", "What is a calculated risk?", "A calculated risk is a risk taken after considering possible outcomes, benefits, losses and available resources.", 2, "Short Answer"),
      question("es-q4", "Explain four contributions of entrepreneurship to society.", "Entrepreneurship creates employment, encourages innovation, supports economic growth and improves the availability of products and services. It may also support local communities and generate income.", 4, "Long Answer"),
      question("es-q5", "Explain the major functions of an entrepreneur.", "An entrepreneur identifies business opportunities, prepares a business plan, arranges finance and other resources, organises business activities, manages employees and monitors performance. Entrepreneurs also evaluate risks and adapt to changes in customer needs and market conditions.", 5, "Long Answer"),
      question("es-q6", "A student notices that people in the neighbourhood need affordable stationery. How could this become a business opportunity?", "The student could research customer needs, estimate demand, study competitors, calculate costs and identify suppliers. If the idea is practical and can serve customers sustainably, the student could prepare a business plan.", 3, "Case Based")
    ]
  ),

  // 5. GREEN SKILLS

  chapter(
    "green-skills",
    "Green Skills",
    "Understand sustainable development, environmental protection, green jobs, resource conservation and responsible consumption.",
    [
      note("gs1", "Sustainable Development",
        "Sustainable development means meeting present needs without compromising the ability of future generations to meet their own needs. It requires balancing economic development, social well-being and environmental protection.",
        [
          "Meet present needs responsibly.",
          "Protect resources for future generations.",
          "Balance economic, social and environmental goals.",
          "Reduce pollution and unnecessary waste."
        ]),
      note("gs2", "Environmental Challenges",
        "Environmental challenges include air and water pollution, climate change, deforestation, loss of biodiversity and excessive waste. These problems affect ecosystems, human health and the availability of natural resources.",
        [
          "Air pollution affects health and ecosystems.",
          "Water pollution damages aquatic environments.",
          "Deforestation reduces habitats.",
          "Climate change affects weather patterns.",
          "Excessive waste puts pressure on the environment."
        ]),
      note("gs3", "Conservation of Resources",
        "Natural resources such as water, forests, minerals and fossil fuels are essential for life and economic activity. Conservation involves using resources carefully, reducing waste and protecting ecosystems. Renewable energy sources can reduce dependence on fossil fuels.",
        [
          "Save water and electricity.",
          "Use resources efficiently.",
          "Protect forests and wildlife.",
          "Prefer renewable energy where practical.",
          "Reuse and recycle materials."
        ]),
      note("gs4", "The 3 Rs",
        "The 3 Rs are Reduce, Reuse and Recycle. Reduce means minimising resource consumption and waste. Reuse means using an item again rather than throwing it away. Recycle means processing waste materials into new products.",
        [
          "Reduce: avoid unnecessary consumption.",
          "Reuse: use items again.",
          "Recycle: convert waste into usable materials.",
          "The order encourages prevention of waste first."
        ]),
      note("gs5", "Green Economy and Green Jobs",
        "A green economy aims to improve human well-being while reducing environmental risks. Green jobs contribute to preserving or restoring the environment. Examples include work in renewable energy, sustainable agriculture, waste management, environmental research and energy-efficient construction.",
        [
          "Green jobs support environmental protection.",
          "Renewable energy creates employment opportunities.",
          "Waste management supports resource recovery.",
          "Sustainable agriculture reduces environmental impact.",
          "A green economy supports long-term development."
        ]),
      note("gs6", "Environmental Responsibility",
        "Individuals, communities, industries and governments all have roles in environmental protection. Responsible actions include saving energy, using public transport when practical, reducing single-use materials, planting trees and following proper waste-disposal practices.",
        [
          "Avoid unnecessary plastic use.",
          "Segregate waste where facilities exist.",
          "Save water and electricity.",
          "Support responsible production and consumption.",
          "Participate in environmental awareness activities."
        ])
    ],
    [
      question("gs-q1", "Define sustainable development.", "Sustainable development means meeting present needs without compromising the ability of future generations to meet their own needs.", 2, "Short Answer"),
      question("gs-q2", "What are the 3 Rs?", "The 3 Rs are Reduce, Reuse and Recycle.", 1, "Short Answer"),
      question("gs-q3", "What is a green job?", "A green job is work that contributes to preserving or restoring the environment, such as work in renewable energy or waste management.", 2, "Short Answer"),
      question("gs-q4", "Explain the importance of conserving natural resources.", "Conservation protects resources for future generations, reduces environmental damage, supports ecosystems and encourages efficient use of materials and energy.", 3, "Short Answer"),
      question("gs-q5", "Explain the 3 Rs with examples.", "Reduce means avoiding unnecessary consumption, such as refusing an unnecessary disposable item. Reuse means using an item again, such as reusing a container. Recycle means processing waste materials into new products, such as recycling paper. These practices reduce waste and conserve resources.", 5, "Long Answer"),
      question("gs-q6", "A school produces a large amount of paper waste. Suggest an environmentally responsible plan.", "The school can reduce unnecessary printing, reuse one-sided paper for rough work, collect paper separately for recycling and encourage digital sharing of suitable materials. Awareness activities can help students follow these practices.", 3, "Case Based")
    ]
  ),

  // 6. DIGITAL DOCUMENTATION

  chapter(
    "digital-documentation",
    "Digital Documentation",
    "Learn advanced word-processing concepts using LibreOffice Writer, including styles, images, templates, tables of contents and document collaboration.",
    [
      note("dd1", "Introduction to Digital Documentation",
        "Digital documentation involves creating, editing, formatting, storing and sharing documents using a word processor. LibreOffice Writer is a word-processing application used to prepare letters, reports, assignments and other documents. It supports text formatting, images, tables, styles and page layouts.",
        [
          "Writer is a word-processing application.",
          "Documents can contain text, images and tables.",
          "Formatting improves readability.",
          "Documents can be saved and exported into different formats."
        ]),
      note("dd2", "Styles in Writer",
        "A style is a collection of formatting settings that can be applied to text, paragraphs, pages or lists. Styles maintain consistency throughout a document and make large documents easier to format. Paragraph styles control paragraph-level formatting, while character styles control selected characters.",
        [
          "Paragraph styles apply formatting to paragraphs.",
          "Character styles format selected characters.",
          "Page styles control page layout.",
          "List styles control numbering and bullets.",
          "Styles allow consistent formatting across documents."
        ]),
      note("dd3", "Creating and Updating Styles",
        "Styles can be selected from the Styles interface or created and modified according to document requirements. Updating a style can automatically change all content that uses that style. This is more efficient than formatting every heading separately.",
        [
          "Choose an existing style.",
          "Modify its formatting properties.",
          "Create new styles when necessary.",
          "Apply styles consistently.",
          "Update styles to change repeated formatting."
        ]),
      note("dd4", "Images and Text Wrapping",
        "Images can be inserted into a document to support explanations and improve presentation. Text wrapping determines how text is positioned around an image. Common wrapping options include no wrap, before, after, parallel, through and optimal, depending on the application version and layout.",
        [
          "Insert images from available files.",
          "Resize images while maintaining proportions.",
          "Use anchors to control image positioning.",
          "Choose suitable text-wrapping options.",
          "Use captions to describe images."
        ]),
      note("dd5", "Tables of Contents",
        "A table of contents lists document headings and their page numbers. In Writer, it is generally generated using heading styles. When the document changes, the table of contents can be updated so that its entries and page numbers remain accurate.",
        [
          "Apply heading styles to headings.",
          "Insert a table of contents.",
          "Use heading levels to create hierarchy.",
          "Update the table after document changes.",
          "A structured document is easier to navigate."
        ]),
      note("dd6", "Templates",
        "A template is a pre-designed document that contains reusable formatting, layout and other settings. Templates save time and maintain consistency when creating multiple documents of the same type, such as reports, letters and certificates.",
        [
          "Templates provide a reusable document structure.",
          "They save formatting time.",
          "They help maintain a consistent appearance.",
          "Templates can include styles and page layouts."
        ]),
      note("dd7", "Working with Tables and Document Protection",
        "Tables organise information into rows and columns. They can be inserted, formatted and modified to present structured information. Document protection features can restrict editing or help protect content, depending on the file format and application settings.",
        [
          "Rows run horizontally.",
          "Columns run vertically.",
          "Cells contain individual entries.",
          "Tables can be formatted for clarity.",
          "Protect important documents where appropriate."
        ])
    ],
    [
      question("dd-q1", "What is LibreOffice Writer?", "LibreOffice Writer is a word-processing application used to create, edit, format and print digital documents.", 1, "Short Answer"),
      question("dd-q2", "What is a style in Writer?", "A style is a collection of formatting settings that can be applied to text, paragraphs, pages or lists to maintain consistent formatting.", 2, "Short Answer"),
      question("dd-q3", "Differentiate between paragraph style and character style.", "A paragraph style controls formatting for an entire paragraph, while a character style controls formatting applied to selected characters or text.", 2, "Short Answer"),
      question("dd-q4", "Why are heading styles important when creating a table of contents?", "Heading styles provide a structured hierarchy that Writer can use to generate table-of-contents entries automatically. They also help maintain consistent heading formatting.", 3, "Short Answer"),
      question("dd-q5", "Explain the advantages of using templates.", "Templates save time by providing a reusable layout and formatting structure. They maintain consistency across documents, reduce repetitive work and can include predefined styles, page settings and other design elements.", 3, "Short Answer"),
      question("dd-q6", "What is text wrapping around an image?", "Text wrapping controls how text is positioned in relation to an inserted image. It allows the document layout to place text beside, around or separately from the image.", 2, "Short Answer"),
      question("dd-q7", "A student is preparing a 30-page project report. Explain how styles and a table of contents can help.", "The student can apply heading styles to chapter titles and subheadings to maintain consistent formatting. Writer can then generate a table of contents using these headings. If the document changes, the table can be updated rather than recreated manually.", 5, "Case Based")
    ]
  ),

  // 7. ELECTRONIC SPREADSHEET

  chapter(
    "electronic-spreadsheet",
    "Electronic Spreadsheet",
    "Learn advanced spreadsheet operations using LibreOffice Calc, including formulas, functions, references, charts, scenarios and data consolidation.",
    [
      note("ss1", "Introduction to Spreadsheets",
        "An electronic spreadsheet is an application used to organise, calculate, analyse and present data. LibreOffice Calc is a spreadsheet application. A spreadsheet contains rows, columns and cells. Each cell has an address formed from its column letter and row number, such as A1 or C5.",
        [
          "A workbook contains one or more sheets.",
          "Rows are identified by numbers.",
          "Columns are identified by letters.",
          "A cell is the intersection of a row and column.",
          "A cell address identifies its location."
        ]),
      note("ss2", "Formulas and Functions",
        "A formula is an expression entered into a cell to perform a calculation. Formulas generally begin with an equals sign. A function is a predefined formula that performs a particular operation. Examples include SUM, AVERAGE, MAX, MIN and COUNT.",
        [
          "=SUM(A1:A5) adds values in the range.",
          "=AVERAGE(A1:A5) calculates the mean.",
          "=MAX(A1:A5) returns the largest value.",
          "=MIN(A1:A5) returns the smallest value.",
          "=COUNT(A1:A5) counts cells containing numbers."
        ]),
      note("ss3", "Cell References",
        "Cell references identify the cells used in formulas. Relative references change when a formula is copied to another location. Absolute references remain fixed, using dollar signs before the column and row, such as $A$1. Mixed references fix either the row or the column.",
        [
          "Relative reference: A1.",
          "Absolute reference: $A$1.",
          "Mixed reference: $A1 or A$1.",
          "References help formulas use existing data.",
          "Correct reference types prevent calculation errors."
        ]),
      note("ss4", "Conditional Functions",
        "Conditional functions perform calculations based on specified conditions. The IF function checks a condition and returns one result when it is true and another when it is false. Functions such as COUNTIF and SUMIF count or add values that satisfy a condition.",
        [
          '=IF(A1>=40;"Pass";"Fail") checks a condition.',
          '=COUNTIF(A1:A10;">=40") counts matching values.',
          '=SUMIF(A1:A10;">=40";B1:B10) adds corresponding values.',
          "Conditions may use comparison operators.",
          "Text criteria may need quotation marks."
        ]),
      note("ss5", "Sorting and Filtering",
        "Sorting arranges data in a particular order, such as ascending or descending. Filtering displays only records that meet selected conditions while hiding other records temporarily. These tools make large datasets easier to examine.",
        [
          "Sort data alphabetically or numerically.",
          "Use ascending or descending order.",
          "Apply filters to display selected records.",
          "Clear filters to display all records again.",
          "Keep related rows together when sorting."
        ]),
      note("ss6", "Charts and Data Visualisation",
        "Charts present numerical information visually. Common chart types include column, bar, line and pie charts. A suitable chart makes comparisons, trends and proportions easier to understand. The chart type should match the nature of the data.",
        [
          "Column and bar charts compare categories.",
          "Line charts show changes over time.",
          "Pie charts show proportions of a whole.",
          "Use clear titles and labels.",
          "Avoid unnecessary visual complexity."
        ]),
      note("ss7", "What-if Analysis and Scenarios",
        "What-if analysis examines how changing input values affects calculated results. Scenarios store different sets of input values so that outcomes can be compared. This is useful for budgets, planning and decision-making.",
        [
          "A scenario stores a set of input values.",
          "Different scenarios can be compared.",
          "Changing assumptions can reveal possible outcomes.",
          "Useful for planning and forecasting."
        ]),
      note("ss8", "Data Consolidation and Linking Sheets",
        "Data consolidation combines information from multiple ranges or sheets into a summary. Linking sheets allows a formula in one sheet to refer to data in another sheet. These features help organise information and reduce repeated data entry.",
        [
          "Consolidation combines information from different ranges.",
          "Linked cells can update when source data changes.",
          "Sheet references identify data in another sheet.",
          "Check source ranges before consolidating."
        ])
    ],
    [
      question("ss-q1", "What is a cell address?", "A cell address identifies a cell using its column letter and row number, such as B4.", 1, "Short Answer"),
      question("ss-q2", "What is the difference between a formula and a function?", "A formula is an expression created to perform a calculation. A function is a predefined formula that performs a specific operation, such as SUM or AVERAGE.", 2, "Short Answer"),
      question("ss-q3", "Differentiate between relative and absolute cell references.", "A relative reference changes when a formula is copied to another cell. An absolute reference, such as $A$1, remains fixed when copied.", 2, "Short Answer"),
      question("ss-q4", "Write formulas to calculate the total, average and highest value in cells B2 to B10.", "Total: =SUM(B2:B10). Average: =AVERAGE(B2:B10). Highest value: =MAX(B2:B10).", 3, "Short Answer"),
      question("ss-q5", "Explain sorting and filtering in a spreadsheet.", "Sorting rearranges data into a selected order, such as ascending or descending. Filtering displays only records that satisfy specified conditions while temporarily hiding the remaining records. Both features help analyse large datasets.", 3, "Short Answer"),
      question("ss-q6", "A teacher wants to count students who scored at least 40 marks in cells C2 to C31. Write a suitable formula.", "The formula is =COUNTIF(C2:C31;\">=40\"). It counts the cells in the specified range that contain values greater than or equal to 40.", 2, "Short Answer"),
      question("ss-q7", "A shop wants to compare expected profit under different selling prices. Which spreadsheet feature can help, and why?", "What-if analysis and scenarios can help. The shop can store different selling-price assumptions and compare the resulting profit values without manually rebuilding the spreadsheet each time.", 3, "Case Based"),
      question("ss-q8", "Explain relative, absolute and mixed references with examples.", "A relative reference such as A1 changes when copied. An absolute reference such as $A$1 fixes both the column and row. A mixed reference such as $A1 fixes the column but allows the row to change, while A$1 fixes the row but allows the column to change.", 5, "Long Answer")
    ]
  ),

  // 8. DATABASE MANAGEMENT SYSTEM

  chapter(
    "database-management",
    "Database Management System",
    "Understand databases, DBMS concepts, relational tables, keys, relationships, queries, forms and reports using database software.",
    [
      note("db1", "Introduction to Database",
        "A database is an organised collection of related data that can be stored, accessed, managed and updated. A Database Management System (DBMS) is software used to create and manage databases. It allows users to insert, retrieve, modify and delete information.",
        [
          "Database: organised collection of related data.",
          "DBMS: software used to manage databases.",
          "A database supports efficient data retrieval.",
          "Examples of DBMS include LibreOffice Base, MySQL and PostgreSQL."
        ]),
      note("db2", "Advantages of DBMS",
        "A DBMS helps organise information, reduce unnecessary duplication, improve data consistency and control access. It also supports searching, updating and reporting. Proper database management can improve data security and reliability.",
        [
          "Reduces unnecessary data duplication.",
          "Improves data organisation.",
          "Supports data searching and updating.",
          "Can control access to information.",
          "Helps maintain data consistency."
        ]),
      note("db3", "Relational Database Concepts",
        "A relational database stores information in tables. A table consists of rows and columns. Each row represents a record, while each column represents a field or attribute. Related tables can be connected using common fields.",
        [
          "Table: collection of related records.",
          "Record: one complete row of information.",
          "Field: a column describing one attribute.",
          "Data type defines the kind of value stored.",
          "Tables can be linked through relationships."
        ]),
      note("db4", "Primary and Foreign Keys",
        "A primary key uniquely identifies each record in a table. It must contain unique values and should not be empty. A foreign key is a field that refers to a primary key in another table. Foreign keys help establish relationships between tables.",
        [
          "Primary key uniquely identifies a record.",
          "Primary-key values must be unique.",
          "A primary key should not contain NULL values.",
          "Foreign key refers to a key in another table.",
          "Keys help maintain relationships and integrity."
        ]),
      note("db5", "Relationships Between Tables",
        "Relationships connect records in different tables. A one-to-one relationship connects one record in a table to one record in another table. A one-to-many relationship allows one record to relate to several records. A many-to-many relationship allows multiple records on both sides to be related, usually through a linking table.",
        [
          "One-to-one: one record relates to one record.",
          "One-to-many: one record relates to multiple records.",
          "Many-to-many: multiple records relate to multiple records.",
          "Linking tables can implement many-to-many relationships."
        ]),
      note("db6", "Queries",
        "A query retrieves or manipulates selected information from a database. Queries can use conditions to display records that match specific requirements. They are useful when a database contains many records and users need only a particular subset of information.",
        [
          "Queries retrieve selected records.",
          "Conditions restrict the results.",
          "Queries can use multiple fields.",
          "Sorting can organise query results.",
          "SQL is a language commonly used to work with databases."
        ]),
      note("db7", "Forms and Reports",
        "A form provides a user-friendly interface for entering, viewing or editing database records. A report presents selected database information in an organised, printable format. Forms focus on data interaction, while reports focus on presentation.",
        [
          "Forms help users enter and edit records.",
          "Reports organise information for presentation.",
          "Both can use data from tables or queries.",
          "Clear layouts improve usability."
        ]),
      note("db8", "Database Design and Data Integrity",
        "Good database design organises information into suitable tables and reduces unnecessary duplication. Data integrity means maintaining accurate, valid and consistent data. Suitable data types, keys, relationships and validation rules help protect database quality.",
        [
          "Choose suitable fields and data types.",
          "Avoid unnecessary repeated information.",
          "Use primary and foreign keys correctly.",
          "Apply validation rules where appropriate.",
          "Maintain accurate and consistent records."
        ])
    ],
    [
      question("db-q1", "What is a database?", "A database is an organised collection of related information that can be stored, accessed, managed and updated.", 1, "Short Answer"),
      question("db-q2", "What is a DBMS?", "A Database Management System is software used to create, organise, access, update and manage databases.", 2, "Short Answer"),
      question("db-q3", "Differentiate between a record and a field.", "A record is a complete row of information about one item or person. A field is a column that stores one particular attribute, such as name or age.", 2, "Short Answer"),
      question("db-q4", "Explain primary and foreign keys.", "A primary key uniquely identifies each record in a table. A foreign key is a field that refers to a key in another table and helps establish a relationship between the tables.", 3, "Short Answer"),
      question("db-q5", "Explain the three common types of relationships in a relational database.", "One-to-one connects one record with one record. One-to-many connects one record with several records. Many-to-many allows multiple records in one table to relate to multiple records in another table, usually through a linking table.", 5, "Long Answer"),
      question("db-q6", "Differentiate between a form and a report.", "A form provides an interface for entering, viewing or editing data. A report presents selected database information in an organised format, often for printing or sharing.", 2, "Short Answer"),
      question("db-q7", "A school database contains student details and examination records. Explain how tables and keys could be used to organise the information.", "A Student table can store student details with StudentID as its primary key. An Examination table can store examination records with its own primary key and StudentID as a foreign key. This links each examination record to the correct student while avoiding unnecessary repetition of student details.", 5, "Case Based"),
      question("db-q8", "Why is data integrity important in a database?", "Data integrity ensures that stored information remains accurate, valid and consistent. It helps prevent incorrect entries, broken relationships and unreliable results.", 3, "Short Answer")
    ]
  ),

  // 9. MAINTAIN HEALTHY, SAFE AND SECURE WORKING ENVIRONMENT

  chapter(
    "workplace-safety",
    "Maintain Healthy, Safe and Secure Working Environment",
    "Learn workplace health and safety principles, ergonomics, hazard identification, emergency procedures and secure working practices.",
    [
      note("ws1", "Workplace Health and Safety",
        "A healthy and safe workplace protects people from injury, illness and unnecessary risks. Workplace safety involves identifying hazards, following safety procedures, maintaining equipment and ensuring that employees know how to respond to emergencies.",
        [
          "Follow workplace safety instructions.",
          "Identify hazards before starting work.",
          "Keep work areas clean and organised.",
          "Use equipment correctly.",
          "Report unsafe conditions."
        ]),
      note("ws2", "Hazards and Risks",
        "A hazard is anything that has the potential to cause harm. A risk is the likelihood that harm may occur and the possible seriousness of its consequences. Examples include exposed electrical wires, wet floors, poor lighting and unsafe equipment.",
        [
          "Physical hazards: noise, heat and poor lighting.",
          "Electrical hazards: damaged cables and faulty equipment.",
          "Chemical hazards: harmful substances.",
          "Biological hazards: germs and infectious materials.",
          "Ergonomic hazards: poor posture and unsuitable workstation design."
        ]),
      note("ws3", "Ergonomics",
        "Ergonomics involves designing workspaces and tasks to suit the people using them. Proper ergonomics can reduce discomfort and help prevent problems associated with poor posture or repetitive activities. A suitable workstation includes an appropriately positioned chair, screen, keyboard and mouse.",
        [
          "Maintain a comfortable sitting posture.",
          "Position the screen at a suitable height.",
          "Keep the keyboard and mouse within easy reach.",
          "Avoid remaining in one position for too long.",
          "Take regular breaks during extended computer work."
        ]),
      note("ws4", "Electrical and Fire Safety",
        "Electrical safety requires using equipment correctly and avoiding damaged cables, overloaded sockets and unsafe handling of electrical devices. Fire safety includes preventing ignition sources, keeping exits clear, understanding alarm procedures and following approved evacuation instructions.",
        [
          "Do not use damaged electrical equipment.",
          "Avoid overloading electrical outlets.",
          "Keep liquids away from electrical devices.",
          "Know the location of emergency exits.",
          "Follow workplace fire procedures.",
          "Do not use lifts during a fire evacuation."
        ]),
      note("ws5", "First Aid and Emergency Response",
        "First aid is the immediate assistance given to someone who is injured or suddenly becomes ill before professional medical help arrives. Emergency response requires remaining calm, alerting appropriate people and following established procedures. Serious incidents should be handled by trained personnel.",
        [
          "Assess the situation without creating further danger.",
          "Inform emergency responders or trained personnel.",
          "Follow approved first-aid procedures.",
          "Do not attempt actions beyond your training.",
          "Keep emergency routes accessible."
        ]),
      note("ws6", "Workplace Security",
        "Workplace security protects people, equipment, information and property from unauthorised access or misuse. Physical security includes access controls and safe storage. Digital security includes passwords, access permissions, software updates and protection against suspicious files.",
        [
          "Use authorised access methods.",
          "Keep important information protected.",
          "Do not share passwords.",
          "Lock devices when unattended.",
          "Report suspicious activity.",
          "Follow workplace security policies."
        ]),
      note("ws7", "Waste Management and Cleanliness",
        "A clean workplace reduces hazards and supports health. Waste should be separated and disposed of according to workplace rules. Electronic waste should be handled through suitable collection or recycling arrangements rather than being mixed with ordinary waste.",
        [
          "Keep walkways clear.",
          "Dispose of waste correctly.",
          "Separate recyclable materials where possible.",
          "Use designated electronic-waste collection systems.",
          "Clean work areas regularly."
        ]),
      note("ws8", "Workplace Responsibilities",
        "Employers and workers share responsibility for maintaining a safe environment. Employers should provide suitable facilities, safety information and necessary equipment. Workers should follow instructions, use equipment properly and report hazards or incidents.",
        [
          "Employers should provide safe working conditions.",
          "Workers should follow safety procedures.",
          "Everyone should report hazards.",
          "Training helps prevent accidents.",
          "Safety is a shared responsibility."
        ])
    ],
    [
      question("ws-q1", "What is a workplace hazard?", "A workplace hazard is anything that has the potential to cause injury, illness or damage.", 1, "Short Answer"),
      question("ws-q2", "Differentiate between a hazard and a risk.", "A hazard is a source or situation that can cause harm. A risk describes the likelihood and possible severity of harm resulting from that hazard.", 2, "Short Answer"),
      question("ws-q3", "What is ergonomics?", "Ergonomics is the study and design of workspaces and tasks to suit people, improve comfort and reduce the risk of injury or strain.", 2, "Short Answer"),
      question("ws-q4", "Mention four practices for electrical safety.", "Avoid damaged cables, do not overload sockets, keep liquids away from electrical devices and use electrical equipment according to approved instructions.", 2, "Short Answer"),
      question("ws-q5", "Explain the importance of workplace ergonomics.", "Ergonomics helps create a workstation suited to the user's needs. Proper posture, suitable screen height and correct placement of the keyboard and mouse can reduce discomfort and strain. Regular breaks also help prevent problems caused by remaining in one position for extended periods.", 5, "Long Answer"),
      question("ws-q6", "What should a worker do after identifying an unsafe condition?", "The worker should avoid exposing themselves or others to unnecessary danger, report the hazard to the appropriate person and follow workplace safety procedures.", 2, "Short Answer"),
      question("ws-q7", "A computer laboratory has loose cables across a walkway and an overloaded electrical socket. Identify the hazards and suggest corrective measures.", "Loose cables create a tripping hazard and should be secured away from walkways. An overloaded socket creates an electrical and fire hazard. The equipment should be switched off when safe to do so, and the problem should be reported to authorised maintenance personnel for correction.", 5, "Case Based"),
      question("ws-q8", "Explain the shared responsibilities of employers and workers in maintaining workplace safety.", "Employers should provide safe facilities, suitable equipment, safety information and training. Workers should follow instructions, use equipment correctly, maintain cleanliness and report hazards. Both must cooperate to prevent accidents and maintain a healthy workplace.", 5, "Long Answer")
    ]
  )
];

export default itChapters;
