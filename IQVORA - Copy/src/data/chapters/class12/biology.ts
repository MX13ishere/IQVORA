
import type { ChapterContent } from "../../types";

export const biologyChapters: ChapterContent[] = [
  {
    id: "sexual-reproduction-in-flowering-plants",
    title: "Sexual Reproduction in Flowering Plants",
    introduction: "Study flower structure, gametogenesis, pollination, fertilisation and seed formation.",
    notes: [
      {
        id: "flower-structure",
        title: "Structure of a Flower",
        content: "A typical flower contains sepals, petals, stamens and carpels. The stamen is the male reproductive part and consists of an anther and filament. The carpel is the female reproductive part and consists of stigma, style and ovary.",
        keyPoints: [
          "Stamen is the male reproductive organ.",
          "Carpel is the female reproductive organ.",
          "Anthers contain pollen sacs.",
          "Ovules develop inside the ovary."
        ]
      },
      {
        id: "microsporogenesis",
        title: "Microsporogenesis and Megasporogenesis",
        content: "Microsporogenesis is the formation of haploid microspores from diploid pollen mother cells through meiosis. Megasporogenesis is the formation of megaspores from the megaspore mother cell. Usually, one functional megaspore develops into the embryo sac.",
        keyPoints: [
          "Pollen mother cells are diploid.",
          "Meiosis produces haploid microspores.",
          "The functional megaspore forms the embryo sac.",
          "The typical mature embryo sac is seven-celled and eight-nucleate."
        ]
      },
      {
        id: "pollination-fertilisation",
        title: "Pollination and Double Fertilisation",
        content: "Pollination is the transfer of pollen grains from anther to stigma. After pollen germination, the pollen tube grows towards the embryo sac. One male gamete fuses with the egg to form a diploid zygote, while the other fuses with the polar nuclei to form the primary endosperm nucleus. This is called double fertilisation.",
        keyPoints: [
          "Pollination may be self or cross pollination.",
          "The pollen tube carries two male gametes.",
          "Syngamy forms the zygote.",
          "Triple fusion forms the primary endosperm nucleus.",
          "Double fertilisation is characteristic of angiosperms."
        ]
      },
      {
        id: "seed-fruit",
        title: "Seed and Fruit Formation",
        content: "After fertilisation, the ovule develops into a seed and the ovary usually develops into a fruit. The zygote develops into an embryo, while the endosperm provides nourishment to the developing embryo.",
        keyPoints: [
          "Ovule becomes seed.",
          "Ovary becomes fruit.",
          "Zygote develops into embryo.",
          "Endosperm provides nourishment."
        ]
      }
    ],
    questions: [
      { id: "bio1", question: "What is double fertilisation?", answer: "It involves syngamy, where one male gamete fuses with the egg, and triple fusion, where the other male gamete fuses with the two polar nuclei.", marks: 3, type: "Short Answer" },
      { id: "bio2", question: "Why is the embryo sac called seven-celled and eight-nucleate?", answer: "It generally contains three antipodal cells, two synergids, one egg cell and one central cell containing two polar nuclei. Thus, it has seven cells but eight nuclei.", marks: 3, type: "Short Answer" }
    ]
  },
  {
    id: "human-reproduction",
    title: "Human Reproduction",
    introduction: "Understand the human reproductive systems, gametogenesis, fertilisation, pregnancy and development.",
    notes: [
      {
        id: "male-system",
        title: "Male Reproductive System",
        content: "The male reproductive system consists of a pair of testes, accessory ducts, glands and external genitalia. Testes produce sperm and testosterone. The seminiferous tubules are the sites of sperm formation.",
        keyPoints: [
          "Testes produce sperm.",
          "Leydig cells produce androgens.",
          "Sertoli cells support developing sperm cells.",
          "Seminiferous tubules are the sites of spermatogenesis."
        ]
      },
      {
        id: "female-system",
        title: "Female Reproductive System",
        content: "The female reproductive system includes ovaries, oviducts, uterus, cervix and vagina. Ovaries produce ova and hormones. Fertilisation normally occurs in the ampullary-isthmic junction of the oviduct.",
        keyPoints: [
          "Ovaries produce ova.",
          "Oviducts transport the ovum.",
          "Fertilisation usually occurs in the oviduct.",
          "The uterus supports embryo development."
        ]
      },
      {
        id: "gametogenesis",
        title: "Gametogenesis and Menstrual Cycle",
        content: "Spermatogenesis produces sperm in the testes, while oogenesis produces female gametes in the ovaries. The menstrual cycle involves coordinated hormonal changes in the ovaries and uterus. Ovulation is generally associated with a surge in luteinising hormone.",
        keyPoints: [
          "Spermatogenesis occurs in seminiferous tubules.",
          "Oogenesis occurs in ovaries.",
          "FSH and LH regulate reproductive processes.",
          "LH surge triggers ovulation."
        ]
      },
      {
        id: "fertilisation-pregnancy",
        title: "Fertilisation and Pregnancy",
        content: "After fertilisation, the zygote undergoes cleavage and forms a blastocyst. Implantation occurs when the blastocyst becomes embedded in the uterine lining. The placenta supports exchange of materials between maternal and foetal blood and also functions as an endocrine tissue.",
        keyPoints: [
          "Fertilisation forms a zygote.",
          "Cleavage produces blastomeres.",
          "Blastocyst implantation occurs in the uterus.",
          "Placenta supports exchange and hormone secretion."
        ]
      }
    ],
    questions: [
      { id: "bio3", question: "Where does fertilisation normally occur in humans?", answer: "Fertilisation normally occurs at the ampullary-isthmic junction of the fallopian tube.", marks: 2, type: "Short Answer" },
      { id: "bio4", question: "State two functions of the placenta.", answer: "It facilitates exchange of nutrients, gases and waste materials between maternal and foetal blood, and secretes hormones that help maintain pregnancy.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "reproductive-health",
    title: "Reproductive Health",
    introduction: "Learn about reproductive health, contraception, infertility, assisted reproduction and sexually transmitted infections.",
    notes: [
      {
        id: "reproductive-health",
        title: "Meaning and Importance",
        content: "Reproductive health refers to physical, emotional, behavioural and social well-being in matters related to reproduction. Awareness, education, access to healthcare and responsible decision-making are important parts of reproductive health.",
        keyPoints: [
          "Reproductive health includes physical and social well-being.",
          "Education promotes informed decisions.",
          "Healthcare access is important.",
          "Awareness helps prevent infections and unintended pregnancies."
        ]
      },
      {
        id: "contraception",
        title: "Contraceptive Methods",
        content: "Contraceptive methods help prevent pregnancy. They include natural methods, barrier methods, intrauterine devices, hormonal methods and surgical methods. The choice of method should be based on accurate medical information and individual circumstances.",
        keyPoints: [
          "Barrier methods reduce the chance of sperm reaching the ovum.",
          "IUDs are placed inside the uterus by trained professionals.",
          "Hormonal methods affect reproductive processes.",
          "Condoms can reduce the risk of several sexually transmitted infections."
        ]
      },
      {
        id: "infertility-stis",
        title: "Infertility and STIs",
        content: "Infertility refers to difficulty in achieving pregnancy. Assisted reproductive technologies can help some individuals and couples. Sexually transmitted infections may affect reproductive health and require timely diagnosis and appropriate medical care.",
        keyPoints: [
          "Infertility can have multiple causes.",
          "ART includes methods such as IVF and ICSI.",
          "Some STIs may have no obvious symptoms.",
          "Medical diagnosis and treatment are important."
        ]
      }
    ],
    questions: [
      { id: "bio5", question: "What is reproductive health?", answer: "It is a state of physical, emotional, behavioural and social well-being in all aspects of reproduction.", marks: 2, type: "Short Answer" },
      { id: "bio6", question: "What is IVF?", answer: "In vitro fertilisation is an assisted reproductive technique in which fertilisation occurs outside the body under controlled conditions, followed by transfer of the resulting embryo or developmental stage.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "principles-of-inheritance-and-variation",
    title: "Principles of Inheritance and Variation",
    introduction: "Study Mendelian genetics, inheritance patterns, chromosome theory and genetic disorders.",
    notes: [
      {
        id: "mendel",
        title: "Mendel's Laws",
        content: "Gregor Mendel studied inheritance using pea plants. His work established the laws of dominance, segregation and independent assortment. A monohybrid cross studies one character, while a dihybrid cross studies two characters.",
        keyPoints: [
          "Law of dominance describes dominant and recessive alleles.",
          "Law of segregation states that alleles separate during gamete formation.",
          "Independent assortment applies to genes that assort independently.",
          "A monohybrid cross commonly gives a 3:1 phenotypic ratio in F2 under complete dominance."
        ]
      },
      {
        id: "inheritance-patterns",
        title: "Patterns of Inheritance",
        content: "Inheritance may be autosomal or sex-linked. Incomplete dominance produces an intermediate phenotype in heterozygotes. Codominance occurs when both alleles are expressed. The human ABO blood group system demonstrates multiple alleles and codominance.",
        keyPoints: [
          "Incomplete dominance produces an intermediate phenotype.",
          "Codominance expresses both alleles.",
          "ABO blood groups involve IA, IB and i alleles.",
          "Sex-linked traits are associated with sex chromosomes."
        ]
      },
      {
        id: "chromosomes-disorders",
        title: "Chromosomal Theory and Genetic Disorders",
        content: "The chromosome theory of inheritance connects genes with chromosomes. Mutations and changes in chromosome number can produce genetic disorders. Examples include Down syndrome, Turner syndrome and Klinefelter syndrome.",
        keyPoints: [
          "Genes are located on chromosomes.",
          "Mutations create changes in genetic material.",
          "Down syndrome involves trisomy 21.",
          "Turner syndrome commonly involves 45, X.",
          "Klinefelter syndrome commonly involves 47, XXY."
        ]
      }
    ],
    questions: [
      { id: "bio7", question: "State Mendel's law of segregation.", answer: "The two alleles of a gene separate during gamete formation, so each gamete receives only one allele.", marks: 2, type: "Short Answer" },
      { id: "bio8", question: "Differentiate between incomplete dominance and codominance.", answer: "In incomplete dominance, the heterozygote shows an intermediate phenotype. In codominance, both alleles are expressed clearly in the heterozygote.", marks: 3, type: "Short Answer" }
    ]
  },
  {
    id: "molecular-basis-of-inheritance",
    title: "Molecular Basis of Inheritance",
    introduction: "Explore DNA structure, replication, transcription, translation, gene regulation and the Human Genome Project.",
    notes: [
      {
        id: "dna-structure",
        title: "DNA Structure and Replication",
        content: "DNA is a double-helical molecule made of nucleotides. Each nucleotide contains deoxyribose sugar, phosphate and a nitrogenous base. Adenine pairs with thymine, while guanine pairs with cytosine. DNA replication is semiconservative.",
        keyPoints: [
          "DNA contains A, T, G and C.",
          "A pairs with T through two hydrogen bonds.",
          "G pairs with C through three hydrogen bonds.",
          "Replication is semiconservative."
        ]
      },
      {
        id: "gene-expression",
        title: "Transcription and Translation",
        content: "Transcription is the synthesis of RNA using a DNA template. Translation is the synthesis of a polypeptide using information carried by mRNA. Ribosomes read mRNA codons, and tRNA brings corresponding amino acids.",
        keyPoints: [
          "Transcription produces RNA.",
          "Translation produces a polypeptide.",
          "A codon consists of three nucleotides.",
          "tRNA carries amino acids."
        ]
      },
      {
        id: "gene-regulation",
        title: "Genetic Code and Gene Regulation",
        content: "The genetic code is triplet, degenerate and nearly universal. The lac operon in bacteria is an example of gene regulation. The Human Genome Project investigated the sequence and organisation of human genetic material.",
        keyPoints: [
          "A codon contains three bases.",
          "AUG commonly acts as the start codon.",
          "UAA, UAG and UGA are stop codons.",
          "The lac operon regulates genes involved in lactose utilisation."
        ]
      }
    ],
    questions: [
      { id: "bio9", question: "What is semiconservative DNA replication?", answer: "Each newly formed DNA molecule contains one parental strand and one newly synthesised strand.", marks: 2, type: "Short Answer" },
      { id: "bio10", question: "Differentiate between transcription and translation.", answer: "Transcription uses DNA as a template to synthesise RNA. Translation uses the codon sequence of mRNA to synthesise a polypeptide at ribosomes.", marks: 3, type: "Short Answer" }
    ]
  },
  {
    id: "evolution",
    title: "Evolution",
    introduction: "Understand the origin of life, evidence of evolution, natural selection and evolutionary mechanisms.",
    notes: [
      {
        id: "origin-life",
        title: "Origin of Life and Evidence",
        content: "Evolution describes changes in heritable characteristics of populations over generations. Evidence includes fossils, comparative anatomy, embryology and molecular similarities. The Miller-Urey experiment demonstrated that some organic molecules could form under simulated early-Earth conditions.",
        keyPoints: [
          "Fossils provide evidence of past life.",
          "Homologous organs indicate common ancestry.",
          "Analogous organs perform similar functions but have different evolutionary origins.",
          "Miller-Urey produced organic molecules under simulated conditions."
        ]
      },
      {
        id: "natural-selection",
        title: "Natural Selection",
        content: "Natural selection occurs when heritable variations influence survival and reproductive success. Over generations, advantageous inherited characteristics may become more common in a population. Darwin used natural selection to explain adaptation.",
        keyPoints: [
          "Variation exists within populations.",
          "Some variations influence reproductive success.",
          "Selection acts on heritable variation.",
          "Adaptation develops over generations."
        ]
      },
      {
        id: "evolution-mechanisms",
        title: "Evolutionary Mechanisms",
        content: "Evolutionary change can occur through mutation, recombination, gene flow, genetic drift and natural selection. Hardy-Weinberg equilibrium describes allele frequencies in an ideal population where specified evolutionary forces are absent.",
        keyPoints: [
          "Mutation creates new genetic variation.",
          "Gene flow transfers alleles between populations.",
          "Genetic drift causes random changes in allele frequency.",
          "Hardy-Weinberg equation: p² + 2pq + q² = 1."
        ]
      }
    ],
    questions: [
      { id: "bio11", question: "What are homologous organs?", answer: "Homologous organs have a similar basic structural plan and evolutionary origin but may perform different functions.", marks: 2, type: "Short Answer" },
      { id: "bio12", question: "State the Hardy-Weinberg principle.", answer: "In an ideal population without evolutionary influences, allele and genotype frequencies remain constant from generation to generation.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "human-health-and-disease",
    title: "Human Health and Disease",
    introduction: "Study immunity, pathogens, common diseases, cancer, allergies and substance misuse.",
    notes: [
      {
        id: "immunity",
        title: "Immune System",
        content: "The immune system protects the body against pathogens and harmful foreign substances. Innate immunity is present from birth and provides non-specific defence. Acquired immunity is specific and develops through exposure or immunisation.",
        keyPoints: [
          "Innate immunity is non-specific.",
          "Acquired immunity is antigen-specific.",
          "B lymphocytes produce antibodies.",
          "Memory cells help produce a faster secondary response."
        ]
      },
      {
        id: "diseases",
        title: "Common Human Diseases",
        content: "Human diseases may be caused by viruses, bacteria, protozoans, fungi or other agents. Examples include malaria caused by Plasmodium, typhoid caused by Salmonella Typhi and common cold caused by several viruses.",
        keyPoints: [
          "Malaria is caused by Plasmodium.",
          "Typhoid is caused by Salmonella Typhi.",
          "Common cold is caused by several viruses.",
          "Disease prevention includes hygiene and appropriate vaccination."
        ]
      },
      {
        id: "cancer-allergy",
        title: "Cancer and Allergies",
        content: "Cancer involves uncontrolled cell division and may result from genetic and environmental factors. Allergies are exaggerated immune responses to normally harmless substances called allergens. Diagnosis and treatment should be handled by qualified healthcare professionals.",
        keyPoints: [
          "Cancer involves uncontrolled cell growth.",
          "Tumours may be benign or malignant.",
          "Allergens trigger allergic responses.",
          "Immune responses involve specialised cells and signalling molecules."
        ]
      }
    ],
    questions: [
      { id: "bio13", question: "Differentiate between innate and acquired immunity.", answer: "Innate immunity is inborn and non-specific, whereas acquired immunity is specific to antigens and develops through exposure or immunisation.", marks: 3, type: "Short Answer" },
      { id: "bio14", question: "What is a vaccine?", answer: "A vaccine is a biological preparation that stimulates an immune response and helps the body develop protection against a particular disease.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "microbes-in-human-welfare",
    title: "Microbes in Human Welfare",
    introduction: "Explore the beneficial roles of microorganisms in food production, industry, sewage treatment and agriculture.",
    notes: [
      {
        id: "food-industry",
        title: "Microbes in Food and Industry",
        content: "Microorganisms are used in preparing curd, bread, cheese and fermented beverages. Industrial microorganisms produce useful products such as organic acids, enzymes and antibiotics. Fermentation is an important microbial process.",
        keyPoints: [
          "Lactobacillus helps convert milk into curd.",
          "Yeast is used in bread making.",
          "Microbes produce industrial enzymes.",
          "Some microorganisms produce antibiotics."
        ]
      },
      {
        id: "sewage-treatment",
        title: "Sewage Treatment",
        content: "Sewage treatment uses physical, chemical and biological processes to reduce pollutants. In secondary treatment, microorganisms form flocs and degrade organic matter. Anaerobic microbes can digest sludge and produce biogas.",
        keyPoints: [
          "Primary treatment removes suspended solids.",
          "Secondary treatment uses microorganisms.",
          "Flocs contain microbial communities.",
          "Anaerobic digestion can produce biogas."
        ]
      },
      {
        id: "agriculture",
        title: "Microbes in Agriculture",
        content: "Biofertilisers improve soil fertility through beneficial microorganisms. Rhizobium forms nitrogen-fixing associations with legume roots. Mycorrhizae help plants absorb minerals and water. Biocontrol agents can help manage pests and plant diseases.",
        keyPoints: [
          "Rhizobium fixes atmospheric nitrogen.",
          "Mycorrhizae support mineral uptake.",
          "Cyanobacteria can act as biofertilisers.",
          "Biocontrol uses biological organisms to manage pests."
        ]
      }
    ],
    questions: [
      { id: "bio15", question: "What are flocs in sewage treatment?", answer: "Flocs are masses of bacteria associated with fungal filaments that form mesh-like structures and help degrade organic matter.", marks: 2, type: "Short Answer" },
      { id: "bio16", question: "How does Rhizobium benefit leguminous plants?", answer: "Rhizobium lives in root nodules and fixes atmospheric nitrogen into forms that can be used by plants.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "biotechnology-principles-and-processes",
    title: "Biotechnology: Principles and Processes",
    introduction: "Learn recombinant DNA technology, restriction enzymes, cloning vectors and bioprocess engineering.",
    notes: [
      {
        id: "biotechnology-principles",
        title: "Principles of Biotechnology",
        content: "Modern biotechnology commonly uses genetic engineering and controlled maintenance of sterile conditions. Genetic engineering involves modifying genetic material to obtain desired characteristics or products.",
        keyPoints: [
          "Genetic engineering modifies genetic material.",
          "Sterile conditions prevent contamination.",
          "Biotechnology uses biological systems and organisms.",
          "Recombinant DNA contains DNA joined from different sources."
        ]
      },
      {
        id: "rDNA-tools",
        title: "Tools of Recombinant DNA Technology",
        content: "Restriction enzymes cut DNA at specific recognition sequences. DNA ligase joins DNA fragments. Cloning vectors carry foreign DNA into host cells. Common vectors include plasmids. Selectable markers help identify cells carrying the desired vector.",
        keyPoints: [
          "Restriction enzymes cut DNA.",
          "DNA ligase joins DNA fragments.",
          "Plasmids can act as cloning vectors.",
          "Selectable markers help identify transformants."
        ]
      },
      {
        id: "rDNA-process",
        title: "Steps in Recombinant DNA Technology",
        content: "A typical process involves isolating DNA, cutting DNA with suitable restriction enzymes, joining the desired fragment to a vector, introducing the recombinant DNA into a host, selecting successful transformants and obtaining the desired product.",
        keyPoints: [
          "Isolation of genetic material.",
          "Cutting DNA and vector.",
          "Ligation of the desired DNA fragment.",
          "Introduction into a host cell.",
          "Selection and product formation."
        ]
      }
    ],
    questions: [
      { id: "bio17", question: "What is the role of restriction endonucleases?", answer: "Restriction endonucleases recognise specific DNA sequences and cut DNA at or near those recognition sites.", marks: 2, type: "Short Answer" },
      { id: "bio18", question: "What is a cloning vector?", answer: "A cloning vector is a DNA molecule used to carry foreign DNA into a host cell so that the DNA can be replicated.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "biotechnology-and-its-applications",
    title: "Biotechnology and Its Applications",
    introduction: "Understand biotechnology applications in agriculture, medicine, diagnosis and environmental management.",
    notes: [
      {
        id: "agricultural-biotech",
        title: "Applications in Agriculture",
        content: "Genetic engineering can introduce desired traits into crop plants. Bt crops contain genes derived from Bacillus thuringiensis that help protect plants against certain insect pests. Biotechnology can also support improved nutritional quality and crop productivity.",
        keyPoints: [
          "Bt crops can resist certain insect pests.",
          "Bt genes originate from Bacillus thuringiensis.",
          "Genetic engineering can improve crop traits.",
          "Biofortification improves nutritional quality."
        ]
      },
      {
        id: "medical-biotech",
        title: "Applications in Medicine",
        content: "Biotechnology is used to produce therapeutic proteins, vaccines and diagnostic tools. Recombinant human insulin is produced using genetically engineered microorganisms. Molecular diagnosis can identify disease-associated genetic material.",
        keyPoints: [
          "Recombinant DNA technology can produce insulin.",
          "Vaccines stimulate protective immune responses.",
          "Molecular diagnosis can detect pathogens.",
          "Biotechnology supports development of therapeutic products."
        ]
      },
      {
        id: "gene-therapy",
        title: "Gene Therapy and Ethical Issues",
        content: "Gene therapy aims to treat disease by introducing, replacing or modifying genetic material in cells. Biotechnology also raises questions about biosafety, ethical use, intellectual property and environmental impact.",
        keyPoints: [
          "Gene therapy targets genetic causes of disease.",
          "Biosafety assessment is important.",
          "Ethical review supports responsible use.",
          "Biotechnology applications require appropriate regulation."
        ]
      }
    ],
    questions: [
      { id: "bio19", question: "What is Bt cotton?", answer: "Bt cotton is a genetically modified cotton variety containing genes from Bacillus thuringiensis that help protect it against certain insect pests.", marks: 2, type: "Short Answer" },
      { id: "bio20", question: "What is gene therapy?", answer: "Gene therapy is a medical approach that aims to treat disease by introducing, replacing or modifying genetic material in a patient's cells.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "organisms-and-populations",
    title: "Organisms and Populations",
    introduction: "Study environmental factors, adaptations, population attributes and population interactions.",
    notes: [
      {
        id: "organism-environment",
        title: "Organisms and Their Environment",
        content: "Organisms interact with abiotic factors such as temperature, water, light and soil. They may respond through regulation, conformity, migration or suspension of activity. Adaptations help organisms survive and reproduce in particular environments.",
        keyPoints: [
          "Temperature and water are important abiotic factors.",
          "Regulators maintain internal conditions.",
          "Conformers show internal changes with environmental conditions.",
          "Adaptations improve survival and reproductive success."
        ]
      },
      {
        id: "population-attributes",
        title: "Population Attributes",
        content: "A population is a group of individuals of the same species living in a particular area. Population attributes include density, natality, mortality, age distribution and sex ratio. Population growth depends on births, deaths, immigration and emigration.",
        keyPoints: [
          "Natality adds individuals through births.",
          "Mortality removes individuals through deaths.",
          "Immigration increases population size.",
          "Emigration decreases population size."
        ]
      },
      {
        id: "interactions",
        title: "Population Interactions",
        content: "Organisms interact through predation, competition, parasitism, mutualism and commensalism. These interactions influence population size, distribution and community structure.",
        keyPoints: [
          "Mutualism benefits both species.",
          "Commensalism benefits one without significantly affecting the other.",
          "Parasitism benefits the parasite at the host's expense.",
          "Competition occurs when organisms require limited resources."
        ]
      }
    ],
    questions: [
      { id: "bio21", question: "Differentiate between mutualism and parasitism.", answer: "In mutualism, both interacting species benefit. In parasitism, the parasite benefits while the host is harmed.", marks: 2, type: "Short Answer" },
      { id: "bio22", question: "Name four population attributes.", answer: "Population density, natality, mortality and age distribution are four population attributes.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "ecosystem",
    title: "Ecosystem",
    introduction: "Understand ecosystem structure, productivity, decomposition, energy flow and ecological pyramids.",
    notes: [
      {
        id: "ecosystem-structure",
        title: "Structure and Components",
        content: "An ecosystem consists of living organisms and their physical environment interacting as a functional unit. Producers capture energy, consumers obtain energy by feeding on other organisms, and decomposers break down dead organic matter.",
        keyPoints: [
          "Producers are usually autotrophs.",
          "Consumers obtain energy from other organisms.",
          "Decomposers recycle nutrients.",
          "Ecosystems contain biotic and abiotic components."
        ]
      },
      {
        id: "productivity-decomposition",
        title: "Productivity and Decomposition",
        content: "Primary productivity is the rate at which producers generate organic matter. Gross primary productivity is the total rate of photosynthesis, while net primary productivity is GPP minus respiration by producers. Decomposition breaks down dead organic matter and releases nutrients.",
        keyPoints: [
          "NPP = GPP − R.",
          "Decomposition involves fragmentation, leaching and catabolism.",
          "Temperature and moisture affect decomposition.",
          "Nutrients return to the environment through decomposition."
        ]
      },
      {
        id: "energy-pyramids",
        title: "Energy Flow and Ecological Pyramids",
        content: "Energy flows through trophic levels in an ecosystem. According to the ten per cent law, approximately ten per cent of energy at one trophic level is transferred to the next. Ecological pyramids represent numbers, biomass or energy across trophic levels.",
        keyPoints: [
          "Energy flow is unidirectional.",
          "Only a small fraction of energy passes to the next trophic level.",
          "Energy pyramids are always upright.",
          "Food chains connect feeding relationships."
        ]
      }
    ],
    questions: [
      { id: "bio23", question: "Define net primary productivity.", answer: "Net primary productivity is the rate of biomass production by producers after subtracting the energy used in their respiration. NPP = GPP − R.", marks: 2, type: "Short Answer" },
      { id: "bio24", question: "State the ten per cent law.", answer: "Approximately ten per cent of the energy available at one trophic level is transferred to the next trophic level.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "biodiversity-and-conservation",
    title: "Biodiversity and Conservation",
    introduction: "Study biodiversity levels, patterns, threats and conservation strategies.",
    notes: [
      {
        id: "biodiversity-levels",
        title: "Levels and Patterns of Biodiversity",
        content: "Biodiversity refers to the variety of life. It can be studied at genetic, species and ecosystem levels. Species richness generally increases towards the equator. The species-area relationship describes how species richness tends to increase with sampled area.",
        keyPoints: [
          "Genetic diversity occurs within a species.",
          "Species diversity concerns variety of species.",
          "Ecological diversity concerns ecosystems.",
          "Species-area relationship is commonly expressed as S = CA^Z."
        ]
      },
      {
        id: "biodiversity-loss",
        title: "Threats to Biodiversity",
        content: "Major threats include habitat loss and fragmentation, overexploitation, invasive alien species and co-extinctions. Human activities can reduce populations and disrupt ecological relationships.",
        keyPoints: [
          "Habitat loss is a major cause of biodiversity decline.",
          "Overexploitation reduces populations.",
          "Invasive species can displace native species.",
          "Co-extinction occurs when dependent species disappear."
        ]
      },
      {
        id: "conservation",
        title: "Conservation Strategies",
        content: "In-situ conservation protects species in their natural habitats through protected areas such as national parks and wildlife sanctuaries. Ex-situ conservation protects species outside their natural habitats through facilities such as botanical gardens, zoos and seed banks.",
        keyPoints: [
          "In-situ conservation protects natural habitats.",
          "Ex-situ conservation occurs outside natural habitats.",
          "National parks support in-situ conservation.",
          "Seed banks support ex-situ conservation."
        ]
      }
    ],
    questions: [
      { id: "bio25", question: "Differentiate between in-situ and ex-situ conservation.", answer: "In-situ conservation protects organisms in their natural habitats, while ex-situ conservation protects them outside their natural habitats.", marks: 2, type: "Short Answer" },
      { id: "bio26", question: "Name the four major causes of biodiversity loss often called the evil quartet.", answer: "Habitat loss and fragmentation, overexploitation, alien species invasions and co-extinctions.", marks: 2, type: "Short Answer" }
    ]
  }
];

export default biologyChapters;
