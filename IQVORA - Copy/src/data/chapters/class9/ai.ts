
import type {
  ChapterContent,
  StudyNote,
  StudyQuestion,
} from "../../types";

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

const chapter = (
  id: string,
  title: string,
  introduction: string,
  notes: StudyNote[],
  questions: StudyQuestion[]
): ChapterContent => ({
  id,
  title,
  introduction,
  notes,
  questions,
});

export const aiChapters: ChapterContent[] = [
  // 1. INTRODUCTION TO ARTIFICIAL INTELLIGENCE
  chapter(
    "ai-introduction",
    "Introduction to Artificial Intelligence",
    `Artificial Intelligence (AI) is a branch of computer science that focuses on creating machines and software capable of performing tasks that normally require human intelligence. These tasks include recognising patterns, understanding language, making predictions, solving problems and supporting decisions. AI is already used in education, healthcare, transport, entertainment and communication.`,
    [
      note(
        "ai-intro-meaning",
        "Meaning and Definition of AI",
        `Artificial Intelligence refers to the ability of a computer system or machine to perform tasks that usually require human intelligence. An AI system can process information, identify patterns, learn from examples and produce predictions or decisions.

Unlike a traditional program that follows only explicitly written instructions, many AI systems use data to identify patterns and improve their performance.

AI does not mean that a machine thinks or feels exactly like a human. It means that the machine can perform specific intelligent tasks.`,
        [
          "AI stands for Artificial Intelligence.",
          "AI enables machines to perform tasks associated with human intelligence.",
          "AI systems can recognise patterns and make predictions.",
          "AI does not necessarily possess human emotions or consciousness."
        ]
      ),
      note(
        "ai-intro-types",
        "Types and Categories of AI",
        `AI can be classified according to its capabilities.

1. Narrow AI: Designed to perform a particular task or a limited group of tasks. Examples include voice assistants, recommendation systems and face recognition software. Most AI applications used today belong to this category.

2. General AI: A theoretical form of AI that would be able to understand, learn and perform a wide range of intellectual tasks at a human-like level. It has not been achieved.

3. Super AI: A hypothetical concept referring to AI that would surpass human intelligence in almost every area.

AI can also be classified by functionality, such as reactive systems and systems that use stored information. These classifications help us understand different approaches to designing intelligent machines.`,
        [
          "Narrow AI focuses on specific tasks.",
          "General AI is a theoretical human-level intelligence.",
          "Super AI is a hypothetical intelligence beyond human capability.",
          "Today's commonly used AI applications are examples of Narrow AI."
        ]
      ),
      note(
        "ai-intro-applications",
        "Applications of AI in Daily Life",
        `AI is used in many areas of everyday life.

Education: Adaptive learning platforms can recommend lessons based on a learner's progress.

Healthcare: AI can help analyse medical images and support healthcare professionals.

Agriculture: AI can assist with crop monitoring, weather analysis and identifying plant diseases.

Transportation: AI supports route planning, traffic prediction and driver-assistance systems.

Entertainment: Streaming platforms use recommendation systems to suggest content.

Communication: Speech recognition, translation and spam filtering use AI techniques.

These applications show how AI can help people make informed decisions and complete tasks efficiently.`,
        [
          "AI is used in education, healthcare and agriculture.",
          "Navigation apps use intelligent systems for route suggestions.",
          "Recommendation systems suggest relevant content.",
          "AI supports people but does not replace human responsibility."
        ]
      ),
      note(
        "ai-intro-human-ai",
        "Human Intelligence and Artificial Intelligence",
        `Human intelligence includes reasoning, emotions, creativity, common sense, social understanding and the ability to learn from varied experiences.

Artificial Intelligence is created by humans and operates through algorithms, data and computing systems. It can perform some tasks faster or more consistently than humans, but it may struggle with situations outside its training or design.

Human intelligence and AI can complement each other. For example, AI can identify patterns in a large dataset while a human expert interprets the results and makes a responsible decision.`,
        [
          "Human intelligence includes emotions and broad contextual understanding.",
          "AI works using algorithms, data and computational processes.",
          "AI can process large amounts of information quickly.",
          "Human supervision is important when AI affects people."
        ]
      )
    ],
    [
      question(
        "ai-intro-q1",
        "Define Artificial Intelligence.",
        "Artificial Intelligence is a branch of computer science that develops machines and software capable of performing tasks that normally require human intelligence, such as learning, recognising patterns, understanding language and making predictions.",
        2,
        "Short Answer"
      ),
      question(
        "ai-intro-q2",
        "Differentiate between Narrow AI and General AI.",
        "Narrow AI is designed to perform specific tasks, such as voice recognition or recommending videos. General AI is a theoretical form of AI that would be able to learn and perform a wide variety of intellectual tasks at a human-like level. Narrow AI exists today, whereas General AI has not been achieved.",
        3,
        "Short Answer"
      ),
      question(
        "ai-intro-q3",
        "Explain any four applications of AI with examples.",
        "1. Healthcare: AI helps analyse medical images.\n2. Education: AI-powered learning systems recommend suitable learning activities.\n3. Agriculture: AI helps monitor crops and detect plant diseases.\n4. Transportation: AI supports traffic prediction and route planning.",
        4,
        "Long Answer"
      ),
      question(
        "ai-intro-q4",
        "A music application recommends songs based on a user's listening history. Identify the AI application and explain how it works.",
        "This is a recommendation system. It analyses information such as listening history and user preferences to identify patterns and suggest songs that the user may enjoy.",
        3,
        "Case Based"
      )
    ]
  ),

  // 2. AI PROJECT CYCLE
  chapter(
    "ai-project-cycle",
    "AI Project Cycle",
    `The AI Project Cycle is a structured process used to develop an AI-based solution. It helps a team understand a problem, collect and study relevant data, build an AI model and evaluate whether the solution works effectively. The commonly taught stages are Problem Scoping, Data Acquisition, Data Exploration, Modelling and Evaluation.`,
    [
      note(
        "ai-cycle-overview",
        "Understanding the AI Project Cycle",
        `An AI project should not begin by immediately writing code. First, the team must understand the real-world problem and decide what information is needed.

The five major stages are:

1. Problem Scoping: Identify and understand the problem.
2. Data Acquisition: Collect relevant and reliable data.
3. Data Exploration: Organise, visualise and understand the collected data.
4. Modelling: Train or create a model to identify patterns or make predictions.
5. Evaluation: Test the model and measure its performance.

The stages are connected. If evaluation reveals a weakness, the team may return to an earlier stage and improve the project.`,
        [
          "The AI Project Cycle has five major stages.",
          "Problem Scoping comes first.",
          "Data is essential for building many AI models.",
          "Evaluation checks whether the solution meets its goal.",
          "The cycle may be repeated to improve results."
        ]
      ),
      note(
        "ai-cycle-importance",
        "Why Is the AI Project Cycle Important?",
        `The AI Project Cycle provides a systematic approach to solving problems with AI.

It prevents teams from building solutions without understanding the actual need. It also encourages careful data collection, proper analysis and testing.

For example, if a school wants to predict which students may need additional academic support, the team must first define what academic support means, decide which information is appropriate to use, prepare the data, develop a model and evaluate its predictions.

A structured cycle makes the work easier to understand, monitor and improve.`,
        [
          "It gives a clear sequence of development activities.",
          "It reduces confusion and unnecessary work.",
          "It encourages data-based decision-making.",
          "It makes testing and improvement part of development."
        ]
      ),
      note(
        "ai-cycle-iteration",
        "Iteration in an AI Project",
        `Iteration means repeating one or more stages to improve a solution.

An AI project is not always a straight-line process. A model may perform poorly because the data is incomplete, inaccurate or unsuitable. The team may then collect better data, correct errors, change the model or adjust its design.

For example, a plant disease detection model may fail to recognise certain plant conditions. The team can collect more varied plant images, improve the dataset and train the model again.

Iteration helps an AI solution improve through testing and feedback.`,
        [
          "Iteration means repeating stages for improvement.",
          "Evaluation can reveal problems in a model.",
          "Poor data may require fresh data collection.",
          "Continuous improvement is an important part of AI development."
        ]
      )
    ],
    [
      question(
        "ai-cycle-q1",
        "Name the five stages of the AI Project Cycle.",
        "The five stages are Problem Scoping, Data Acquisition, Data Exploration, Modelling and Evaluation.",
        2,
        "Short Answer"
      ),
      question(
        "ai-cycle-q2",
        "Why is the AI Project Cycle called a cycle?",
        "It is called a cycle because the stages can be repeated. If evaluation shows that the model is not performing well, the team can return to data collection, data exploration or modelling and improve the solution.",
        2,
        "Short Answer"
      ),
      question(
        "ai-cycle-q3",
        "Explain the five stages of the AI Project Cycle.",
        "Problem Scoping identifies and defines the problem. Data Acquisition collects relevant information. Data Exploration organises and analyses the information. Modelling develops a system that learns patterns or makes predictions. Evaluation tests the model and measures its performance.",
        5,
        "Long Answer"
      ),
      question(
        "ai-cycle-q4",
        "A team develops a plant disease detection system. After testing, it discovers that the system performs poorly on images taken in low light. Which stages may need to be repeated, and why?",
        "Data Acquisition and Data Exploration may need to be repeated to collect and examine more varied low-light images. Modelling may then be repeated to train an improved model. Finally, Evaluation should test the improved system again.",
        4,
        "Case Based"
      )
    ]
  ),

  // 3. PROBLEM SCOPING
  chapter(
    "ai-problem-scoping",
    "Problem Scoping",
    `Problem Scoping is the first stage of the AI Project Cycle. It involves identifying a real-world problem, understanding the people affected by it, defining the project goal and deciding how success will be measured. A clearly scoped problem gives direction to the entire project.`,
    [
      note(
        "ai-scope-definition",
        "What Is Problem Scoping?",
        `Problem Scoping means understanding and defining the problem before attempting to solve it.

A problem statement should clearly explain:
- What problem needs to be solved?
- Who is affected by the problem?
- Why is solving it important?
- What result should the solution achieve?

A vague statement such as "make education better" is difficult to work with. A clearer statement could be "help students identify topics in which they need additional practice."

A well-defined problem is specific, understandable and focused on a real need.`,
        [
          "Problem Scoping is the first stage of the AI Project Cycle.",
          "It identifies the problem and its purpose.",
          "A clear problem statement guides the project.",
          "The goal should be realistic and understandable."
        ]
      ),
      note(
        "ai-scope-4ws",
        "The 4Ws Problem Canvas",
        `The 4Ws Problem Canvas is a method for examining a problem through four questions.

1. Who: Who is affected by the problem?
2. What: What exactly is the problem?
3. Where: Where does the problem occur?
4. Why: Why is it important to solve the problem?

Example: Consider food wastage in a school canteen.

Who: Students, canteen staff and school management.
What: A large amount of prepared food is left unused.
Where: The school canteen.
Why: It wastes food, money and resources.

The 4Ws help a team understand the problem from different perspectives.`,
        [
          "Who identifies the people affected.",
          "What identifies the problem.",
          "Where identifies the location or situation.",
          "Why explains the importance of solving it."
        ]
      ),
      note(
        "ai-scope-stakeholders",
        "Stakeholders and Their Needs",
        `Stakeholders are people or groups who are affected by a problem or by the solution developed for it.

For a school attendance system, stakeholders may include students, teachers, parents and school administrators.

Different stakeholders may have different needs. Students may want a simple attendance process, while administrators may need accurate reports.

Understanding stakeholders helps developers create a solution that is useful, practical and fair.`,
        [
          "Stakeholders are people affected by a project.",
          "Different stakeholders may have different needs.",
          "Their views help define the problem correctly.",
          "A good solution should consider relevant stakeholders."
        ]
      ),
      note(
        "ai-scope-goal",
        "Setting Goals and Identifying Constraints",
        `After understanding the problem, the team defines a clear goal.

A goal describes what the project aims to achieve. Constraints are limitations that affect the project, such as available time, budget, technology, data availability and privacy requirements.

For example, a school may want to create a system that identifies damaged books from photographs. Constraints may include limited image data, different lighting conditions and the availability of cameras.

Considering goals and constraints helps keep the project realistic.`,
        [
          "A goal describes the expected result.",
          "Constraints are limitations on a project.",
          "Time, budget and data availability can be constraints.",
          "A realistic project considers limitations early."
        ]
      )
    ],
    [
      question(
        "ai-scope-q1",
        "What is Problem Scoping?",
        "Problem Scoping is the process of identifying, understanding and clearly defining a real-world problem before developing a solution.",
        2,
        "Short Answer"
      ),
      question(
        "ai-scope-q2",
        "Explain the 4Ws of the Problem Canvas.",
        "Who identifies the people affected. What identifies the exact problem. Where identifies where the problem occurs. Why explains why solving the problem is important.",
        4,
        "Long Answer"
      ),
      question(
        "ai-scope-q3",
        "Who are stakeholders? Give an example.",
        "Stakeholders are individuals or groups who are affected by a problem or its solution. In a school attendance system, students, teachers, parents and administrators are stakeholders.",
        2,
        "Short Answer"
      ),
      question(
        "ai-scope-q4",
        "A school wants to reduce the amount of electricity wasted in classrooms. Identify the 4Ws.",
        "Who: Students, teachers and school management. What: Unnecessary electricity consumption. Where: School classrooms. Why: To conserve energy and reduce electricity costs.",
        4,
        "Case Based"
      )
    ]
  ),

  // 4. DATA ACQUISITION
  chapter(
    "ai-data-acquisition",
    "Data Acquisition",
    `Data Acquisition is the process of collecting information needed for an AI project. The quality and relevance of the data strongly influence the quality of the model. Data may be collected through surveys, sensors, observations, databases and other reliable sources.`,
    [
      note(
        "ai-data-meaning",
        "Understanding Data",
        `Data is a collection of facts, observations or measurements. It can be represented as numbers, words, images, audio, video or other forms.

Examples include:
- Temperature readings from a sensor.
- Photographs of different plants.
- Answers collected through a survey.
- Records of daily rainfall.

In AI, data is used to identify patterns, train models and evaluate results. Data should be relevant to the problem being solved.`,
        [
          "Data can be numerical or non-numerical.",
          "Images, text, sound and measurements are forms of data.",
          "AI models use data to identify patterns.",
          "Relevant data is important for reliable results."
        ]
      ),
      note(
        "ai-data-sources",
        "Sources and Methods of Data Collection",
        `Data can be collected from several sources.

Surveys and questionnaires: Collect answers directly from people.

Sensors: Measure physical conditions such as temperature, humidity and movement.

Observations: Record information by observing an event or activity.

Interviews: Gather detailed information by asking questions.

Existing databases: Use previously stored information, provided that it is relevant and permitted.

Web sources and public datasets: Provide information for research, but their reliability and usage permissions must be checked.

The method chosen depends on the project goal and the type of data required.`,
        [
          "Surveys collect responses from people.",
          "Sensors collect measurements.",
          "Observation records real-world events.",
          "Databases provide stored information.",
          "Sources should be checked for reliability and permission."
        ]
      ),
      note(
        "ai-data-primary-secondary",
        "Primary and Secondary Data",
        `Primary data is collected directly by the person or team conducting the project for a specific purpose.

Examples include conducting a new survey, measuring temperature using a sensor or interviewing people.

Secondary data is information that has already been collected by someone else for another purpose and is reused.

Examples include published reports, existing research datasets and government statistics.

Primary data can be tailored to a project's needs, while secondary data may save time and effort. Both must be checked for quality and suitability.`,
        [
          "Primary data is collected firsthand.",
          "Secondary data already exists.",
          "Surveys conducted by a project team can produce primary data.",
          "Published datasets can be sources of secondary data."
        ]
      ),
      note(
        "ai-data-quality",
        "Data Quality and Reliability",
        `Good data should be accurate, complete, relevant, consistent and up to date.

Accuracy: Values should correctly represent what they measure.

Completeness: Important information should not be missing.

Relevance: The data should relate to the project goal.

Consistency: Data should use compatible formats and definitions.

Timeliness: Information should be current enough for the task.

Biased, incomplete or incorrect data can lead to misleading AI results. Personal information should also be collected and handled responsibly.`,
        [
          "Accurate data represents facts correctly.",
          "Complete data avoids unnecessary missing information.",
          "Relevant data supports the project goal.",
          "Biased data can produce unfair results.",
          "Privacy and permission must be considered."
        ]
      )
    ],
    [
      question(
        "ai-data-q1",
        "What is Data Acquisition?",
        "Data Acquisition is the process of collecting relevant information from suitable sources for use in an AI project.",
        2,
        "Short Answer"
      ),
      question(
        "ai-data-q2",
        "Differentiate between primary and secondary data.",
        "Primary data is collected firsthand for a particular project, such as through a new survey. Secondary data has already been collected by another person or organisation and is reused, such as information from a published report.",
        3,
        "Short Answer"
      ),
      question(
        "ai-data-q3",
        "Explain four methods of data collection.",
        "Surveys collect answers from people. Sensors measure physical conditions. Observations record information about events. Interviews collect detailed responses through direct questioning. These methods are selected according to the project's needs.",
        4,
        "Long Answer"
      ),
      question(
        "ai-data-q4",
        "A team is building a weather prediction project using temperature and humidity sensors. Identify the data source and explain two qualities the collected data should have.",
        "The sensors are the data source. The data should be accurate so that the measurements correctly represent the weather conditions. It should also be complete and consistently recorded so that the model can analyse it properly.",
        3,
        "Case Based"
      )
    ]
  ),

  // 5. DATA EXPLORATION
  chapter(
    "ai-data-exploration",
    "Data Exploration",
    `Data Exploration is the process of examining, organising and understanding collected data before modelling. It helps identify patterns, relationships, unusual values and missing information. Tables, charts and summary measures make data easier to interpret.`,
    [
      note(
        "ai-explore-purpose",
        "Purpose of Data Exploration",
        `After collecting data, a team must understand what the data contains.

Data Exploration helps answer questions such as:
- What information has been collected?
- Are there missing or incorrect values?
- Are there repeated records?
- Are there patterns or relationships?
- Are some values unusually high or low?

Exploring data helps identify problems before they affect the AI model. It also helps the team decide which information may be useful for the project.`,
        [
          "Data Exploration takes place after Data Acquisition.",
          "It helps understand the structure of a dataset.",
          "It can reveal missing values and unusual records.",
          "It helps identify patterns and relationships."
        ]
      ),
      note(
        "ai-explore-types",
        "Types of Data",
        `Data can be classified into different forms.

Numerical data: Values expressed as numbers. It may be discrete, such as the number of students, or continuous, such as temperature.

Categorical data: Values that represent groups or labels, such as colour, subject or city.

Text data: Words, sentences and documents.

Image data: Photographs, diagrams and scanned pictures.

Audio data: Speech, music and other sound recordings.

Video data: A sequence of visual frames, often with audio.

Understanding the data type helps determine how the information should be analysed.`,
        [
          "Numerical data contains measurable or countable values.",
          "Categorical data represents groups or labels.",
          "Text data contains written language.",
          "Images, audio and video are also useful AI data."
        ]
      ),
      note(
        "ai-explore-visualisation",
        "Data Visualisation",
        `Data visualisation means presenting information in a visual form such as charts and graphs.

Bar graph: Useful for comparing different categories.

Line graph: Useful for showing changes over time.

Pie chart: Shows how a whole is divided into parts.

Histogram: Shows the distribution of numerical data across intervals.

Scatter plot: Displays the relationship between two numerical variables.

A suitable chart makes patterns easier to notice. The chart should have a clear title, labelled axes where required and an appropriate scale.`,
        [
          "Bar graphs compare categories.",
          "Line graphs show trends over time.",
          "Pie charts show proportions of a whole.",
          "Histograms show numerical distributions.",
          "Scatter plots help examine relationships between variables."
        ]
      ),
      note(
        "ai-explore-cleaning",
        "Data Cleaning and Basic Analysis",
        `Data cleaning means identifying and correcting problems in a dataset.

Common problems include missing values, duplicate records, inconsistent formats, spelling mistakes and incorrect measurements.

For example, if a dataset records the same student's attendance twice for the same day, the duplicate record should be investigated.

Basic analysis may include calculating the total, average, minimum and maximum values. These measures help summarise the dataset.

Cleaning should be performed carefully. A value should not be removed or changed without a valid reason.`,
        [
          "Data cleaning improves dataset quality.",
          "Missing values and duplicates are common problems.",
          "Inconsistent formats should be corrected.",
          "Average, minimum and maximum help summarise numerical data."
        ]
      )
    ],
    [
      question(
        "ai-explore-q1",
        "What is Data Exploration?",
        "Data Exploration is the process of examining and analysing collected data to understand its structure, quality, patterns and possible relationships.",
        2,
        "Short Answer"
      ),
      question(
        "ai-explore-q2",
        "Differentiate between numerical and categorical data with examples.",
        "Numerical data contains numbers representing quantities, such as age or temperature. Categorical data represents groups or labels, such as colour, city or subject name.",
        2,
        "Short Answer"
      ),
      question(
        "ai-explore-q3",
        "Explain four types of data visualisation and their uses.",
        "A bar graph compares categories. A line graph shows changes over time. A pie chart displays proportions of a whole. A scatter plot helps examine the relationship between two numerical variables.",
        4,
        "Long Answer"
      ),
      question(
        "ai-explore-q4",
        "A dataset contains repeated student records, missing marks and different date formats. Identify three data-quality problems and explain how they can be addressed.",
        "Repeated records are duplicates and should be checked and handled. Missing marks should be investigated and treated using an appropriate method. Different date formats should be standardised so that records can be compared correctly.",
        4,
        "Case Based"
      )
    ]
  ),

  // 6. INTRODUCTION TO AI MODELLING
  chapter(
    "ai-modelling",
    "Introduction to AI Modelling",
    `AI Modelling is the stage in which a system is designed or trained to learn patterns from data and perform a task. Models may classify information, predict values or identify structures. Understanding the major domains of AI helps us understand how different kinds of intelligent systems work.`,
    [
      note(
        "ai-model-meaning",
        "What Is an AI Model?",
        `An AI model is a computational system that has been designed or trained to recognise patterns, make predictions or perform a particular task.

A model receives input data and produces an output. For example, a model trained on labelled photographs of cats and dogs may learn to classify a new photograph.

The model's performance depends on factors such as the quality of the training data, the method used and how well it is tested.

A model should not be assumed to be correct simply because it produces an answer.`,
        [
          "An AI model processes input and produces output.",
          "Models can learn patterns from examples.",
          "Training data influences model performance.",
          "Models need testing before practical use."
        ]
      ),
      note(
        "ai-model-learning",
        "Machine Learning and Deep Learning",
        `Machine Learning (ML) is a branch of AI in which systems learn patterns from data and use those patterns to make predictions or decisions.

For example, an email filtering system can learn to distinguish unwanted messages from useful ones using examples.

Deep Learning (DL) is a specialised subset of Machine Learning. It uses multi-layered artificial neural networks to learn complex patterns.

Deep Learning is often useful for tasks involving images, speech and language. It may require large amounts of data and computing resources, depending on the task.

Relationship:

Artificial Intelligence is the broad field.
Machine Learning is a subset of AI.
Deep Learning is a subset of Machine Learning.

AI ⊃ ML ⊃ DL.`,
        [
          "Machine Learning is a subset of AI.",
          "Deep Learning is a subset of Machine Learning.",
          "ML learns patterns from data.",
          "DL uses multi-layered neural networks.",
          "Deep Learning can handle complex image and speech tasks."
        ]
      ),
      note(
        "ai-model-domains",
        "Three Major Domains of AI",
        `At an introductory level, AI applications can be understood through three important domains.

1. Data: Systems analyse numerical and structured information to find patterns, make predictions and support decisions.

2. Computer Vision: Systems interpret visual information such as photographs and videos. Examples include object recognition and image classification.

3. Natural Language Processing (NLP): Systems work with human language in text or speech. Examples include translation, speech recognition and text classification.

A single application may use more than one AI domain. For example, a voice-controlled camera application may use speech recognition and computer vision.`,
        [
          "Data systems work with information and patterns.",
          "Computer Vision works with images and videos.",
          "NLP works with human language.",
          "One AI application may combine multiple domains."
        ]
      ),
      note(
        "ai-model-training",
        "Training, Testing and Prediction",
        `Training is the process of providing examples to a model so that it can learn patterns.

A training dataset is used to teach the model.

A testing dataset contains separate examples used to check how well the model performs on information it has not trained on.

Prediction is the output produced by a trained model when it receives new input.

For example, a model can be trained using labelled fruit images. It can then be tested with separate images to check whether it can identify the fruit correctly.

Testing on separate data helps reveal whether a model has learned useful patterns rather than simply memorising training examples.`,
        [
          "Training teaches a model using examples.",
          "A training dataset is used during learning.",
          "A testing dataset checks model performance.",
          "Prediction is the model's output for new input."
        ]
      )
    ],
    [
      question(
        "ai-model-q1",
        "What is an AI model?",
        "An AI model is a computational system designed or trained to identify patterns, make predictions or perform a particular task using input information.",
        2,
        "Short Answer"
      ),
      question(
        "ai-model-q2",
        "Explain the relationship between AI, ML and DL.",
        "Artificial Intelligence is the broad field of creating systems that perform intelligent tasks. Machine Learning is a subset of AI that learns patterns from data. Deep Learning is a subset of Machine Learning that uses multi-layered neural networks.",
        3,
        "Short Answer"
      ),
      question(
        "ai-model-q3",
        "Explain the three major domains of AI with examples.",
        "Data: Analyses information to identify patterns and make predictions. Computer Vision: Interprets images and videos, such as recognising objects. Natural Language Processing: Works with human language, such as translating text or recognising speech.",
        3,
        "Long Answer"
      ),
      question(
        "ai-model-q4",
        "An application identifies objects in photographs and another application translates written sentences. Identify the AI domains involved.",
        "The photograph application uses Computer Vision because it interprets visual information. The translation application uses Natural Language Processing because it processes human language.",
        3,
        "Case Based"
      )
    ]
  ),

  // 7. EVALUATION
  chapter(
    "ai-evaluation",
    "Evaluation",
    `Evaluation is the stage of the AI Project Cycle in which the performance of an AI model or solution is checked. It helps determine whether the model achieves its intended goal and whether its predictions are reliable enough for the task.`,
    [
      note(
        "ai-eval-purpose",
        "Meaning and Importance of Evaluation",
        `Evaluation means measuring and examining how well a model performs.

A model may appear successful during training but perform poorly on new information. Therefore, it must be tested using suitable data and evaluation measures.

Evaluation helps identify errors, compare different models and decide whether further improvement is needed.

A good evaluation method should match the purpose of the project. For example, an image classifier and a numerical prediction system may require different performance measures.`,
        [
          "Evaluation checks model performance.",
          "Testing helps reveal errors.",
          "A model should be checked on suitable unseen data.",
          "Evaluation supports improvement and comparison."
        ]
      ),
      note(
        "ai-eval-accuracy",
        "Accuracy and Basic Classification Results",
        `Accuracy measures the proportion of predictions that are correct.

Formula:

Accuracy = Correct Predictions / Total Predictions

Percentage Accuracy = (Correct Predictions / Total Predictions) × 100

Example:

If a model makes 80 correct predictions out of 100 cases:

Accuracy = 80 / 100 = 0.8

Percentage Accuracy = 80%

Accuracy is easy to understand, but it may not tell the whole story. If one category is much more common than another, a model may achieve high accuracy while performing poorly on the less common category.`,
        [
          "Accuracy measures the proportion of correct predictions.",
          "Accuracy ranges from 0 to 1, or 0% to 100%.",
          "Correct predictions are divided by total predictions.",
          "Accuracy alone may not describe every type of error."
        ]
      ),
      note(
        "ai-eval-confusion",
        "Confusion Matrix: Basic Idea",
        `A confusion matrix is a table used to compare actual categories with the categories predicted by a classification model.

In a simple binary classification problem, it contains four important outcomes:

True Positive (TP): The model correctly predicts the positive category.

True Negative (TN): The model correctly predicts the negative category.

False Positive (FP): The model predicts positive when the actual category is negative.

False Negative (FN): The model predicts negative when the actual category is positive.

These values help us understand the types of mistakes made by a model.

For example, in a system that identifies spam messages, a false positive may mean that a useful email is incorrectly marked as spam.`,
        [
          "A confusion matrix compares actual and predicted categories.",
          "TP and TN are correct predictions.",
          "FP and FN are incorrect predictions.",
          "The matrix helps explain model errors."
        ]
      ),
      note(
        "ai-eval-improvement",
        "Improving an AI Model",
        `Evaluation is useful because it shows where a model needs improvement.

Possible improvements include collecting more relevant data, correcting incorrect labels, removing unsuitable records, improving data preparation and selecting a more appropriate model.

A model should be evaluated again after changes are made.

It is also important to examine performance across different groups and situations. A model that works well in one environment may not work equally well in another.`,
        [
          "Evaluation identifies weaknesses.",
          "Better data can improve model performance.",
          "Models should be tested again after improvements.",
          "Performance should be examined across different situations."
        ]
      )
    ],
    [
      question(
        "ai-eval-q1",
        "What is Evaluation in AI?",
        "Evaluation is the process of measuring and examining the performance of an AI model to determine whether it achieves its intended purpose.",
        2,
        "Short Answer"
      ),
      question(
        "ai-eval-q2",
        "Calculate the accuracy of a model that makes 90 correct predictions out of 120 predictions.",
        "Accuracy = Correct Predictions / Total Predictions = 90 / 120 = 0.75. Percentage accuracy = 0.75 × 100 = 75%.",
        3,
        "Short Answer",
        "Divide the number of correct predictions by the total number of predictions, then multiply by 100 to obtain the percentage."
      ),
      question(
        "ai-eval-q3",
        "Explain True Positive, True Negative, False Positive and False Negative.",
        "True Positive: Correctly predicted positive. True Negative: Correctly predicted negative. False Positive: Predicted positive when the actual result is negative. False Negative: Predicted negative when the actual result is positive.",
        4,
        "Long Answer"
      ),
      question(
        "ai-eval-q4",
        "A spam filter marks a useful email as spam. Identify the type of error and explain why evaluation is important.",
        "This is a False Positive because the actual category is useful email, but the model predicts spam. Evaluation helps identify such mistakes and improve the model.",
        3,
        "Case Based"
      )
    ]
  ),

  // 8. ETHICS IN ARTIFICIAL INTELLIGENCE
  chapter(
    "ai-ethics",
    "Ethics in Artificial Intelligence",
    `AI Ethics refers to the principles and responsibilities that guide the development and use of AI systems. AI can provide many benefits, but it can also create risks involving privacy, fairness, safety, transparency and accountability. Responsible AI aims to make technology useful while respecting human rights and dignity.`,
    [
      note(
        "ai-ethics-meaning",
        "Understanding AI Ethics",
        `Ethics are principles that help people decide what is right, fair and responsible.

AI Ethics applies these principles to the design, development and use of AI systems.

An AI system should be developed with attention to its effects on individuals and society. Developers should consider who may benefit, who may be harmed and whether the system treats people fairly.

Ethical AI is not only about whether a system works technically. It is also about whether it is safe, responsible and respectful of people.`,
        [
          "AI Ethics concerns responsible AI development and use.",
          "Ethical systems should respect human dignity.",
          "Technical performance alone is not enough.",
          "AI can affect individuals and society."
        ]
      ),
      note(
        "ai-ethics-bias",
        "Bias and Fairness",
        `Bias occurs when an AI system produces systematically unfair or unbalanced results.

Bias can enter a system through unrepresentative training data, incorrect labels, unsuitable design choices or assumptions made during development.

For example, if a facial recognition system is trained using images that do not adequately represent different groups of people, its performance may vary between groups.

Fairness means that an AI system should not unjustly disadvantage individuals or groups. Developers should examine datasets, test performance across different groups and correct identified problems.`,
        [
          "Bias can lead to unfair outcomes.",
          "Unrepresentative data is one possible source of bias.",
          "Fairness requires examining the effects on different groups.",
          "Testing can help identify unequal performance."
        ]
      ),
      note(
        "ai-ethics-privacy",
        "Privacy and Data Protection",
        `Privacy concerns how personal information is collected, stored, used and shared.

AI applications may process personal information such as names, photographs, locations and online behaviour.

Responsible data practices include collecting only information that is necessary, obtaining appropriate permission, limiting access, protecting stored data and explaining how information will be used.

Sensitive information should not be shared carelessly. Users should understand what data an application collects and why it needs that information.`,
        [
          "Privacy protects personal information.",
          "Only necessary information should be collected.",
          "Appropriate permission should be obtained.",
          "Personal data should be stored and shared securely."
        ]
      ),
      note(
        "ai-ethics-transparency",
        "Transparency and Accountability",
        `Transparency means making the purpose and important working principles of an AI system understandable to relevant users.

Accountability means that people and organisations remain responsible for the systems they develop and use.

An organisation should be able to explain how an AI system is used, monitor its behaviour and respond when it causes harm.

Human oversight is especially important in high-impact situations such as education, healthcare and financial decisions.

AI should support responsible human decision-making rather than remove responsibility from people.`,
        [
          "Transparency makes AI use more understandable.",
          "Accountability means responsibility for AI outcomes.",
          "Human oversight is important in significant decisions.",
          "AI systems should be monitored after deployment."
        ]
      ),
      note(
        "ai-ethics-safety",
        "Safety and Responsible Use of AI",
        `AI systems should be designed and used in ways that reduce harm.

Responsible use includes checking the reliability of AI-generated information, avoiding misuse, protecting personal data and considering the possible consequences of automated decisions.

AI tools can produce incorrect or misleading outputs. Users should verify important information rather than accepting every result automatically.

Responsible AI requires cooperation between developers, organisations, users and policymakers.`,
        [
          "AI outputs can be incorrect.",
          "Important information should be verified.",
          "AI systems should be monitored for harmful effects.",
          "Responsible use is a shared responsibility."
        ]
      )
    ],
    [
      question(
        "ai-ethics-q1",
        "What is AI Ethics?",
        "AI Ethics refers to the principles and responsibilities that guide the fair, safe and responsible development and use of Artificial Intelligence.",
        2,
        "Short Answer"
      ),
      question(
        "ai-ethics-q2",
        "What is bias in AI? Give an example.",
        "Bias in AI occurs when a system produces systematically unfair or unbalanced results. For example, a system trained on unrepresentative facial images may perform less accurately for certain groups of people.",
        3,
        "Short Answer"
      ),
      question(
        "ai-ethics-q3",
        "Explain four important principles of responsible AI.",
        "Fairness means avoiding unjust discrimination. Privacy means protecting personal information. Transparency means making the purpose and use of AI understandable. Accountability means that people and organisations remain responsible for AI systems and their effects.",
        4,
        "Long Answer"
      ),
      question(
        "ai-ethics-q4",
        "An educational application collects students' personal information without clearly explaining why. Identify the ethical concern and suggest responsible practices.",
        "The main concern is privacy and lack of transparency. The application should explain why information is collected, collect only necessary data, obtain appropriate permission and protect the information from unauthorised access.",
        4,
        "Case Based"
      )
    ]
  ),

  // 9. EMPLOYABILITY SKILLS
  chapter(
    "employability-skills",
    "Employability Skills",
    `Employability Skills are the abilities and personal qualities that help individuals work effectively, communicate with others, solve problems and adapt to changing situations. They are useful in education, everyday life and future careers. Important areas include communication, self-management, information and communication technology, entrepreneurship and green skills.`,
    [
      note(
        "employability-communication",
        "Communication Skills",
        `Communication is the process of exchanging information, thoughts and ideas between people.

The main elements of communication include a sender, message, medium, receiver and feedback.

Types of communication:

Verbal communication uses spoken words.

Non-verbal communication uses gestures, facial expressions, posture and body language.

Written communication uses text, such as emails, notices and reports.

Visual communication uses images, symbols, charts and diagrams.

Good communication requires clear language, active listening, suitable body language and respect for the other person's views.

Feedback helps the sender understand whether the message was received correctly.`,
        [
          "Communication involves sharing information.",
          "Verbal communication uses spoken words.",
          "Non-verbal communication includes gestures and expressions.",
          "Written communication uses text.",
          "Active listening improves communication."
        ]
      ),
      note(
        "employability-self",
        "Self-Management Skills",
        `Self-management means managing one's own behaviour, time, responsibilities and emotions in a constructive way.

Important self-management skills include:

Self-awareness: Understanding one's strengths, weaknesses and feelings.

Self-confidence: Believing in one's ability to learn and complete tasks.

Time management: Planning activities and using time effectively.

Stress management: Using healthy methods to handle pressure.

Adaptability: Adjusting to changes and learning from new experiences.

Goal setting: Defining clear targets and planning steps to achieve them.

These skills help students become organised, independent and responsible.`,
        [
          "Self-management involves controlling and organising personal activities.",
          "Time management helps complete tasks efficiently.",
          "Self-awareness helps identify strengths and areas for improvement.",
          "Goal setting provides direction.",
          "Adaptability helps people respond to change."
        ]
      ),
      note(
        "employability-ict",
        "Basic ICT Skills",
        `Information and Communication Technology (ICT) refers to digital technologies used to create, store, process and communicate information.

Examples include computers, smartphones, the internet, email and productivity software.

Important ICT skills include:
- Creating and editing documents.
- Organising information in spreadsheets.
- Preparing presentations.
- Using email and online communication tools.
- Searching for reliable information.
- Protecting accounts and personal information.

Digital literacy also includes checking the credibility of online information, respecting copyright and communicating responsibly.`,
        [
          "ICT stands for Information and Communication Technology.",
          "ICT supports communication and information processing.",
          "Documents, spreadsheets and presentations are common productivity tools.",
          "Digital literacy includes online safety and information evaluation."
        ]
      ),
      note(
        "employability-entrepreneurship",
        "Entrepreneurial Skills",
        `Entrepreneurship is the process of identifying opportunities and organising resources to create a product, service or useful solution.

An entrepreneur may identify a problem, develop an idea, study customer needs, plan resources and take calculated risks.

Important entrepreneurial skills include creativity, problem-solving, decision-making, leadership, planning and persistence.

For example, a student who identifies that classmates need organised study notes may develop a useful note-sharing service after considering the users' needs and available resources.`,
        [
          "Entrepreneurship involves creating value through ideas and action.",
          "Entrepreneurs identify opportunities and solve problems.",
          "Creativity and planning are important entrepreneurial skills.",
          "Calculated risks are considered after examining possible outcomes."
        ]
      ),
      note(
        "employability-green",
        "Green Skills and Sustainable Development",
        `Green skills are abilities and knowledge that support environmental protection and the sustainable use of resources.

Sustainable development means meeting present needs without reducing the ability of future generations to meet their own needs.

Examples of green practices include conserving electricity, saving water, reducing waste, recycling materials and using resources efficiently.

Green skills are important in many careers because organisations increasingly need to reduce environmental harm and use resources responsibly.`,
        [
          "Green skills support environmental protection.",
          "Sustainable development considers present and future needs.",
          "Reducing waste and conserving energy are green practices.",
          "Environmental responsibility is relevant across many careers."
        ]
      )
    ],
    [
      question(
        "employability-q1",
        "What are Employability Skills?",
        "Employability Skills are the abilities and personal qualities that help people work effectively, communicate, solve problems and adapt to different situations.",
        2,
        "Short Answer"
      ),
      question(
        "employability-q2",
        "Explain the difference between verbal and non-verbal communication.",
        "Verbal communication uses spoken words to share information. Non-verbal communication uses gestures, facial expressions, posture and other body-language signals.",
        2,
        "Short Answer"
      ),
      question(
        "employability-q3",
        "Explain any four self-management skills.",
        "Self-awareness helps a person understand personal strengths and weaknesses. Time management helps organise activities. Stress management helps handle pressure constructively. Goal setting provides clear targets and direction.",
        4,
        "Long Answer"
      ),
      question(
        "employability-q4",
        "A student creates a plan to reduce electricity use at school, communicates the idea to classmates and organises a team to implement it. Identify three employability skills demonstrated.",
        "Communication skills are shown by explaining the idea to classmates. Entrepreneurial skills are shown by identifying an opportunity and organising a solution. Green skills are shown by working to conserve electricity and protect the environment.",
        4,
        "Case Based"
      )
    ]
  ),
];

export default aiChapters;
