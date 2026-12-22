
import type { ChapterContent } from "../../types";

const createNote = (
  id: string,
  title: string,
  content: string,
  keyPoints: string[]
) => ({ id, title, content, keyPoints });

const createQuestion = (
  id: string,
  question: string,
  answer: string,
  marks: number,
  type: "MCQ" | "Short Answer" | "Long Answer" | "Case Based",
  explanation?: string
) => ({ id, question, answer, marks, type, explanation });

const createChapter = (
  id: string,
  title: string,
  introduction: string,
  notes: ChapterContent["notes"],
  questions: ChapterContent["questions"]
): ChapterContent => ({ id, title, introduction, notes, questions });

export const englishChapters: ChapterContent[] = [

  // FIRST FLIGHT: PROSE

  createChapter(
    "a-letter-to-god",
    "A Letter to God",
    "A story about faith, innocence, hope and irony, centred on a farmer whose trust in divine help remains strong even after a natural disaster.",
    [
      createNote("a1", "Story Summary",
        "Lencho is a hardworking farmer who eagerly waits for rain because his crops need water. Rain initially brings him happiness, but a violent hailstorm destroys his entire field. Despite the disaster, Lencho has complete faith that God will help him. He writes a letter asking God for money to support his family and sow his field again. The postmaster is deeply moved by his faith and arranges money with the help of his colleagues. However, the amount collected is less than Lencho requested. Lencho receives the money but suspects that the post-office employees have stolen the rest.",
        ["Lencho is a farmer who depends on his crops.", "A hailstorm destroys his harvest.", "He writes directly to God asking for help.", "The postmaster helps him through an act of kindness.", "The ending creates dramatic irony."]),
      createNote("a2", "Characters and Themes",
        "Lencho represents strong faith, determination and innocence. The postmaster represents kindness and generosity. The central theme is faith, but the story also explores human goodness, misunderstanding and irony. Lencho's faith is admirable, yet his suspicion of the very people who helped him reveals the limits of his understanding.",
        ["Faith and hope during hardship.", "Kindness without expectation of reward.", "Irony between the help received and Lencho's reaction.", "Human compassion and misunderstanding."]),
      createNote("a3", "Literary Technique",
        "The story uses irony to create its memorable ending. The reader knows that the post-office employees helped Lencho, while Lencho believes they are dishonest. This difference between the reader's knowledge and the character's belief produces dramatic irony.",
        ["Dramatic irony is central to the ending.", "The letter acts as the main plot device.", "The simple narrative style highlights the contrast between faith and suspicion."])
    ],
    [
      createQuestion("a-q1", "Why did Lencho need rain?", "Lencho's crops needed rain to grow properly and produce a good harvest. His family's livelihood depended on farming.", 2, "Short Answer"),
      createQuestion("a-q2", "How did the hailstorm affect Lencho?", "The hailstorm destroyed his crops completely, leaving him without the harvest on which he depended.", 2, "Short Answer"),
      createQuestion("a-q3", "Why did the postmaster decide to help Lencho?", "The postmaster was impressed by Lencho's extraordinary faith in God. He wanted to preserve that faith and therefore collected money from his colleagues.", 3, "Short Answer"),
      createQuestion("a-q4", "Why is the ending ironic?", "The people Lencho suspects of stealing his money are actually the people who collected it to help him. The reader knows the truth, but Lencho does not.", 3, "Short Answer"),
      createQuestion("a-q5", "Explain how the story presents faith and human kindness.", "Lencho's unwavering belief in God gives him hope during a crisis. The postmaster and other employees respond to this faith with genuine kindness. Their voluntary contribution demonstrates human compassion. However, Lencho's accusation against them creates irony and shows how misunderstanding can obscure goodness. The story suggests that faith and kindness can provide support during difficult circumstances.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "nelson-mandela",
    "Nelson Mandela: Long Walk to Freedom",
    "Nelson Mandela reflects on freedom, equality, courage and the struggle against apartheid during the historic inauguration of democratic South Africa.",
    [
      createNote("n1", "Summary",
        "Nelson Mandela describes the historic inauguration of South Africa's first democratic government. The event marks the end of apartheid and the beginning of a new era. Mandela remembers the sacrifices made by countless people who fought against racial discrimination. He explains that courage does not mean the absence of fear, but the ability to overcome it. He also reflects on the relationship between the freedom of the oppressor and the oppressed.",
        ["The inauguration represents a historic democratic change.", "Apartheid denied equal rights to people based on race.", "Mandela honours those who sacrificed for freedom.", "Courage means overcoming fear.", "Freedom must belong to everyone."]),
      createNote("n2", "Important Ideas",
        "Mandela explains that people are not born hating others because of their race or background. Hatred is learned, and therefore people can also learn understanding and love. He believes that oppression harms both the oppressed and the oppressor by taking away their humanity.",
        ["Equality and human dignity.", "Freedom from racial discrimination.", "Responsibility and sacrifice.", "The power of education and compassion."]),
      createNote("n3", "Character Analysis",
        "Mandela emerges as a thoughtful, courageous and forgiving leader. His leadership is based on equality rather than revenge. His personal experiences become a lesson about the importance of collective struggle and justice.",
        ["Courageous and determined.", "Forgiving rather than revengeful.", "Committed to equality.", "Respectful of those who struggled before him."])
    ],
    [
      createQuestion("n-q1", "What was apartheid?", "Apartheid was a system of racial discrimination in South Africa that separated people and denied the majority equal political and social rights.", 2, "Short Answer"),
      createQuestion("n-q2", "What does Mandela say about courage?", "Mandela explains that courage is not the absence of fear; it is the ability to overcome fear.", 2, "Short Answer"),
      createQuestion("n-q3", "Why does Mandela call the inauguration historic?", "It marked the establishment of a democratic government in South Africa after the end of apartheid and symbolised equality and freedom.", 3, "Short Answer"),
      createQuestion("n-q4", "How did Mandela's understanding of freedom change?", "As a child, he understood freedom mainly as personal independence. Later, he realised that true freedom also requires the dignity and rights of all people.", 3, "Short Answer"),
      createQuestion("n-q5", "Explain Mandela's belief that the oppressor is also not free.", "Mandela believes that a person who takes away another person's freedom becomes trapped by prejudice, hatred and narrow thinking. Such a person loses the ability to live with compassion and equality. Therefore, both the oppressed and the oppressor need liberation. True freedom exists only when every person enjoys dignity and equal rights.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "two-stories-about-flying",
    "Two Stories About Flying",
    "Two narratives explore fear, confidence, courage and the importance of taking action when faced with uncertainty.",
    [
      createNote("f1", "His First Flight",
        "A young seagull is afraid to fly, although his brothers and sister have already learned. His family tries to encourage him, but he remains on the ledge. His hunger eventually becomes stronger than his fear. His mother uses food to tempt him into jumping. He falls briefly before discovering that his wings can support him. His family celebrates his first successful flight.",
        ["The young seagull fears flying.", "His family encourages him.", "Hunger becomes the motivation to act.", "He discovers his ability through experience.", "The story highlights self-confidence."]),
      createNote("f2", "The Black Aeroplane",
        "A pilot is flying home through a dark storm when his aircraft encounters dangerous weather. His instruments begin to fail, and he loses contact with the control tower. A mysterious black aeroplane appears and guides him towards safety. After landing, he learns that no other aircraft was reported in the sky. The identity of the mysterious pilot remains unexplained.",
        ["The pilot encounters a dangerous storm.", "Navigation instruments stop working.", "A mysterious aircraft guides him.", "The mystery remains unresolved.", "The story creates suspense."]),
      createNote("f3", "Comparison and Themes",
        "Both stories deal with fear and uncertainty. The seagull overcomes fear through personal discovery, while the pilot receives unexpected assistance. The first story offers a clear explanation of growth, whereas the second leaves the reader with a mystery.",
        ["Fear can prevent action.", "Experience develops confidence.", "Help may come unexpectedly.", "The second story uses mystery and suspense."])
    ],
    [
      createQuestion("f-q1", "Why was the young seagull afraid to fly?", "He lacked confidence in his wings and feared that he would fall into the sea.", 2, "Short Answer"),
      createQuestion("f-q2", "How did the young seagull finally begin to fly?", "His mother tempted him with food. When he jumped towards it, he instinctively spread his wings and discovered that he could fly.", 3, "Short Answer"),
      createQuestion("f-q3", "Why was the pilot flying through the storm?", "He was travelling home and decided to continue his journey despite the approaching storm.", 2, "Short Answer"),
      createQuestion("f-q4", "What makes the black aeroplane mysterious?", "After the pilot lands, the control centre indicates that no other aircraft was visible in the sky. The identity and existence of the mysterious guide remain unexplained.", 3, "Short Answer"),
      createQuestion("f-q5", "Compare how fear is presented in the two stories.", "In 'His First Flight', fear is a barrier to personal growth. The young seagull overcomes it by taking action and discovering his abilities. In 'The Black Aeroplane', fear arises from a dangerous situation in which the pilot loses control and direction. An unexplained aircraft helps him reach safety. Both stories show the importance of courage, but they approach it through different experiences.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "from-the-diary-of-anne-frank",
    "From the Diary of Anne Frank",
    "Anne Frank's diary reveals the thoughts of a young girl who values friendship, self-expression and understanding while living through difficult circumstances.",
    [
      createNote("an1", "Summary",
        "Anne Frank begins writing a diary because she feels that paper can listen more patiently than people. She names her diary Kitty. Anne describes her school life, her classmates and her teachers. Her mathematics teacher, Mr Keesing, is annoyed by her talkative nature and assigns essays as punishment. Anne responds creatively by writing humorous pieces. Eventually, Mr Keesing appreciates her humour and allows her to talk.",
        ["Anne treats her diary as a trusted friend.", "She calls it Kitty.", "Mr Keesing gives her writing assignments.", "Anne uses humour and creativity.", "The story highlights self-expression."]),
      createNote("an2", "Anne's Personality",
        "Anne is intelligent, expressive, humorous and observant. She understands that her talkativeness can disturb others, but she also believes that it is a natural part of her personality. Her writing reveals maturity and an ability to observe people.",
        ["Confident and expressive.", "Creative and humorous.", "Observant about human behaviour.", "Values honest self-expression."]),
      createNote("an3", "Themes",
        "The chapter explores loneliness, friendship, education, communication and the importance of understanding young people. It also demonstrates how writing can help a person organise thoughts and express emotions.",
        ["The importance of a trusted listener.", "Creative responses to criticism.", "Teacher-student relationships.", "Self-expression through writing."])
    ],
    [
      createQuestion("an-q1", "Why did Anne decide to write a diary?", "Anne felt that she had no true friend with whom she could share all her thoughts. She believed her diary could become a trusted companion.", 2, "Short Answer"),
      createQuestion("an-q2", "Why did Anne name her diary Kitty?", "She wanted to treat her diary like a real friend and gave it the name Kitty.", 2, "Short Answer"),
      createQuestion("an-q3", "Why was Mr Keesing annoyed with Anne?", "He was annoyed because Anne talked frequently during his mathematics lessons.", 2, "Short Answer"),
      createQuestion("an-q4", "How did Anne respond to the punishment essays?", "She used creativity and humour to write about her habit of talking. Her clever responses eventually amused Mr Keesing.", 3, "Short Answer"),
      createQuestion("an-q5", "What does the chapter reveal about Anne's personality?", "Anne is intelligent, confident, humorous and expressive. She is aware of her weaknesses but does not hesitate to express her individuality. Her creative essays show her ability to think independently. Her diary also reveals her desire for genuine friendship and understanding.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "glimpses-of-india",
    "Glimpses of India",
    "Three accounts present the cultural identity, traditions, landscapes and food heritage of different regions of India.",
    [
      createNote("gi1", "A Baker from Goa",
        "This account recalls the traditional Portuguese influence on Goan life through the profession of baking. Bakers were important members of village communities. Their bread was part of everyday meals as well as celebrations. The narrator remembers the baker's distinctive arrival and traditional clothing.",
        ["Portuguese influence on Goa.", "Traditional village baking.", "Bread in everyday life and celebrations.", "Baking as a cultural tradition."]),
      createNote("gi2", "Coorg",
        "Coorg, also known as Kodagu, is described as a beautiful region of Karnataka known for coffee plantations, evergreen forests and natural scenery. Its people are associated with courage and hospitality. The region also offers opportunities for adventure and wildlife experiences.",
        ["Located in Karnataka.", "Known for coffee plantations and forests.", "Rich natural beauty.", "Culture associated with bravery and hospitality."]),
      createNote("gi3", "Tea from Assam",
        "Rajvir visits Assam with his friend Pranjol and observes the vast tea gardens. He shares information about tea and its history while travelling through the region. The account highlights Assam's importance in tea cultivation.",
        ["Assam is famous for tea plantations.", "Rajvir and Pranjol travel through tea-growing areas.", "The chapter introduces tea-related history and traditions.", "Agriculture shapes regional identity."])
    ],
    [
      createQuestion("gi-q1", "Why were bakers important in Goan society?", "Bakers supplied bread that was essential for daily meals and important celebrations. Their profession was deeply connected with local traditions.", 2, "Short Answer"),
      createQuestion("gi-q2", "What makes Coorg attractive to visitors?", "Coorg is known for its coffee plantations, forests, beautiful scenery, wildlife and adventure activities.", 2, "Short Answer"),
      createQuestion("gi-q3", "Who were Rajvir and Pranjol?", "They were friends travelling to Assam, where Rajvir observed the tea gardens and shared his knowledge about tea.", 2, "Short Answer"),
      createQuestion("gi-q4", "How does the chapter reflect India's cultural diversity?", "It presents different regional identities through Goa's baking traditions, Coorg's landscape and culture, and Assam's tea-growing heritage.", 3, "Short Answer"),
      createQuestion("gi-q5", "Describe the three regions presented in 'Glimpses of India'.", "The chapter presents Goa through its traditional baking culture, which reflects Portuguese influence. Coorg is shown as a scenic region of Karnataka known for coffee plantations, forests and courageous people. Assam is presented through its extensive tea gardens and tea-related traditions. Together, these accounts demonstrate India's cultural, geographical and agricultural diversity.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "mijbil-the-otter",
    "Mijbil the Otter",
    "Gavin Maxwell describes his relationship with an otter named Mijbil, revealing the animal's intelligence, curiosity and playful nature.",
    [
      createNote("m1", "Summary",
        "The narrator decides to keep an otter as a pet after losing his previous dog. He receives an otter from Iraq and names it Mijbil. Initially, Mijbil is unfamiliar with his surroundings but gradually becomes comfortable. The animal develops a strong interest in water and enjoys playing with objects. During their journey to England, transporting Mijbil creates difficulties, but the narrator's attachment to him remains strong.",
        ["The narrator receives an otter from Iraq.", "He names it Mijbil.", "Mijbil enjoys water and play.", "The narrator develops a close bond with the animal.", "Travel creates challenges."]),
      createNote("m2", "Mijbil's Behaviour",
        "Mijbil is curious, intelligent, energetic and playful. He explores objects and discovers ways to entertain himself. His love of water becomes an important part of his personality. The narrator gradually understands his habits and preferences.",
        ["Curious and intelligent.", "Enjoys water.", "Learns through exploration.", "Develops familiarity with the narrator."]),
      createNote("m3", "Themes",
        "The chapter celebrates companionship between humans and animals. It also encourages respect for animals as individuals with their own behaviour, needs and personalities.",
        ["Human-animal companionship.", "Observation and patience.", "Animal intelligence.", "Responsibility towards pets."])
    ],
    [
      createQuestion("m-q1", "Where did the narrator obtain Mijbil?", "The narrator obtained Mijbil from Iraq.", 1, "Short Answer"),
      createQuestion("m-q2", "What did Mijbil enjoy most?", "Mijbil particularly enjoyed playing in water and exploring his surroundings.", 2, "Short Answer"),
      createQuestion("m-q3", "How did Mijbil behave after becoming familiar with his surroundings?", "He became playful and curious, explored objects and developed his own habits and games.", 2, "Short Answer"),
      createQuestion("m-q4", "What difficulties did the narrator face while travelling with Mijbil?", "Transporting an unfamiliar pet by air was difficult because of travel rules and Mijbil's behaviour during the journey.", 3, "Short Answer"),
      createQuestion("m-q5", "Describe the relationship between Maxwell and Mijbil.", "The narrator gradually develops a close bond with Mijbil through patience, care and observation. He learns to understand the otter's playful and curious behaviour. Mijbil also becomes comfortable around him. Their relationship demonstrates that animals have individual personalities and can form meaningful bonds with humans.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "madam-rides-the-bus",
    "Madam Rides the Bus",
    "A young girl's curiosity and determination lead her to experience her first independent bus journey, which also introduces her to the realities of life.",
    [
      createNote("mb1", "Summary",
        "Valli is an eight-year-old girl who becomes fascinated by the bus travelling between her village and the nearby town. She carefully observes passengers, learns the fare and plans her journey. One day, she boards the bus independently. The conductor playfully calls her Madam. Valli enjoys the ride and refuses help because she wants to behave like an independent traveller. On the return journey, she sees a dead cow that she had earlier found amusing. This experience changes her mood.",
        ["Valli is curious and determined.", "She plans her journey carefully.", "The conductor calls her Madam.", "She experiences independence.", "The dead cow introduces a serious reflection on life."]),
      createNote("mb2", "Valli's Character",
        "Valli is confident, observant, intelligent and determined. She plans carefully rather than acting without thought. Her independence is balanced by her limited understanding of the world, which becomes clear during the return journey.",
        ["Independent and self-confident.", "Careful observer.", "Curious about the outside world.", "Emotionally sensitive."]),
      createNote("mb3", "Themes and Contrast",
        "The story explores childhood curiosity, independence, growing up and the contrast between joy and sadness. Valli's first journey is exciting, but the sight of the dead cow reminds her that life includes experiences beyond happiness.",
        ["Curiosity motivates learning.", "Independence requires planning.", "Childhood innocence meets reality.", "Joy and sadness can coexist."])
    ],
    [
      createQuestion("mb-q1", "How old was Valli?", "Valli was eight years old.", 1, "Short Answer"),
      createQuestion("mb-q2", "How did Valli prepare for her bus journey?", "She observed the bus timings, learned the fare and collected enough money while planning the journey carefully.", 3, "Short Answer"),
      createQuestion("mb-q3", "Why did the conductor call Valli Madam?", "He used the name playfully because Valli behaved confidently and insisted on travelling independently.", 2, "Short Answer"),
      createQuestion("mb-q4", "Why did Valli refuse refreshments?", "She wanted to manage her journey independently and had planned her money carefully.", 2, "Short Answer"),
      createQuestion("mb-q5", "How did the sight of the dead cow affect Valli?", "Earlier, Valli had enjoyed seeing the lively cow running beside the bus. On the return journey, she saw the same cow dead by the roadside. The contrast deeply affected her and made her thoughtful. The incident introduced her to the sadness and uncertainty of life, changing the mood of her journey.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "sermon-at-benares",
    "The Sermon at Benares",
    "The chapter presents Buddha's teachings on suffering, acceptance and the universal nature of death through the story of a grieving mother.",
    [
      createNote("sb1", "Summary",
        "Kisa Gotami is devastated by the death of her only son. She carries his body and asks people for medicine. A wise person directs her to Buddha. Buddha asks her to bring mustard seeds from a house that has never experienced death. Kisa visits many homes but discovers that every family has faced loss. She gradually understands that death is a universal part of life and that attachment can intensify suffering.",
        ["Kisa Gotami loses her son.", "She seeks a way to bring him back.", "Buddha gives her a task involving mustard seeds.", "She discovers that every household has experienced loss.", "She learns to accept the reality of death."]),
      createNote("sb2", "Buddha's Teaching",
        "Buddha teaches that suffering is part of human existence. People cannot escape change and death. Wisdom comes from understanding this truth and reducing unhealthy attachment. Acceptance does not mean that love is unimportant; it means recognising the natural realities of life.",
        ["Death is universal.", "Life is temporary.", "Attachment can increase suffering.", "Wisdom begins with acceptance."]),
      createNote("sb3", "Symbolism",
        "The mustard seeds represent the search for a family untouched by sorrow. Since Kisa cannot find such a household, she recognises that suffering is shared by all humanity.",
        ["Mustard seeds represent a condition that cannot be fulfilled.", "The journey creates understanding.", "Shared suffering connects people."])
    ],
    [
      createQuestion("sb-q1", "Who was Kisa Gotami?", "Kisa Gotami was a grieving mother whose only son had died.", 1, "Short Answer"),
      createQuestion("sb-q2", "What did Buddha ask Kisa Gotami to bring?", "He asked her to bring mustard seeds from a household that had never experienced death.", 2, "Short Answer"),
      createQuestion("sb-q3", "What did Kisa discover during her search?", "She discovered that every household had experienced the death of a loved one and that sorrow was universal.", 2, "Short Answer"),
      createQuestion("sb-q4", "What is the central message of the chapter?", "The chapter teaches that death and suffering are universal parts of life. Understanding this truth helps people develop wisdom and acceptance.", 3, "Short Answer"),
      createQuestion("sb-q5", "How did Buddha help Kisa Gotami overcome her grief?", "Buddha did not simply give Kisa an explanation. Instead, he asked her to find mustard seeds from a household untouched by death. Her search revealed that every family experiences loss. Through this realisation, she understood that death is universal. This helped her move towards acceptance and recognise that suffering is part of human life.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "the-proposal",
    "The Proposal",
    "A humorous one-act play in which a marriage proposal becomes an absurd competition filled with arguments about property and family pride.",
    [
      createNote("p1", "Plot Summary",
        "Lomov visits Chubukov to propose marriage to his daughter Natalya. Chubukov is delighted, but before Lomov can properly propose, he and Natalya begin arguing over the ownership of Oxen Meadows. The argument becomes intense. Later, they quarrel about whose dog is better. Lomov becomes physically distressed and repeatedly loses control. Despite the constant arguments, Chubukov finally manages to get them engaged.",
        ["Lomov visits to propose marriage.", "The first argument concerns Oxen Meadows.", "The second argument concerns their dogs.", "The characters exaggerate minor disagreements.", "The play ends with an engagement."]),
      createNote("p2", "Characters",
        "Lomov is nervous, wealthy and overly concerned with social respectability. Natalya is energetic, argumentative and strongly attached to her family's property. Chubukov is eager for the marriage but also joins the arguments when family pride is challenged.",
        ["Lomov: anxious and argumentative.", "Natalya: stubborn and competitive.", "Chubukov: emotional and eager for the match."]),
      createNote("p3", "Comedy and Satire",
        "The play uses exaggeration, repetition, misunderstandings and dramatic irony. The characters treat trivial issues as major conflicts. The humour exposes pride, greed and the superficial nature of their priorities.",
        ["Farce and exaggeration.", "Argument over property and dogs.", "Marriage treated as a social arrangement.", "Comedy reveals human weaknesses."])
    ],
    [
      createQuestion("p-q1", "Why did Lomov visit Chubukov?", "Lomov visited Chubukov to ask for Natalya's hand in marriage.", 1, "Short Answer"),
      createQuestion("p-q2", "What was the first issue that caused an argument?", "The first argument was about the ownership of Oxen Meadows.", 1, "Short Answer"),
      createQuestion("p-q3", "Why is the play considered a farce?", "It uses exaggerated arguments, ridiculous situations and repeated misunderstandings to create humour.", 2, "Short Answer"),
      createQuestion("p-q4", "How does Natalya react when she learns about Lomov's proposal?", "She becomes excited and regrets arguing with him, but soon resumes quarrelling when another disagreement begins.", 3, "Short Answer"),
      createQuestion("p-q5", "How does Chekhov use humour to criticise social behaviour in the play?", "Chekhov presents characters who are more interested in property, pride and social position than in understanding one another. Lomov and Natalya repeatedly argue over trivial matters, while Chubukov encourages the marriage for practical reasons. Their exaggerated reactions create comedy but also reveal selfishness and social pretension. The play satirises relationships based mainly on material interests.", 5, "Long Answer")
    ]
  ),

  // FIRST FLIGHT: POETRY

  createChapter(
    "dust-of-snow",
    "Dust of Snow",
    "Robert Frost's short poem shows how a small encounter with nature can transform a person's mood.",
    [
      createNote("ds1", "Central Idea",
        "The poem describes how a crow causes fine snow to fall from a hemlock tree onto the poet. This small incident changes his mood and helps him recover from a gloomy state. The poet suggests that even an ordinary moment can improve a difficult day.",
        ["A small natural event changes the poet's mood.", "The crow and hemlock tree are traditionally associated with negative images.", "Nature provides unexpected comfort.", "A small moment can have a meaningful effect."]),
      createNote("ds2", "Poetic Devices",
        "The poem uses symbolism, imagery, alliteration and a simple rhyme pattern. The crow and hemlock tree challenge the expectation that positive experiences must come from conventionally beautiful things.",
        ["Symbolism: crow and hemlock tree.", "Visual imagery: falling snow.", "Alliteration creates sound effects.", "The poem uses a compact rhyme scheme."]),
      createNote("ds3", "Message",
        "The poem encourages readers to remain open to small moments of happiness. A difficult day can be improved by an unexpected experience, even one that seems insignificant.",
        ["Nature can refresh the mind.", "Small experiences matter.", "Perspective can change one's mood."])
    ],
    [
      createQuestion("ds-q1", "What caused the dust of snow to fall?", "A crow sitting on a hemlock tree caused the snow to fall on the poet.", 1, "Short Answer"),
      createQuestion("ds-q2", "How did the incident affect the poet?", "It changed his gloomy mood and made him feel that the day had not been completely wasted.", 2, "Short Answer"),
      createQuestion("ds-q3", "Why are the crow and hemlock tree significant?", "They are commonly associated with unpleasant or negative images, yet they bring the poet a positive experience. This contrast strengthens the poem's message.", 3, "Short Answer"),
      createQuestion("ds-q4", "Explain the message of 'Dust of Snow'.", "The poem shows that small moments in nature can have a powerful emotional effect. Even an unexpected event involving an ordinary crow and tree helps the poet move away from sadness. It encourages readers to appreciate simple experiences and remain open to positive changes in their surroundings.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "fire-and-ice",
    "Fire and Ice",
    "Robert Frost uses two natural forces as symbols of destructive human emotions and the dangers they create.",
    [
      createNote("fi1", "Central Idea",
        "The poem considers two possible ways the world might end: through fire or ice. Fire symbolises uncontrolled desire, while ice represents hatred and emotional coldness. The poet suggests that either extreme can bring destruction.",
        ["Fire symbolises desire and uncontrolled passion.", "Ice symbolises hatred and coldness.", "Both emotions can be destructive.", "Human behaviour can threaten relationships and society."]),
      createNote("fi2", "Poetic Devices",
        "The poem uses symbolism, contrast, repetition and a conversational tone. Its compact structure makes the philosophical message direct and memorable.",
        ["Symbolism: fire and ice.", "Contrast between two destructive forces.", "Repetition reinforces the central ideas.", "The tone is reflective and ironic."]),
      createNote("fi3", "Interpretation",
        "The poem can be read as a warning about extremes in human nature. Excessive desire may lead to greed and conflict, while hatred can destroy compassion and relationships.",
        ["Desire can become destructive.", "Hatred damages human connections.", "Moderation and emotional control are important."])
    ],
    [
      createQuestion("fi-q1", "What does fire symbolise?", "Fire symbolises uncontrolled desire, greed and passion.", 1, "Short Answer"),
      createQuestion("fi-q2", "What does ice represent?", "Ice represents hatred, coldness and emotional indifference.", 1, "Short Answer"),
      createQuestion("fi-q3", "Why does the poet consider both fire and ice destructive?", "Both represent extreme human emotions that can cause suffering and destruction.", 2, "Short Answer"),
      createQuestion("fi-q4", "Explain the symbolic contrast in the poem.", "Fire represents intense desire, while ice represents hatred and emotional coldness. Although they are opposites, both can destroy human relationships and the world.", 3, "Short Answer"),
      createQuestion("fi-q5", "What warning does Frost communicate through 'Fire and Ice'?", "Frost uses fire and ice as symbols of destructive human emotions. Desire can lead to greed, selfishness and conflict, while hatred can create cruelty and division. The poet shows that opposite emotions can produce similarly harmful results. The poem warns readers about the consequences of allowing extreme feelings to control human behaviour.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "a-tiger-in-the-zoo",
    "A Tiger in the Zoo",
    "Leslie Norris contrasts the natural freedom of a tiger with its restricted existence inside a zoo.",
    [
      createNote("tz1", "Central Idea",
        "The poem describes a tiger moving restlessly inside a cage. The tiger is powerful but cannot express its natural instincts. The poet contrasts its present captivity with the freedom it would enjoy in the forest, where it could hunt and move through its natural habitat.",
        ["The tiger is confined in a cage.", "Its strength is restricted by captivity.", "The forest represents freedom.", "The poem questions the confinement of wild animals."]),
      createNote("tz2", "Contrast and Imagery",
        "The poet creates a contrast between the tiger's restricted movements in the zoo and its imagined freedom in the forest. The cage becomes a symbol of captivity, while the forest represents natural life.",
        ["Cage versus forest.", "Power versus helplessness.", "Movement is restricted.", "Imagery highlights the tiger's frustration."]),
      createNote("tz3", "Poetic Devices",
        "The poem uses imagery, contrast, personification and sound devices to communicate the tiger's frustration. Its tone is sympathetic towards the animal.",
        ["Visual imagery.", "Contrast between captivity and freedom.", "Personification gives emotional depth.", "The tone is sympathetic and critical."])
    ],
    [
      createQuestion("tz-q1", "Where is the tiger kept?", "The tiger is kept inside a concrete enclosure in a zoo.", 1, "Short Answer"),
      createQuestion("tz-q2", "How does the tiger behave in captivity?", "It moves restlessly within the limited space and appears frustrated by its confinement.", 2, "Short Answer"),
      createQuestion("tz-q3", "How would the tiger behave in its natural habitat?", "It would move freely through the forest, hunt for food and use its strength naturally.", 2, "Short Answer"),
      createQuestion("tz-q4", "What contrast does the poet establish?", "The poet contrasts the tiger's restricted life in a zoo with the freedom and natural activities it would experience in the forest.", 3, "Short Answer"),
      createQuestion("tz-q5", "How does the poem communicate the cruelty of captivity?", "The poem shows that a powerful wild animal loses its natural freedom when confined in a zoo. The tiger can only move within a restricted area, unlike its imagined life in the forest. The contrast highlights the difference between survival in captivity and living naturally. The poet encourages readers to recognise the importance of freedom for wild animals.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "how-to-tell-wild-animals",
    "How to Tell Wild Animals",
    "Carolyn Wells uses playful humour, exaggeration and absurd situations to describe different wild animals.",
    [
      createNote("hwa1", "Poem Overview",
        "The poem gives humorous and deliberately impractical descriptions of wild animals. The speaker identifies creatures through exaggerated encounters, often describing situations that would be dangerous in real life. The poem is entertaining rather than a serious wildlife guide.",
        ["The poem describes several wild animals.", "Identification is based on humorous encounters.", "Exaggeration creates comedy.", "The descriptions are intentionally absurd."]),
      createNote("hwa2", "Poetic Devices",
        "The poet uses rhyme, repetition, alliteration, imagery and humour. The regular rhythm and playful language make the poem memorable.",
        ["Humour and exaggeration.", "Rhyme creates musicality.", "Alliteration adds sound effects.", "Irony creates comic situations."]),
      createNote("hwa3", "Tone and Message",
        "The tone is light-hearted and humorous. The poem makes fun of traditional instructional writing by presenting absurd methods of identifying animals.",
        ["Playful and comic tone.", "The speaker exaggerates situations.", "The poem should not be treated as practical wildlife advice."])
    ],
    [
      createQuestion("hwa-q1", "What is the overall tone of the poem?", "The tone is humorous, playful and exaggerated.", 1, "Short Answer"),
      createQuestion("hwa-q2", "How does the poet create humour?", "She uses absurd encounters, exaggerated descriptions and unexpected situations involving wild animals.", 2, "Short Answer"),
      createQuestion("hwa-q3", "Why is the poem not a practical guide to wildlife?", "Its descriptions are deliberately exaggerated and involve dangerous or unrealistic encounters.", 2, "Short Answer"),
      createQuestion("hwa-q4", "Identify two poetic devices used in the poem.", "The poem uses rhyme and alliteration. It also relies heavily on humour, exaggeration and imagery.", 3, "Short Answer"),
      createQuestion("hwa-q5", "Explain how humour is used in 'How to Tell Wild Animals'.", "Carolyn Wells turns the task of identifying wild animals into a series of comic situations. The speaker describes exaggerated encounters that are deliberately unrealistic. Rhyme, rhythm and playful language make the poem entertaining. The humour comes from the contrast between the serious idea of identification and the absurd methods suggested by the speaker.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "the-ball-poem",
    "The Ball Poem",
    "John Berryman explores childhood loss and the emotional process of learning responsibility and acceptance.",
    [
      createNote("bp1", "Central Idea",
        "A young boy loses his ball and becomes deeply upset. The ball represents more than a toy: it carries memories and emotional value. The poet suggests that the boy must experience loss and learn that some things cannot simply be replaced.",
        ["The boy loses his ball.", "The ball represents memories and attachment.", "Money cannot replace emotional value.", "Loss is part of growing up."]),
      createNote("bp2", "Symbolism",
        "The ball symbolises childhood memories, personal attachment and the things people value emotionally. Its loss becomes the boy's first meaningful lesson in accepting reality.",
        ["Ball represents childhood and memories.", "Loss teaches emotional maturity.", "Replacement cannot erase every experience."]),
      createNote("bp3", "Themes",
        "The poem explores loss, responsibility, growing up and acceptance. The poet allows the boy to experience sadness rather than immediately distracting him from it.",
        ["Accepting loss.", "Emotional independence.", "Learning through experience.", "Growing maturity."])
    ],
    [
      createQuestion("bp-q1", "What does the ball symbolise?", "The ball symbolises childhood memories, emotional attachment and the things a person values.", 2, "Short Answer"),
      createQuestion("bp-q2", "Why is the boy so upset?", "He has lost something personally meaningful, and he realises that buying another ball cannot replace the memories attached to the lost one.", 2, "Short Answer"),
      createQuestion("bp-q3", "Why does the poet not immediately offer the boy another ball?", "The boy needs to experience loss and learn to accept it. A replacement would not teach him the same emotional lesson.", 3, "Short Answer"),
      createQuestion("bp-q4", "What lesson does the boy learn?", "He begins to understand that loss is a natural part of life and that people must learn to accept it.", 3, "Short Answer"),
      createQuestion("bp-q5", "How does the poem present the process of growing up?", "The boy's sadness after losing his ball represents an important childhood experience. The poet suggests that growing up involves learning to accept loss and responsibility. Material replacements cannot always restore emotional value. Through this experience, the boy begins to understand that some things are temporary and that emotional maturity requires acceptance.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "amanda",
    "Amanda!",
    "Robin Klein presents a young girl's desire for freedom and imagination while adults repeatedly instruct and correct her.",
    [
      createNote("am1", "Central Idea",
        "Amanda is repeatedly instructed to behave properly, complete tasks and control her habits. In response, her imagination takes her into peaceful fantasy worlds where she can enjoy independence. The poem contrasts adult expectations with a child's need for personal space.",
        ["Amanda receives repeated instructions.", "She escapes into imagination.", "Her fantasies offer peace and independence.", "The poem explores childhood freedom."]),
      createNote("am2", "Imagined Worlds",
        "Amanda imagines herself as a mermaid, an orphan and Rapunzel. Each fantasy represents a different form of escape from constant instructions and pressure.",
        ["Mermaid: freedom and peaceful solitude.", "Orphan: independence from restrictions.", "Rapunzel: isolation and personal space.", "Fantasy contrasts with everyday demands."]),
      createNote("am3", "Themes and Devices",
        "The poem explores parental control, communication, childhood imagination and the need for understanding. It uses repetition, contrast, imagery and a conversational tone.",
        ["Need for independence.", "Adult-child communication.", "Repetition of instructions.", "Contrast between reality and fantasy."])
    ],
    [
      createQuestion("am-q1", "Why does Amanda escape into imagination?", "She wants relief from repeated instructions and dreams of peaceful independence.", 2, "Short Answer"),
      createQuestion("am-q2", "What does Amanda imagine herself as?", "She imagines herself as a mermaid, an orphan and Rapunzel.", 1, "Short Answer"),
      createQuestion("am-q3", "What do Amanda's fantasies reveal about her?", "They reveal her desire for freedom, solitude and a life without constant interference.", 3, "Short Answer"),
      createQuestion("am-q4", "How does repetition contribute to the poem?", "Repeated instructions create a sense of constant pressure and emphasise how frequently Amanda is corrected.", 2, "Short Answer"),
      createQuestion("am-q5", "What message does the poem communicate about parenting and childhood?", "The poem suggests that children need guidance but also require freedom, understanding and personal space. Constant instructions may make a child feel restricted. Amanda's imagination becomes an escape from pressure. The poem encourages adults to communicate with children patiently and respect their need for independence.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "the-trees",
    "The Trees",
    "Adrienne Rich uses the movement of trees towards the forest as a symbolic expression of freedom and the return to nature.",
    [
      createNote("tr1", "Central Idea",
        "The poem imagines trees that have been kept inside a house moving out towards the forest. Their movement represents nature attempting to return to its natural environment. The poem can also be interpreted as a metaphor for freedom from restrictions.",
        ["Trees move out of the house.", "The forest represents their natural home.", "Movement symbolises freedom.", "Nature resists confinement."]),
      createNote("tr2", "Symbolism and Imagery",
        "The trees symbolise living beings seeking freedom. The house represents artificial confinement, while the forest represents natural belonging. The imagery creates a sense of movement and transformation.",
        ["Trees: freedom and natural life.", "House: confinement.", "Forest: belonging and independence.", "Movement: transformation."]),
      createNote("tr3", "Poetic Devices",
        "The poem uses personification, imagery, symbolism and contrast. The trees are presented as active beings, making the natural world appear determined to reclaim its space.",
        ["Personification.", "Visual imagery.", "Symbolism.", "Contrast between indoor and outdoor spaces."])
    ],
    [
      createQuestion("tr-q1", "Where are the trees trying to move?", "The trees are trying to move out of the house and towards the forest.", 1, "Short Answer"),
      createQuestion("tr-q2", "What does the forest symbolise?", "The forest symbolises freedom, natural belonging and the proper environment for trees.", 2, "Short Answer"),
      createQuestion("tr-q3", "How does the poet personify trees?", "The trees are presented as active beings capable of movement and determination.", 2, "Short Answer"),
      createQuestion("tr-q4", "What is the symbolic meaning of the trees leaving the house?", "Their movement represents the desire to escape confinement and return to a natural, free environment.", 3, "Short Answer"),
      createQuestion("tr-q5", "Explain the theme of freedom in 'The Trees'.", "The poem presents trees that are confined indoors and gradually move towards the forest. Their movement symbolises the desire of living beings to return to their natural environment. The house represents restrictions, while the forest represents freedom and belonging. Through personification and imagery, the poet suggests that nature cannot remain permanently separated from its natural surroundings.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "fog",
    "Fog",
    "Carl Sandburg compares fog to a cat to describe its quiet, mysterious arrival and departure.",
    [
      createNote("fog1", "Central Idea",
        "The poet describes fog as if it were a cat. It arrives silently, sits over the city and harbour, observes its surroundings and then moves away. The comparison makes the natural phenomenon appear mysterious and alive.",
        ["Fog arrives quietly.", "It is compared to a cat.", "It seems to pause and observe.", "It eventually moves away."]),
      createNote("fog2", "Poetic Device",
        "The main poetic device is metaphor. The fog is directly compared to a cat without using a comparison word. Personification also gives the fog animal-like behaviour.",
        ["Extended metaphor.", "Personification.", "Visual imagery.", "Free verse structure."]),
      createNote("fog3", "Tone and Meaning",
        "The poem has a quiet and mysterious tone. It shows how a simple natural event can be described creatively through careful observation.",
        ["Quiet atmosphere.", "Mystery and movement.", "Nature inspires poetic imagination."])
    ],
    [
      createQuestion("fog-q1", "What is the fog compared to?", "The fog is compared to a cat.", 1, "Short Answer"),
      createQuestion("fog-q2", "Why is the cat comparison effective?", "It captures the fog's silent arrival, temporary stillness and quiet departure.", 2, "Short Answer"),
      createQuestion("fog-q3", "Which major poetic device is used?", "The poet uses an extended metaphor by describing the fog as a cat.", 2, "Short Answer"),
      createQuestion("fog-q4", "Describe the movement of fog in the poem.", "The fog arrives silently, pauses over the city and harbour, and then moves away quietly.", 3, "Short Answer"),
      createQuestion("fog-q5", "How does Sandburg make fog seem like a living creature?", "Sandburg compares fog to a cat and gives it animal-like behaviour. It arrives quietly, pauses as if observing the surroundings and leaves without making noise. The metaphor and personification make the fog seem alive. This creative description captures the mysterious and temporary nature of fog.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "the-tale-of-custard-the-dragon",
    "The Tale of Custard the Dragon",
    "Ogden Nash uses humour and irony to challenge assumptions about bravery through the unexpected courage of a supposedly timid dragon.",
    [
      createNote("tc1", "Summary",
        "Belinda lives with her pets, including a dragon named Custard. The other pets boast about their bravery and make fun of Custard for wanting a safe cage. When a pirate enters the house, the supposedly brave pets become frightened and hide. Custard faces the danger and defeats the pirate. After the event, the other pets again begin boasting, while Custard remains modest.",
        ["Belinda has several unusual pets.", "Custard is considered cowardly.", "A pirate creates a real threat.", "Custard acts bravely.", "The other pets resume boasting."]),
      createNote("tc2", "Character Analysis",
        "Custard appears timid but proves to be genuinely courageous when necessary. Belinda and the other pets boast about bravery but fail to act during danger. Their behaviour contrasts with Custard's practical courage.",
        ["Custard: humble and courageous.", "Belinda: confident but frightened in danger.", "Other pets: boastful and unreliable.", "The pirate: creates the test of courage."]),
      createNote("tc3", "Poetic Devices and Message",
        "The poem uses humorous rhyme, repetition, exaggeration, irony and playful descriptions. Its central message is that real courage is shown through actions rather than boasting.",
        ["Irony between appearance and reality.", "Rhyme and rhythm.", "Repetition creates humour.", "Actions are more important than claims."])
    ],
    [
      createQuestion("tc-q1", "Why was Custard considered cowardly?", "Custard wanted a safe cage and appeared less confident than the other pets.", 2, "Short Answer"),
      createQuestion("tc-q2", "Who entered Belinda's house?", "A pirate entered Belinda's house.", 1, "Short Answer"),
      createQuestion("tc-q3", "How did Custard prove his courage?", "He faced the pirate when the other pets were frightened and defeated the intruder.", 2, "Short Answer"),
      createQuestion("tc-q4", "Explain the irony in the poem.", "The pets who constantly boast about bravery hide when danger appears, while the supposedly timid Custard acts courageously.", 3, "Short Answer"),
      createQuestion("tc-q5", "What is the central message of 'The Tale of Custard the Dragon'?", "The poem shows that real courage is demonstrated through actions rather than words. The other pets constantly boast about their bravery but become frightened when a pirate appears. Custard, who is considered cowardly, faces the danger and saves the others. Through humour and irony, the poet challenges superficial ideas about bravery and celebrates genuine courage.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "for-anne-gregory",
    "For Anne Gregory",
    "W. B. Yeats explores the difference between physical beauty and inner worth, questioning whether people can love someone beyond appearance.",
    [
      createNote("ag1", "Central Idea",
        "The poem discusses how physical appearance influences attraction. Anne is told that people may love her because of her beautiful appearance rather than her inner personality. The poem questions whether human beings can truly separate love from physical beauty.",
        ["Physical appearance influences attraction.", "Inner qualities are important.", "The poem questions superficial love.", "True understanding goes beyond appearance."]),
      createNote("ag2", "Themes",
        "The poem explores beauty, love, identity and the limitations of human judgement. It contrasts temporary physical qualities with the deeper value of personality.",
        ["External beauty versus inner worth.", "Superficial attraction.", "Individual identity.", "The search for genuine love."]),
      createNote("ag3", "Structure and Devices",
        "The poem uses dialogue, symbolism and contrast. The discussion between the speaker and Anne allows the poet to examine different views about love and beauty.",
        ["Dialogue-based structure.", "Contrast between appearance and personality.", "Symbolism of physical beauty.", "Reflective tone."])
    ],
    [
      createQuestion("ag-q1", "What concern does Anne express?", "Anne wonders whether people can love her for her inner personality rather than her physical appearance.", 2, "Short Answer"),
      createQuestion("ag-q2", "What does the poem suggest about physical beauty?", "Physical beauty can attract attention, but it may also cause people to overlook inner qualities.", 2, "Short Answer"),
      createQuestion("ag-q3", "What is the central conflict in the poem?", "The central conflict is between attraction based on outward appearance and love based on inner qualities.", 3, "Short Answer"),
      createQuestion("ag-q4", "Explain the importance of inner beauty.", "Inner beauty includes qualities such as kindness, honesty and character. These qualities provide a deeper basis for relationships than physical appearance alone.", 3, "Short Answer"),
      createQuestion("ag-q5", "How does Yeats question the nature of love in the poem?", "Yeats explores whether people love someone for their personality or merely for physical attractiveness. The discussion suggests that appearance can influence attraction and may hide a person's deeper qualities. The poem encourages readers to consider the difference between superficial admiration and genuine appreciation of character.", 5, "Long Answer")
    ]
  ),

  // FOOTPRINTS WITHOUT FEET

  createChapter(
    "a-triumph-of-surgery",
    "A Triumph of Surgery",
    "James Herriot presents a humorous account of how excessive pampering can harm a pet and how discipline and proper care can restore its health.",
    [
      createNote("ts1", "Summary",
        "Tricki is a small dog whose owner, Mrs Pumphrey, gives him excessive food and treats. She believes he is unwell and needs more comfort, but her overfeeding and lack of exercise make him unhealthy. Veterinary surgeon Herriot takes Tricki to his clinic. There, Tricki receives controlled meals and regular activity with other dogs. He gradually becomes healthy and energetic. Mrs Pumphrey believes that the recovery is a medical miracle.",
        ["Tricki is overfed and inactive.", "Mrs Pumphrey misunderstands his needs.", "Herriot provides controlled care.", "Tricki becomes healthy through routine.", "The title is humorous and ironic."]),
      createNote("ts2", "Characters",
        "Mrs Pumphrey is loving but overprotective and lacks practical understanding of pet care. Herriot is observant, sensible and professional. Tricki is a pampered dog whose condition improves when he receives balanced care.",
        ["Mrs Pumphrey: affectionate but overindulgent.", "Herriot: practical and responsible.", "Tricki: dependent on his owner's care."]),
      createNote("ts3", "Themes",
        "The story explores responsible pet ownership, moderation and the difference between affection and excessive indulgence. It shows that good intentions can sometimes cause harm when they are not guided by knowledge.",
        ["Balanced care matters.", "Overindulgence can be harmful.", "Exercise and routine are important.", "Professional advice should be respected."])
    ],
    [
      createQuestion("ts-q1", "Why did Tricki become unhealthy?", "He became unhealthy because Mrs Pumphrey overfed him and did not provide enough exercise.", 2, "Short Answer"),
      createQuestion("ts-q2", "How did Herriot help Tricki recover?", "He provided a controlled diet, exercise and interaction with other dogs.", 2, "Short Answer"),
      createQuestion("ts-q3", "Why did Mrs Pumphrey think Tricki needed extra food?", "She misunderstood his condition and believed that feeding him more would improve his health.", 2, "Short Answer"),
      createQuestion("ts-q4", "Why is the title 'A Triumph of Surgery' ironic?", "Tricki recovered mainly through proper diet, exercise and routine rather than a complicated surgical procedure.", 3, "Short Answer"),
      createQuestion("ts-q5", "What does the story teach about responsible pet ownership?", "The story shows that love alone is not enough to care for an animal. Mrs Pumphrey's excessive feeding and lack of exercise make Tricki unhealthy despite her affection. Herriot restores his health through a balanced routine and sensible care. The story teaches owners to understand an animal's needs and avoid overindulgence.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "the-thief-story",
    "The Thief's Story",
    "Ruskin Bond presents a story of trust, kindness and moral change through the relationship between a young thief and a generous writer.",
    [
      createNote("th1", "Summary",
        "Hari Singh is a young thief who meets Anil, a kind and trusting writer. Hari offers to work for Anil and gradually becomes part of his household. Anil teaches him to read and write. One night, Hari steals money from Anil and leaves. However, he begins to feel guilty because Anil had trusted him and offered him an opportunity to improve his life. Hari eventually returns the money and decides to change.",
        ["Hari Singh is a young thief.", "Anil offers him work and education.", "Hari steals money.", "His conscience makes him return.", "Trust encourages moral change."]),
      createNote("th2", "Character Analysis",
        "Hari is clever and experienced in theft, but he is still capable of change. Anil is generous, patient and trusting. His kindness becomes more influential than punishment.",
        ["Hari: clever but morally conflicted.", "Anil: generous and forgiving.", "Education creates opportunity.", "Trust encourages responsibility."]),
      createNote("th3", "Themes",
        "The story explores honesty, trust, education, forgiveness and personal transformation. It suggests that kindness and opportunity can help someone choose a better path.",
        ["Power of education.", "Value of trust.", "Guilt and conscience.", "Possibility of reform."])
    ],
    [
      createQuestion("th-q1", "Who was Hari Singh?", "Hari Singh was a young thief who met Anil and began working for him.", 1, "Short Answer"),
      createQuestion("th-q2", "How did Anil help Hari?", "Anil gave Hari work, trusted him and began teaching him to read and write.", 2, "Short Answer"),
      createQuestion("th-q3", "Why did Hari return the stolen money?", "He felt guilty because Anil had trusted him and given him an opportunity to learn and improve his life.", 3, "Short Answer"),
      createQuestion("th-q4", "How did education influence Hari?", "Education offered Hari the possibility of a better future and helped him realise the value of an honest life.", 3, "Short Answer"),
      createQuestion("th-q5", "How does Anil's kindness transform Hari Singh?", "Anil treats Hari with trust and offers him both employment and education. Although Hari initially steals from him, he feels guilty because Anil has shown genuine kindness. Hari realises that education and trust may offer a better future than theft. He returns the money and begins to change his attitude. The story shows how compassion can encourage moral transformation.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "the-midnight-visitor",
    "The Midnight Visitor",
    "Robert Arthur creates a suspenseful story in which intelligence and calm thinking prove more powerful than physical strength.",
    [
      createNote("mv1", "Summary",
        "Ausable is a secret agent who does not match the usual image of a spy. Fowler, a writer, expects an exciting adventure but finds Ausable living in an ordinary hotel room. When they enter, they discover Max, an armed rival agent waiting for a secret report. Ausable remains calm and invents a story about a balcony outside the window. When someone knocks at the door, Max panics and attempts to escape through the supposed balcony. He falls because the balcony does not exist.",
        ["Ausable is an intelligent secret agent.", "Fowler expects an exciting spy adventure.", "Max enters Ausable's room.", "Ausable invents a balcony story.", "Max is defeated by his own panic."]),
      createNote("mv2", "Character Analysis",
        "Ausable is calm, clever and confident. Max is armed but becomes nervous when the situation changes. Fowler is curious and gradually learns that intelligence can be more impressive than physical appearance.",
        ["Ausable: resourceful and calm.", "Max: threatening but easily manipulated.", "Fowler: curious observer."]),
      createNote("mv3", "Suspense and Irony",
        "The story uses suspense, deception and situational irony. Ausable's invented balcony becomes the key to defeating Max. The story challenges stereotypes about what a secret agent should look like.",
        ["Intelligence over physical strength.", "Deception as a strategy.", "Suspense through a sudden visitor.", "Unexpected ending."])
    ],
    [
      createQuestion("mv-q1", "Why was Fowler disappointed at first?", "He expected an exciting and glamorous spy adventure but found Ausable's appearance and surroundings ordinary.", 2, "Short Answer"),
      createQuestion("mv-q2", "Who was Max?", "Max was a rival secret agent who entered Ausable's room to obtain an important report.", 1, "Short Answer"),
      createQuestion("mv-q3", "How did Ausable defeat Max?", "Ausable invented a story about a balcony outside the window. When a knock at the door frightened Max, he tried to escape through the supposed balcony.", 3, "Short Answer"),
      createQuestion("mv-q4", "Why is Ausable an unusual secret agent?", "He does not have the conventional appearance of a spy, but he possesses exceptional intelligence and the ability to remain calm under pressure.", 3, "Short Answer"),
      createQuestion("mv-q5", "How does the story show that intelligence is more powerful than physical strength?", "Max enters the room with a weapon and appears to have physical control of the situation. Ausable, however, remains calm and uses quick thinking. By inventing a believable story about a balcony, he makes Max panic and act without checking the facts. The story demonstrates that intelligence, confidence and presence of mind can overcome physical threats.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "a-question-of-trust",
    "A Question of Trust",
    "Victor Canning presents a humorous crime story in which a professional thief is deceived by another criminal.",
    [
      createNote("qt1", "Summary",
        "Horace Danby is a respectable-looking man who secretly commits one burglary each year to finance his hobby of collecting rare books. He carefully plans his crimes. During one burglary, he encounters a young woman who pretends to be the house owner. She convinces Horace to open the safe for her. Horace follows her instructions and leaves without realising that he has been tricked. Later, he is arrested because his fingerprints are found at the scene.",
        ["Horace is a book collector and thief.", "He commits one burglary annually.", "A woman deceives him.", "He opens the safe for her.", "His fingerprints lead to his arrest."]),
      createNote("qt2", "Character Analysis",
        "Horace is intelligent and careful but becomes overconfident. The young woman is clever and manipulative. She understands Horace's criminal habits and uses them against him.",
        ["Horace: careful but gullible in the situation.", "Woman: confident and deceptive.", "Both characters use dishonesty."]),
      createNote("qt3", "Irony and Message",
        "The story uses irony because a thief who believes he understands crime is himself cheated. It highlights the risks of dishonesty and the danger of trusting appearances.",
        ["A criminal becomes a victim.", "Appearances can deceive.", "Overconfidence leads to mistakes.", "Dishonesty has consequences."])
    ],
    [
      createQuestion("qt-q1", "What was Horace Danby's hobby?", "Horace Danby collected rare and expensive books.", 1, "Short Answer"),
      createQuestion("qt-q2", "Why did Horace commit burglaries?", "He committed burglaries to obtain money for his expensive book-collecting hobby.", 2, "Short Answer"),
      createQuestion("qt-q3", "How did the young woman deceive Horace?", "She pretended to be the owner of the house and persuaded him to open the safe for her.", 3, "Short Answer"),
      createQuestion("qt-q4", "Why was Horace arrested?", "He left his fingerprints at the scene while opening the safe, which allowed the police to identify him.", 2, "Short Answer"),
      createQuestion("qt-q5", "Explain the irony in 'A Question of Trust'.", "Horace considers himself an experienced and careful thief, but he is easily deceived by a woman who understands his criminal intentions. He opens the safe for her and leaves evidence behind. The irony is that a person who makes a living through dishonesty becomes the victim of another dishonest person. His overconfidence ultimately leads to his arrest.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "footprints-without-feet",
    "Footprints Without Feet",
    "H. G. Wells presents a science-fiction story about an invisible scientist whose misuse of scientific knowledge creates danger and disorder.",
    [
      createNote("ff1", "Summary",
        "Griffin is a scientist who discovers how to make the human body invisible. However, he uses his discovery irresponsibly and commits crimes. After becoming invisible, he faces difficulties obtaining clothing, food and shelter. He enters a shop and later causes trouble in a village. His strange footprints and actions confuse the people who encounter him.",
        ["Griffin discovers invisibility.", "He misuses scientific knowledge.", "He struggles to meet basic needs.", "His actions create fear and confusion.", "The story explores the responsibility of scientists."]),
      createNote("ff2", "Character Analysis",
        "Griffin is intelligent but selfish, impatient and irresponsible. His scientific ability does not make him morally wise. His behaviour shows how knowledge can become dangerous when separated from ethics.",
        ["Intelligent scientist.", "Lacks moral responsibility.", "Uses knowledge for selfish purposes.", "Creates problems through poor decisions."]),
      createNote("ff3", "Science and Ethics",
        "The story explores the difference between scientific discovery and responsible use. Scientific knowledge can benefit society, but misuse may harm individuals and communities.",
        ["Scientific discovery requires responsibility.", "Power without ethics is dangerous.", "Knowledge must be used constructively.", "Consequences matter."])
    ],
    [
      createQuestion("ff-q1", "Who was Griffin?", "Griffin was a scientist who discovered a method of making the human body invisible.", 1, "Short Answer"),
      createQuestion("ff-q2", "Why did Griffin become a problem for society?", "He used his discovery irresponsibly and committed crimes, creating fear and disorder.", 2, "Short Answer"),
      createQuestion("ff-q3", "What difficulties did Griffin face after becoming invisible?", "He struggled to obtain clothing, food and shelter because invisibility did not remove his physical needs.", 3, "Short Answer"),
      createQuestion("ff-q4", "What does the story suggest about scientific knowledge?", "It suggests that scientific knowledge must be used responsibly and guided by ethical values.", 3, "Short Answer"),
      createQuestion("ff-q5", "Why is Griffin an example of irresponsible scientific behaviour?", "Griffin possesses exceptional scientific knowledge but does not use it for the benefit of society. Instead, he commits crimes and harms others. His discovery gives him unusual power, yet he lacks the moral judgement required to use it responsibly. The story warns that scientific progress without ethical responsibility can create serious problems.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "the-making-of-a-scientist",
    "The Making of a Scientist",
    "Robert W. Peterson describes how Richard Ebright's curiosity, discipline and determination help him develop into a successful scientist.",
    [
      createNote("ms1", "Summary",
        "Richard Ebright is a curious child who collects butterflies and explores scientific questions. His mother encourages his interests and provides books and opportunities for learning. A science project introduces him to serious research. He gradually develops a scientific approach through observation, experimentation and hard work. His achievements show that scientific success requires curiosity, patience and determination.",
        ["Ebright begins with curiosity about butterflies.", "His mother supports his interests.", "Scientific projects develop his abilities.", "He learns through research and experiments.", "Hard work contributes to success."]),
      createNote("ms2", "Character Analysis",
        "Richard Ebright is curious, hardworking, disciplined and competitive. He does not limit himself to collecting specimens; he wants to understand scientific processes. His mother plays an important role by encouraging learning and exploration.",
        ["Curious and observant.", "Persistent and disciplined.", "Interested in research.", "Supported by his mother."]),
      createNote("ms3", "Qualities of a Scientist",
        "The chapter explains that scientific achievement depends on asking questions, testing ideas and learning from evidence. Curiosity must be supported by patience and systematic work.",
        ["Curiosity.", "Observation.", "Experimentation.", "Persistence.", "Evidence-based thinking."])
    ],
    [
      createQuestion("ms-q1", "What was Richard Ebright interested in as a child?", "He was interested in collecting butterflies and learning about the natural world.", 1, "Short Answer"),
      createQuestion("ms-q2", "How did Ebright's mother support him?", "She encouraged his curiosity, provided books and learning opportunities, and supported his interests.", 2, "Short Answer"),
      createQuestion("ms-q3", "Why was Ebright's scientific project important?", "It introduced him to research and helped him move beyond collecting specimens towards asking and investigating scientific questions.", 3, "Short Answer"),
      createQuestion("ms-q4", "Which qualities helped Ebright become a successful scientist?", "Curiosity, observation, hard work, discipline, patience and a willingness to experiment helped him succeed.", 3, "Short Answer"),
      createQuestion("ms-q5", "Explain how Richard Ebright's childhood shaped his scientific career.", "Ebright's curiosity about butterflies developed into a serious interest in scientific research. His mother encouraged him by providing books and opportunities to learn. Through projects and experiments, he developed observation, discipline and persistence. His achievements demonstrate that scientific success is built through curiosity, systematic investigation and continuous effort.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "the-necklace",
    "The Necklace",
    "Guy de Maupassant explores vanity, social ambition and the consequences of dishonesty through the story of Mathilde Loisel.",
    [
      createNote("ne1", "Summary",
        "Mathilde Loisel is unhappy with her modest lifestyle and dreams of wealth and luxury. When her husband receives an invitation to an important social event, she borrows a beautiful necklace from her wealthy friend Madame Forestier. After the event, the necklace is lost. Mathilde and her husband buy a replacement and spend years repaying the debt. Later, Mathilde discovers that the original necklace was imitation jewellery.",
        ["Mathilde longs for a luxurious lifestyle.", "She borrows a necklace.", "The necklace is lost.", "The couple spends years repaying debt.", "The original necklace was imitation jewellery."]),
      createNote("ne2", "Character Analysis",
        "Mathilde is dissatisfied, ambitious and concerned with social appearance. Her husband is supportive and sacrifices his comfort for her. Madame Forestier is unaware of the hardship caused by the lost necklace.",
        ["Mathilde: ambitious but dissatisfied.", "Mr Loisel: supportive and self-sacrificing.", "Madame Forestier: wealthy friend."]),
      createNote("ne3", "Themes and Irony",
        "The story explores appearance versus reality, vanity, social status, honesty and the consequences of choices. The final revelation creates situational irony because the couple suffers for years over an item that was not valuable.",
        ["Appearance can be misleading.", "Vanity can lead to poor decisions.", "Honesty can prevent greater problems.", "The ending is deeply ironic."])
    ],
    [
      createQuestion("ne-q1", "Why was Mathilde unhappy?", "She was unhappy because she dreamed of wealth and luxury but lived a modest life.", 2, "Short Answer"),
      createQuestion("ne-q2", "From whom did Mathilde borrow the necklace?", "She borrowed it from her wealthy friend Madame Forestier.", 1, "Short Answer"),
      createQuestion("ne-q3", "How did the Loisels replace the necklace?", "They purchased an expensive replacement and borrowed money, which they spent many years repaying.", 3, "Short Answer"),
      createQuestion("ne-q4", "Why is the ending ironic?", "The couple struggles for years to repay the cost of a replacement necklace, only to discover that the original necklace was imitation jewellery.", 3, "Short Answer"),
      createQuestion("ne-q5", "How does the story criticise vanity and social ambition?", "Mathilde's dissatisfaction with her modest life makes her value appearance and social status excessively. She borrows a necklace to appear wealthy at a social event. When it is lost, she and her husband face years of hardship because they do not immediately tell the truth. The final revelation shows the tragic consequences of vanity, dishonesty and judging value by appearance.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "bholi",
    "Bholi",
    "K. A. Abbas presents the transformation of a neglected girl into a confident young woman through education and self-respect.",
    [
      createNote("bh1", "Summary",
        "Bholi is a girl who is neglected by her family because of her appearance and speech difficulties. When a school opens in her village, she is sent there. Her teacher treats her with kindness and encourages her to speak and learn. Education gradually builds her confidence. Years later, Bholi refuses to marry Bishamber when he demands money from her family after seeing her appearance. She chooses self-respect and independence over an unjust marriage.",
        ["Bholi faces neglect and discrimination.", "School provides a new opportunity.", "Her teacher encourages her.", "Education builds confidence.", "She rejects a humiliating marriage proposal."]),
      createNote("bh2", "Character Development",
        "Bholi changes from a frightened and neglected child into a confident and independent young woman. Her teacher plays a crucial role by giving her emotional support and education. Her final decision shows her self-respect.",
        ["Initially shy and fearful.", "Gradually gains confidence.", "Learns to express herself.", "Makes an independent decision."]),
      createNote("bh3", "Themes",
        "The story explores education, gender equality, discrimination, self-respect and empowerment. It shows that education can help individuals recognise their rights and challenge unfair treatment.",
        ["Education empowers.", "Girls deserve equal opportunities.", "Self-respect is essential.", "Social discrimination must be challenged."])
    ],
    [
      createQuestion("bh-q1", "Why was Bholi neglected by her family?", "Her family treated her differently because of her appearance and speech difficulties.", 2, "Short Answer"),
      createQuestion("bh-q2", "How did Bholi's teacher help her?", "The teacher treated her kindly, encouraged her to speak and created a safe environment for learning.", 3, "Short Answer"),
      createQuestion("bh-q3", "Why did Bholi refuse to marry Bishamber?", "She refused because Bishamber demanded money and insulted her family after noticing her appearance.", 3, "Short Answer"),
      createQuestion("bh-q4", "How did education change Bholi?", "Education helped her overcome fear, develop confidence and understand her right to dignity and respect.", 3, "Short Answer"),
      createQuestion("bh-q5", "Explain how Bholi becomes a symbol of women's empowerment.", "Bholi begins as a neglected child who lacks confidence and is often underestimated. Her teacher provides encouragement and education, allowing her to develop her voice and independence. When Bishamber demands money and humiliates her family, Bholi refuses the marriage. Her decision demonstrates self-respect and courage. The story shows how education can empower girls to challenge discrimination and make independent choices.", 5, "Long Answer")
    ]
  ),

  createChapter(
    "the-book-that-saved-the-earth",
    "The Book That Saved the Earth",
    "Claire Boiko uses science fiction and comedy to show how a misunderstanding about books prevents a Martian invasion of Earth.",
    [
      createNote("be1", "Summary",
        "The play is set in the future and describes an attempted invasion of Earth by Martians. Think-Tank, the Martian leader, sends a group of explorers to investigate Earth. They discover a collection of books but misunderstand their purpose. Think-Tank interprets the nursery rhymes as evidence that Earthlings possess extraordinary power. Frightened by his own incorrect conclusions, he orders the Martians to retreat.",
        ["Think-Tank leads the Martian invasion plan.", "Martian explorers discover books.", "The books are misunderstood.", "Nursery rhymes create confusion.", "The invasion is cancelled."]),
      createNote("be2", "Characters",
        "Think-Tank is arrogant and believes himself to be highly intelligent, but he makes foolish assumptions. Noodle is more sensible and often guides the conversation. The Martian explorers follow orders without understanding the books properly.",
        ["Think-Tank: arrogant and overconfident.", "Noodle: sensible and thoughtful.", "Explorers: obedient but confused.", "Books become the source of misunderstanding."]),
      createNote("be3", "Satire and Message",
        "The play uses humour, exaggeration and dramatic irony to criticise arrogance and false confidence. It also celebrates books as sources of knowledge and imagination.",
        ["Arrogance can lead to mistakes.", "Knowledge requires correct interpretation.", "Books preserve ideas and culture.", "Humour exposes foolish authority."])
    ],
    [
      createQuestion("be-q1", "Who was Think-Tank?", "Think-Tank was the arrogant leader of the Martians who planned to invade Earth.", 1, "Short Answer"),
      createQuestion("be-q2", "What did the Martians discover on Earth?", "They discovered a collection of books and misunderstood their purpose.", 2, "Short Answer"),
      createQuestion("be-q3", "Why did Think-Tank cancel the invasion?", "He misinterpreted the nursery rhymes as evidence of Earth's extraordinary power and became frightened.", 3, "Short Answer"),
      createQuestion("be-q4", "How does Noodle differ from Think-Tank?", "Noodle is more sensible and thoughtful, while Think-Tank is arrogant and overconfident.", 2, "Short Answer"),
      createQuestion("be-q5", "How does the play show the importance of books and knowledge?", "The Martians misunderstand the books because they lack the knowledge and context needed to interpret them correctly. Their confusion leads Think-Tank to make foolish conclusions and abandon the invasion. The play uses humour to show that knowledge must be understood thoughtfully. It also celebrates books as valuable sources of ideas, culture and imagination.", 5, "Long Answer")
    ]
  )
];

export default englishChapters;
