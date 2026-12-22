
import type { ChapterContent } from "../../types";

export const biologyChapters: ChapterContent[] = [
  {
    id: "the-living-world",
    title: "The Living World",
    introduction: "Explore the characteristics of living organisms, biodiversity, taxonomy and the scientific naming of organisms.",
    notes: [
      {
        id: "living-characteristics",
        title: "Characteristics of Living Organisms",
        content: "Living organisms show growth, reproduction, metabolism, cellular organisation and the ability to sense and respond to stimuli. Metabolism includes all chemical reactions occurring inside an organism. Consciousness refers to the ability to sense the surroundings and respond.",
        keyPoints: ["Cellular organisation is a defining feature of life.", "Metabolism includes anabolism and catabolism.", "Growth occurs through increase in cell number or size.", "All living organisms respond to stimuli."]
      },
      {
        id: "taxonomy",
        title: "Taxonomy and Systematics",
        content: "Taxonomy deals with identification, nomenclature and classification of organisms. Systematics also considers evolutionary relationships. The taxonomic hierarchy proceeds from species to genus, family, order, class, phylum or division, and kingdom.",
        keyPoints: ["Species is the basic taxonomic unit.", "Binomial nomenclature uses two names.", "The genus name begins with a capital letter.", "Scientific names are written in italics when typed."]
      }
    ],
    questions: [
      { id: "bio1", question: "What is binomial nomenclature?", answer: "It is the system of naming organisms using two words: the genus name and the specific epithet.", marks: 2, type: "Short Answer" },
      { id: "bio2", question: "Write the taxonomic hierarchy in correct order.", answer: "Species → Genus → Family → Order → Class → Phylum or Division → Kingdom.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "biological-classification",
    title: "Biological Classification",
    introduction: "Understand the five-kingdom classification system and the major characteristics of different groups of organisms.",
    notes: [
      {
        id: "five-kingdom",
        title: "Five-Kingdom Classification",
        content: "R.H. Whittaker proposed the five-kingdom classification: Monera, Protista, Fungi, Plantae and Animalia. The system considers cell structure, body organisation, mode of nutrition, reproduction and evolutionary relationships.",
        keyPoints: ["Monera: prokaryotic organisms.", "Protista: mostly unicellular eukaryotes.", "Fungi: absorptive heterotrophs.", "Plantae: mostly photosynthetic organisms.", "Animalia: multicellular ingestive heterotrophs."]
      },
      {
        id: "microbes",
        title: "Bacteria, Protists and Fungi",
        content: "Bacteria may be autotrophic or heterotrophic and occur in different shapes. Protists include diatoms, dinoflagellates, euglenoids, slime moulds and protozoans. Fungi have chitinous cell walls and reproduce through spores. Lichens are associations between algae and fungi.",
        keyPoints: ["Bacteria include archaebacteria and eubacteria.", "Diatoms have siliceous cell walls.", "Euglenoids can show mixotrophic nutrition.", "Fungal cell walls contain chitin.", "Lichens are indicators of air pollution."]
      }
    ],
    questions: [
      { id: "bio3", question: "Who proposed the five-kingdom classification?", answer: "R.H. Whittaker proposed the five-kingdom classification in 1969.", marks: 1, type: "MCQ" },
      { id: "bio4", question: "What are lichens?", answer: "Lichens are symbiotic associations between an alga or cyanobacterium and a fungus. The photosynthetic partner prepares food, while the fungal partner provides protection and support.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "plant-kingdom",
    title: "Plant Kingdom",
    introduction: "Study the major plant groups, their life cycles, reproduction and evolutionary features.",
    notes: [
      {
        id: "plant-groups",
        title: "Major Plant Groups",
        content: "The plant kingdom includes algae, bryophytes, pteridophytes, gymnosperms and angiosperms. Bryophytes are non-vascular plants. Pteridophytes possess vascular tissues but reproduce through spores. Gymnosperms bear naked seeds, while angiosperms produce flowers and fruits.",
        keyPoints: ["Bryophytes are called amphibians of the plant kingdom.", "Pteridophytes have vascular tissues.", "Gymnosperms have naked seeds.", "Angiosperms have seeds enclosed in fruits."]
      },
      {
        id: "plant-life-cycles",
        title: "Alternation of Generations",
        content: "Plants show alternation between haploid gametophyte and diploid sporophyte generations. Depending on the dominant phase, life cycles may be haplontic, diplontic or haplodiplontic. The relative development of these phases differs among plant groups.",
        keyPoints: ["Gametophyte is haploid (n).", "Sporophyte is diploid (2n).", "Haplontic: dominant gametophyte.", "Diplontic: dominant sporophyte.", "Haplodiplontic: both phases are multicellular."]
      }
    ],
    questions: [
      { id: "bio5", question: "Why are bryophytes called amphibians of the plant kingdom?", answer: "They live mainly on land but require water for sexual reproduction because their motile male gametes need water to reach the egg.", marks: 2, type: "Short Answer" },
      { id: "bio6", question: "Differentiate between gymnosperms and angiosperms.", answer: "Gymnosperms bear naked seeds that are not enclosed in fruits. Angiosperms produce flowers and seeds enclosed within fruits.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "animal-kingdom",
    title: "Animal Kingdom",
    introduction: "Learn the basis of animal classification and the distinguishing features of major animal phyla.",
    notes: [
      {
        id: "classification-basis",
        title: "Basis of Animal Classification",
        content: "Animals are classified using levels of organisation, symmetry, germ layers, body cavity, segmentation and presence or absence of a notochord. Symmetry may be asymmetrical, radial or bilateral. Animals may be diploblastic or triploblastic.",
        keyPoints: ["Levels: cellular, tissue, organ and organ-system.", "Symmetry: asymmetrical, radial or bilateral.", "Diploblastic animals have two germ layers.", "Triploblastic animals have three germ layers.", "Coelom is the body cavity lined by mesoderm."]
      },
      {
        id: "animal-phyla",
        title: "Major Animal Phyla",
        content: "Porifera includes pore-bearing animals. Cnidaria has cnidoblasts. Platyhelminthes are flatworms, while Nematoda includes roundworms. Annelida has segmented worms. Arthropoda is characterised by jointed appendages. Mollusca generally has a soft body, while Echinodermata includes marine animals with a water vascular system. Chordates possess a notochord at some stage.",
        keyPoints: ["Porifera: canal system.", "Cnidaria: cnidoblasts.", "Annelida: metameric segmentation.", "Arthropoda: jointed appendages.", "Echinodermata: water vascular system.", "Chordata: notochord."]
      }
    ],
    questions: [
      { id: "bio7", question: "What is a coelom?", answer: "A coelom is a fluid-filled body cavity located between the body wall and the gut and lined by mesoderm.", marks: 2, type: "Short Answer" },
      { id: "bio8", question: "Give two characteristic features of Arthropoda.", answer: "Arthropods have jointed appendages and a chitinous exoskeleton. They generally possess an open circulatory system.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "morphology-of-flowering-plants",
    title: "Morphology of Flowering Plants",
    introduction: "Study the external structure of roots, stems, leaves, flowers, fruits and seeds.",
    notes: [
      {
        id: "vegetative-morphology",
        title: "Root, Stem and Leaf",
        content: "Roots generally anchor plants and absorb water and minerals. Stems support aerial parts and conduct materials. Leaves are the main sites of photosynthesis. Roots may be tap, fibrous or adventitious. Leaf arrangement is called phyllotaxy.",
        keyPoints: ["Root systems include tap and fibrous types.", "Stem bears nodes and internodes.", "Leaves may show reticulate or parallel venation.", "Phyllotaxy may be alternate, opposite or whorled."]
      },
      {
        id: "flower-morphology",
        title: "Flower, Fruit and Seed",
        content: "A typical flower has four whorls: calyx, corolla, androecium and gynoecium. The androecium consists of stamens, while the gynoecium consists of carpels. After fertilisation, the ovary usually develops into a fruit and ovules develop into seeds.",
        keyPoints: ["Calyx consists of sepals.", "Corolla consists of petals.", "Androecium is the male reproductive whorl.", "Gynoecium is the female reproductive whorl.", "Ovule develops into seed."]
      }
    ],
    questions: [
      { id: "bio9", question: "Name the four floral whorls.", answer: "Calyx, corolla, androecium and gynoecium.", marks: 1, type: "MCQ" },
      { id: "bio10", question: "What is phyllotaxy?", answer: "Phyllotaxy is the arrangement of leaves on the stem or branches. It may be alternate, opposite or whorled.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "anatomy-of-flowering-plants",
    title: "Anatomy of Flowering Plants",
    introduction: "Understand plant tissues, tissue systems and the internal structure of roots, stems and leaves.",
    notes: [
      {
        id: "plant-tissues",
        title: "Plant Tissues",
        content: "Plant tissues are broadly classified into meristematic and permanent tissues. Meristematic tissues actively divide. Permanent tissues include simple tissues such as parenchyma, collenchyma and sclerenchyma, and complex tissues such as xylem and phloem.",
        keyPoints: ["Apical meristem increases length.", "Lateral meristem increases girth.", "Parenchyma is generally living and thin-walled.", "Collenchyma provides flexible support.", "Sclerenchyma provides mechanical strength."]
      },
      {
        id: "vascular-tissues",
        title: "Xylem and Phloem",
        content: "Xylem conducts water and minerals and also provides support. Its main elements are tracheids, vessels, xylem fibres and xylem parenchyma. Phloem transports organic food and contains sieve tube elements, companion cells, phloem fibres and phloem parenchyma.",
        keyPoints: ["Xylem mainly conducts water and minerals.", "Phloem transports organic nutrients.", "Xylem elements are mostly dead except xylem parenchyma.", "Sieve tube elements are associated with companion cells."]
      }
    ],
    questions: [
      { id: "bio11", question: "Differentiate between xylem and phloem.", answer: "Xylem mainly transports water and minerals, generally from roots towards aerial parts. Phloem transports organic food from sources to sinks and can conduct in different directions.", marks: 3, type: "Long Answer" },
      { id: "bio12", question: "What is the function of apical meristem?", answer: "Apical meristems are present at root and shoot tips and bring about primary growth, increasing the length of the plant.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "structural-organisation-in-animals",
    title: "Structural Organisation in Animals",
    introduction: "Explore animal tissues and the organisation of organs and organ systems using representative animals.",
    notes: [
      {
        id: "animal-tissues",
        title: "Animal Tissues",
        content: "Animal tissues include epithelial, connective, muscular and neural tissues. Epithelial tissue covers surfaces and lines cavities. Connective tissue supports and connects structures. Muscular tissue produces movement, while neural tissue receives and transmits impulses.",
        keyPoints: ["Epithelial tissue provides covering and lining.", "Connective tissue supports and binds.", "Muscle tissue produces movement.", "Neural tissue conducts impulses."]
      },
      {
        id: "organ-organisation",
        title: "Organ and Organ-System Organisation",
        content: "Different tissues combine to form organs, and organs work together in organ systems. Earthworm, cockroach and frog are examples used to study organ-system organisation, including digestion, circulation, respiration, excretion and reproduction.",
        keyPoints: ["Organs contain multiple tissue types.", "Organ systems perform coordinated functions.", "Earthworm has a closed circulatory system.", "Cockroach has an open circulatory system.", "Frog is an amphibian vertebrate."]
      }
    ],
    questions: [
      { id: "bio13", question: "Name the four basic types of animal tissues.", answer: "Epithelial, connective, muscular and neural tissues.", marks: 1, type: "MCQ" },
      { id: "bio14", question: "Differentiate between open and closed circulatory systems.", answer: "In an open circulatory system, the circulating fluid is not always confined to blood vessels and directly bathes organs. In a closed system, blood remains within vessels.", marks: 3, type: "Long Answer" }
    ]
  },
  {
    id: "cell-the-unit-of-life",
    title: "Cell: The Unit of Life",
    introduction: "Study cell theory, prokaryotic and eukaryotic cells, cell organelles and membrane structure.",
    notes: [
      {
        id: "cell-theory",
        title: "Cell Theory and Cell Types",
        content: "The cell is the basic structural and functional unit of life. Cell theory states that living organisms are made of cells and that new cells arise from pre-existing cells. Prokaryotic cells lack a true nucleus, whereas eukaryotic cells have a membrane-bound nucleus.",
        keyPoints: ["Cells form the basic unit of life.", "Prokaryotes lack a membrane-bound nucleus.", "Eukaryotes contain membrane-bound organelles.", "All cells arise from pre-existing cells."]
      },
      {
        id: "cell-organelles",
        title: "Cell Organelles",
        content: "The nucleus stores genetic material. Mitochondria are major sites of aerobic respiration and ATP production. Ribosomes synthesise proteins. Endoplasmic reticulum participates in synthesis and transport. Golgi apparatus modifies and packages materials. Lysosomes contain digestive enzymes.",
        keyPoints: ["Nucleus: genetic control.", "Mitochondria: ATP production.", "Ribosomes: protein synthesis.", "Golgi apparatus: modification and packaging.", "Lysosomes: intracellular digestion."]
      }
    ],
    questions: [
      { id: "bio15", question: "State the cell theory.", answer: "All living organisms are composed of cells and cell products, the cell is the basic unit of life, and new cells arise from pre-existing cells.", marks: 3, type: "Long Answer" },
      { id: "bio16", question: "What is the function of mitochondria?", answer: "Mitochondria are major sites of aerobic cellular respiration and ATP production.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "biomolecules",
    title: "Biomolecules",
    introduction: "Learn about the chemical composition of living organisms and the structure and functions of major biomolecules.",
    notes: [
      {
        id: "biomolecule-types",
        title: "Carbohydrates, Proteins and Lipids",
        content: "Carbohydrates are important energy sources and structural materials. Proteins are polymers of amino acids linked by peptide bonds. Lipids include fats, oils, phospholipids and steroids and are important in membranes and energy storage.",
        keyPoints: ["Monosaccharides are simple sugars.", "Amino acids form proteins.", "Peptide bonds link amino acids.", "Phospholipids are major membrane components."]
      },
      {
        id: "enzymes",
        title: "Enzymes and Nucleic Acids",
        content: "Enzymes are biological catalysts that increase reaction rates by lowering activation energy. Their activity depends on factors such as temperature, pH and substrate concentration. DNA and RNA are nucleic acids made of nucleotide units.",
        keyPoints: ["Enzymes are biological catalysts.", "They lower activation energy.", "DNA stores hereditary information.", "RNA plays several roles in gene expression.", "Nucleotides contain sugar, phosphate and nitrogenous base."]
      }
    ],
    questions: [
      { id: "bio17", question: "What is a peptide bond?", answer: "A peptide bond is the covalent linkage formed between the carboxyl group of one amino acid and the amino group of another, with the release of water.", marks: 2, type: "Short Answer" },
      { id: "bio18", question: "How do enzymes increase the rate of a reaction?", answer: "Enzymes lower the activation energy required for a reaction, allowing it to proceed faster without the enzyme being consumed.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "cell-cycle-and-cell-division",
    title: "Cell Cycle and Cell Division",
    introduction: "Understand the cell cycle and the processes of mitosis and meiosis.",
    notes: [
      {
        id: "cell-cycle",
        title: "Cell Cycle",
        content: "The cell cycle includes interphase and the M phase. Interphase consists of G1, S and G2 phases. During S phase, DNA replication occurs. The M phase includes nuclear division and cytokinesis.",
        keyPoints: ["G1: cell growth.", "S: DNA replication.", "G2: preparation for division.", "M phase: nuclear division and cytokinesis."]
      },
      {
        id: "mitosis-meiosis",
        title: "Mitosis and Meiosis",
        content: "Mitosis usually produces two genetically similar daughter cells and maintains chromosome number. Meiosis involves two successive divisions after one round of DNA replication and produces haploid cells. Crossing over during prophase I contributes to genetic variation.",
        keyPoints: ["Mitosis has one division.", "Meiosis has two divisions.", "Mitosis maintains chromosome number.", "Meiosis reduces chromosome number by half.", "Crossing over occurs in prophase I."]
      }
    ],
    questions: [
      { id: "bio19", question: "During which phase does DNA replication occur?", answer: "DNA replication occurs during the S phase of interphase.", marks: 1, type: "MCQ" },
      { id: "bio20", question: "Give two differences between mitosis and meiosis.", answer: "Mitosis involves one division and generally produces two similar daughter cells. Meiosis involves two divisions and produces haploid cells, usually four in a typical complete process.", marks: 3, type: "Long Answer" }
    ]
  },
  {
    id: "photosynthesis-in-higher-plants",
    title: "Photosynthesis in Higher Plants",
    introduction: "Study the light and dark reactions, pigments, photosystems and factors affecting photosynthesis.",
    notes: [
      {
        id: "light-reaction",
        title: "Light Reaction",
        content: "The light reaction occurs in the thylakoid membranes of chloroplasts. Light energy is absorbed by pigments and used in electron transport. Photolysis of water releases oxygen, and ATP and NADPH are produced.",
        keyPoints: ["Occurs in thylakoid membranes.", "Photosystems I and II participate.", "Water splitting releases oxygen.", "ATP and NADPH are formed."]
      },
      {
        id: "calvin-cycle",
        title: "Calvin Cycle and C4 Pathway",
        content: "The Calvin cycle occurs in the chloroplast stroma and uses ATP and NADPH to fix carbon dioxide. RuBisCO catalyses the carboxylation of RuBP. C4 plants initially fix carbon dioxide into a four-carbon compound and show spatial separation of initial fixation and the Calvin cycle.",
        keyPoints: ["Calvin cycle occurs in stroma.", "RuBP is the CO₂ acceptor.", "RuBisCO catalyses carboxylation.", "C4 plants reduce photorespiration.", "Light, CO₂ and temperature affect photosynthesis."]
      }
    ],
    questions: [
      { id: "bio21", question: "Where does the light reaction of photosynthesis occur?", answer: "It occurs in the thylakoid membranes of chloroplasts.", marks: 1, type: "MCQ" },
      { id: "bio22", question: "What is the role of RuBisCO?", answer: "RuBisCO catalyses the carboxylation of RuBP in the Calvin cycle, fixing carbon dioxide into an organic intermediate.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "respiration-in-plants",
    title: "Respiration in Plants",
    introduction: "Explore cellular respiration, glycolysis, fermentation, the Krebs cycle and oxidative phosphorylation.",
    notes: [
      {
        id: "glycolysis",
        title: "Glycolysis and Fermentation",
        content: "Glycolysis occurs in the cytoplasm and converts one glucose molecule into two pyruvate molecules, producing a net gain of two ATP and two NADH. In the absence of oxygen, some organisms carry out fermentation, producing ethanol and carbon dioxide or lactic acid.",
        keyPoints: ["Glycolysis occurs in cytoplasm.", "One glucose forms two pyruvate molecules.", "Net gain: 2 ATP per glucose.", "Fermentation does not require oxygen."]
      },
      {
        id: "aerobic-respiration",
        title: "Aerobic Respiration",
        content: "Under aerobic conditions, pyruvate is converted into acetyl-CoA, which enters the Krebs cycle in the mitochondrial matrix. Reduced coenzymes supply electrons to the electron transport system, where oxidative phosphorylation produces ATP.",
        keyPoints: ["Pyruvate oxidation forms acetyl-CoA.", "Krebs cycle occurs in mitochondrial matrix.", "Electron transport occurs on inner mitochondrial membrane.", "Oxygen acts as the final electron acceptor."]
      }
    ],
    questions: [
      { id: "bio23", question: "Where does glycolysis occur?", answer: "Glycolysis occurs in the cytoplasm.", marks: 1, type: "MCQ" },
      { id: "bio24", question: "What is the role of oxygen in aerobic respiration?", answer: "Oxygen acts as the final electron acceptor in the electron transport system and combines with electrons and protons to form water.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "plant-growth-and-development",
    title: "Plant Growth and Development",
    introduction: "Learn about plant growth, development, differentiation and the roles of plant growth regulators.",
    notes: [
      {
        id: "plant-growth",
        title: "Growth and Development",
        content: "Plant growth is generally irreversible and involves an increase in size or dry mass. Growth may be measured through length, area, volume or cell number. Development includes growth and differentiation. Plant growth can be divided into meristematic, elongation and maturation phases.",
        keyPoints: ["Growth is generally irreversible.", "Development includes growth and differentiation.", "Meristems are sites of active cell division.", "Environmental factors influence growth."]
      },
      {
        id: "plant-hormones",
        title: "Plant Growth Regulators",
        content: "Auxins promote cell elongation and are involved in apical dominance. Gibberellins promote stem elongation and seed germination. Cytokinins promote cell division. Abscisic acid is associated with stress responses and dormancy. Ethylene promotes fruit ripening and other responses.",
        keyPoints: ["Auxin: cell elongation.", "Gibberellin: stem elongation and germination.", "Cytokinin: cell division.", "ABA: dormancy and stress responses.", "Ethylene: fruit ripening."]
      }
    ],
    questions: [
      { id: "bio25", question: "Name the plant hormone associated with fruit ripening.", answer: "Ethylene is associated with fruit ripening.", marks: 1, type: "MCQ" },
      { id: "bio26", question: "State two functions of auxins.", answer: "Auxins promote cell elongation and help regulate apical dominance. They also participate in root initiation and tropic responses.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "breathing-and-exchange-of-gases",
    title: "Breathing and Exchange of Gases",
    introduction: "Study the human respiratory system, breathing mechanism, gas exchange and transport of respiratory gases.",
    notes: [
      {
        id: "respiratory-system",
        title: "Human Respiratory System",
        content: "Air passes through the nostrils, nasal passage, pharynx, larynx, trachea, bronchi and bronchioles before reaching alveoli. Alveoli provide a large surface area for gas exchange and are surrounded by blood capillaries.",
        keyPoints: ["Alveoli are the main gas-exchange surfaces.", "The trachea is supported by cartilage rings.", "Bronchi branch into bronchioles.", "The diaphragm helps in breathing."]
      },
      {
        id: "gas-transport",
        title: "Breathing and Gas Transport",
        content: "During inspiration, thoracic volume increases and pressure inside the lungs decreases. Oxygen is mainly transported bound to haemoglobin. Carbon dioxide is transported mainly as bicarbonate ions, with smaller amounts dissolved or bound to haemoglobin.",
        keyPoints: ["Inspiration increases thoracic volume.", "Expiration at rest is generally passive.", "Most oxygen is carried as oxyhaemoglobin.", "Most carbon dioxide is carried as bicarbonate ions.", "Gas exchange occurs by diffusion."]
      }
    ],
    questions: [
      { id: "bio27", question: "What is the main site of gas exchange in human lungs?", answer: "Alveoli are the main sites of gas exchange in human lungs.", marks: 1, type: "MCQ" },
      { id: "bio28", question: "How is most carbon dioxide transported in blood?", answer: "Most carbon dioxide is transported as bicarbonate ions in the blood plasma.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "body-fluids-and-circulation",
    title: "Body Fluids and Circulation",
    introduction: "Understand blood, lymph, the human heart, cardiac cycle, circulation and blood groups.",
    notes: [
      {
        id: "blood",
        title: "Blood and Lymph",
        content: "Blood consists of plasma and formed elements: erythrocytes, leucocytes and platelets. Red blood cells transport respiratory gases, white blood cells support defence, and platelets help in clotting. Lymph is a fluid connective tissue that helps return tissue fluid to circulation.",
        keyPoints: ["Plasma is the liquid component of blood.", "RBCs contain haemoglobin.", "WBCs participate in defence.", "Platelets help blood clotting.", "Lymph transports absorbed fats and returns tissue fluid."]
      },
      {
        id: "heart",
        title: "Human Heart and Circulation",
        content: "The human heart has four chambers. The right side receives deoxygenated blood and sends it to the lungs. The left side receives oxygenated blood and pumps it to the body. The cardiac cycle includes atrial systole, ventricular systole and joint diastole.",
        keyPoints: ["The heart has four chambers.", "Valves prevent backflow.", "Pulmonary circulation connects heart and lungs.", "Systemic circulation supplies the body.", "Humans show double circulation."]
      }
    ],
    questions: [
      { id: "bio29", question: "What is double circulation?", answer: "Double circulation means blood passes through the heart twice during one complete circuit: once through pulmonary circulation and once through systemic circulation.", marks: 2, type: "Short Answer" },
      { id: "bio30", question: "What is the function of platelets?", answer: "Platelets help in blood clotting and reduce blood loss after injury.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "excretory-products-and-their-elimination",
    title: "Excretory Products and Their Elimination",
    introduction: "Learn about nitrogenous wastes, the human urinary system, urine formation and kidney regulation.",
    notes: [
      {
        id: "excretory-system",
        title: "Human Excretory System",
        content: "The human urinary system consists of two kidneys, two ureters, a urinary bladder and a urethra. The nephron is the functional unit of the kidney. Each nephron includes a renal corpuscle and renal tubule.",
        keyPoints: ["Kidneys filter blood.", "Nephrons are functional units.", "Ureters carry urine to the bladder.", "The urinary bladder stores urine."]
      },
      {
        id: "urine-formation",
        title: "Urine Formation and Regulation",
        content: "Urine formation involves glomerular filtration, selective reabsorption and tubular secretion. The kidneys regulate water, electrolyte and acid-base balance. ADH increases water reabsorption, while the renin-angiotensin system contributes to blood pressure and fluid regulation.",
        keyPoints: ["Glomerular filtration begins urine formation.", "Selective reabsorption returns useful substances.", "Tubular secretion adds selected substances to filtrate.", "ADH promotes water reabsorption."]
      }
    ],
    questions: [
      { id: "bio31", question: "What is the functional unit of the kidney?", answer: "The nephron is the structural and functional unit of the kidney.", marks: 1, type: "MCQ" },
      { id: "bio32", question: "Name the three main processes involved in urine formation.", answer: "Glomerular filtration, selective reabsorption and tubular secretion.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "locomotion-and-movement",
    title: "Locomotion and Movement",
    introduction: "Study types of movement, the human skeleton, joints and the mechanism of muscle contraction.",
    notes: [
      {
        id: "movement-types",
        title: "Types of Movement and Muscles",
        content: "Movement may be amoeboid, ciliary or muscular. Skeletal muscles are generally voluntary and striated. Smooth muscles are involuntary and non-striated, while cardiac muscle is involuntary and striated.",
        keyPoints: ["Amoeboid movement occurs in some cells.", "Ciliary movement uses cilia.", "Skeletal muscle is striated and voluntary.", "Cardiac muscle is striated and involuntary."]
      },
      {
        id: "muscle-contraction",
        title: "Muscle Contraction and Skeleton",
        content: "According to the sliding filament theory, thin actin filaments slide over thick myosin filaments during contraction. Calcium ions and ATP are essential. The human skeleton includes axial and appendicular components, and joints connect bones.",
        keyPoints: ["Actin forms thin filaments.", "Myosin forms thick filaments.", "Calcium ions help initiate contraction.", "ATP supplies energy.", "The skeleton supports and protects the body."]
      }
    ],
    questions: [
      { id: "bio33", question: "State the sliding filament theory.", answer: "Muscle contraction occurs when thin actin filaments slide over thick myosin filaments, shortening the sarcomere without the filaments themselves becoming shorter.", marks: 3, type: "Long Answer" },
      { id: "bio34", question: "Name the two major divisions of the human skeleton.", answer: "The axial skeleton and the appendicular skeleton.", marks: 1, type: "MCQ" }
    ]
  },
  {
    id: "neural-control-and-coordination",
    title: "Neural Control and Coordination",
    introduction: "Understand the nervous system, neuron structure, nerve impulses, synapses and sensory organs.",
    notes: [
      {
        id: "nervous-system",
        title: "Neuron and Nervous System",
        content: "A neuron is the structural and functional unit of the nervous system. It consists of a cell body, dendrites and an axon. The nervous system includes the central nervous system, peripheral nervous system and autonomic nervous system.",
        keyPoints: ["Dendrites receive signals.", "The axon carries impulses away from the cell body.", "CNS includes brain and spinal cord.", "PNS connects the CNS with the body."]
      },
      {
        id: "nerve-impulse",
        title: "Nerve Impulse and Synapse",
        content: "A nerve impulse is an electrical signal generated by changes in membrane potential. At a chemical synapse, neurotransmitters are released from the presynaptic terminal and bind to receptors on the postsynaptic membrane.",
        keyPoints: ["Resting membrane is polarised.", "Depolarisation involves changes in ion permeability.", "Repolarisation restores the resting state.", "Synapses transmit signals between neurons."]
      }
    ],
    questions: [
      { id: "bio35", question: "What is a neuron?", answer: "A neuron is a specialised nerve cell that receives and transmits information through electrical and chemical signals.", marks: 2, type: "Short Answer" },
      { id: "bio36", question: "What happens at a chemical synapse?", answer: "The presynaptic neuron releases neurotransmitters into the synaptic cleft. These bind to receptors on the postsynaptic membrane and may initiate a new signal.", marks: 3, type: "Long Answer" }
    ]
  },
  {
    id: "chemical-coordination-and-integration",
    title: "Chemical Coordination and Integration",
    introduction: "Explore endocrine glands, hormones, feedback mechanisms and hormonal regulation in humans.",
    notes: [
      {
        id: "endocrine-glands",
        title: "Endocrine Glands and Hormones",
        content: "Endocrine glands release hormones directly into the blood. The hypothalamus links the nervous and endocrine systems. The pituitary regulates several other endocrine glands. The thyroid produces thyroid hormones, while the pancreas has endocrine cells that regulate blood glucose.",
        keyPoints: ["Hormones act as chemical messengers.", "Pituitary is often called the master gland.", "Thyroid hormones influence metabolism.", "Insulin lowers blood glucose.", "Glucagon raises blood glucose."]
      },
      {
        id: "hormonal-regulation",
        title: "Feedback and Hormonal Control",
        content: "Hormone secretion is regulated through feedback mechanisms. Negative feedback reduces the original stimulus and helps maintain homeostasis. The adrenal glands produce hormones involved in stress responses and salt-water balance. Gonads produce sex hormones.",
        keyPoints: ["Negative feedback maintains stability.", "Adrenal medulla releases adrenaline and noradrenaline.", "Adrenal cortex produces steroid hormones.", "Testes produce testosterone.", "Ovaries produce oestrogens and progesterone."]
      }
    ],
    questions: [
      { id: "bio37", question: "What is the role of insulin?", answer: "Insulin helps lower blood glucose by promoting glucose uptake and storage and regulating metabolism.", marks: 2, type: "Short Answer" },
      { id: "bio38", question: "What is negative feedback in hormonal regulation?", answer: "Negative feedback is a regulatory mechanism in which a change or response reduces the original stimulus, helping maintain a stable internal environment.", marks: 2, type: "Short Answer" }
    ]
  }
];

export default biologyChapters;
