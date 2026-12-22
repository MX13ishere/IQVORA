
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
): ChapterContent => ({
  id,
  title,
  introduction,
  notes,
  questions,
});

export const socialScienceChapters: ChapterContent[] = [

  // HISTORY

  chapter(
    "nationalism-europe",
    "The Rise of Nationalism in Europe",
    "Explore how nationalism developed in Europe through revolutions, liberalism, unification movements and the decline of multinational empires.",
    [
      note("ne-1", "French Revolution and Nationalism",
        "The French Revolution of 1789 introduced the idea that sovereignty belonged to the people rather than a monarch. Revolutionary leaders promoted a common national identity through the tricolour flag, national hymns, uniform laws and a centralised administration. French became a common national language in place of regional dialects in official communication.",
        ["National sovereignty replaced absolute monarchy as an ideal.", "The tricolour became a symbol of the nation.", "Citizenship and equal rights became important ideals."]
      ),
      note("ne-2", "Liberalism and Conservatism",
        "In nineteenth-century Europe, liberalism stood for individual freedom, equality before the law and representative government. Economically, it supported freedom of markets and the removal of trade barriers. Conservatism supported traditional institutions such as monarchy, the Church and established social hierarchies, although some conservatives accepted gradual modernisation.",
        ["Liberalism emphasised freedom and constitutional government.", "The Zollverein was a customs union initiated by Prussia in 1834.", "Conservatism defended traditional institutions."]
      ),
      note("ne-3", "Unification of Germany and Italy",
        "Germany was unified under Prussian leadership through the efforts of Otto von Bismarck, using diplomacy and wars. The German Empire was proclaimed in 1871 at Versailles. Italian unification involved leaders such as Giuseppe Mazzini, Count Cavour and Giuseppe Garibaldi. Victor Emmanuel II became king of unified Italy.",
        ["Bismarck led German unification.", "Cavour played a major diplomatic role in Italian unification.", "Garibaldi led volunteers known as the Red Shirts.", "Germany was unified in 1871."]
      ),
      note("ne-4", "The Balkans and Nationalist Tensions",
        "The Balkan region contained several ethnic groups and was formerly part of the Ottoman Empire. As nationalist movements developed, different groups sought independence and territory. Rivalries among European powers made the region politically unstable and contributed to tensions before the First World War.",
        ["The Balkans contained diverse ethnic communities.", "Nationalist rivalry increased political tension.", "European power competition intensified the crisis."]
      )
    ],
    [
      question("ne-q1", "Explain any three measures introduced by French revolutionaries to create a sense of collective identity.",
        "They introduced the tricolour flag, promoted the idea of a united national community, established a centralised administrative system with uniform laws, and encouraged the use of French as a common national language.",
        3, "Short Answer"),
      question("ne-q2", "Explain the process of German unification.",
        "Prussia took leadership of the German unification movement under Otto von Bismarck. Bismarck used the Prussian army and bureaucracy and fought wars against Denmark, Austria and France. In January 1871, the Prussian king William I was proclaimed German Emperor at Versailles.",
        5, "Long Answer")
    ]
  ),

  chapter(
    "nationalism-india",
    "Nationalism in India",
    "Study the growth of Indian nationalism, the Gandhian movements and the participation of different social groups in the freedom struggle.",
    [
      note("ni-1", "First World War and Khilafat",
        "The First World War increased economic hardship in India through higher taxes, rising prices and forced recruitment. Mahatma Gandhi returned to India in 1915 and experimented with satyagraha. The Rowlatt Act of 1919 allowed detention without trial. The Jallianwala Bagh massacre intensified public anger. Gandhi later supported the Khilafat issue to build Hindu-Muslim unity.",
        ["Rowlatt Act was passed in 1919.", "Jallianwala Bagh massacre took place on 13 April 1919.", "Khilafat leaders included Muhammad Ali and Shaukat Ali."]
      ),
      note("ni-2", "Non-Cooperation Movement",
        "Gandhi launched the Non-Cooperation Movement in 1920. It encouraged Indians to surrender titles, boycott government schools, courts, foreign goods and legislative councils. Students, teachers, lawyers, peasants and workers participated in different regions. Gandhi withdrew the movement in February 1922 after the Chauri Chaura incident.",
        ["Movement began in 1920.", "Boycott and swadeshi were important methods.", "Withdrawn after the Chauri Chaura incident in 1922."]
      ),
      note("ni-3", "Civil Disobedience Movement",
        "The Civil Disobedience Movement began with the Dandi March in March 1930. Gandhi marched from Sabarmati Ashram to Dandi and broke the salt law. People refused to pay certain taxes, violated colonial laws and boycotted foreign goods. The movement involved different social groups, although their aims and expectations varied.",
        ["Dandi March began on 12 March 1930.", "Salt became a symbol of resistance.", "Gandhi-Irwin Pact was signed in March 1931."]
      ),
      note("ni-4", "Different Groups and Collective Belonging",
        "Rich peasants, poor peasants, business groups, industrial workers and women participated in the national movement in different ways. Their experiences and demands were not identical. Nationalist symbols, folklore, songs, images of Bharat Mata and reinterpretations of history helped create a shared sense of belonging.",
        ["Different groups had different expectations.", "Bharat Mata became a symbol of the nation.", "National unity developed through shared experiences and symbols."]
      )
    ],
    [
      question("ni-q1", "Why did Gandhi withdraw the Non-Cooperation Movement?",
        "Gandhi withdrew the movement after the Chauri Chaura incident in February 1922, where a violent clash resulted in the burning of a police station. He believed that people were not yet ready for a completely non-violent mass struggle.",
        2, "Short Answer"),
      question("ni-q2", "Explain the significance of the Civil Disobedience Movement.",
        "It began with the Dandi March and challenged colonial authority by breaking the salt law. People refused taxes, boycotted foreign goods and violated colonial regulations. It brought different social groups into the freedom struggle and made British rule face widespread resistance.",
        5, "Long Answer")
    ]
  ),

  chapter(
    "global-world",
    "The Making of a Global World",
    "Understand the historical development of global connections through trade, migration, technology and economic change.",
    [
      note("gw-1", "Pre-Modern Global Connections",
        "Trade, travel and cultural exchange connected distant regions long before modern globalisation. The Silk Routes linked Asia, Europe and North Africa and carried goods, ideas, religions and knowledge. Food crops also travelled across continents through trade and migration.",
        ["Silk Routes connected several regions.", "Trade spread religions and cultural ideas.", "Food items travelled between continents."]
      ),
      note("gw-2", "Colonialism and the Nineteenth-Century World",
        "In the nineteenth century, industrialisation increased demand for raw materials and markets. European powers expanded colonial control. Indentured labourers were transported to plantations and mines in different colonies. New technologies such as railways, steamships and refrigerated ships changed trade and transport.",
        ["Industrialisation increased global trade.", "Indentured labour involved contractual migration.", "Transport technology reduced travel time."]
      ),
      note("gw-3", "The Great Depression",
        "The Great Depression began around 1929 and affected economies worldwide. Agricultural prices fell, industrial production declined and unemployment increased. Countries reduced imports and international trade contracted. Indian farmers also suffered because agricultural prices declined while many debts remained.",
        ["The Depression began in 1929.", "World trade and production declined.", "Farmers faced falling incomes and debt."]
      ),
      note("gw-4", "Post-War Economic Reconstruction",
        "After the Second World War, the Bretton Woods Conference established the International Monetary Fund and the World Bank to support economic stability and reconstruction. The post-war system later changed with the growth of multinational companies and new patterns of global trade.",
        ["Bretton Woods Conference took place in 1944.", "IMF supported monetary stability.", "World Bank initially supported reconstruction and development."]
      )
    ],
    [
      question("gw-q1", "How did the Silk Routes connect the world?",
        "The Silk Routes connected Asia, Europe and North Africa through trade. They carried silk, spices and other goods, while also spreading religions, technologies, cultural practices and ideas.",
        3, "Short Answer"),
      question("gw-q2", "Explain the effects of the Great Depression on India.",
        "Agricultural prices declined sharply, reducing the income of farmers. Peasants found it difficult to repay debts and land revenue demands remained burdensome. Export and import trade contracted, while many rural households faced economic hardship.",
        3, "Short Answer")
    ]
  ),

  chapter(
    "industrialisation",
    "The Age of Industrialisation",
    "Examine industrial growth, factory production, labour conditions and the development of industries in colonial India.",
    [
      note("ind-1", "Before the Industrial Revolution",
        "Before factories became widespread, merchants supplied raw materials to rural households and collected finished goods. This system was known as proto-industrialisation. It allowed merchants to expand production without owning large factories.",
        ["Proto-industrialisation preceded factory production.", "Rural households produced goods for merchants.", "Production was often organised through putting-out systems."]
      ),
      note("ind-2", "The Industrial Revolution",
        "The Industrial Revolution transformed production through machines, factories and new sources of power. Cotton textiles became one of the earliest major industrial sectors in Britain. Industrial growth changed work patterns, transport and urban life, but workers often experienced long hours and poor conditions.",
        ["Factories concentrated production.", "Machines increased productive capacity.", "Industrial workers faced difficult working conditions."]
      ),
      note("ind-3", "Industrialisation in India",
        "Indian textile production had a strong tradition before British industrial expansion. British machine-made goods created competition for Indian producers. Later, Indian entrepreneurs established factories, particularly in cotton textiles and jute. Industrial workers came from rural areas and often maintained links with their villages.",
        ["Bombay developed as a cotton textile centre.", "Bengal became important for jute production.", "Industrial workers often migrated from villages."]
      ),
      note("ind-4", "Advertising and Markets",
        "Manufacturers used labels, calendars, posters and advertisements to attract buyers. Images of gods, historical figures and national symbols were used to make products appear familiar and trustworthy. Advertising became an important tool for creating markets.",
        ["Labels helped identify products.", "Advertisements created consumer demand.", "Cultural symbols were used in marketing."]
      )
    ],
    [
      question("ind-q1", "What was proto-industrialisation?",
        "Proto-industrialisation was a system of production before the establishment of modern factories. Merchants supplied raw materials to rural households, which produced goods for wider markets.",
        2, "Short Answer"),
      question("ind-q2", "Explain the impact of industrialisation on Indian weavers.",
        "Indian weavers faced competition from cheaper machine-made imports. Their export markets declined and supplies of raw materials became difficult or expensive. Many weavers experienced reduced incomes and some shifted to other occupations.",
        3, "Short Answer")
    ]
  ),

  chapter(
    "print-culture",
    "Print Culture and the Modern World",
    "Explore the development of printing, the spread of ideas and the role of print in social and political change.",
    [
      note("pc-1", "Early Printing and Gutenberg",
        "Printing technology developed in East Asia, where woodblock printing was used for books and other materials. In Europe, Johannes Gutenberg developed a movable-type printing press in the fifteenth century. His press made book production faster and contributed to the spread of printed material.",
        ["Printing existed in China before Gutenberg.", "Gutenberg developed movable metal type in Europe.", "Printed books became more accessible."]
      ),
      note("pc-2", "Print Revolution and Reading Public",
        "The print revolution increased the availability of books and encouraged wider reading. Religious debates, scientific ideas and political arguments circulated more quickly. Newspapers, pamphlets and cheap printed material helped create a larger reading public.",
        ["Books became cheaper and more widely available.", "Print encouraged debate and discussion.", "Newspapers spread information."]
      ),
      note("pc-3", "Print in India",
        "Printing presses arrived in India through European missionaries. Newspapers and journals later developed in several Indian languages. Reformers used print to discuss social issues, education and religious practices. Colonial authorities sometimes restricted publications they considered politically threatening.",
        ["Print spread in Indian languages.", "Reformers used newspapers and books.", "Colonial censorship affected publications."]
      ),
      note("pc-4", "Print and Social Reform",
        "Print helped people discuss caste discrimination, women's education, religious reform and social customs. Women increasingly became readers and writers. Print also supported nationalist ideas by spreading political news and criticism of colonial rule.",
        ["Print supported social reform debates.", "Women's writing and education expanded.", "Nationalist publications challenged colonial policies."]
      )
    ],
    [
      question("pc-q1", "Who developed the first major movable-type printing press in Europe?",
        "Johannes Gutenberg developed a movable-type printing press in Europe in the fifteenth century.",
        1, "MCQ"),
      question("pc-q2", "Explain how print culture helped the growth of nationalism in India.",
        "Newspapers and journals spread information about colonial policies and nationalist activities. They encouraged debate, created political awareness and connected people across regions. Printed literature and nationalist writings helped develop a shared sense of identity.",
        3, "Short Answer")
    ]
  ),

  // GEOGRAPHY

  chapter(
    "resources-development",
    "Resources and Development",
    "Understand resource classification, sustainable development, land use and soil conservation.",
    [
      note("rd-1", "Classification of Resources",
        "Resources can be classified as biotic or abiotic, renewable or non-renewable, and individual, community, national or international. Resources are useful materials and services available in the environment that satisfy human needs when technology and knowledge make their use possible.",
        ["Biotic resources come from living organisms.", "Abiotic resources are non-living.", "Renewable resources can be replenished.", "Non-renewable resources form over very long periods."]
      ),
      note("rd-2", "Resource Planning",
        "Resource planning is necessary because resources are unevenly distributed and may be overused. It involves identifying and surveying resources, developing suitable planning structures and matching resource development with national goals. Sustainable development aims to meet present needs without compromising future generations.",
        ["Resources are unevenly distributed.", "Planning helps prevent wastage.", "Sustainable development protects future needs."]
      ),
      note("rd-3", "Land Resources and Soil",
        "Land is used for forests, agriculture, settlements, transport and other purposes. Soil forms through weathering of rocks and the interaction of climate, organisms, relief and time. Major Indian soils include alluvial, black, red and yellow, laterite, arid and forest soils.",
        ["Alluvial soil is widespread in northern plains.", "Black soil is suitable for cotton.", "Laterite soil develops under high rainfall and temperature.", "Soil erosion reduces fertility."]
      ),
      note("rd-4", "Soil Conservation",
        "Soil erosion can be controlled through contour ploughing, terrace farming, strip cropping, shelter belts and afforestation. Conservation methods reduce the removal of fertile topsoil by wind and water.",
        ["Contour ploughing follows contour lines.", "Terrace farming slows water runoff on slopes.", "Shelter belts reduce wind erosion."]
      )
    ],
    [
      question("rd-q1", "Why is resource planning important in India?",
        "Resources are unevenly distributed across India. Resource planning helps identify and use resources efficiently, reduce regional inequalities, prevent overexploitation and support sustainable development.",
        3, "Short Answer"),
      question("rd-q2", "Explain any three methods of soil conservation.",
        "Contour ploughing reduces water flow on slopes. Terrace farming creates steps on hillsides to slow erosion. Shelter belts of trees reduce wind speed and prevent wind erosion. Afforestation also helps bind soil.",
        3, "Short Answer")
    ]
  ),

  chapter(
    "forest-wildlife",
    "Forest and Wildlife Resources",
    "Study biodiversity, causes of depletion and the conservation of forests and wildlife in India.",
    [
      note("fw-1", "Biodiversity and Its Importance",
        "Biodiversity refers to the variety of living organisms in an area, including plants, animals and microorganisms. Forests and wildlife maintain ecological balance, support food chains, regulate climate and provide resources and livelihoods.",
        ["Biodiversity includes genetic, species and ecosystem diversity.", "Forests protect soil and water systems.", "Wildlife plays an important ecological role."]
      ),
      note("fw-2", "Causes of Depletion",
        "Forest and wildlife resources have been affected by agricultural expansion, mining, industrial development, large development projects, hunting, pollution and overexploitation. Habitat destruction is a major cause of biodiversity loss.",
        ["Habitat destruction threatens species.", "Poaching and hunting reduce wildlife populations.", "Development projects can fragment forests."]
      ),
      note("fw-3", "Conservation Measures",
        "Conservation involves protecting habitats, restoring forests, controlling hunting and involving communities. India has established national parks, wildlife sanctuaries and biosphere reserves. Community participation is important for long-term protection.",
        ["National parks protect ecosystems.", "Wildlife sanctuaries provide protected habitats.", "Community conservation supports local stewardship."]
      ),
      note("fw-4", "Community Participation",
        "Local communities have contributed to conservation through movements and traditional practices. The Chipko Movement opposed tree cutting, while joint forest management encourages cooperation between forest departments and local communities.",
        ["Chipko Movement became a symbol of forest protection.", "Joint Forest Management involves local communities.", "Traditional knowledge can support conservation."]
      )
    ],
    [
      question("fw-q1", "Mention three major causes of depletion of forests and wildlife.",
        "Agricultural expansion, mining and industrial development, and hunting or poaching are major causes. Habitat destruction and pollution also contribute to biodiversity loss.",
        3, "Short Answer"),
      question("fw-q2", "How can local communities contribute to forest conservation?",
        "Communities can protect forests from illegal cutting and hunting, participate in joint forest management, restore degraded areas and use forest resources sustainably. Community-led movements have also raised awareness about conservation.",
        3, "Short Answer")
    ]
  ),

  chapter(
    "water-resources",
    "Water Resources",
    "Understand water scarcity, multipurpose river projects, rainwater harvesting and sustainable water management.",
    [
      note("wr-1", "Water Scarcity",
        "Water scarcity occurs when available water is insufficient to meet demand. It may result from population growth, intensive irrigation, industrialisation, urbanisation, pollution and unequal distribution. Even areas receiving substantial rainfall can experience scarcity due to poor management.",
        ["Demand for water is increasing.", "Pollution reduces usable freshwater.", "Unequal access contributes to scarcity."]
      ),
      note("wr-2", "Multipurpose River Projects",
        "Dams and multipurpose river projects are designed to provide irrigation, hydroelectricity, flood control, drinking water and other benefits. However, they can also cause displacement, ecological changes, sedimentation and conflicts over water distribution.",
        ["Dams support irrigation and electricity generation.", "Large projects can displace communities.", "River projects may affect aquatic ecosystems."]
      ),
      note("wr-3", "Rainwater Harvesting",
        "Rainwater harvesting collects and stores rainwater for later use or groundwater recharge. Traditional systems include tankas in Rajasthan, rooftop collection and local storage structures. Modern systems can reduce dependence on distant water supplies.",
        ["Rooftop harvesting collects rainwater from roofs.", "Tankas store water in underground tanks.", "Recharge structures help replenish groundwater."]
      )
    ],
    [
      question("wr-q1", "Why is water scarcity increasing in many parts of India?",
        "Population growth, intensive irrigation, industrialisation and urbanisation increase water demand. Water pollution and overuse of groundwater further reduce available freshwater.",
        3, "Short Answer"),
      question("wr-q2", "Explain three advantages of rainwater harvesting.",
        "It stores water for future use, helps recharge groundwater and reduces dependence on external water supplies. It can also reduce surface runoff and local flooding.",
        3, "Short Answer")
    ]
  ),

  chapter(
    "agriculture",
    "Agriculture",
    "Learn about farming systems, cropping seasons, major crops and agricultural reforms in India.",
    [
      note("ag-1", "Types of Farming",
        "Primitive subsistence farming uses traditional tools and family labour on small plots. Intensive subsistence farming uses high labour inputs on small holdings. Commercial farming produces crops for markets and may use modern technology, irrigation and inputs.",
        ["Primitive subsistence farming often depends on rainfall.", "Intensive farming uses high labour input.", "Commercial farming is market-oriented."]
      ),
      note("ag-2", "Cropping Seasons",
        "India has three major cropping seasons. Kharif crops are sown with the monsoon and harvested in autumn. Rabi crops are sown in winter and harvested in spring. Zaid is a short summer season between rabi and kharif.",
        ["Kharif: rice, maize, cotton and millets.", "Rabi: wheat, gram, mustard and peas.", "Zaid: watermelon, cucumber and vegetables."]
      ),
      note("ag-3", "Major Crops",
        "Rice is a major kharif crop requiring high temperature and substantial water. Wheat is a rabi crop requiring a cool growing season. Millets are nutritious and can grow in relatively dry conditions. Sugarcane requires a long warm growing period. Tea and coffee are important plantation crops.",
        ["Rice needs warm and wet conditions.", "Wheat grows in cool weather.", "Millets tolerate comparatively dry conditions.", "Tea and coffee are plantation crops."]
      ),
      note("ag-4", "Technological and Institutional Reforms",
        "Agricultural reforms include irrigation development, improved seeds, fertilisers, mechanisation, crop insurance, credit facilities and minimum support prices. Sustainable agriculture also requires soil conservation, efficient water use and balanced fertiliser application.",
        ["Green Revolution increased foodgrain production.", "Institutional credit supports farmers.", "Crop insurance reduces production risk.", "Sustainable farming protects soil and water."]
      )
    ],
    [
      question("ag-q1", "Differentiate between kharif and rabi crops.",
        "Kharif crops are sown with the onset of the monsoon and harvested in autumn; examples include rice and maize. Rabi crops are sown in winter and harvested in spring; examples include wheat and gram.",
        3, "Short Answer"),
      question("ag-q2", "Explain any three technological or institutional reforms introduced to improve Indian agriculture.",
        "Improved seeds and irrigation increase productivity. Institutional credit helps farmers purchase inputs without relying on expensive informal loans. Crop insurance protects farmers against certain losses. Minimum support prices can provide price support for selected crops.",
        5, "Long Answer")
    ]
  ),

  chapter(
    "minerals-energy",
    "Minerals and Energy Resources",
    "Study the distribution, extraction, uses and conservation of minerals and energy resources.",
    [
      note("me-1", "Minerals and Their Occurrence",
        "Minerals are naturally occurring substances with a definite chemical composition and physical properties. They occur in igneous and metamorphic rocks, sedimentary layers, and in alluvial deposits. Their distribution is uneven and extraction depends on geological conditions.",
        ["Minerals are non-renewable on human timescales.", "Minerals occur in different geological formations.", "Mining can affect the environment."]
      ),
      note("me-2", "Types of Minerals",
        "Metallic minerals include ferrous minerals such as iron ore and manganese, and non-ferrous minerals such as copper and bauxite. Non-metallic minerals include mica and limestone. Minerals are essential for industries, construction and technology.",
        ["Iron ore is a major industrial mineral.", "Bauxite is the main ore of aluminium.", "Mica is used in electrical and electronic industries."]
      ),
      note("me-3", "Conventional Energy Resources",
        "Coal, petroleum, natural gas and electricity from conventional sources are important for transport, industries and households. Coal is classified into varieties such as anthracite, bituminous, lignite and peat. Petroleum is refined into several useful products.",
        ["Coal is a major source of commercial energy.", "Petroleum supports transport and industry.", "Natural gas is used as fuel and industrial feedstock."]
      ),
      note("me-4", "Non-Conventional Energy and Conservation",
        "Solar, wind, tidal, geothermal and biogas energy are alternative sources. They can reduce dependence on fossil fuels. Energy conservation includes efficient appliances, public transport, renewable energy use and reducing wastage.",
        ["Solar energy uses sunlight.", "Wind energy uses moving air.", "Biogas can be produced from organic waste.", "Conservation reduces pressure on limited resources."]
      )
    ],
    [
      question("me-q1", "Differentiate between conventional and non-conventional sources of energy.",
        "Conventional sources include coal, petroleum and natural gas, which have been widely used for a long time. Non-conventional sources include solar, wind, tidal and geothermal energy, which provide alternatives and can reduce dependence on fossil fuels.",
        3, "Short Answer"),
      question("me-q2", "Why is conservation of minerals necessary?",
        "Minerals are finite and take very long periods to form. Their extraction can damage the environment. Recycling, efficient use, improved technology and use of substitutes help conserve mineral resources for future generations.",
        3, "Short Answer")
    ]
  ),

  chapter(
    "manufacturing-industries",
    "Manufacturing Industries",
    "Understand the importance, location, classification and environmental impacts of manufacturing industries.",
    [
      note("mi-1", "Importance of Manufacturing",
        "Manufacturing converts raw materials into more valuable finished goods. It creates employment, supports agriculture, increases national income, promotes trade and helps reduce dependence on primary activities.",
        ["Manufacturing adds value to raw materials.", "It creates jobs and supports economic growth.", "It strengthens links between agriculture and industry."]
      ),
      note("mi-2", "Classification of Industries",
        "Industries can be classified by raw materials, role, ownership and weight. Agro-based industries use agricultural inputs, while mineral-based industries use minerals. Basic industries supply inputs to other industries. Public, private, joint and cooperative sectors represent different ownership structures.",
        ["Agro-based: cotton textiles and sugar.", "Mineral-based: iron and steel.", "Basic industries support other industries.", "Ownership may be public, private, joint or cooperative."]
      ),
      note("mi-3", "Industrial Location",
        "Industrial locations depend on raw materials, labour, capital, power, transport, markets and government policies. Industries may cluster because they benefit from shared services, suppliers and infrastructure. The availability of several factors together often determines location.",
        ["Raw material availability influences location.", "Transport connects factories to markets.", "Labour, power and capital are important."]
      ),
      note("mi-4", "Industrial Pollution and Control",
        "Industries may cause air, water, land and noise pollution. Pollution can be reduced through cleaner fuels, treatment of industrial wastewater, recycling, efficient machinery, proper waste disposal and green belts.",
        ["Treat wastewater before discharge.", "Use cleaner production methods.", "Reduce, reuse and recycle industrial waste.", "Control noise through equipment maintenance."]
      )
    ],
    [
      question("mi-q1", "Why is manufacturing important for economic development?",
        "Manufacturing creates employment, adds value to raw materials, supports agriculture, increases national income and promotes exports. It also encourages technological development and reduces excessive dependence on primary activities.",
        3, "Short Answer"),
      question("mi-q2", "Explain three measures to control industrial pollution.",
        "Industries should treat wastewater before releasing it, use cleaner fuels and energy-efficient machinery, and recycle or safely dispose of solid waste. Green belts and noise-control equipment can further reduce environmental impacts.",
        3, "Short Answer")
    ]
  ),

  chapter(
    "lifelines-economy",
    "Lifelines of National Economy",
    "Study transport, communication and international trade as important networks connecting the Indian economy.",
    [
      note("life-1", "Roadways and Railways",
        "Roadways provide door-to-door services and connect villages with towns and cities. Railways are suitable for carrying large numbers of passengers and heavy goods over long distances. Both are essential for trade, mobility and national integration.",
        ["Roadways provide flexible transport.", "Railways carry bulk goods and passengers.", "Transport connects production centres with markets."]
      ),
      note("life-2", "Waterways, Airways and Pipelines",
        "Waterways are economical for carrying bulky goods over suitable routes. Airways are useful for fast transport, remote regions and emergencies. Pipelines transport petroleum, natural gas and certain other materials over long distances.",
        ["Water transport is cost-effective for bulky cargo.", "Air transport is fast.", "Pipelines support continuous movement of materials."]
      ),
      note("life-3", "Communication and Trade",
        "Communication networks allow information to move quickly through postal services, telecommunications, radio, television and the internet. International trade involves exchanging goods and services between countries. Tourism also generates income and supports employment.",
        ["Communication supports economic coordination.", "International trade connects national markets.", "Tourism creates jobs and earns foreign exchange."]
      )
    ],
    [
      question("life-q1", "Why are roadways important in India?",
        "Roadways provide flexible door-to-door transport, connect rural and remote areas, support short-distance travel and link villages, towns, markets, railway stations and ports.",
        3, "Short Answer"),
      question("life-q2", "Explain the importance of international trade.",
        "International trade allows countries to exchange goods and services, access markets, earn foreign exchange and obtain products unavailable domestically. It strengthens economic connections and can support growth.",
        3, "Short Answer")
    ]
  ),

  // POLITICAL SCIENCE

  chapter(
    "power-sharing",
    "Power Sharing",
    "Understand why power sharing is essential in democracy and compare different forms of power sharing.",
    [
      note("ps-1", "Why Power Sharing Matters",
        "Power sharing means distributing political power among different organs, levels and groups in society. It reduces the possibility of conflict, prevents concentration of power and supports political stability. It is also a basic principle of democratic government because people should have a role in decision-making.",
        ["Reduces social conflict.", "Prevents concentration of authority.", "Strengthens democratic participation."]
      ),
      note("ps-2", "Belgium and Sri Lanka",
        "Belgium adopted accommodation between Dutch-speaking, French-speaking and German-speaking communities through constitutional arrangements and power sharing. Sri Lanka followed majoritarian policies that favoured the Sinhala-speaking majority, contributing to alienation among Tamil communities and conflict.",
        ["Belgium adopted a power-sharing approach.", "Sri Lanka followed majoritarian policies.", "Accommodation can reduce social tension."]
      ),
      note("ps-3", "Forms of Power Sharing",
        "Power may be shared horizontally among the legislature, executive and judiciary; vertically among central, state and local governments; among social groups; and among political parties, pressure groups and movements. Each form distributes influence and limits arbitrary rule.",
        ["Horizontal: among organs of government.", "Vertical: among levels of government.", "Social groups may receive representation.", "Political parties and pressure groups influence decisions."]
      )
    ],
    [
      question("ps-q1", "Why is power sharing desirable in a democracy?",
        "Power sharing reduces the possibility of conflict between social groups, prevents concentration of power and ensures that different groups have a voice in government. It also improves political stability and democratic legitimacy.",
        3, "Short Answer"),
      question("ps-q2", "Describe the four major forms of power sharing.",
        "Power is shared horizontally among the legislature, executive and judiciary; vertically among different levels of government; among social groups; and among political parties, pressure groups and movements.",
        5, "Long Answer")
    ]
  ),

  chapter(
    "federalism",
    "Federalism",
    "Learn the features of federal government, division of powers and the working of Indian federalism.",
    [
      note("fed-1", "Meaning and Features",
        "Federalism is a system in which power is divided between a central authority and constituent units such as states. Both levels have constitutionally defined areas of authority. A federal system has at least two levels of government, a written constitution and an independent judiciary to interpret constitutional powers.",
        ["Two or more levels of government.", "Constitutional division of powers.", "Independent judiciary.", "Constitutional supremacy."]
      ),
      note("fed-2", "Division of Powers in India",
        "The Indian Constitution divides legislative subjects into the Union List, State List and Concurrent List. The Union List includes subjects such as defence and foreign affairs. The State List includes police and agriculture. Both levels can legislate on Concurrent List subjects, subject to constitutional rules.",
        ["Union List: national-level subjects.", "State List: state-level subjects.", "Concurrent List: shared legislative subjects.", "Residuary subjects belong to the Union."]
      ),
      note("fed-3", "Decentralisation",
        "Decentralisation transfers powers and responsibilities to local governments. The 1992 constitutional amendments strengthened rural and urban local self-government. Panchayats operate in rural areas and municipalities in urban areas. Local participation helps address local needs.",
        ["Panchayats serve rural areas.", "Municipalities serve urban areas.", "Regular local elections support participation.", "Reservation provisions support representation."]
      )
    ],
    [
      question("fed-q1", "What are the key features of federalism?",
        "Federalism has multiple levels of government, a constitutional division of powers, a written constitution, constitutional supremacy and an independent judiciary to resolve disputes between levels.",
        3, "Short Answer"),
      question("fed-q2", "Explain the three lists used to divide powers in India.",
        "The Union List contains subjects of national importance such as defence. The State List includes subjects such as police and agriculture. The Concurrent List includes subjects on which both Parliament and state legislatures can make laws, subject to constitutional provisions.",
        5, "Long Answer")
    ]
  ),

  chapter(
    "gender-religion-caste",
    "Gender, Religion and Caste",
    "Explore how social differences influence politics and how democratic institutions address inequality.",
    [
      note("grc-1", "Gender and Politics",
        "Gender division is a form of social division often based on unequal expectations and responsibilities. Women have historically faced unequal access to education, employment and political representation. Feminist movements demand equal rights and opportunities.",
        ["Gender inequality can restrict opportunities.", "Women perform paid and unpaid work.", "Political representation is important for equality."]
      ),
      note("grc-2", "Religion and Politics",
        "Religion can influence public life, but a democratic state should not discriminate on religious grounds. Communalism occurs when religion is used to create political divisions or claim that one religious community's interests are opposed to another's. Secularism requires equal treatment of religions by the state.",
        ["Communalism can create social conflict.", "Secularism supports equal citizenship.", "Religion should not be used to deny equal rights."]
      ),
      note("grc-3", "Caste and Politics",
        "Caste has historically influenced occupation, social status and access to opportunities. The Constitution prohibits caste discrimination and supports equality. Caste can influence elections and political representation, but political competition can also encourage communities to negotiate and build broader alliances.",
        ["Caste discrimination is constitutionally prohibited.", "Social inequality can influence political participation.", "Democracy provides opportunities to challenge discrimination."]
      )
    ],
    [
      question("grc-q1", "What is communalism?",
        "Communalism is the use of religious identity to create political divisions, claim superiority or suggest that the interests of one religious community are opposed to those of another.",
        2, "Short Answer"),
      question("grc-q2", "Explain how gender inequality appears in society.",
        "Gender inequality can be seen in unequal access to education, differences in employment opportunities, unequal wages, limited political representation and the unequal sharing of household responsibilities.",
        3, "Short Answer")
    ]
  ),

  chapter(
    "political-parties",
    "Political Parties",
    "Understand the role, functions, challenges and reforms of political parties in a democratic system.",
    [
      note("pp-1", "Meaning and Functions",
        "A political party is a group of people who come together to contest elections and hold political power. Parties nominate candidates, present policies, form governments, make laws, act as opposition and shape public opinion.",
        ["Parties contest elections.", "They form and run governments.", "Opposition parties question government decisions.", "Parties connect citizens with government."]
      ),
      note("pp-2", "Party Systems",
        "Political systems may have one-party, two-party or multi-party arrangements. India follows a multi-party system because of its social and regional diversity. Coalition governments may form when several parties work together to achieve a legislative majority.",
        ["One-party system: one party dominates legally.", "Two-party system: two major parties compete.", "Multi-party system: several parties compete.", "Coalitions involve cooperation between parties."]
      ),
      note("pp-3", "Challenges and Reforms",
        "Political parties face challenges such as lack of internal democracy, dynastic succession, money and muscle power, and limited meaningful choices for voters. Reforms include greater transparency, internal elections, disclosure of candidate information and active public participation.",
        ["Internal democracy is important.", "Dynastic succession can limit opportunities.", "Money and muscle power can affect elections.", "Transparency strengthens accountability."]
      )
    ],
    [
      question("pp-q1", "Explain any three functions of political parties.",
        "Political parties contest elections, present policies and programmes, form governments, make laws, act as opposition and shape public opinion. They also connect citizens with government institutions.",
        3, "Short Answer"),
      question("pp-q2", "Describe the major challenges faced by political parties.",
        "Major challenges include lack of internal democracy, dynastic succession, the influence of money and muscle power, and limited meaningful choices for voters. These problems can reduce accountability and public trust.",
        5, "Long Answer")
    ]
  ),

  chapter(
    "outcomes-democracy",
    "Outcomes of Democracy",
    "Evaluate democracy through accountability, responsiveness, economic development, equality and dignity.",
    [
      note("od-1", "Accountable and Responsive Government",
        "Democracy allows citizens to elect representatives, question decisions and change governments through elections. Democratic procedures may take time because they involve consultation and debate, but they provide legitimacy and opportunities for accountability.",
        ["Elections allow citizens to choose leaders.", "Public debate supports accountability.", "Democratic decisions follow established procedures."]
      ),
      note("od-2", "Economic Development and Inequality",
        "Democracy does not automatically guarantee rapid economic growth or equal distribution of wealth. Economic outcomes depend on policies, resources and institutions. Democracies are expected to work towards reducing poverty and inequality while protecting citizens' rights.",
        ["Democracy does not eliminate inequality automatically.", "Economic growth depends on several factors.", "Public policies can address poverty."]
      ),
      note("od-3", "Dignity and Freedom",
        "Democracy promotes the dignity and freedom of individuals by recognising equal citizenship. It creates opportunities for disadvantaged groups to raise their concerns and demand rights. Democratic systems can improve through public participation and peaceful criticism.",
        ["Equal citizenship is a democratic principle.", "People can question government decisions.", "Democracy supports dignity and freedom."]
      )
    ],
    [
      question("od-q1", "How does democracy produce an accountable government?",
        "Citizens elect representatives and can replace them through elections. Governments are expected to follow constitutional rules, explain decisions and respond to public criticism and demands.",
        3, "Short Answer"),
      question("od-q2", "Why is democracy considered better than other forms of government in promoting dignity?",
        "Democracy recognises citizens as equals, protects fundamental rights and allows people to express opinions. It gives disadvantaged groups opportunities to demand equality and enables peaceful correction of social and political injustices.",
        3, "Short Answer")
    ]
  ),

  // ECONOMICS

  chapter(
    "development",
    "Development",
    "Understand development goals, income comparisons, public facilities and sustainable development.",
    [
      note("dev-1", "Different Development Goals",
        "Different people may have different development goals. A landless worker may want higher wages and secure employment, while a farmer may want better irrigation and fair prices. Development should consider income, security, freedom, equality and respect.",
        ["Development goals differ between people.", "Income is important but not the only goal.", "Security and dignity also matter."]
      ),
      note("dev-2", "Comparing Countries and States",
        "Average income or per capita income is calculated by dividing total income by the population. It helps compare economic averages, but it does not show how income is distributed. Other indicators such as health, education and life expectancy are also important.",
        ["Per capita income = Total income/Population.", "Average income can hide inequality.", "Development comparisons need several indicators."]
      ),
      note("dev-3", "Human Development and Sustainability",
        "Human development considers health, education and income. Public facilities such as schools, hospitals, clean water and sanitation improve quality of life. Sustainable development means meeting present needs without damaging the ability of future generations to meet their own needs.",
        ["Health and education are important development indicators.", "Public facilities benefit communities.", "Sustainable development protects future resources."]
      )
    ],
    [
      question("dev-q1", "What is per capita income?",
        "Per capita income is the average income of a person in a country or region. It is calculated by dividing the total income by the total population.",
        2, "Short Answer"),
      question("dev-q2", "Why is income not the only measure of development?",
        "Income does not show the distribution of wealth or the quality of education, healthcare, sanitation and security. Development also includes freedom, equality, dignity and access to public facilities.",
        3, "Short Answer")
    ]
  ),

  chapter(
    "sectors-economy",
    "Sectors of the Indian Economy",
    "Study the primary, secondary and tertiary sectors, employment patterns and organised and unorganised work.",
    [
      note("se-1", "Three Sectors of Economic Activity",
        "The primary sector uses natural resources directly, such as agriculture, fishing and mining. The secondary sector converts raw materials into manufactured goods and construction. The tertiary sector provides services such as transport, banking, education and healthcare.",
        ["Primary: agriculture and extraction.", "Secondary: manufacturing and construction.", "Tertiary: services."]
      ),
      note("se-2", "GDP and Sectoral Contribution",
        "Gross Domestic Product is the total value of final goods and services produced within a country during a given period. Only final goods and services are counted to avoid double counting. The contribution of sectors to GDP can change as economies develop.",
        ["GDP measures final production.", "Intermediate goods are not counted separately.", "The service sector has grown in importance in India."]
      ),
      note("se-3", "Employment and Underemployment",
        "Underemployment occurs when people are working below their capacity or when more people are engaged in an activity than necessary. Disguised unemployment is common in agriculture when additional workers do not increase output. Creating jobs in other sectors can reduce this problem.",
        ["Disguised unemployment means extra workers add little output.", "Employment generation is important.", "Public investment can create jobs."]
      ),
      note("se-4", "Organised and Unorganised Sectors",
        "The organised sector is registered and generally follows government rules concerning employment conditions. The unorganised sector often has irregular work, lower job security and limited social protection. Workers in the unorganised sector may need additional protection.",
        ["Organised workplaces follow formal regulations.", "Unorganised workers often lack job security.", "Social security can protect vulnerable workers."]
      )
    ],
    [
      question("se-q1", "Differentiate between the primary, secondary and tertiary sectors.",
        "The primary sector uses natural resources directly, such as farming. The secondary sector processes raw materials into goods, such as manufacturing. The tertiary sector provides services, such as banking, transport and education.",
        3, "Short Answer"),
      question("se-q2", "What is disguised unemployment? Explain with an example.",
        "Disguised unemployment occurs when more people are working than are actually required. For example, on a small farm, five family members may work even though the same output could be produced by three people. The extra workers do not add significant production.",
        3, "Short Answer")
    ]
  ),

  chapter(
    "money-credit",
    "Money and Credit",
    "Understand money as a medium of exchange, formal and informal credit, banks and self-help groups.",
    [
      note("mc-1", "Money as a Medium of Exchange",
        "Money solves the problem of double coincidence of wants in a barter system. It acts as a medium of exchange, a measure of value and a store of value. Modern money includes currency and deposits that can be used for payments.",
        ["Money makes exchange easier.", "It removes the need for matching wants.", "Currency is accepted as a medium of payment."]
      ),
      note("mc-2", "Modern Forms of Money",
        "Currency notes and coins are widely accepted forms of money. Demand deposits in bank accounts can also be used for payments through cheques and digital transfers. In India, the Reserve Bank of India supervises the formal banking system and issues currency notes, with the exception of the one-rupee note issued by the Government of India.",
        ["Demand deposits can be withdrawn on demand.", "Cheques transfer money between accounts.", "RBI supervises formal banking institutions."]
      ),
      note("mc-3", "Credit and Its Terms",
        "Credit is an agreement in which a lender provides money or goods to a borrower who promises repayment. Terms of credit include interest rate, collateral, documentation and repayment schedule. Credit can support production but may create a debt trap if repayment becomes impossible.",
        ["Interest is the cost of borrowing.", "Collateral is an asset pledged as security.", "Credit can support economic activity.", "Unmanageable debt can cause a debt trap."]
      ),
      note("mc-4", "Formal and Informal Credit",
        "Formal credit is provided by banks and cooperatives and is subject to regulation. Informal credit may come from moneylenders, traders, employers or relatives. Self-help groups help members save regularly and access loans, often supporting people with limited access to formal banking.",
        ["Banks and cooperatives provide formal credit.", "Moneylenders are informal lenders.", "Self-help groups encourage savings and access to credit."]
      )
    ],
    [
      question("mc-q1", "Why is money called a medium of exchange?",
        "Money is accepted as payment for goods and services. It removes the need for double coincidence of wants in barter and makes buying and selling easier.",
        2, "Short Answer"),
      question("mc-q2", "Differentiate between formal and informal sources of credit.",
        "Formal credit comes from banks and cooperatives and is regulated by authorities. Informal credit comes from sources such as moneylenders, traders and employers and may have higher or less regulated interest rates.",
        3, "Short Answer")
    ]
  ),

  chapter(
    "globalisation",
    "Globalisation and the Indian Economy",
    "Explore globalisation, multinational corporations, foreign trade, liberalisation and the impact of international economic integration.",
    [
      note("glob-1", "Meaning of Globalisation",
        "Globalisation is the process of increasing integration and interconnection among countries through trade, investment, technology, services and movement of information. It links producers and consumers across national boundaries.",
        ["Globalisation connects economies.", "Trade and investment are major drivers.", "Technology supports global communication."]
      ),
      note("glob-2", "Multinational Corporations",
        "A multinational corporation is a company that owns or controls production in more than one country. MNCs may establish factories, partner with local companies or purchase existing businesses. They choose locations based on labour, markets, resources, infrastructure and government policies.",
        ["MNCs operate in multiple countries.", "They invest in production and services.", "They can connect local producers to global markets."]
      ),
      note("glob-3", "Foreign Trade and Liberalisation",
        "Foreign trade allows producers to access markets beyond their own country and gives consumers more choices. Liberalisation refers to removing or reducing government restrictions on trade and investment. India's economic reforms in 1991 reduced several trade and investment barriers.",
        ["Foreign trade connects markets.", "Liberalisation reduces restrictions.", "India introduced major economic reforms in 1991."]
      ),
      note("glob-4", "Impact of Globalisation",
        "Globalisation has increased consumer choices, investment and competition. Some businesses and skilled workers have benefited, while smaller producers and vulnerable workers may face competition and insecure employment. Fair policies, labour protection and improved infrastructure can help distribute benefits more widely.",
        ["Consumers may gain more choices.", "Competition can challenge small producers.", "Benefits are not shared equally.", "Worker protection and fair policies matter."]
      )
    ],
    [
      question("glob-q1", "What is a multinational corporation?",
        "A multinational corporation is a company that owns or controls production in more than one country. It may establish factories, offices or partnerships in different countries.",
        2, "Short Answer"),
      question("glob-q2", "Explain three ways in which globalisation affects the Indian economy.",
        "Globalisation increases foreign investment, expands markets for Indian producers and gives consumers access to more products. It also increases competition, which can challenge small producers and create pressure on workers. Its benefits are therefore not distributed equally.",
        5, "Long Answer")
    ]
  ),

  chapter(
    "consumer-rights",
    "Consumer Rights",
    "Learn about consumer exploitation, consumer rights, responsibilities and the importance of consumer protection.",
    [
      note("cr-1", "Consumer Exploitation",
        "Consumers may face exploitation through adulteration, underweight goods, misleading advertisements, defective products, overcharging and poor-quality services. Lack of information and unequal bargaining power can make consumers vulnerable.",
        ["Adulteration reduces product quality.", "Misleading advertisements create false expectations.", "Consumers should check labels and bills."]
      ),
      note("cr-2", "Consumer Rights",
        "Consumer rights include the right to safety, right to be informed, right to choose, right to be heard, right to seek redressal and right to consumer education. These rights help protect buyers from unfair trade practices.",
        ["Right to safety.", "Right to information.", "Right to choose.", "Right to be heard.", "Right to seek redressal.", "Right to consumer education."]
      ),
      note("cr-3", "Consumer Protection and Responsibilities",
        "Consumers should check product details, expiry dates, quality marks and bills. They should use products responsibly and raise complaints when their rights are violated. Consumer protection laws and consumer commissions provide mechanisms for addressing disputes.",
        ["Check MRP, expiry date and product details.", "Keep bills and receipts.", "Look for relevant quality certification marks.", "Use consumer grievance mechanisms."]
      ),
      note("cr-4", "Quality Marks and Awareness",
        "Quality certification marks help consumers identify products that meet specified standards. Examples include ISI for certain industrial products, AGMARK for agricultural products and Hallmark for precious metal jewellery. Consumer awareness supports informed decisions.",
        ["ISI indicates compliance with applicable standards.", "AGMARK relates to agricultural products.", "Hallmark certifies the purity of precious metals."]
      )
    ],
    [
      question("cr-q1", "Mention any three rights of consumers.",
        "The right to safety protects consumers from hazardous goods. The right to information ensures access to details about quality, quantity and price. The right to seek redressal allows consumers to obtain remedies for unfair practices.",
        3, "Short Answer"),
      question("cr-q2", "Why is consumer awareness important?",
        "Consumer awareness helps people identify poor-quality or unsafe products, understand prices and product information, avoid misleading advertisements and use legal remedies when exploited. It encourages informed purchasing decisions.",
        3, "Short Answer")
    ]
  )
];

export default socialScienceChapters;
