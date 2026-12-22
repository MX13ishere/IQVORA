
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
): StudyNote => ({
  id,
  title,
  content,
  keyPoints,
});

const question = (
  id: string,
  questionText: string,
  answer: string,
  explanation: string,
  marks: number,
  type: StudyQuestion["type"]
): StudyQuestion => ({
  id,
  question: questionText,
  answer,
  explanation,
  marks,
  type,
});

export const englishChapters: ChapterContent[] = [
  // 1. THE FUN THEY HAD
  {
    id: "fun-theatre",
    title: "The Fun They Had",
    introduction:
      "Isaac Asimov's science-fiction story imagines a future in which children study individually at home with mechanical teachers. Through Margie and Tommy, the story compares technology-based education with traditional schools.",
    notes: [
      note(
        "fun-1",
        "The future world of education",
        "The story is set in the year 2157. Children do not attend ordinary schools. They study at home in separate rooms with mechanical teachers. Lessons are displayed on screens, and students submit their homework through electronic systems. Education is highly personalised but lacks the social experience of learning together.",
        [
          "The story is set in 2157.",
          "Children learn from mechanical teachers.",
          "Lessons are delivered through screens.",
          "There are no traditional school buildings.",
          "Education lacks everyday interaction with classmates."
        ]
      ),
      note(
        "fun-2",
        "Margie, Tommy and the old book",
        "Tommy discovers a real printed book in his attic. Margie is surprised because the words remain fixed on paper instead of moving like words on a screen. The book describes schools of the past, where children learned together under human teachers. Margie becomes interested in this unfamiliar way of learning.",
        [
          "Tommy finds an old printed book.",
          "Margie is eleven and Tommy is thirteen.",
          "The book describes traditional schools.",
          "Children once studied together in classrooms.",
          "Margie imagines how enjoyable such schools must have been."
        ]
      ),
      note(
        "fun-3",
        "Themes and message",
        "The story explores the relationship between technology and human experience. Mechanical teachers may provide efficient instruction, but they cannot automatically recreate friendship, shared experiences and classroom discussions. The author encourages readers to consider the importance of social interaction in education.",
        [
          "Technology changes the learning process.",
          "Human interaction is important in education.",
          "The story contrasts old and future schools.",
          "Shared learning can make education enjoyable.",
          "The title refers to the happiness of traditional schooling."
        ]
      )
    ],
    questions: [
      question(
        "fun-q1",
        "Why did Margie hate school?",
        "Margie disliked school mainly because her mechanical teacher repeatedly gave her difficult tests and assignments. She studied alone at home and had no classmates with whom she could share her learning experiences.",
        "The question highlights the contrast between isolated learning and traditional classroom education.",
        2,
        "Short Answer"
      ),
      question(
        "fun-q2",
        "How was the school of the past different from Margie's school?",
        "In the past, children went to a common school building, studied together in classrooms and were taught by human teachers. Margie studied alone at home with a mechanical teacher. Her lessons appeared on a screen, and her learning was controlled by a programmed system. Traditional schools offered friendship, discussion and shared activities, which Margie's school lacked.",
        "Compare the location, teacher, classmates and learning experience.",
        5,
        "Long Answer"
      )
    ]
  },

  // 2. THE SOUND OF MUSIC
  {
    id: "sound-of-music",
    title: "The Sound of Music",
    introduction:
      "This chapter has two biographies. The first describes percussionist Evelyn Glennie's determination to become a musician despite hearing loss. The second describes the shehnai maestro Bismillah Khan and his contribution to Indian classical music.",
    notes: [
      note(
        "sound-1",
        "Evelyn Glennie: determination and music",
        "Evelyn Glennie gradually lost her hearing during childhood. Instead of abandoning music, she learned to recognise vibrations through different parts of her body. Percussionist Ron Forbes helped her understand how to feel musical sounds. Her dedication enabled her to become an internationally respected musician.",
        [
          "Evelyn Glennie was born in Scotland.",
          "She began losing her hearing as a child.",
          "Ron Forbes encouraged her musical development.",
          "She learned to sense sound through vibrations.",
          "She became a successful percussionist."
        ]
      ),
      note(
        "sound-2",
        "Bismillah Khan: the shehnai maestro",
        "Bismillah Khan transformed the shehnai into a respected instrument for classical music performances. He received training from his uncle Ali Bux and practised at the temples and riverbanks of Benaras. His performance at the Red Fort on 15 August 1947 became an important moment in Indian musical history.",
        [
          "Bismillah Khan was born in Dumraon, Bihar.",
          "His uncle Ali Bux guided his training.",
          "He popularised the shehnai as a classical instrument.",
          "He performed at the Red Fort on Independence Day in 1947.",
          "He received the Bharat Ratna in 2001."
        ]
      ),
      note(
        "sound-3",
        "Dedication and cultural identity",
        "Both musicians show how commitment and practice can overcome obstacles. Evelyn refused to allow hearing loss to define her future. Bismillah Khan remained deeply attached to Benaras, Indian culture and the shehnai. Their lives demonstrate that music connects people across different backgrounds.",
        [
          "Determination can overcome major challenges.",
          "Practice is essential for artistic excellence.",
          "Music communicates beyond ordinary language.",
          "Bismillah Khan valued his cultural roots.",
          "Evelyn became an inspiration to musicians."
        ]
      )
    ],
    questions: [
      question(
        "sound-q1",
        "How did Evelyn Glennie learn to hear music?",
        "Evelyn learned to sense musical vibrations through different parts of her body. With guidance from Ron Forbes, she developed the ability to recognise sounds by feeling vibrations rather than relying only on her ears.",
        "Her achievement came through determination and a different way of experiencing sound.",
        2,
        "Short Answer"
      ),
      question(
        "sound-q2",
        "Describe Bismillah Khan's contribution to Indian music.",
        "Bismillah Khan played a major role in bringing the shehnai to the classical concert stage. Through years of disciplined practice and performances, he demonstrated its musical depth. His performance at the Red Fort on 15 August 1947 made him a symbol of India's cultural identity. He received several honours, including the Bharat Ratna in 2001. Despite international recognition, he remained deeply connected to Benaras and Indian traditions.",
        "Include his training, contribution, national importance and cultural attachment.",
        5,
        "Long Answer"
      )
    ]
  },

  // 3. THE LITTLE GIRL
  {
    id: "little-girl",
    title: "The Little Girl",
    introduction:
      "Katherine Mansfield's story explores the relationship between a young girl named Kezia and her strict father. It shows how fear and misunderstanding can hide genuine affection.",
    notes: [
      note(
        "little-1",
        "Kezia's fear of her father",
        "Kezia sees her father as a frightening and strict person. His loud voice, serious behaviour and formal manner make her nervous. She struggles to communicate comfortably with him and often feels that he is difficult to approach.",
        [
          "Kezia is afraid of her father.",
          "She sees him as strict and intimidating.",
          "She struggles to speak freely around him.",
          "Her feelings are based partly on misunderstanding."
        ]
      ),
      note(
        "little-2",
        "The birthday incident",
        "Kezia wants to make a gift for her father's birthday. She tears up some papers to fill a pin-cushion but unknowingly uses important papers containing her father's speech. When he discovers this, he becomes angry and punishes her. The incident increases her fear.",
        [
          "Kezia prepares a handmade gift.",
          "She uses important papers without knowing their value.",
          "Her father becomes angry.",
          "The incident deepens her fear."
        ]
      ),
      note(
        "little-3",
        "A new understanding of her father",
        "One night, Kezia has a frightening dream and calls out for her grandmother. Her father comes to comfort her and allows her to sleep beside him. She notices his tiredness and realises that he works hard for the family. Her opinion of him begins to change.",
        [
          "Her father comforts her during the night.",
          "She recognises his tiredness.",
          "She understands that he cares for her.",
          "Love is not always expressed through gentle words."
        ]
      )
    ],
    questions: [
      question(
        "little-q1",
        "Why was Kezia afraid of her father?",
        "Kezia was afraid because her father had a loud voice, a strict manner and a serious personality. She felt nervous in his presence and found it difficult to speak to him comfortably.",
        "Her fear comes from how she interprets his behaviour.",
        2,
        "Short Answer"
      ),
      question(
        "little-q2",
        "How did Kezia's opinion of her father change?",
        "Initially, Kezia believed that her father was harsh and unkind. However, when she had a frightening dream, he came to comfort her and allowed her to sleep beside him. She noticed that he was tired after working all day. This helped her understand that he cared for her, even though he did not always express his affection openly. She began to see him as a loving but overworked parent.",
        "Explain the contrast between her initial fear and her later understanding.",
        5,
        "Long Answer"
      )
    ]
  },

  // 4. A TRULY BEAUTIFUL MIND
  {
    id: "truly-beautiful-mind",
    title: "A Truly Beautiful Mind",
    introduction:
      "This biographical chapter describes Albert Einstein's childhood, scientific achievements and humanitarian beliefs. It presents him as both a brilliant scientist and a person concerned about humanity.",
    notes: [
      note(
        "einstein-1",
        "Einstein's childhood and education",
        "Albert Einstein was born on 14 March 1879 in Ulm, Germany. As a child, he was curious and often questioned conventional teaching methods. He was interested in mathematics and scientific ideas. His independent thinking became an important feature of his personality.",
        [
          "Born on 14 March 1879 in Ulm, Germany.",
          "Showed curiosity from childhood.",
          "Was interested in mathematics and science.",
          "Questioned conventional teaching methods."
        ]
      ),
      note(
        "einstein-2",
        "Scientific achievements",
        "Einstein published important scientific papers in 1905, a year often called his miracle year. His work included the special theory of relativity and the famous relationship E = mc². He later developed the general theory of relativity and received the Nobel Prize in Physics in 1921 for his explanation of the photoelectric effect.",
        [
          "1905 is known as Einstein's miracle year.",
          "He developed the special theory of relativity.",
          "E = mc² expresses mass-energy equivalence.",
          "He developed the general theory of relativity.",
          "He received the 1921 Nobel Prize in Physics."
        ]
      ),
      note(
        "einstein-3",
        "Einstein as a humanitarian",
        "Einstein was concerned about the destructive potential of modern weapons. He supported peace and international cooperation. His scientific fame did not prevent him from speaking about social responsibility. The chapter presents his concern for humanity as another aspect of his greatness.",
        [
          "Einstein supported peace.",
          "He was concerned about nuclear weapons.",
          "He valued international cooperation.",
          "His greatness included both intelligence and humanity."
        ]
      )
    ],
    questions: [
      question(
        "einstein-q1",
        "Why is 1905 called Einstein's miracle year?",
        "The year 1905 is called Einstein's miracle year because he published several groundbreaking scientific papers that transformed modern physics, including work on special relativity and the photoelectric effect.",
        "The term refers to the remarkable concentration of his scientific achievements in one year.",
        2,
        "Short Answer"
      ),
      question(
        "einstein-q2",
        "Why is the title 'A Truly Beautiful Mind' suitable for Einstein?",
        "The title is suitable because Einstein possessed exceptional scientific intelligence as well as deep concern for humanity. His theories changed our understanding of the physical universe. At the same time, he spoke against war and the misuse of scientific discoveries. He supported peace and international cooperation. His intellectual brilliance and humanitarian values together made his mind truly beautiful.",
        "Discuss both his scientific achievements and his humanitarian qualities.",
        5,
        "Long Answer"
      )
    ]
  },

  // 5. THE SNAKE AND THE MIRROR
  {
    id: "snake-and-mirror",
    title: "The Snake and the Mirror",
    introduction:
      "The story by Vaikom Muhammad Basheer is a humorous account of a young doctor's frightening encounter with a snake. It explores vanity, fear and the unpredictable nature of life.",
    notes: [
      note(
        "snake-1",
        "The doctor's thoughts",
        "A young doctor lives in a small rented room. He is pleased with his appearance and looks at himself in a mirror. He thinks about becoming more attractive and imagines marrying a wealthy doctor. His thoughts reveal his vanity and self-importance.",
        [
          "The narrator is a young doctor.",
          "He lives in a small rented room.",
          "He admires his appearance.",
          "He makes humorous plans about his future marriage."
        ]
      ),
      note(
        "snake-2",
        "The unexpected encounter",
        "While the doctor is sitting in his room, a snake suddenly falls onto his shoulder and coils around his arm. He becomes completely still because he fears that even a small movement could provoke the snake. His earlier confidence disappears.",
        [
          "A snake suddenly appears in the room.",
          "It coils around the doctor's arm.",
          "The doctor is terrified.",
          "He remains still to avoid provoking it."
        ]
      ),
      note(
        "snake-3",
        "Humour and irony",
        "The snake turns towards the mirror and appears interested in its reflection. The doctor gets an opportunity to escape. Later, he discovers that a thief has taken almost all his belongings. The ending is humorous because the doctor survives the snake but loses his possessions.",
        [
          "The snake looks at its reflection.",
          "The doctor escapes quietly.",
          "A thief steals his belongings.",
          "The story uses humour and irony."
        ]
      )
    ],
    questions: [
      question(
        "snake-q1",
        "Why did the doctor remain still when the snake landed on him?",
        "The doctor remained still because the snake was coiled around his arm. He feared that sudden movement might disturb it and cause it to bite him. He was completely helpless and frightened.",
        "His stillness was a response to immediate danger.",
        2,
        "Short Answer"
      ),
      question(
        "snake-q2",
        "How does the story combine humour with suspense?",
        "The story begins with the doctor's amusing thoughts about his appearance and future marriage. The sudden arrival of the snake changes the mood and creates suspense. The doctor becomes helpless and fears for his life. The snake's interest in the mirror gives him a chance to escape. The final discovery that a thief has stolen his belongings creates irony and humour. The contrast between the doctor's vanity and his helplessness makes the story entertaining.",
        "Mention the humorous beginning, frightening incident and ironic ending.",
        5,
        "Long Answer"
      )
    ]
  },

  // 6. MY CHILDHOOD
  {
    id: "my-childhood",
    title: "My Childhood",
    introduction:
      "A.P.J. Abdul Kalam describes his childhood in Rameswaram, his family values, friendships and experiences of religious harmony. The chapter shows how education and good values shape character.",
    notes: [
      note(
        "childhood-1",
        "Family and early life",
        "Abdul Kalam was born into a middle-class Tamil Muslim family in Rameswaram. His father, Jainulabdeen, was wise and disciplined, while his mother, Ashiamma, was kind and generous. Their home taught him simplicity, compassion and respect for others.",
        [
          "Kalam was born in Rameswaram.",
          "His father was Jainulabdeen.",
          "His mother was Ashiamma.",
          "His family valued simplicity and generosity.",
          "He learned discipline and compassion at home."
        ]
      ),
      note(
        "childhood-2",
        "Friendship and religious harmony",
        "Kalam had close friends from different religious backgrounds. Their friendship was based on mutual respect. An incident in school showed how prejudice could harm children, but the adults who supported equality helped restore harmony.",
        [
          "Kalam had friends from different communities.",
          "Religious identity did not prevent friendship.",
          "A new teacher displayed social prejudice.",
          "Lakshmana Sastry opposed discrimination.",
          "The chapter promotes equality and harmony."
        ]
      ),
      note(
        "childhood-3",
        "Education and inspiration",
        "Kalam's teachers influenced his curiosity and ambition. Sivasubramania Iyer encouraged him to develop a scientific outlook and challenge social barriers. His childhood experiences helped him become independent, hardworking and confident.",
        [
          "Teachers played an important role in Kalam's life.",
          "Sivasubramania Iyer encouraged scientific thinking.",
          "Kalam learned independence and confidence.",
          "The chapter highlights the power of education."
        ]
      )
    ],
    questions: [
      question(
        "childhood-q1",
        "What values did Kalam learn from his parents?",
        "Kalam learned honesty, discipline, simplicity, kindness and generosity from his parents. His father's wisdom and his mother's caring nature shaped his character and taught him to respect people.",
        "Focus on the influence of both parents.",
        2,
        "Short Answer"
      ),
      question(
        "childhood-q2",
        "How does 'My Childhood' promote religious harmony?",
        "The chapter describes Kalam's close friendships with children from different religious communities. Their friendship was natural and based on mutual respect. When a new teacher tried to separate Kalam from his Hindu friend, Lakshmana Sastry strongly opposed the discrimination. Sivasubramania Iyer also encouraged Kalam to challenge social barriers. These incidents show that humanity, friendship and equality are more important than religious differences.",
        "Use the friendship incident and the actions of the elders as examples.",
        5,
        "Long Answer"
      )
    ]
  },

  // 7. PACKING
  {
    id: "packing",
    title: "Packing",
    introduction:
      "Jerome K. Jerome presents a humorous account of three friends preparing for a journey. Their lack of organisation turns a simple packing task into a comic disaster.",
    notes: [
      note(
        "packing-1",
        "The packing begins",
        "Jerome initially claims that he is good at packing and decides to supervise the work. His friends George and Harris allow him to take charge. However, his confidence is not matched by his ability to organise the luggage.",
        [
          "Jerome claims to be an expert packer.",
          "George and Harris initially let him take charge.",
          "The packing process becomes disorganised.",
          "The humour comes from the gap between confidence and ability."
        ]
      ),
      note(
        "packing-2",
        "George, Harris and the dog",
        "George and Harris make mistakes while packing. They forget items, mishandle objects and create confusion. Montmorency, the dog, adds to the chaos by getting in the way and interfering with the work.",
        [
          "George and Harris are careless packers.",
          "The dog is named Montmorency.",
          "Montmorency creates additional confusion.",
          "The incident involving the butter is especially humorous."
        ]
      ),
      note(
        "packing-3",
        "Humour and human behaviour",
        "The story uses exaggeration, irony and comic situations to show how ordinary tasks can become difficult when people are careless or overconfident. The characters blame one another, making the situation even more amusing.",
        [
          "The story is a humorous narrative.",
          "Exaggeration creates comic effects.",
          "The characters repeatedly make mistakes.",
          "Teamwork is difficult without organisation."
        ]
      )
    ],
    questions: [
      question(
        "packing-q1",
        "Why did Jerome offer to do the packing?",
        "Jerome believed that he was especially good at packing. He thought that the others would only create confusion, so he offered to supervise and organise the work himself.",
        "His confidence becomes the source of much of the humour.",
        2,
        "Short Answer"
      ),
      question(
        "packing-q2",
        "Describe how Montmorency contributes to the humour of the story.",
        "Montmorency is a playful and troublesome dog who seems to enjoy creating confusion. He gets in the way, interferes with the packing and makes the work more difficult. His behaviour adds to the already disorganised situation created by Jerome, George and Harris. The dog becomes part of the comic chaos, especially through his interference with objects such as the butter. His actions make the ordinary task of packing increasingly ridiculous.",
        "Mention his interference and how it increases the confusion.",
        5,
        "Long Answer"
      )
    ]
  },

  // 8. REACH FOR THE TOP
  {
    id: "reach-top",
    title: "Reach for the Top",
    introduction:
      "This chapter presents the achievements of two determined women: Santosh Yadav, the mountaineer, and Maria Sharapova, the tennis champion. Their lives show the importance of ambition, discipline and perseverance.",
    notes: [
      note(
        "reach-1",
        "Santosh Yadav",
        "Santosh Yadav was born in Joniyawas village in Haryana. She challenged traditional expectations and chose her own path. She became interested in mountaineering while studying in Jaipur. Her determination and disciplined training helped her climb Mount Everest twice.",
        [
          "Santosh Yadav was born in Haryana.",
          "She challenged restrictive social expectations.",
          "She developed an interest in mountaineering.",
          "She climbed Mount Everest twice.",
          "She became an example of courage and determination."
        ]
      ),
      note(
        "reach-2",
        "Maria Sharapova",
        "Maria Sharapova was born in Siberia, Russia. She moved to the United States at a young age to train in tennis. The separation from her mother and the difficult training environment required great emotional strength. Her hard work eventually made her an internationally successful tennis player.",
        [
          "Maria Sharapova was born in Siberia.",
          "She moved to the United States for tennis training.",
          "She faced separation from her mother.",
          "She worked hard to achieve international success.",
          "She valued discipline and self-confidence."
        ]
      ),
      note(
        "reach-3",
        "The importance of ambition",
        "Santosh and Maria came from different backgrounds, but both were determined to succeed. They faced obstacles and made sacrifices to reach their goals. Their stories show that success requires confidence, effort, discipline and the courage to make difficult decisions.",
        [
          "Both women were ambitious.",
          "Both faced difficult circumstances.",
          "They remained focused on their goals.",
          "Success requires sacrifice and perseverance."
        ]
      )
    ],
    questions: [
      question(
        "reach-q1",
        "What made Santosh Yadav different from other girls in her village?",
        "Santosh questioned traditional expectations and refused to accept a limited future. She wanted to receive an education and make independent decisions. Her determination eventually led her to mountaineering and major achievements.",
        "Focus on her independent thinking and ambition.",
        2,
        "Short Answer"
      ),
      question(
        "reach-q2",
        "Compare the journeys of Santosh Yadav and Maria Sharapova.",
        "Santosh Yadav and Maria Sharapova came from different backgrounds but shared strong ambition. Santosh challenged traditional expectations in her village and developed a passion for mountaineering. She became the first woman to climb Mount Everest twice. Maria moved from Russia to the United States for tennis training and faced emotional difficulties due to separation from her mother. Both women worked with discipline, endured sacrifices and remained focused on their goals. Their journeys show that determination can help people overcome obstacles.",
        "Compare their backgrounds, challenges, achievements and common qualities.",
        5,
        "Long Answer"
      )
    ]
  },

  // 9. THE BOND OF LOVE
  {
    id: "bond-of-love",
    title: "The Bond of Love",
    introduction:
      "Kenneth Anderson tells the story of his family's relationship with a sloth bear named Bruno, later called Baba. The chapter explores affection between humans and animals.",
    notes: [
      note(
        "bond-1",
        "Bruno joins the family",
        "The narrator's wife becomes attached to a small sloth bear that the family names Bruno. Bruno is treated with affection and becomes a member of the household. He is playful and develops a close relationship with the family.",
        [
          "The animal is a sloth bear.",
          "The bear is named Bruno.",
          "The narrator's wife becomes deeply attached to him.",
          "Bruno is treated as part of the family."
        ]
      ),
      note(
        "bond-2",
        "Separation and reunion",
        "As Bruno grows larger, keeping him at home becomes difficult. He is moved to a zoo. The narrator's wife misses him greatly and eventually visits him. Bruno also recognises her, showing the strength of their attachment.",
        [
          "Bruno grows too large to manage at home.",
          "He is sent to a zoo.",
          "The narrator's wife misses him.",
          "The reunion shows their strong emotional bond."
        ]
      ),
      note(
        "bond-3",
        "Love and responsibility",
        "The family eventually makes special arrangements for Bruno to live near them again. The story demonstrates that animals can form deep emotional connections with humans. It also raises questions about the responsibility involved in caring for wild animals.",
        [
          "Bruno is also called Baba.",
          "The family makes special arrangements for him.",
          "The story celebrates affection between species.",
          "Caring for animals requires responsibility."
        ]
      )
    ],
    questions: [
      question(
        "bond-q1",
        "Why was Bruno sent to the zoo?",
        "Bruno had grown larger and stronger, making it difficult for the family to manage him safely at home. Therefore, the family decided to send him to a zoo.",
        "The decision was connected with his growth and practical difficulties.",
        2,
        "Short Answer"
      ),
      question(
        "bond-q2",
        "How does the story show the bond between humans and animals?",
        "The story shows that animals can develop strong emotional attachments to human beings. Bruno becomes a beloved member of the family, and the narrator's wife cares for him deeply. When he is sent to the zoo, she feels great sadness and visits him. Bruno recognises her during their reunion. The family eventually arranges a special place for him near their home. These incidents show that affection and trust can exist between humans and animals.",
        "Use Bruno's adoption, separation and reunion as evidence.",
        5,
        "Long Answer"
      )
    ]
  },

  // 10. KATHMANDU
  {
    id: "kathmandu",
    title: "Kathmandu",
    introduction:
      "Vikram Seth describes his visit to Kathmandu, Nepal. Through observations of temples, streets, markets and a flute seller, he presents the city's cultural atmosphere and contrasts.",
    notes: [
      note(
        "kathmandu-1",
        "Religious places",
        "The narrator visits the Pashupatinath temple and the Baudhnath stupa. Pashupatinath is crowded and full of activity, while Baudhnath offers a more peaceful atmosphere. These places reflect the religious and cultural diversity of Kathmandu.",
        [
          "Pashupatinath is a Hindu temple.",
          "Baudhnath is a Buddhist stupa.",
          "The two places have different atmospheres.",
          "The chapter reflects Nepal's religious diversity."
        ]
      ),
      note(
        "kathmandu-2",
        "The streets of Kathmandu",
        "The narrator observes busy streets filled with vendors, shops, sounds and people. The city appears colourful and energetic. The descriptions help readers imagine the crowded markets and the variety of everyday activities.",
        [
          "The streets are crowded and lively.",
          "Vendors sell different goods.",
          "The city has a colourful atmosphere.",
          "The narrator observes everyday urban life."
        ]
      ),
      note(
        "kathmandu-3",
        "The flute seller",
        "The narrator is fascinated by a flute seller playing different tunes. Unlike the loud sounds of the city, the flute produces a gentle and universal musical expression. The experience leaves a lasting impression on him.",
        [
          "The flute seller plays different tunes.",
          "The music contrasts with the noisy streets.",
          "The narrator finds the music deeply appealing.",
          "Music connects people across cultures."
        ]
      )
    ],
    questions: [
      question(
        "kathmandu-q1",
        "How were Pashupatinath and Baudhnath different?",
        "Pashupatinath was crowded, noisy and full of religious activity, while Baudhnath had a calmer and more peaceful atmosphere. Both places represented important religious traditions.",
        "Compare the atmosphere of the two religious sites.",
        2,
        "Short Answer"
      ),
      question(
        "kathmandu-q2",
        "Why was the flute seller's music special to the narrator?",
        "The flute seller's music attracted the narrator because it was gentle and expressive, unlike the noisy atmosphere of Kathmandu's streets. The flute produced a simple melody that seemed to communicate beyond language. The narrator admired the way the musician played different tunes and found the experience memorable. The music reminded him of the universal appeal of art and the ability of music to connect people.",
        "Contrast the flute music with the sounds of the city.",
        5,
        "Long Answer"
      )
    ]
  },

  // 11. IF I WERE YOU
  {
    id: "if-i-were-you",
    title: "If I Were You",
    introduction:
      "Douglas James's play is about Gerrard, a clever playwright who faces an intruder planning to steal his identity. Gerrard uses intelligence and calm thinking to escape danger.",
    notes: [
      note(
        "gerrard-1",
        "The intruder's plan",
        "An intruder enters Gerrard's cottage with the intention of taking his identity. He believes that Gerrard's appearance and lifestyle will help him escape the authorities. He threatens Gerrard and demands information about his life.",
        [
          "Gerrard is a playwright.",
          "The intruder wants to assume Gerrard's identity.",
          "He plans to escape the authorities.",
          "He uses threats to control Gerrard."
        ]
      ),
      note(
        "gerrard-2",
        "Gerrard's intelligence",
        "Gerrard remains calm and studies the intruder's behaviour. Instead of panicking, he invents a story suggesting that he is also a criminal. He claims that the police are already looking for him, making the intruder uncertain about his plan.",
        [
          "Gerrard remains calm under pressure.",
          "He uses quick thinking and dialogue.",
          "He creates doubt in the intruder's mind.",
          "His intelligence gives him control of the situation."
        ]
      ),
      note(
        "gerrard-3",
        "The final outcome",
        "Gerrard convinces the intruder that remaining in the cottage is dangerous. He tricks him towards a cupboard and manages to overpower the situation. The play ends with Gerrard calling the police, showing that intelligence can defeat physical threats.",
        [
          "Gerrard outsmarts the intruder.",
          "The intruder is trapped.",
          "Gerrard calls the police.",
          "The play highlights presence of mind."
        ]
      )
    ],
    questions: [
      question(
        "gerrard-q1",
        "Why did the intruder want to take Gerrard's identity?",
        "The intruder wanted to escape the police by assuming Gerrard's identity. He believed that by looking and living like Gerrard, he could avoid being recognised and continue his criminal activities.",
        "Explain the intruder's motive.",
        2,
        "Short Answer"
      ),
      question(
        "gerrard-q2",
        "How did Gerrard save himself from the intruder?",
        "Gerrard did not panic when the intruder threatened him. Instead, he used intelligence and quick thinking. He invented a story that made the intruder believe Gerrard was also involved in criminal activities and that the police were searching for him. This created confusion and fear in the intruder. Gerrard then persuaded him towards a cupboard and trapped him. Finally, he called the police. The play shows that presence of mind can be more effective than physical strength.",
        "Explain how Gerrard uses deception and confidence to gain control.",
        5,
        "Long Answer"
      )
    ]
  },

  // 12. THE ROAD NOT TAKEN
  {
    id: "road-not-taken",
    title: "The Road Not Taken",
    introduction:
      "Robert Frost's poem describes a traveller who reaches a fork in a forest path and must choose one road. The roads symbolise choices in life and the uncertainty that accompanies decisions.",
    notes: [
      note(
        "road-1",
        "The two roads",
        "The speaker reaches a point where a forest path divides into two roads. He cannot travel both roads and must choose one. The situation represents the choices people face in life.",
        [
          "The speaker faces two possible paths.",
          "The roads symbolise life choices.",
          "A person cannot experience every possible path.",
          "Decisions involve uncertainty."
        ]
      ),
      note(
        "road-2",
        "Choice and consequences",
        "The speaker examines both roads before choosing one. He initially believes that one road may be less travelled, but later admits that both were almost equally worn. His decision becomes important because he cannot return to experience the alternative.",
        [
          "The speaker studies both roads.",
          "The roads are actually quite similar.",
          "He chooses one path.",
          "The alternative remains unexplored."
        ]
      ),
      note(
        "road-3",
        "Symbolism and interpretation",
        "The poem uses the roads as a metaphor for decisions in life. The speaker's final reflection suggests that people often look back and give meaning to past choices. The poem explores uncertainty rather than simply teaching that every different choice is better.",
        [
          "The roads are symbols of life decisions.",
          "The poem explores uncertainty and reflection.",
          "The speaker cannot know the outcome of the unchosen path.",
          "The poem invites different interpretations."
        ]
      )
    ],
    questions: [
      question(
        "road-q1",
        "What do the two roads symbolise?",
        "The two roads symbolise different choices and opportunities in life. Choosing one path means accepting one possibility while leaving another unexplored.",
        "The central metaphor connects travel with decision-making.",
        2,
        "Short Answer"
      ),
      question(
        "road-q2",
        "Explain the central idea of 'The Road Not Taken'.",
        "The poem explores the difficulty of making choices. The speaker reaches two roads and must choose one because he cannot travel both. Although he examines them carefully, the roads appear almost equally worn. He chooses one and later reflects on the path he did not take. The roads symbolise life's decisions, whose consequences cannot always be predicted. The poem shows how people look back on their choices and attach meaning to them.",
        "Explain the road metaphor, the decision and the speaker's later reflection.",
        5,
        "Long Answer"
      )
    ]
  },

  // 13. WIND
  {
    id: "wind",
    title: "Wind",
    introduction:
      "Subramania Bharati's poem presents wind as a powerful force that challenges weak structures and people. It encourages readers to become strong, determined and prepared for difficulties.",
    notes: [
      note(
        "wind-1",
        "Wind as a powerful force",
        "The poet describes wind breaking weak objects, scattering papers and disturbing fragile surroundings. The wind represents difficulties and challenges that affect human life.",
        [
          "Wind is presented as powerful.",
          "It destroys weak objects.",
          "It symbolises life's challenges.",
          "Weakness makes people vulnerable."
        ]
      ),
      note(
        "wind-2",
        "Strength and preparation",
        "The poet advises people to build strong homes and develop strong hearts. Instead of complaining about difficulties, people should prepare themselves to face them. Inner strength allows individuals to overcome challenges.",
        [
          "People should become mentally strong.",
          "Preparation helps overcome difficulties.",
          "The poem encourages courage and resilience.",
          "Strength changes how challenges affect us."
        ]
      ),
      note(
        "wind-3",
        "Personification and message",
        "The wind is addressed as if it were a living being with intentions. This personification makes the poem dramatic. The poet's message is that adversity can destroy weakness but can strengthen those who are prepared.",
        [
          "Personification gives wind human qualities.",
          "The poem uses repetition and direct address.",
          "Adversity tests character.",
          "The poem promotes resilience."
        ]
      )
    ],
    questions: [
      question(
        "wind-q1",
        "What does the wind symbolise in the poem?",
        "The wind symbolises difficulties, challenges and destructive forces in life. It tests people's strength and exposes weakness.",
        "Interpret the natural force as a metaphor.",
        2,
        "Short Answer"
      ),
      question(
        "wind-q2",
        "What message does the poet convey through the poem 'Wind'?",
        "The poet teaches that people should become strong enough to face difficulties. The wind destroys weak objects and disturbs those who are unprepared. Similarly, life's challenges can overwhelm people who lack courage and determination. The poet advises us to strengthen our minds and bodies instead of complaining. Those who are prepared can face adversity confidently and emerge stronger.",
        "Explain the symbolism of wind and the importance of resilience.",
        5,
        "Long Answer"
      )
    ]
  },

  // 14. RAIN ON THE ROOF
  {
    id: "rain-on-roof",
    title: "Rain on the Roof",
    introduction:
      "Coates Kinney's poem describes the peaceful sound of rain falling on a roof. The sound awakens memories and creates a feeling of comfort, nostalgia and emotional connection.",
    notes: [
      note(
        "rain-1",
        "The sound of rain",
        "The poet lies in bed and listens to raindrops falling on the roof. The gentle sound creates a peaceful atmosphere and encourages him to think deeply. Rain becomes more than a natural event; it becomes a source of emotional comfort.",
        [
          "The poet listens to rain from indoors.",
          "The sound creates a peaceful mood.",
          "Rain encourages reflection.",
          "The poem appeals strongly to hearing."
        ]
      ),
      note(
        "rain-2",
        "Memories of the past",
        "The sound of rain brings memories of the poet's childhood. He remembers his mother and the comfort she provided. The sound connects his present experience with emotional memories from the past.",
        [
          "Rain awakens childhood memories.",
          "The poet remembers his mother.",
          "The poem expresses affection and nostalgia.",
          "Sound acts as a trigger for memory."
        ]
      ),
      note(
        "rain-3",
        "Imagery and atmosphere",
        "The poem uses imagery and sound-related expressions to create a soothing atmosphere. The rhythm of the rain resembles a gentle musical pattern. The poet presents nature as a source of emotional peace.",
        [
          "The poem uses auditory imagery.",
          "The rain creates a musical rhythm.",
          "The tone is peaceful and nostalgic.",
          "Nature connects the present with the past."
        ]
      )
    ],
    questions: [
      question(
        "rain-q1",
        "What memories does the rain bring to the poet?",
        "The sound of rain reminds the poet of his childhood and his mother. He remembers the comfort and affection associated with her presence.",
        "The sound connects the poet with his emotional past.",
        2,
        "Short Answer"
      ),
      question(
        "rain-q2",
        "How does the poet describe the effect of rain on the mind?",
        "The poet finds the sound of rain peaceful and comforting. As he listens to the raindrops falling on the roof, his thoughts become reflective. The sound brings back memories of childhood and reminds him of his mother. It creates a connection between the present and the past. Through auditory imagery and a gentle rhythm, the poem presents rain as a source of emotional comfort.",
        "Discuss sound, memory and the poem's peaceful mood.",
        5,
        "Long Answer"
      )
    ]
  },

  // 15. THE LAKE ISLE OF INNISFREE
  {
    id: "lake-isle",
    title: "The Lake Isle of Innisfree",
    introduction:
      "W.B. Yeats expresses his desire to leave the busy city and live peacefully on the island of Innisfree. The poem celebrates nature, solitude and inner peace.",
    notes: [
      note(
        "innisfree-1",
        "The desire to escape",
        "The speaker wishes to leave the noisy urban environment and settle on the quiet island of Innisfree. He imagines building a small cabin and living a simple life close to nature.",
        [
          "The speaker wishes to go to Innisfree.",
          "He wants a simple and peaceful life.",
          "The island represents escape from city noise.",
          "Nature provides emotional comfort."
        ]
      ),
      note(
        "innisfree-2",
        "Nature and solitude",
        "The speaker imagines growing beans, keeping bees and enjoying the changing sounds and colours of nature. The island offers peace throughout the day and night. Solitude is presented as a positive experience.",
        [
          "The speaker imagines a self-sufficient life.",
          "He wants to grow food and keep bees.",
          "The island has natural beauty.",
          "Solitude brings peace."
        ]
      ),
      note(
        "innisfree-3",
        "The lasting call of nature",
        "Even while standing on city roads, the speaker hears the call of Innisfree in his imagination. This shows that his connection with nature is deeply rooted in his heart. Physical distance cannot remove his longing for peace.",
        [
          "The island remains in the speaker's mind.",
          "Nature has a lasting emotional influence.",
          "The poem uses imagery and repetition.",
          "The central theme is the search for peace."
        ]
      )
    ],
    questions: [
      question(
        "innisfree-q1",
        "Why does the poet want to go to Innisfree?",
        "The poet wants to escape the noise and pressure of city life. He hopes to live simply and peacefully in the natural surroundings of Innisfree.",
        "Focus on the contrast between city life and nature.",
        2,
        "Short Answer"
      ),
      question(
        "innisfree-q2",
        "Describe the peaceful life the poet imagines at Innisfree.",
        "The poet imagines building a small cabin and living a simple life surrounded by nature. He wants to grow beans and keep a beehive. He imagines enjoying the sounds of birds, insects and natural surroundings. The changing colours of morning, afternoon and evening would bring him peace. He believes that the quiet atmosphere of Innisfree will give him the inner calm that city life cannot provide.",
        "Include the cabin, farming, bees and natural atmosphere.",
        5,
        "Long Answer"
      )
    ]
  },

  // 16. A LEGEND OF THE NORTHLAND
  {
    id: "legend-northland",
    title: "A Legend of the Northland",
    introduction:
      "Phoebe Cary's narrative poem tells the story of a greedy woman who refuses to share food with Saint Peter. As a consequence, she is transformed into a woodpecker. The poem teaches generosity and kindness.",
    notes: [
      note(
        "northland-1",
        "The setting and legend",
        "The poem is set in the cold Northland, where winter nights are long and days are short. The poet introduces a story about Saint Peter and a woman who lived in a small cottage.",
        [
          "The setting is the cold Northland.",
          "The poem is a narrative legend.",
          "Saint Peter is a central character.",
          "The story has a moral purpose."
        ]
      ),
      note(
        "northland-2",
        "The woman's greed",
        "Saint Peter asks the woman for a small cake because he is hungry. The woman keeps making smaller cakes but finally refuses to give even the smallest one. Her selfishness shows that she values her food more than helping someone in need.",
        [
          "Saint Peter asks for food.",
          "The woman repeatedly reduces the cake size.",
          "She refuses to share even a small cake.",
          "Her behaviour reveals greed and selfishness."
        ]
      ),
      note(
        "northland-3",
        "Transformation and moral",
        "Saint Peter becomes angry at the woman's selfishness and transforms her into a woodpecker. She must search for food by boring into hard wood. The story teaches that greed and lack of compassion have consequences.",
        [
          "The woman is transformed into a woodpecker.",
          "She must search for food in trees.",
          "The poem uses a supernatural transformation.",
          "Generosity is the central moral."
        ]
      )
    ],
    questions: [
      question(
        "northland-q1",
        "Why did Saint Peter punish the woman?",
        "Saint Peter punished the woman because she refused to share even a small cake with him despite his hunger. Her selfishness and greed made him angry.",
        "The punishment is connected with her refusal to help someone in need.",
        2,
        "Short Answer"
      ),
      question(
        "northland-q2",
        "What lesson does 'A Legend of the Northland' teach?",
        "The poem teaches the importance of generosity and compassion. The woman had enough food to share a small cake but refused because she did not want to give anything away. Her selfishness led to her transformation into a woodpecker, which had to search for food by boring into trees. The story warns readers against greed and encourages them to help those in need.",
        "Explain the woman's actions, punishment and the moral.",
        5,
        "Long Answer"
      )
    ]
  },

  // 17. NO MEN ARE FOREIGN
  {
    id: "no-men-are-foreign",
    title: "No Men Are Foreign",
    introduction:
      "James Kirkup's poem promotes universal brotherhood. It argues that people across the world share the same human needs and that hatred, discrimination and war harm everyone.",
    notes: [
      note(
        "foreign-1",
        "Universal human identity",
        "The poet explains that people from different countries are not truly strangers. All human beings share the same physical needs, emotions and basic experiences. Nationality and appearance do not change our common humanity.",
        [
          "All people belong to one human family.",
          "Human needs are universal.",
          "National boundaries do not remove shared humanity.",
          "The poem rejects discrimination."
        ]
      ),
      note(
        "foreign-2",
        "War harms everyone",
        "The poet warns that when people fight against others, they ultimately harm humanity itself. War destroys lives, land and resources. The suffering caused by conflict affects people regardless of nationality.",
        [
          "War causes suffering across nations.",
          "Violence damages shared human resources.",
          "Hatred creates division.",
          "Peace benefits all people."
        ]
      ),
      note(
        "foreign-3",
        "Poetic devices and message",
        "The poem uses repetition, imagery and contrast to strengthen its message of peace. The repeated idea that no people are strangers reminds readers of their shared identity. The poem encourages respect, cooperation and brotherhood.",
        [
          "Repetition reinforces the main idea.",
          "Imagery highlights common human experiences.",
          "The poem promotes peace and equality.",
          "The message is universal brotherhood."
        ]
      )
    ],
    questions: [
      question(
        "foreign-q1",
        "Why does the poet say that no men are foreign?",
        "The poet says this because all human beings share the same basic needs, emotions and experiences. Differences in nationality or appearance do not make people fundamentally different.",
        "Explain the idea of common humanity.",
        2,
        "Short Answer"
      ),
      question(
        "foreign-q2",
        "How does the poem promote peace and universal brotherhood?",
        "The poem reminds readers that all human beings belong to one family. People everywhere breathe the same air, depend on the same natural resources and experience similar emotions. The poet argues that war and hatred harm everyone, including those who participate in conflict. By recognising our shared humanity, people can overcome prejudice and build peaceful relationships. The poem therefore promotes equality, compassion and international brotherhood.",
        "Discuss shared human needs, the effects of war and the call for peace.",
        5,
        "Long Answer"
      )
    ]
  },

  // 18. THE DUCK AND THE KANGAROO
  {
    id: "duck-and-kangaroo",
    title: "The Duck and the Kangaroo",
    introduction:
      "Edward Lear's humorous poem describes a duck who wants to travel around the world on a kangaroo's back. Their conversation highlights friendship, imagination and cooperation.",
    notes: [
      note(
        "duck-1",
        "The duck's wish",
        "The duck admires the kangaroo's ability to travel across the land. It feels bored living in a pond and wishes to explore the world. The duck asks the kangaroo to carry it on his back.",
        [
          "The duck lives in a pond.",
          "It admires the kangaroo's mobility.",
          "It wants to explore the world.",
          "The duck requests a ride."
        ]
      ),
      note(
        "duck-2",
        "The kangaroo's concern",
        "The kangaroo initially worries that the duck's wet and cold feet may make him uncomfortable. The duck responds by promising to wear warm socks and other clothing. This humorous exchange shows how the two characters solve a problem through discussion.",
        [
          "The kangaroo worries about the duck's feet.",
          "The duck proposes wearing socks.",
          "The conversation is humorous.",
          "The characters find a practical compromise."
        ]
      ),
      note(
        "duck-3",
        "The journey and friendship",
        "The kangaroo agrees to carry the duck. They travel around the world together, enjoying their unusual partnership. The poem celebrates imagination, friendship and the happiness of exploring new places.",
        [
          "The kangaroo agrees to help.",
          "The two travel together.",
          "The poem uses rhyme and repetition.",
          "Friendship and adventure are central themes."
        ]
      )
    ],
    questions: [
      question(
        "duck-q1",
        "Why did the duck want to ride on the kangaroo's back?",
        "The duck was bored with its limited life in the pond and wanted to explore the wider world. It admired the kangaroo's ability to travel on land.",
        "Mention the duck's desire for adventure.",
        2,
        "Short Answer"
      ),
      question(
        "duck-q2",
        "How did the duck and kangaroo solve their disagreement?",
        "The kangaroo was concerned that the duck's cold and wet feet might cause discomfort. The duck understood the problem and promised to wear warm socks and other protective clothing. This solution satisfied the kangaroo, who agreed to carry the duck. Their conversation shows that problems can be solved through understanding, communication and compromise.",
        "Explain the kangaroo's concern and the duck's solution.",
        5,
        "Long Answer"
      )
    ]
  },

  // 19. ON KILLING A TREE
  {
    id: "on-killing-tree",
    title: "On Killing a Tree",
    introduction:
      "Gieve Patel's poem describes the difficulty of destroying a tree. Through vivid imagery and irony, the poet highlights the strength of nature and the violence involved in cutting down trees.",
    notes: [
      note(
        "tree-1",
        "The strength of a tree",
        "The poet explains that a tree cannot be destroyed simply by cutting its branches. A tree grows over many years and develops strength through its connection with the earth, sunlight, water and air.",
        [
          "A tree grows slowly over many years.",
          "It develops strength through natural resources.",
          "Cutting branches does not necessarily kill it.",
          "The tree represents resilience."
        ]
      ),
      note(
        "tree-2",
        "The importance of roots",
        "The poem emphasises the importance of the roots, which connect the tree to the soil. The roots represent its source of nourishment and life. The poet uses this image to show that destroying a living thing is more complicated than damaging its visible parts.",
        [
          "Roots are essential for survival.",
          "Roots connect the tree with the earth.",
          "The poem uses personification and imagery.",
          "The tree's hidden strength is important."
        ]
      ),
      note(
        "tree-3",
        "Irony and environmental message",
        "The poem uses a calm, almost instructional tone to describe destruction. This creates irony because the subject is the killing of a living organism. The poem encourages readers to recognise the strength and value of trees.",
        [
          "The tone is ironic.",
          "The poem describes destruction in detail.",
          "Nature is presented as powerful.",
          "The poem encourages environmental awareness."
        ]
      )
    ],
    questions: [
      question(
        "tree-q1",
        "Why is cutting a tree's branches not enough to kill it?",
        "A tree can continue to survive and grow after its branches are cut because its roots remain connected to the soil and continue to support its life.",
        "Focus on the role of roots and regrowth.",
        2,
        "Short Answer"
      ),
      question(
        "tree-q2",
        "Explain the central idea and irony of 'On Killing a Tree'.",
        "The poem describes the strength and resilience of a tree. It explains that simply cutting its branches cannot destroy it because the tree can grow again. Its roots remain connected to the earth and support its survival. The poem uses an ironic tone by presenting the destruction of a living tree almost like a set of instructions. This makes readers reflect on the violence involved in destroying nature and the importance of protecting trees.",
        "Explain the tree's resilience, the ironic tone and the environmental message.",
        5,
        "Long Answer"
      )
    ]
  },

  // 20. THE SNAKE TRYING
  {
    id: "snake-trying",
    title: "The Snake Trying",
    introduction:
      "W.W.E. Ross describes a small snake trying to escape from danger. The poem challenges the fear people often have of snakes and encourages compassion towards living creatures.",
    notes: [
      note(
        "trying-1",
        "The snake's movement",
        "The poet describes a small green snake moving through the grass and water. It tries to escape from a pursuing stick. Its movements are quick and graceful, showing its desire to survive.",
        [
          "The snake is small and green.",
          "It moves through grass and water.",
          "It is trying to escape danger.",
          "Its movement is graceful."
        ]
      ),
      note(
        "trying-2",
        "Fear and misunderstanding",
        "The poem suggests that the snake is not attacking anyone but simply trying to protect itself. The pursuing stick represents the human tendency to harm creatures out of fear or misunderstanding.",
        [
          "The snake is trying to escape.",
          "It is not presented as an aggressor.",
          "Human fear can lead to unnecessary harm.",
          "The poem encourages understanding."
        ]
      ),
      note(
        "trying-3",
        "Compassion towards nature",
        "The poet presents the snake as a living creature deserving space and safety. The poem asks readers to recognise the value of even small animals and avoid harming them unnecessarily.",
        [
          "The snake has a natural instinct to survive.",
          "The poem promotes compassion.",
          "Nature deserves respect.",
          "The poem uses visual imagery and movement."
        ]
      )
    ],
    questions: [
      question(
        "trying-q1",
        "Why is the snake trying to escape?",
        "The snake is trying to escape because someone is pursuing it with a stick. It wants to avoid being harmed and reach a place of safety.",
        "The snake's actions are defensive rather than aggressive.",
        2,
        "Short Answer"
      ),
      question(
        "trying-q2",
        "What message does the poet convey through 'The Snake Trying'?",
        "The poet encourages readers to show compassion towards animals. The small snake is not attacking anyone; it is simply trying to escape from danger. Its graceful movement shows its natural desire to survive. The person pursuing it represents unnecessary human fear and aggression. The poem teaches that living creatures deserve protection and that humans should avoid harming them without reason.",
        "Explain the snake's situation and the poet's attitude towards nature.",
        5,
        "Long Answer"
      )
    ]
  },

  // 21. ISWARAN THE STORYTELLER
  {
    id: "iswaran",
    title: "Iswaran the Storyteller",
    introduction:
      "R.K. Laxman tells the story of Mahendra and his servant Iswaran. Iswaran's dramatic storytelling and a frightening ghost story gradually influence Mahendra's imagination.",
    notes: [
      note(
        "iswaran-1",
        "Mahendra and Iswaran",
        "Mahendra works as a junior supervisor and moves between different work sites. His servant Iswaran accompanies him and manages household duties. Iswaran is loyal, resourceful and an entertaining storyteller.",
        [
          "Mahendra is a junior supervisor.",
          "Iswaran is his devoted servant.",
          "They move between different work sites.",
          "Iswaran enjoys telling stories."
        ]
      ),
      note(
        "iswaran-2",
        "Iswaran's storytelling style",
        "Iswaran tells stories with dramatic expressions, gestures and suspense. He often adds exaggerated details to make ordinary incidents sound extraordinary. His storytelling keeps Mahendra entertained.",
        [
          "Iswaran uses gestures and expressions.",
          "He creates suspense.",
          "He exaggerates details.",
          "His storytelling is highly dramatic."
        ]
      ),
      note(
        "iswaran-3",
        "The ghost story",
        "Iswaran tells Mahendra about a ghostly figure that supposedly appears near their living area. Mahendra initially dismisses the story as nonsense. However, after an unsettling experience at night, he becomes frightened and decides to leave the place.",
        [
          "Iswaran describes a ghostly figure.",
          "Mahendra initially rejects the story.",
          "A strange experience affects Mahendra.",
          "Fear changes his attitude."
        ]
      )
    ],
    questions: [
      question(
        "iswaran-q1",
        "What made Iswaran an interesting storyteller?",
        "Iswaran used dramatic gestures, facial expressions, suspense and exaggerated details. He narrated ordinary incidents as exciting adventures, which made his stories entertaining.",
        "Mention his expressive and dramatic style.",
        2,
        "Short Answer"
      ),
      question(
        "iswaran-q2",
        "How did Iswaran's ghost story affect Mahendra?",
        "At first, Mahendra did not believe Iswaran's story about a ghost and considered it imaginary. However, the repeated descriptions created an atmosphere of fear. When Mahendra experienced something frightening at night, he began to connect it with Iswaran's story. His confidence disappeared, and he decided to leave the place. The story shows how imagination and suggestion can influence human emotions.",
        "Explain the initial disbelief, the frightening experience and the final decision.",
        5,
        "Long Answer"
      )
    ]
  },

  // 22. IN THE KINGDOM OF FOOLS
  {
    id: "king-tale",
    title: "In the Kingdom of Fools",
    introduction:
      "This humorous folk tale describes a kingdom where the king and his minister make foolish decisions. A wise guru saves his disciple from an absurd system of justice.",
    notes: [
      note(
        "kingdom-1",
        "A foolish kingdom",
        "The king and his minister introduce strange rules. People are expected to work at night and sleep during the day. Everything in the market is sold at the same price, regardless of its actual value. These rules reveal the rulers' lack of wisdom.",
        [
          "The king and minister are foolish.",
          "People must work at night.",
          "People sleep during the day.",
          "All goods have the same price."
        ]
      ),
      note(
        "kingdom-2",
        "The guru and disciple",
        "A guru and his disciple visit the kingdom. The guru quickly realises that the place is dangerous because its rulers are irrational. He advises his disciple to leave, but the disciple stays because food is cheap and plentiful.",
        [
          "The guru recognises the danger.",
          "The disciple enjoys the cheap food.",
          "The disciple ignores the guru's warning.",
          "The story contrasts wisdom and foolishness."
        ]
      ),
      note(
        "kingdom-3",
        "The strange justice system",
        "After a series of absurd events, the disciple is selected for punishment because of his physical size. The guru returns and uses clever reasoning to convince the king that the person who dies at a special moment will become the next king. The foolish rulers end up facing their own punishment.",
        [
          "The justice system is irrational.",
          "The disciple is wrongly selected.",
          "The guru uses intelligence to save him.",
          "The king and minister are trapped by their own foolishness."
        ]
      )
    ],
    questions: [
      question(
        "kingdom-q1",
        "Why did the guru leave the kingdom?",
        "The guru realised that the kingdom was ruled by foolish people who followed irrational laws. He understood that staying in such a place could be dangerous, so he decided to leave.",
        "Focus on the guru's wisdom and ability to recognise danger.",
        2,
        "Short Answer"
      ),
      question(
        "kingdom-q2",
        "How did the guru save his disciple from execution?",
        "The guru understood that the king and minister could be manipulated through their foolish beliefs. He told them that the person who died at the special moment would become the next king. The rulers became eager to gain this supposed reward and decided to face the punishment themselves. Their own foolishness caused their downfall, while the disciple was saved. The story shows that wisdom and presence of mind can defeat foolish authority.",
        "Explain the guru's clever plan and its effect on the rulers.",
        5,
        "Long Answer"
      )
    ]
  },

  // 23. THE HAPPY PRINCE
  {
    id: "happy-prince",
    title: "The Happy Prince",
    introduction:
      "Oscar Wilde's story describes a beautiful statue of a prince who learns about the suffering of poor people. With the help of a swallow, he gives away his riches to help those in need.",
    notes: [
      note(
        "happy-1",
        "The statue of the Happy Prince",
        "The statue of the Happy Prince stands above the city and is decorated with gold, precious stones and beautiful features. From his high position, the Prince can see the poverty and suffering that he never experienced during his lifetime.",
        [
          "The statue stands high above the city.",
          "It is covered with gold and precious stones.",
          "The Prince can now see suffering around him.",
          "His understanding changes after death."
        ]
      ),
      note(
        "happy-2",
        "The swallow and acts of kindness",
        "A swallow stops near the statue while travelling to Egypt. The Prince asks the bird to take precious stones and gold from his body to help poor people. The swallow agrees and gradually becomes deeply attached to the Prince.",
        [
          "The swallow is travelling to Egypt.",
          "The Prince asks it to help the poor.",
          "Precious stones and gold are given away.",
          "The swallow becomes loyal to the Prince."
        ]
      ),
      note(
        "happy-3",
        "Sacrifice and true value",
        "The statue loses its beauty as its riches are distributed. The swallow stays with the Prince even when winter becomes severe and eventually dies. The Prince's lead heart breaks. The story suggests that kindness and sacrifice are more valuable than outward beauty and wealth.",
        [
          "The Prince gives away his riches.",
          "The swallow sacrifices its journey.",
          "The story celebrates compassion.",
          "Inner goodness is more important than appearance."
        ]
      )
    ],
    questions: [
      question(
        "happy-q1",
        "Why did the Happy Prince ask the swallow to stay?",
        "The Prince asked the swallow to stay because he needed help distributing his precious stones and gold among the poor and suffering people of the city.",
        "The swallow becomes the Prince's helper.",
        2,
        "Short Answer"
      ),
      question(
        "happy-q2",
        "What is the central message of 'The Happy Prince'?",
        "The story teaches that kindness, compassion and sacrifice are more valuable than wealth or physical beauty. The Happy Prince gives away the jewels and gold covering his statue to help poor people. The swallow sacrifices its journey and comfort to assist him. Although the statue loses its outward beauty, its inner goodness becomes clear. The story encourages readers to care for people who are suffering.",
        "Discuss the Prince's generosity and the swallow's sacrifice.",
        5,
        "Long Answer"
      )
    ]
  },

  // 24. THE LAST LEAF
  {
    id: "last-leaf",
    title: "The Last Leaf",
    introduction:
      "O. Henry's story describes two young artists, Sue and Johnsy. When Johnsy becomes seriously ill, she loses hope. An old artist named Behrman creates a masterpiece through an act of sacrifice.",
    notes: [
      note(
        "last-leaf-1",
        "Sue and Johnsy",
        "Sue and Johnsy are young artists who share a small apartment. Johnsy becomes seriously ill with pneumonia and loses the desire to recover. She begins to connect her survival with the falling leaves of an ivy vine outside her window.",
        [
          "Sue and Johnsy are artists.",
          "Johnsy develops pneumonia.",
          "She loses hope of recovery.",
          "She connects her life with the ivy leaves."
        ]
      ),
      note(
        "last-leaf-2",
        "Behrman's sacrifice",
        "Behrman is an elderly artist who lives nearby. He has always wanted to paint a masterpiece. During a stormy night, he paints a realistic ivy leaf on the wall so that Johnsy will believe the last leaf has not fallen.",
        [
          "Behrman is an elderly artist.",
          "He dreams of creating a masterpiece.",
          "He paints a leaf on the wall.",
          "His action gives Johnsy hope."
        ]
      ),
      note(
        "last-leaf-3",
        "The meaning of the last leaf",
        "Johnsy sees that the final leaf remains even after the storm and begins to regain her hope. Behrman becomes seriously ill after working in the cold and dies. His painted leaf becomes his masterpiece because it saves Johnsy's spirit and helps her recover.",
        [
          "The painted leaf restores Johnsy's hope.",
          "Behrman becomes ill after the storm.",
          "His painting is his masterpiece.",
          "The story celebrates sacrifice and friendship."
        ]
      )
    ],
    questions: [
      question(
        "last-q1",
        "Why did Johnsy keep watching the ivy leaves?",
        "Johnsy believed that she would die when the last leaf of the ivy vine fell. Because she had lost hope due to her illness, she connected her life with the falling leaves.",
        "Her belief reflects her loss of hope.",
        2,
        "Short Answer"
      ),
      question(
        "last-q2",
        "Why is Behrman's last leaf called his masterpiece?",
        "Behrman's painted leaf was his masterpiece because it was not merely an artistic achievement; it saved Johnsy's hope. During a stormy night, he painted a realistic leaf on the wall so that Johnsy would believe the last leaf had survived. Seeing it remain gave her the courage to recover. Behrman became seriously ill after working in the cold and died. His painting therefore represents love, courage and selfless sacrifice.",
        "Explain the painting, its effect on Johnsy and Behrman's sacrifice.",
        5,
        "Long Answer"
      )
    ]
  },

  // 25. THE BEGGAR
  {
    id: "beggar",
    title: "The Beggar",
    introduction:
      "Anton Chekhov's story describes Lushkoff, a beggar who lies about his circumstances. Through the kindness and discipline of Sergei and the compassion of Olga, he gradually changes his life.",
    notes: [
      note(
        "beggar-1",
        "Lushkoff's lies",
        "Lushkoff approaches Sergei and asks for money, claiming to have faced different misfortunes. Sergei recognises that he is lying and challenges him. Instead of simply giving him money, Sergei offers him work.",
        [
          "Lushkoff is a beggar.",
          "He tells different stories to gain sympathy.",
          "Sergei recognises his dishonesty.",
          "Sergei offers him work instead of easy money."
        ]
      ),
      note(
        "beggar-2",
        "Olga's kindness",
        "Olga, Sergei's cook, feels pity for Lushkoff. Although she scolds him for his behaviour, she secretly helps him by doing much of the work he is supposed to complete. Her compassion gradually influences him.",
        [
          "Olga is Sergei's cook.",
          "She criticises Lushkoff's behaviour.",
          "She secretly helps him with his work.",
          "Her kindness influences his transformation."
        ]
      ),
      note(
        "beggar-3",
        "Transformation and gratitude",
        "Lushkoff eventually gives up begging and becomes a notary. Later, he meets Sergei again and explains that Olga's compassion played a major role in changing his life. Her kindness gave him the motivation to become responsible.",
        [
          "Lushkoff stops begging.",
          "He becomes a notary.",
          "Olga's compassion changes his life.",
          "The story explores kindness and personal transformation."
        ]
      )
    ],
    questions: [
      question(
        "beggar-q1",
        "How did Olga help Lushkoff?",
        "Olga helped Lushkoff by showing him compassion and secretly doing much of the work assigned to him. Her kindness and concern made him feel ashamed of his behaviour and encouraged him to change.",
        "Focus on her emotional influence rather than only physical help.",
        2,
        "Short Answer"
      ),
      question(
        "beggar-q2",
        "How did Lushkoff's life change, and what caused the transformation?",
        "Initially, Lushkoff was a dishonest beggar who used false stories to obtain money. Sergei challenged his behaviour and offered him work. However, Olga's kindness had the greatest emotional effect on him. She scolded him but also helped him secretly, showing genuine concern. Her compassion made him realise the value of honest living. Eventually, he stopped begging and became a notary. The story shows that kindness, encouragement and personal responsibility can transform a person's life.",
        "Explain Sergei's role, Olga's influence and Lushkoff's final achievement.",
        5,
        "Long Answer"
      )
    ]
  }
];

export default englishChapters;
