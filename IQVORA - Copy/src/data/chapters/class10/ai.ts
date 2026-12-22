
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

  // CHAPTER 1
  chapter(
    "introduction-to-ai",
    "Introduction to Artificial Intelligence",
    "Understand artificial intelligence, its applications, domains, capabilities and impact on everyday life.",
    [
      note(
        "ai-definition",
        "Meaning and Definition of Artificial Intelligence",
        "Artificial Intelligence (AI) is a branch of computer science that focuses on creating machines and computer systems capable of performing tasks that normally require human intelligence. These tasks include learning, reasoning, problem-solving, understanding language, recognising images and making decisions. AI systems use data, algorithms and computational models to identify patterns and produce useful outputs. AI does not necessarily think or feel like a human.",
        [
          "AI stands for Artificial Intelligence.",
          "AI enables machines to perform intelligent tasks.",
          "AI uses data, algorithms and models.",
          "AI can support learning, reasoning and decision-making."
        ]
      ),
      note(
        "ai-goals",
        "Goals of Artificial Intelligence",
        "The main goal of AI is to develop systems that can solve problems efficiently and assist humans. AI aims to automate repetitive tasks, analyse large amounts of information, recognise patterns, understand human communication and make predictions. AI can improve speed, accuracy and consistency, but its results depend on the quality of its data, design and evaluation.",
        [
          "Automate repetitive tasks.",
          "Support complex decision-making.",
          "Recognise patterns in data.",
          "Improve productivity and efficiency.",
          "Assist humans rather than automatically replace human judgement."
        ]
      ),
      note(
        "ai-domains",
        "Major Domains of AI",
        "Three commonly studied domains of AI are Data, Computer Vision and Natural Language Processing. Data involves collecting, organising and analysing information to identify patterns. Computer Vision enables machines to interpret images and videos. Natural Language Processing (NLP) enables computers to process, understand and generate human language.",
        [
          "Data: working with information and patterns.",
          "Computer Vision: interpreting images and videos.",
          "NLP: processing human language.",
          "Domains can work together in a single AI application."
        ]
      ),
      note(
        "ai-vs-human",
        "Human Intelligence and Artificial Intelligence",
        "Human intelligence involves emotions, creativity, consciousness, experience and flexible reasoning. Artificial intelligence performs specific tasks using computational methods and learned patterns. An AI model may outperform humans in a narrow task such as rapidly analysing large datasets, while humans remain important for contextual judgement, empathy, values and responsibility.",
        [
          "Human intelligence includes emotional and social understanding.",
          "AI relies on algorithms, data and computational processes.",
          "AI performance can be limited by its training data.",
          "Human supervision remains important."
        ]
      ),
      note(
        "ai-applications",
        "Applications of Artificial Intelligence",
        "AI is used across many fields. In healthcare, it can help analyse medical images and support diagnosis. In education, it can provide personalised learning recommendations. In agriculture, it can help monitor crops and identify plant diseases. In transportation, it can assist with traffic prediction and navigation. Banking systems use AI to detect unusual transactions, while entertainment platforms use recommendation systems.",
        [
          "Healthcare: medical image analysis.",
          "Education: personalised learning.",
          "Agriculture: crop monitoring.",
          "Banking: fraud detection.",
          "Transport: traffic prediction.",
          "Entertainment: content recommendations."
        ]
      ),
      note(
        "ai-types",
        "Types of AI Based on Capability",
        "Narrow AI, also called Weak AI, is designed to perform a specific task or a limited set of tasks. Examples include voice assistants, recommendation systems and face recognition tools. General AI refers to a hypothetical system with broad intellectual abilities comparable to human intelligence across different tasks. Super AI is a hypothetical concept describing intelligence that exceeds human intelligence in virtually every area. Narrow AI is the type commonly used today.",
        [
          "Narrow AI: specialised task performance.",
          "General AI: hypothetical human-level broad intelligence.",
          "Super AI: hypothetical intelligence beyond humans.",
          "Most existing practical AI applications are Narrow AI."
        ]
      )
    ],
    [
      question("ai-intro-q1", "Define Artificial Intelligence.", "Artificial Intelligence is a branch of computer science that develops systems capable of performing tasks that normally require human intelligence, such as learning, reasoning, recognising patterns and decision-making.", 2, "Short Answer"),
      question("ai-intro-q2", "Name the three major domains of AI commonly studied.", "The three major domains are Data, Computer Vision and Natural Language Processing.", 1, "Short Answer"),
      question("ai-intro-q3", "Differentiate between Narrow AI and General AI.", "Narrow AI is designed for specific tasks, whereas General AI refers to a hypothetical system capable of performing a wide range of intellectual tasks at a human-like level.", 3, "Short Answer"),
      question("ai-intro-q4", "Give four applications of AI in daily life.", "Examples include voice assistants, recommendation systems, navigation applications and banking fraud detection systems.", 2, "Short Answer"),
      question("ai-intro-q5", "An application recommends films based on a user's viewing history. Identify the technology involved and explain its purpose.", "It is an AI-based recommendation system. It analyses user preferences and historical viewing data to suggest content that the user may find relevant.", 3, "Case Based"),
      question("ai-intro-q6", "Explain the major goals and applications of AI.", "AI aims to automate tasks, recognise patterns, analyse data, make predictions and support decisions. It is used in healthcare, education, agriculture, transportation, banking and entertainment. These applications improve efficiency and assist humans in solving problems.", 5, "Long Answer")
    ]
  ),

  // CHAPTER 2
  chapter(
    "ai-project-cycle",
    "AI Project Cycle",
    "Learn the systematic process used to identify problems, collect data, build AI models and evaluate their performance.",
    [
      note(
        "project-cycle-overview",
        "Introduction to the AI Project Cycle",
        "The AI Project Cycle is a structured sequence of stages followed to develop an AI-based solution. It helps developers understand a problem, obtain relevant data, explore that data, build an appropriate model and evaluate the result. The cycle is iterative, meaning developers may return to earlier stages when problems are discovered.",
        [
          "Problem Scoping.",
          "Data Acquisition.",
          "Data Exploration.",
          "Modelling.",
          "Evaluation.",
          "The process may repeat to improve the solution."
        ]
      ),
      note(
        "problem-scoping",
        "Stage 1: Problem Scoping",
        "Problem Scoping involves understanding and clearly defining the problem that needs to be solved. It identifies stakeholders, the problem's context, expected outcomes and possible constraints. The 4Ws Problem Canvas is a tool used during this stage. It considers Who, What, Where and Why.",
        [
          "Who: Who is affected by the problem?",
          "What: What is the exact problem?",
          "Where: Where does the problem occur?",
          "Why: Why should the problem be solved?",
          "A clear problem statement guides the project."
        ]
      ),
      note(
        "data-acquisition",
        "Stage 2: Data Acquisition",
        "Data Acquisition is the process of collecting relevant information required to develop an AI solution. Data can be collected through surveys, sensors, cameras, public datasets, databases and observations. The collected data should be relevant, sufficient, reliable and collected responsibly. Poor-quality data can negatively affect model performance.",
        [
          "Collect data relevant to the problem.",
          "Primary data is collected directly.",
          "Secondary data already exists and is reused.",
          "Check data accuracy and reliability.",
          "Respect privacy and obtain appropriate permission."
        ]
      ),
      note(
        "data-exploration",
        "Stage 3: Data Exploration",
        "Data Exploration involves examining and understanding collected data before modelling. It includes organising data, identifying patterns, finding missing values, detecting unusual observations and using visualisations such as charts and graphs. This stage helps identify whether the data is suitable for the problem.",
        [
          "Understand the structure of data.",
          "Identify missing and inconsistent values.",
          "Detect patterns and trends.",
          "Use charts and graphs for visualisation.",
          "Prepare data for modelling."
        ]
      ),
      note(
        "ai-modelling-stage",
        "Stage 4: Modelling",
        "Modelling is the stage in which an AI model is selected, trained and developed using prepared data. The choice of model depends on the problem. Classification predicts categories, regression predicts numerical values and clustering groups similar data without predefined labels. A model learns patterns from training data.",
        [
          "Choose an appropriate modelling approach.",
          "Train the model using relevant data.",
          "Classification predicts categories.",
          "Regression predicts numerical values.",
          "Clustering discovers groups in data."
        ]
      ),
      note(
        "ai-evaluation-stage",
        "Stage 5: Evaluation",
        "Evaluation checks how effectively an AI model solves the original problem. The model is tested using suitable data and performance measures. Evaluation may reveal incorrect predictions, bias or poor generalisation. Based on the results, the model or earlier project stages may need improvement.",
        [
          "Test model performance.",
          "Compare predictions with actual outcomes where possible.",
          "Identify errors and limitations.",
          "Check whether the original objective was achieved.",
          "Improve the model when necessary."
        ]
      ),
      note(
        "iterative-cycle",
        "Iterative Nature of the AI Project Cycle",
        "The AI Project Cycle is not always a strictly one-way process. For example, evaluation may reveal that the collected data is insufficient. The developer may then return to Data Acquisition. Similarly, an unclear problem may require revisiting Problem Scoping. Repeated refinement helps produce a more reliable solution.",
        [
          "Stages can be revisited.",
          "Evaluation can reveal problems in earlier stages.",
          "Iteration supports continuous improvement.",
          "A successful model must address the original problem."
        ]
      )
    ],
    [
      question("cycle-q1", "List the five stages of the AI Project Cycle.", "The five stages are Problem Scoping, Data Acquisition, Data Exploration, Modelling and Evaluation.", 2, "Short Answer"),
      question("cycle-q2", "What are the 4Ws of Problem Scoping?", "The 4Ws are Who, What, Where and Why.", 2, "Short Answer"),
      question("cycle-q3", "Differentiate between primary and secondary data.", "Primary data is collected directly for a particular purpose, whereas secondary data has already been collected by another source and is reused.", 2, "Short Answer"),
      question("cycle-q4", "Why is Data Exploration important?", "It helps understand the dataset, identify patterns, detect missing or inconsistent values and prepare the data for modelling.", 3, "Short Answer"),
      question("cycle-q5", "A school develops an AI system to predict which students may need additional academic support. Explain how the AI Project Cycle can be applied.", "Problem Scoping identifies the academic support problem and affected students. Data Acquisition collects relevant academic information responsibly. Data Exploration examines patterns and prepares the dataset. Modelling trains a suitable predictive model. Evaluation tests whether the predictions are useful and reliable.", 5, "Case Based"),
      question("cycle-q6", "Explain all five stages of the AI Project Cycle.", "Problem Scoping defines the problem and its objectives. Data Acquisition collects relevant information. Data Exploration examines and prepares the information. Modelling trains an AI model to identify patterns or make predictions. Evaluation checks the model's performance and whether it meets the project's objectives. The stages may be repeated to improve the solution.", 5, "Long Answer")
    ]
  ),

  // CHAPTER 3
  chapter(
    "neural-networks",
    "Neural Networks",
    "Explore how artificial neural networks learn patterns using interconnected computational units inspired by biological neurons.",
    [
      note(
        "neural-intro",
        "Introduction to Neural Networks",
        "An Artificial Neural Network (ANN) is a computational model inspired by the way biological nervous systems process information. It consists of interconnected artificial neurons arranged in layers. Neural networks learn patterns from training data by adjusting the strength of connections between neurons. They are commonly used in image recognition, speech processing and prediction tasks.",
        [
          "ANN stands for Artificial Neural Network.",
          "Inspired by biological neural systems.",
          "Made of interconnected artificial neurons.",
          "Learns by adjusting connection weights.",
          "Useful for complex pattern recognition."
        ]
      ),
      note(
        "neuron-structure",
        "Structure of an Artificial Neuron",
        "An artificial neuron receives one or more inputs. Each input is multiplied by a weight representing its importance. A bias is added, and an activation function processes the resulting value to produce an output. The simplified mathematical representation is z = Σ(wᵢxᵢ) + b, followed by a = f(z). Here, x represents inputs, w represents weights, b represents bias and f represents the activation function.",
        [
          "Input: information received by the neuron.",
          "Weight: importance assigned to an input.",
          "Bias: additional adjustable parameter.",
          "Activation function: transforms the weighted sum.",
          "Output: result produced by the neuron."
        ]
      ),
      note(
        "neural-layers",
        "Layers of a Neural Network",
        "A typical feedforward neural network contains an input layer, one or more hidden layers and an output layer. The input layer receives the data. Hidden layers process information and learn useful representations. The output layer produces the final prediction or classification. A network with multiple hidden layers is commonly associated with deep learning.",
        [
          "Input layer receives features.",
          "Hidden layers process information.",
          "Output layer produces predictions.",
          "Multiple hidden layers allow more complex representations."
        ]
      ),
      note(
        "activation-functions",
        "Activation Functions",
        "Activation functions introduce non-linearity into neural networks, allowing them to learn complex relationships. The step function produces a threshold-based output. Sigmoid maps values into a range between 0 and 1. ReLU, or Rectified Linear Unit, returns zero for negative inputs and the input itself for positive inputs. Softmax is often used to convert output scores into class probabilities in multi-class classification.",
        [
          "Step: threshold-based output.",
          "Sigmoid: output between 0 and 1.",
          "ReLU: max(0, z).",
          "Softmax: commonly used for multi-class outputs.",
          "Activation functions help networks learn non-linear patterns."
        ]
      ),
      note(
        "neural-training",
        "How Neural Networks Learn",
        "During training, a neural network receives input data and produces predictions. These predictions are compared with expected outputs using a loss function. The network then adjusts its weights and biases to reduce the error. Backpropagation calculates how the error relates to the network's parameters, while an optimisation method such as gradient descent updates them.",
        [
          "Forward propagation generates predictions.",
          "Loss measures prediction error.",
          "Backpropagation calculates gradients.",
          "Optimisation updates weights and biases.",
          "Training repeats over multiple iterations."
        ]
      ),
      note(
        "neural-deep-learning",
        "Neural Networks and Deep Learning",
        "Deep Learning is a subset of Machine Learning that uses neural networks with multiple layers to learn complex patterns. Traditional machine learning may rely more heavily on manually selected features, whereas deep learning can learn useful representations from large datasets. Deep learning often requires substantial computing resources and carefully prepared training data.",
        [
          "Deep Learning is part of Machine Learning.",
          "Deep learning commonly uses multi-layer neural networks.",
          "It can learn complex data representations.",
          "It may require large datasets and significant computation."
        ]
      )
    ],
    [
      question("nn-q1", "What is an Artificial Neural Network?", "An Artificial Neural Network is a computational model inspired by biological neural systems. It contains interconnected artificial neurons that learn patterns by adjusting connection weights.", 2, "Short Answer"),
      question("nn-q2", "Name the three main types of layers in a neural network.", "The three main layers are the input layer, hidden layer and output layer.", 1, "Short Answer"),
      question("nn-q3", "What is the purpose of an activation function?", "An activation function introduces non-linearity into a neural network and transforms the weighted sum of inputs into the neuron's output.", 2, "Short Answer"),
      question("nn-q4", "What is the difference between forward propagation and backpropagation?", "Forward propagation passes input through the network to generate predictions. Backpropagation calculates how prediction errors relate to network parameters so that weights and biases can be adjusted.", 3, "Short Answer"),
      question("nn-q5", "Explain the role of weights and bias in an artificial neuron.", "Weights determine the relative importance of input values. Bias is an additional adjustable parameter that shifts the neuron's weighted input before applying the activation function.", 3, "Short Answer"),
      question("nn-q6", "Describe the working of an artificial neural network.", "An ANN receives data through the input layer. Each neuron calculates a weighted sum of its inputs, adds a bias and applies an activation function. The information moves through hidden layers to the output layer. During training, the prediction is compared with the expected result. Backpropagation and optimisation adjust weights and biases to reduce error.", 5, "Long Answer")
    ]
  ),

  // CHAPTER 4
  chapter(
    "modeling-in-ai",
    "Advanced Concepts of Modeling in AI",
    "Study the main approaches to AI modelling, including supervised, unsupervised and reinforcement learning.",
    [
      note(
        "modelling-introduction",
        "Understanding AI Modelling",
        "AI modelling is the process of developing a computational model that learns patterns from data or experience and uses those patterns to make predictions or decisions. A model is created by selecting a suitable learning approach, providing relevant information, training it and evaluating its performance. The modelling approach depends on the problem and the availability of labelled data.",
        [
          "A model represents learned patterns.",
          "Training helps a model learn from data.",
          "The problem determines the modelling approach.",
          "Models require evaluation before practical use."
        ]
      ),
      note(
        "supervised-learning",
        "Supervised Learning",
        "Supervised Learning is a machine learning approach in which a model is trained using labelled data. Each training example contains input information and its corresponding correct output. The model learns the relationship between inputs and outputs so that it can predict outcomes for new data. Classification and regression are two important supervised learning tasks.",
        [
          "Uses labelled training data.",
          "Learns from input-output examples.",
          "Classification predicts categories.",
          "Regression predicts continuous numerical values.",
          "Examples: spam detection and house-price prediction."
        ]
      ),
      note(
        "classification",
        "Classification",
        "Classification is a supervised learning task in which a model assigns an input to one of several predefined categories. For example, an email classifier may label messages as spam or not spam. A medical image classifier may categorise an image into predefined classes. The output is a class label rather than a continuous numerical measurement.",
        [
          "Classification predicts discrete categories.",
          "Requires labelled examples during supervised training.",
          "Binary classification has two classes.",
          "Multi-class classification has more than two classes.",
          "Examples: spam/not spam and healthy/diseased categories."
        ]
      ),
      note(
        "regression",
        "Regression",
        "Regression is a supervised learning task used to predict a continuous numerical value. For example, a model may estimate house prices, temperature or future sales. Unlike classification, regression produces numerical estimates rather than selecting a predefined category. Linear regression is a commonly studied regression technique.",
        [
          "Regression predicts numerical values.",
          "The predicted output is continuous.",
          "Examples include price, temperature and sales.",
          "Linear regression models a relationship between variables."
        ]
      ),
      note(
        "unsupervised-learning",
        "Unsupervised Learning",
        "Unsupervised Learning is a machine learning approach in which a model is trained using unlabelled data. The data does not contain predefined correct output labels. The model attempts to discover hidden structures, similarities or patterns. Clustering is a common unsupervised learning task.",
        [
          "Uses unlabelled data.",
          "No predefined target labels are provided.",
          "Discovers patterns and structures.",
          "Clustering groups similar data points.",
          "Example: grouping customers by purchasing behaviour."
        ]
      ),
      note(
        "clustering",
        "Clustering",
        "Clustering is an unsupervised learning technique that groups data points based on similarity. Data points within the same cluster are generally more similar to one another than to points in other clusters. For example, a retailer may group customers based on shopping patterns without providing predefined customer categories. K-means is a commonly used clustering algorithm.",
        [
          "Clustering belongs to unsupervised learning.",
          "Groups similar data points.",
          "Does not require predefined class labels.",
          "K-means is a popular clustering algorithm.",
          "Applications include customer segmentation."
        ]
      ),
      note(
        "reinforcement-learning",
        "Reinforcement Learning",
        "Reinforcement Learning is a machine learning approach in which an agent learns by interacting with an environment. The agent takes actions and receives feedback in the form of rewards or penalties. Its objective is to learn a strategy, called a policy, that maximises the total reward over time. Reinforcement learning is used in robotics, game-playing systems and control applications.",
        [
          "An agent interacts with an environment.",
          "Actions change the environment's state.",
          "Rewards and penalties provide feedback.",
          "The agent learns a policy.",
          "The objective is to maximise cumulative reward."
        ]
      ),
      note(
        "learning-comparison",
        "Comparison of Learning Approaches",
        "Supervised learning uses labelled data and learns to predict known target outputs. Unsupervised learning uses unlabelled data and discovers patterns or groups. Reinforcement learning involves an agent interacting with an environment and learning from rewards or penalties. The three approaches differ in the type of feedback available during learning.",
        [
          "Supervised: labelled data and target outputs.",
          "Unsupervised: unlabelled data and pattern discovery.",
          "Reinforcement: interaction and reward-based learning.",
          "Choose the approach based on the problem."
        ]
      )
    ],
    [
      question("model-q1", "What is supervised learning?", "Supervised learning is a machine learning approach in which a model learns from labelled training data containing inputs and their corresponding correct outputs.", 2, "Short Answer"),
      question("model-q2", "Differentiate between classification and regression.", "Classification predicts discrete categories or class labels, whereas regression predicts continuous numerical values.", 2, "Short Answer"),
      question("model-q3", "What is clustering?", "Clustering is an unsupervised learning technique that groups similar data points based on their characteristics without requiring predefined class labels.", 2, "Short Answer"),
      question("model-q4", "Explain reinforcement learning with an example.", "Reinforcement learning involves an agent interacting with an environment and learning through rewards and penalties. For example, a game-playing agent learns which actions produce higher rewards by trying different actions and receiving feedback.", 3, "Short Answer"),
      question("model-q5", "A company wants to group customers according to their shopping behaviour but has no predefined customer categories. Which learning approach should it use?", "It should use unsupervised learning, particularly clustering. The algorithm can identify groups of customers with similar shopping patterns without needing predefined labels.", 3, "Case Based"),
      question("model-q6", "Compare supervised, unsupervised and reinforcement learning with suitable examples.", "Supervised learning trains on labelled data and includes classification and regression. For example, an email spam detector learns from labelled spam and non-spam emails. Unsupervised learning uses unlabelled data to discover patterns, such as grouping customers. Reinforcement learning trains an agent through actions and rewards, such as a game-playing agent learning a successful strategy.", 5, "Long Answer")
    ]
  ),

  // CHAPTER 5
  chapter(
    "evaluating-models",
    "Evaluating Models",
    "Understand how AI models are tested using training and testing data, confusion matrices and performance metrics.",
    [
      note(
        "evaluation-introduction",
        "Introduction to Model Evaluation",
        "Model Evaluation is the process of measuring how well an AI model performs on a given task. It checks whether the model makes useful predictions and generalises to new, unseen data. A model that performs well on training data may still perform poorly on new data, so evaluation must use appropriate testing methods.",
        [
          "Measures model performance.",
          "Checks generalisation to unseen data.",
          "Identifies prediction errors.",
          "Helps compare different models.",
          "Supports decisions about model improvement."
        ]
      ),
      note(
        "training-testing",
        "Training Data and Testing Data",
        "Training data is the portion of a dataset used by a model to learn patterns and adjust its parameters. Testing data is kept separate during training and used to evaluate how well the trained model performs on unseen examples. Separating these datasets helps provide a more realistic estimate of model performance.",
        [
          "Training data is used for learning.",
          "Testing data evaluates the trained model.",
          "Testing data should not be used to fit the model.",
          "Separate datasets help assess generalisation."
        ]
      ),
      note(
        "confusion-matrix",
        "Confusion Matrix",
        "A confusion matrix is a table used to evaluate a classification model by comparing predicted classes with actual classes. In binary classification, it contains four outcomes: True Positive (TP), True Negative (TN), False Positive (FP) and False Negative (FN). A true positive is a positive case correctly predicted as positive. A false positive is a negative case incorrectly predicted as positive.",
        [
          "TP: positive correctly predicted as positive.",
          "TN: negative correctly predicted as negative.",
          "FP: negative incorrectly predicted as positive.",
          "FN: positive incorrectly predicted as negative.",
          "Used to calculate classification metrics."
        ]
      ),
      note(
        "accuracy",
        "Accuracy",
        "Accuracy measures the proportion of all predictions that are correct. It is calculated by dividing the number of correct predictions by the total number of predictions. The formula is Accuracy = (TP + TN) / (TP + TN + FP + FN). Accuracy is useful when classes are reasonably balanced, but it can be misleading when one class is much more common than another.",
        [
          "Accuracy measures overall correctness.",
          "Accuracy = (TP + TN) / Total predictions.",
          "Expressed as a fraction or percentage.",
          "May be misleading with highly imbalanced datasets."
        ]
      ),
      note(
        "precision",
        "Precision",
        "Precision measures how many of the examples predicted as positive are actually positive. It is calculated as Precision = TP / (TP + FP). High precision means the model makes relatively few false positive predictions. Precision is especially important when false alarms are costly.",
        [
          "Precision = TP / (TP + FP).",
          "Focuses on predicted positive cases.",
          "High precision means fewer false positives.",
          "Useful when false alarms are costly."
        ]
      ),
      note(
        "recall",
        "Recall",
        "Recall, also called Sensitivity, measures how many actual positive cases are correctly identified by the model. It is calculated as Recall = TP / (TP + FN). High recall means the model misses relatively few positive cases. Recall is important when failing to identify a positive case could have serious consequences.",
        [
          "Recall = TP / (TP + FN).",
          "Focuses on actual positive cases.",
          "High recall means fewer false negatives.",
          "Also known as Sensitivity."
        ]
      ),
      note(
        "f1-score",
        "F1 Score",
        "The F1 Score is the harmonic mean of precision and recall. It provides a combined measure when both precision and recall matter. The formula is F1 Score = 2 × (Precision × Recall) / (Precision + Recall). It is particularly useful when the dataset has imbalanced classes and a balanced assessment of precision and recall is needed.",
        [
          "F1 combines precision and recall.",
          "F1 = 2PR / (P + R).",
          "P represents precision.",
          "R represents recall.",
          "A higher F1 score indicates a better balance."
        ]
      ),
      note(
        "overfitting-underfitting",
        "Overfitting and Underfitting",
        "Overfitting occurs when a model learns the training data too closely, including noise and unimportant details. It may perform well on training data but poorly on unseen data. Underfitting occurs when a model is too simple or insufficiently trained to capture important patterns, leading to poor performance on both training and testing data. Suitable model complexity and evaluation help reduce these problems.",
        [
          "Overfitting: memorises training-specific patterns.",
          "Underfitting: fails to learn important patterns.",
          "Overfitting often causes poor test performance.",
          "Underfitting can cause poor training and test performance."
        ]
      )
    ],
    [
      question("eval-q1", "What is model evaluation?", "Model evaluation is the process of measuring how effectively an AI model performs its task using suitable performance measures and testing data.", 2, "Short Answer"),
      question("eval-q2", "Differentiate between training data and testing data.", "Training data is used to teach the model and adjust its parameters. Testing data is kept separate during training and used to evaluate performance on unseen examples.", 2, "Short Answer"),
      question("eval-q3", "Define True Positive and False Positive.", "True Positive means an actual positive case is correctly predicted as positive. False Positive means an actual negative case is incorrectly predicted as positive.", 2, "Short Answer"),
      question("eval-q4", "A model produces TP = 40, TN = 50, FP = 5 and FN = 5. Calculate its accuracy.", "Accuracy = (TP + TN) / (TP + TN + FP + FN) = (40 + 50) / 100 = 0.90 = 90%.", 3, "Short Answer"),
      question("eval-q5", "Using TP = 30, FP = 10 and FN = 5, calculate precision and recall.", "Precision = 30 / (30 + 10) = 0.75 = 75%. Recall = 30 / (30 + 5) ≈ 0.8571 = 85.71%.", 3, "Short Answer"),
      question("eval-q6", "Explain accuracy, precision, recall and F1 score with their formulas.", "Accuracy = (TP + TN) / (TP + TN + FP + FN). Precision = TP / (TP + FP). Recall = TP / (TP + FN). F1 Score = 2 × (Precision × Recall) / (Precision + Recall). Accuracy measures overall correctness, precision measures the reliability of positive predictions, recall measures how many actual positives are identified, and F1 combines precision and recall.", 5, "Long Answer"),
      question("eval-q7", "A model performs extremely well on training data but poorly on new data. Identify the problem and explain it.", "The problem is overfitting. The model has learned training-specific details or noise instead of general patterns, so it does not perform well on unseen data.", 3, "Case Based")
    ]
  ),

  // CHAPTER 6
  chapter(
    "statistical-data",
    "Statistical Data",
    "Learn how statistical methods help organise, summarise and interpret data for AI and decision-making.",
    [
      note(
        "statistics-introduction",
        "Introduction to Statistics",
        "Statistics is the study of collecting, organising, analysing, interpreting and presenting data. It helps identify patterns, summarise information and make decisions based on evidence. In AI, statistical methods support data exploration, feature understanding, model development and evaluation.",
        [
          "Statistics helps understand data.",
          "Includes collection, organisation and analysis.",
          "Supports evidence-based decisions.",
          "Important in data exploration and AI."
        ]
      ),
      note(
        "population-sample",
        "Population and Sample",
        "A population is the complete group of individuals or observations being studied. A sample is a smaller subset selected from that population. For example, if a school has 1,000 students and a survey is conducted with 100 students, the entire group of 1,000 is the population and the 100 surveyed students form the sample. A representative sample helps draw more reliable conclusions.",
        [
          "Population: entire group under study.",
          "Sample: selected subset of a population.",
          "A sample should represent the population.",
          "Sampling can reduce time and cost."
        ]
      ),
      note(
        "data-types",
        "Types of Data",
        "Data can be broadly classified as qualitative and quantitative. Qualitative data describes qualities or categories, such as colour, gender category or type of vehicle. Quantitative data represents numerical values. Quantitative data can be discrete, such as the number of students, or continuous, such as height and temperature.",
        [
          "Qualitative data describes categories or qualities.",
          "Quantitative data is numerical.",
          "Discrete data is countable.",
          "Continuous data can take values across a range."
        ]
      ),
      note(
        "mean",
        "Mean (Arithmetic Average)",
        "The mean is calculated by adding all observations and dividing the sum by the number of observations. Formula: Mean = Sum of observations / Number of observations. For example, the mean of 4, 6 and 8 is (4 + 6 + 8) / 3 = 6. The mean uses every observation but can be affected by extreme values.",
        [
          "Mean = Σx / n.",
          "Σx represents the sum of observations.",
          "n represents the number of observations.",
          "Sensitive to extreme values."
        ]
      ),
      note(
        "median",
        "Median",
        "The median is the middle value of a dataset after arranging the observations in ascending or descending order. If the number of observations is odd, the median is the middle observation. If the number is even, it is the average of the two middle observations. The median is less affected by extreme values than the mean.",
        [
          "Arrange data before finding the median.",
          "Odd number of observations: middle value.",
          "Even number: average of two middle values.",
          "Less sensitive to outliers than the mean."
        ]
      ),
      note(
        "mode",
        "Mode",
        "The mode is the observation that occurs most frequently in a dataset. A dataset may have one mode, more than one mode or no mode if all values occur equally often. The mode is useful for identifying the most common category or value.",
        [
          "Mode is the most frequent value.",
          "A dataset may have multiple modes.",
          "Some datasets have no mode.",
          "Useful for categorical as well as numerical data."
        ]
      ),
      note(
        "range",
        "Range and Spread of Data",
        "Range is a simple measure of how spread out numerical data is. It is calculated by subtracting the smallest value from the largest value. Formula: Range = Maximum value − Minimum value. A larger range indicates a wider difference between the extreme observations, although it does not describe the full distribution.",
        [
          "Range = Maximum − Minimum.",
          "Measures the difference between extreme values.",
          "Easy to calculate.",
          "Affected by extreme observations."
        ]
      ),
      note(
        "data-visualisation",
        "Data Visualisation",
        "Data visualisation presents information using graphical representations. Bar graphs compare categories, line graphs show changes over time, pie charts show proportions of a whole and histograms display the distribution of numerical data grouped into intervals. The correct chart depends on the data type and purpose of analysis.",
        [
          "Bar graph: compares categories.",
          "Line graph: shows trends over time.",
          "Pie chart: displays proportions.",
          "Histogram: displays numerical distributions.",
          "Visualisations make patterns easier to understand."
        ]
      )
    ],
    [
      question("stats-q1", "Define statistics.", "Statistics is the process of collecting, organising, analysing, interpreting and presenting data.", 2, "Short Answer"),
      question("stats-q2", "Differentiate between population and sample.", "A population is the complete group being studied, while a sample is a smaller subset selected from that population.", 2, "Short Answer"),
      question("stats-q3", "Find the mean of 5, 10, 15, 20 and 25.", "Mean = (5 + 10 + 15 + 20 + 25) / 5 = 75 / 5 = 15.", 2, "Short Answer"),
      question("stats-q4", "Find the median of 3, 8, 5, 12 and 7.", "Arranged data: 3, 5, 7, 8, 12. The middle value is 7, so the median is 7.", 2, "Short Answer"),
      question("stats-q5", "Find the mode and range of 2, 4, 4, 6, 8, 8, 8, 10.", "Mode = 8 because it occurs most frequently. Range = 10 − 2 = 8.", 2, "Short Answer"),
      question("stats-q6", "Differentiate between qualitative and quantitative data with examples.", "Qualitative data describes categories or qualities, such as vehicle type or colour. Quantitative data represents numerical measurements or counts, such as age, height or number of students. Quantitative data can be discrete or continuous.", 3, "Short Answer"),
      question("stats-q7", "Explain mean, median and mode with suitable examples.", "Mean is the arithmetic average, calculated by dividing the sum of observations by the number of observations. Median is the middle value after arranging data. Mode is the most frequently occurring value. For the dataset 2, 3, 3, 5, 7, the mean is 4, median is 3 and mode is 3.", 5, "Long Answer")
    ]
  ),

  // CHAPTER 7
  chapter(
    "computer-vision",
    "Computer Vision",
    "Understand how computers process images and videos to recognise objects, identify patterns and interpret visual information.",
    [
      note(
        "cv-introduction",
        "Introduction to Computer Vision",
        "Computer Vision is a domain of Artificial Intelligence that enables computers to interpret and understand visual information from images and videos. It involves processing visual data to identify objects, detect patterns, recognise faces and understand scenes. Computer Vision systems use image-processing techniques and machine learning models to perform these tasks.",
        [
          "Computer Vision is an AI domain.",
          "Works with images and videos.",
          "Identifies objects and visual patterns.",
          "Used in healthcare, transport and security."
        ]
      ),
      note(
        "image-pixels",
        "Images and Pixels",
        "A digital image is made up of small units called pixels. Each pixel stores information representing the image's appearance. A grayscale image commonly represents brightness using intensity values. A colour image may use the RGB model, in which red, green and blue components are combined to create colours. Image resolution describes the number of pixels in an image.",
        [
          "Pixel means picture element.",
          "Images consist of pixels.",
          "Grayscale represents intensity.",
          "RGB stands for Red, Green and Blue.",
          "Resolution describes pixel dimensions."
        ]
      ),
      note(
        "image-processing",
        "Basic Image Processing",
        "Image processing involves modifying or analysing digital images to improve their quality or extract useful information. Common operations include resizing, cropping, filtering, adjusting brightness and converting colour images to grayscale. Image preprocessing can help prepare visual data for machine learning models.",
        [
          "Resizing changes image dimensions.",
          "Cropping selects a region.",
          "Filtering can reduce noise.",
          "Grayscale conversion removes colour information.",
          "Preprocessing prepares images for analysis."
        ]
      ),
      note(
        "image-classification",
        "Image Classification",
        "Image Classification is the task of assigning an image to one of a set of predefined categories. For example, a model may classify an image as a cat, dog or bird. The model learns visual patterns from labelled training images and predicts a category for a new image.",
        [
          "Assigns an image to a category.",
          "Usually uses supervised learning.",
          "Requires labelled training examples.",
          "Predicts one or more predefined classes."
        ]
      ),
      note(
        "object-detection",
        "Object Detection",
        "Object Detection identifies and locates objects within an image or video. It commonly produces a class label and a bounding box around each detected object. For example, a traffic monitoring system may detect cars, buses and pedestrians in a street image. Object detection provides both what an object is and where it appears.",
        [
          "Identifies objects in visual data.",
          "Locates objects using bounding boxes.",
          "Can detect multiple objects in one image.",
          "Used in traffic monitoring and robotics."
        ]
      ),
      note(
        "face-recognition",
        "Face Detection and Recognition",
        "Face Detection locates human faces in an image or video. Face Recognition attempts to identify or verify a person's identity using facial features. These are related but different tasks. Such technologies require careful consideration of consent, privacy, accuracy and bias because errors can affect individuals.",
        [
          "Face detection locates faces.",
          "Face recognition attempts identification or verification.",
          "They are not the same task.",
          "Privacy, consent and bias are important concerns."
        ]
      ),
      note(
        "cv-applications",
        "Applications of Computer Vision",
        "Computer Vision is used in medical imaging to help analyse scans, agriculture to monitor crops, transportation to interpret road scenes, manufacturing to inspect products and accessibility tools to describe visual information. These systems can assist people, but important decisions should consider reliability, fairness and human oversight.",
        [
          "Medical image analysis.",
          "Crop and plant monitoring.",
          "Traffic and road-scene analysis.",
          "Industrial quality inspection.",
          "Assistive visual technologies."
        ]
      )
    ],
    [
      question("cv-q1", "What is Computer Vision?", "Computer Vision is a domain of AI that enables computers to process and interpret visual information from images and videos.", 2, "Short Answer"),
      question("cv-q2", "What is a pixel?", "A pixel, or picture element, is the smallest individual unit of a digital image that stores visual information.", 1, "Short Answer"),
      question("cv-q3", "What does RGB stand for?", "RGB stands for Red, Green and Blue.", 1, "Short Answer"),
      question("cv-q4", "Differentiate between image classification and object detection.", "Image classification assigns a category to an image, while object detection identifies objects and locates them within the image, commonly using bounding boxes.", 3, "Short Answer"),
      question("cv-q5", "Differentiate between face detection and face recognition.", "Face detection locates faces in an image or video. Face recognition attempts to identify or verify a person's identity using facial features.", 2, "Short Answer"),
      question("cv-q6", "A traffic system identifies cars, buses and pedestrians and marks their positions in a video. Which Computer Vision task is being used? Explain.", "Object Detection is being used. It identifies different objects and locates each object within the video, commonly using bounding boxes.", 3, "Case Based"),
      question("cv-q7", "Explain the major stages and applications of a Computer Vision system.", "A Computer Vision system receives visual data, preprocesses it, extracts useful patterns or features and uses a suitable model to perform a task such as classification or detection. It is used in healthcare, agriculture, transportation, manufacturing and assistive technologies. Privacy, fairness and reliability should also be considered.", 5, "Long Answer")
    ]
  ),

  // CHAPTER 8
  chapter(
    "natural-language-processing",
    "Natural Language Processing",
    "Study how AI systems analyse, understand and generate human language in written and spoken forms.",
    [
      note(
        "nlp-introduction",
        "Introduction to Natural Language Processing",
        "Natural Language Processing (NLP) is a field of Artificial Intelligence that enables computers to process, analyse, understand and generate human language. It works with written text and spoken language. NLP combines ideas from computer science, linguistics and machine learning to handle the complexity of human communication.",
        [
          "NLP stands for Natural Language Processing.",
          "Processes human language.",
          "Works with text and speech.",
          "Combines language analysis and computational methods."
        ]
      ),
      note(
        "nlp-applications",
        "Applications of NLP",
        "NLP is used in chatbots, language translation, sentiment analysis, text summarisation, speech recognition, spelling correction and virtual assistants. Search engines also use language-processing techniques to understand queries and retrieve relevant information. These applications help people communicate with computers more naturally.",
        [
          "Chatbots and virtual assistants.",
          "Language translation.",
          "Sentiment analysis.",
          "Text summarisation.",
          "Speech recognition.",
          "Spelling and grammar assistance."
        ]
      ),
      note(
        "text-preprocessing",
        "Text Preprocessing",
        "Text preprocessing prepares raw text for analysis by removing or transforming information that may not be useful. Common steps include converting text to lowercase, removing unnecessary punctuation, tokenisation, stop-word removal and normalisation. The exact preprocessing steps depend on the language and the task. Care is required because removing words can sometimes change meaning.",
        [
          "Lowercasing standardises text.",
          "Tokenisation splits text into units.",
          "Stop-word removal removes selected common words.",
          "Normalisation makes text more consistent.",
          "Preprocessing depends on the task."
        ]
      ),
      note(
        "tokenisation",
        "Tokenisation",
        "Tokenisation is the process of dividing text into smaller units called tokens. Tokens may be words, subwords, characters or sentences. For example, the sentence 'AI helps students learn' can be split into the tokens 'AI', 'helps', 'students' and 'learn'. Tokenisation is commonly used as an early stage in text-processing pipelines.",
        [
          "Tokenisation splits text into tokens.",
          "Tokens can be words, subwords or characters.",
          "Sentence tokenisation divides text into sentences.",
          "Word tokenisation divides text into word units."
        ]
      ),
      note(
        "stop-words",
        "Stop Words",
        "Stop words are commonly occurring words that may be removed during some NLP tasks because they contribute relatively little to the specific analysis. Examples in English can include 'the', 'is', 'and' and 'a'. Stop-word removal is not always appropriate because these words may be important for meaning, sentiment or grammatical structure.",
        [
          "Stop words occur frequently.",
          "Examples include 'the', 'is' and 'and'.",
          "Removal depends on the task.",
          "Removing words can sometimes affect meaning."
        ]
      ),
      note(
        "stemming-lemmatization",
        "Stemming and Lemmatization",
        "Stemming reduces a word to a base-like form by removing prefixes or suffixes according to simple rules. The resulting form may not be a valid dictionary word. Lemmatization reduces a word to its dictionary base form, called a lemma, using linguistic information. For example, 'studies' may be reduced to 'studi' by a stemmer but to 'study' through lemmatization.",
        [
          "Stemming uses rule-based word reduction.",
          "A stem may not be a dictionary word.",
          "Lemmatization produces a valid base form.",
          "Lemmatization considers linguistic information."
        ]
      ),
      note(
        "sentiment-analysis",
        "Sentiment Analysis",
        "Sentiment Analysis is an NLP task that identifies the emotional tone or opinion expressed in text. It commonly classifies text as positive, negative or neutral. For example, a review saying 'The service was excellent' may be classified as positive. Sarcasm, context, slang and mixed opinions can make sentiment analysis difficult.",
        [
          "Identifies opinions and emotional tone.",
          "Common labels: positive, negative and neutral.",
          "Used to analyse customer reviews.",
          "Sarcasm and context create challenges."
        ]
      ),
      note(
        "chatbots-translation",
        "Chatbots and Language Translation",
        "A chatbot is a computer program that interacts with users through text or speech. NLP helps chatbots interpret user messages and produce suitable responses. Machine translation uses computational models to translate text or speech from one language to another. Translation quality can be affected by context, idioms, ambiguity and differences in grammar.",
        [
          "Chatbots interact with users.",
          "NLP helps process user messages.",
          "Machine translation converts between languages.",
          "Context and idioms can make translation difficult."
        ]
      )
    ],
    [
      question("nlp-q1", "Define Natural Language Processing.", "NLP is a field of AI that enables computers to process, analyse, understand and generate human language.", 2, "Short Answer"),
      question("nlp-q2", "What is tokenisation?", "Tokenisation is the process of dividing text into smaller units called tokens, such as words, subwords or characters.", 2, "Short Answer"),
      question("nlp-q3", "What are stop words? Give two examples.", "Stop words are frequently occurring words that may be removed during certain text-processing tasks. Examples include 'the' and 'is'.", 2, "Short Answer"),
      question("nlp-q4", "Differentiate between stemming and lemmatization.", "Stemming removes word endings using simple rules and may produce a non-dictionary form. Lemmatization uses linguistic information to produce a valid dictionary base form.", 3, "Short Answer"),
      question("nlp-q5", "What is sentiment analysis? Give one application.", "Sentiment analysis identifies the opinion or emotional tone in text, commonly classifying it as positive, negative or neutral. It can be used to analyse customer reviews.", 2, "Short Answer"),
      question("nlp-q6", "A company analyses thousands of online product reviews to determine whether customers are satisfied. Identify the NLP application and explain its working.", "The application is Sentiment Analysis. It processes customer reviews and identifies the opinions expressed in them, commonly categorising them as positive, negative or neutral. The results help the company understand customer feedback.", 3, "Case Based"),
      question("nlp-q7", "Explain the major stages and applications of NLP.", "NLP systems may preprocess text through lowercasing, tokenisation and normalisation, then analyse linguistic patterns using suitable computational models. NLP is used in chatbots, translation, sentiment analysis, speech recognition, text summarisation and virtual assistants. The exact processing pipeline depends on the task.", 5, "Long Answer")
    ]
  ),

  // CHAPTER 9
  chapter(
    "python-ai",
    "Python Programming",
    "Build programming foundations using Python variables, data types, operators, control flow, functions and data structures.",
    [
      note(
        "python-introduction",
        "Introduction to Python",
        "Python is a high-level, general-purpose programming language known for its readable syntax and large ecosystem of libraries. It is widely used in automation, web development, data analysis, scientific computing and AI. Python supports procedural, object-oriented and functional programming styles.",
        [
          "Python is a high-level programming language.",
          "Readable and relatively simple syntax.",
          "Used in AI, data science and automation.",
          "Supports multiple programming paradigms."
        ]
      ),
      note(
        "python-variables",
        "Variables and Data Types",
        "A variable is a named reference used to store or access a value in a program. Python variables are created through assignment. Common built-in data types include int for integers, float for decimal numbers, str for text and bool for Boolean values. Python is dynamically typed, meaning the type is associated with the value rather than declared explicitly in a variable declaration.",
        [
          "int: whole numbers.",
          "float: decimal numbers.",
          "str: text.",
          "bool: True or False.",
          "Variables are created using assignment."
        ]
      ),
      note(
        "python-operators",
        "Operators in Python",
        "Operators perform operations on values and variables. Arithmetic operators include +, -, *, /, //, %, and **. Comparison operators include ==, !=, >, <, >= and <=. Logical operators include and, or and not. Assignment operators such as = and += assign or update variable values.",
        [
          "+ addition; - subtraction.",
          "* multiplication; / division.",
          "// floor division; % remainder.",
          "** exponentiation.",
          "== compares equality; = assigns a value.",
          "and, or and not are logical operators."
        ]
      ),
      note(
        "python-input-output",
        "Input and Output",
        "The input() function accepts information from the user as a string. The print() function displays information on the screen. If numerical input is required, it can be converted using functions such as int() or float(). For example, age = int(input('Enter age: ')) accepts input and converts it to an integer.",
        [
          "input() accepts user input as a string.",
          "print() displays output.",
          "int() converts suitable values to integers.",
          "float() converts suitable values to decimal numbers."
        ]
      ),
      note(
        "python-conditionals",
        "Conditional Statements",
        "Conditional statements allow a program to make decisions. The if statement executes a block when a condition is true. elif checks another condition when earlier conditions are false. else provides a default block when none of the preceding conditions are true. Python uses indentation to define code blocks.",
        [
          "if checks a condition.",
          "elif checks additional conditions.",
          "else handles remaining cases.",
          "Indentation defines code blocks."
        ]
      ),
      note(
        "python-loops",
        "Loops in Python",
        "Loops repeat a block of code. A for loop is commonly used to iterate over a sequence or iterable. A while loop repeats while a condition remains true. The break statement terminates a loop, while continue skips the remaining statements in the current iteration and proceeds to the next one.",
        [
          "for iterates over an iterable.",
          "while repeats while a condition is true.",
          "break terminates the loop.",
          "continue skips to the next iteration."
        ]
      ),
      note(
        "python-functions",
        "Functions",
        "A function is a reusable block of code designed to perform a particular task. Functions are defined using the def keyword. They can accept parameters and may return a value using return. Functions improve code organisation, reduce repetition and make programs easier to test and maintain.",
        [
          "Functions are defined using def.",
          "Parameters receive input values.",
          "return sends a result back.",
          "Functions support reusable code."
        ]
      ),
      note(
        "python-data-structures",
        "Lists, Tuples and Dictionaries",
        "A list is an ordered and mutable collection that allows duplicate values. A tuple is an ordered and immutable collection. A dictionary stores information as key-value pairs and is mutable. Lists use square brackets, tuples commonly use parentheses and dictionaries use curly braces.",
        [
          "List: ordered and mutable.",
          "Tuple: ordered and immutable.",
          "Dictionary: key-value pairs.",
          "Lists and tuples can contain duplicate values.",
          "Dictionary keys must be unique."
        ]
      ),
      note(
        "python-ai-libraries",
        "Python Libraries for AI",
        "Python provides libraries that simplify AI and data-related tasks. NumPy supports numerical computation and array operations. Pandas supports data organisation and analysis using structures such as DataFrames. Matplotlib supports data visualisation. Scikit-learn provides machine learning tools for tasks such as classification, regression and clustering. A library should be selected according to the task and available environment.",
        [
          "NumPy: numerical operations and arrays.",
          "Pandas: data manipulation and analysis.",
          "Matplotlib: visualisation.",
          "Scikit-learn: machine learning tools.",
          "Libraries reduce the need to implement everything from scratch."
        ]
      )
    ],
    [
      question("python-q1", "What is Python?", "Python is a high-level, general-purpose programming language with readable syntax, widely used in AI, data science, automation and software development.", 2, "Short Answer"),
      question("python-q2", "Differentiate between int, float, str and bool.", "int represents integers, float represents decimal numbers, str represents text and bool represents Boolean values True or False.", 2, "Short Answer"),
      question("python-q3", "What is the difference between = and == in Python?", "= is an assignment operator used to assign a value, while == is a comparison operator used to check whether two values are equal.", 2, "Short Answer"),
      question("python-q4", "Differentiate between for and while loops.", "A for loop iterates over an iterable or sequence, while a while loop repeats a block as long as its condition remains true.", 2, "Short Answer"),
      question("python-q5", "Predict the output:\n\nx = 5\nif x > 3:\n    print('AI')\nelse:\n    print('ML')", "AI", 2, "Short Answer"),
      question("python-q6", "What is a function? Explain the use of def and return.", "A function is a reusable block of code. The def keyword defines a function, while return sends a result from the function back to the part of the program that called it.", 3, "Short Answer"),
      question("python-q7", "Explain the differences between lists, tuples and dictionaries.", "A list is an ordered, mutable collection written using square brackets. A tuple is an ordered, immutable collection commonly written using parentheses. A dictionary stores key-value pairs using curly braces and is mutable. Dictionaries use unique keys to access corresponding values.", 5, "Long Answer"),
      question("python-q8", "Name four Python libraries commonly used in AI and explain their purposes.", "NumPy supports numerical computation and arrays. Pandas supports data manipulation and analysis. Matplotlib creates charts and visualisations. Scikit-learn provides machine learning algorithms and tools for tasks such as classification, regression and clustering.", 4, "Short Answer")
    ]
  ),

  // CHAPTER 10
  chapter(
    "ethics-in-ai",
    "AI Ethics",
    "Understand responsible AI development, fairness, privacy, transparency, accountability and the social impact of AI.",
    [
      note(
        "ethics-introduction",
        "Introduction to AI Ethics",
        "AI Ethics refers to the principles and values that guide the responsible design, development, deployment and use of artificial intelligence. AI systems can affect individuals and communities, so they should be designed to respect human rights, reduce harm, promote fairness and remain accountable. Ethical considerations should be included throughout the AI Project Cycle.",
        [
          "AI Ethics guides responsible AI development.",
          "Considers effects on individuals and society.",
          "Promotes fairness and accountability.",
          "Ethical review should occur throughout development."
        ]
      ),
      note(
        "ai-bias",
        "Bias and Fairness in AI",
        "Bias in AI occurs when a system produces systematically unfair or inaccurate outcomes for certain individuals or groups. Bias may enter through unrepresentative training data, historical inequalities, incorrect labels or unsuitable model design. Fairness involves identifying and reducing unjust differences in system outcomes. Representative data and careful evaluation can help reduce bias, although no single technique guarantees perfect fairness.",
        [
          "Bias can produce unfair outcomes.",
          "Unrepresentative data is a possible source.",
          "Historical inequalities may be reflected in datasets.",
          "Fairness requires careful testing and monitoring.",
          "Human oversight is important."
        ]
      ),
      note(
        "privacy",
        "Privacy and Data Protection",
        "Privacy concerns the appropriate collection, use, storage and sharing of personal information. AI systems may process sensitive information, so developers should collect only necessary data, obtain appropriate consent, restrict access and protect information from unauthorised use. Personal information should not be collected or shared without a valid reason and appropriate safeguards.",
        [
          "Collect only necessary information.",
          "Obtain appropriate consent.",
          "Protect stored information.",
          "Limit access to authorised users.",
          "Avoid unnecessary sharing of personal data."
        ]
      ),
      note(
        "transparency",
        "Transparency and Explainability",
        "Transparency means providing understandable information about how an AI system is developed and used. Explainability refers to the ability to understand or communicate why a model produced a particular output. Explainability is especially important when AI influences decisions about education, healthcare, employment or access to services.",
        [
          "Transparency supports trust.",
          "Explainability helps understand model outputs.",
          "Users should know when AI is being used where appropriate.",
          "Important decisions need understandable justification."
        ]
      ),
      note(
        "accountability",
        "Accountability and Responsibility",
        "Accountability means that people and organisations involved in developing or deploying AI systems should take responsibility for their systems and their effects. AI should not be used as an excuse to avoid responsibility for harmful outcomes. Clear responsibilities, documentation, monitoring and appropriate human review help improve accountability.",
        [
          "People and organisations remain responsible.",
          "Document important system decisions.",
          "Monitor systems after deployment.",
          "Provide ways to report and address problems."
        ]
      ),
      note(
        "ai-safety",
        "Safety, Reliability and Human Oversight",
        "A reliable AI system should perform consistently under expected conditions and be tested for possible failures. Safety involves identifying and reducing risks before and after deployment. Human oversight is important when systems affect people's rights, safety or opportunities. AI outputs should be checked rather than accepted blindly, particularly in high-impact situations.",
        [
          "Test systems before deployment.",
          "Monitor performance after deployment.",
          "Identify and reduce risks.",
          "Keep humans involved in high-impact decisions.",
          "Do not treat AI predictions as automatically correct."
        ]
      ),
      note(
        "ai-environment",
        "Environmental and Social Impact",
        "AI can provide social benefits through improved accessibility, healthcare support, education and efficient resource use. However, developing and operating large AI systems may require significant computing resources and energy. AI may also affect employment, access to information and social relationships. Responsible development considers both benefits and possible negative effects.",
        [
          "AI can improve accessibility and services.",
          "AI systems may consume energy and computing resources.",
          "Automation can change employment patterns.",
          "Responsible development considers social and environmental effects."
        ]
      ),
      note(
        "responsible-ai",
        "Principles of Responsible AI",
        "Responsible AI development combines fairness, privacy, transparency, accountability, reliability, safety and inclusiveness. These principles should influence data collection, model design, testing and deployment. A responsible system should be useful while reducing unnecessary risks and respecting the people affected by its outputs.",
        [
          "Fairness: avoid unjust discrimination.",
          "Privacy: protect personal information.",
          "Transparency: communicate system use and limitations.",
          "Accountability: assign responsibility.",
          "Safety: identify and reduce risks.",
          "Inclusiveness: consider diverse users and needs."
        ]
      )
    ],
    [
      question("ethics-q1", "What is AI Ethics?", "AI Ethics refers to the principles and values that guide the responsible development, deployment and use of artificial intelligence.", 2, "Short Answer"),
      question("ethics-q2", "What is bias in AI?", "Bias in AI occurs when an AI system produces systematically unfair or inaccurate results for particular individuals or groups.", 2, "Short Answer"),
      question("ethics-q3", "Why is privacy important in AI?", "AI systems may process personal and sensitive information. Privacy safeguards help prevent unauthorised access, misuse and unnecessary sharing of such information.", 2, "Short Answer"),
      question("ethics-q4", "Differentiate between transparency and accountability.", "Transparency means making information about an AI system and its operation understandable. Accountability means that the responsible people and organisations must take responsibility for the system and its outcomes.", 3, "Short Answer"),
      question("ethics-q5", "An AI recruitment tool consistently gives lower scores to applicants from a particular group because its training data contains historical discrimination. Identify the ethical issue and suggest solutions.", "The issue is algorithmic bias and unfair discrimination. Solutions include reviewing and improving the training dataset, checking outcomes across groups, evaluating the model for unfair patterns, documenting limitations and maintaining human oversight.", 3, "Case Based"),
      question("ethics-q6", "Explain five important principles of responsible AI.", "Fairness aims to reduce unjust discrimination. Privacy protects personal information. Transparency makes system use and limitations understandable. Accountability ensures that responsible people and organisations take responsibility for outcomes. Safety and reliability involve testing systems, identifying risks and monitoring their performance.", 5, "Long Answer"),
      question("ethics-q7", "Why should human oversight be maintained in important AI-based decisions?", "AI systems can make errors, reflect bias or lack the context needed to understand individual situations. Human oversight helps review outputs, identify problems, consider ethical factors and ensure that important decisions remain accountable.", 3, "Short Answer")
    ]
  )
];

export default aiChapters;
