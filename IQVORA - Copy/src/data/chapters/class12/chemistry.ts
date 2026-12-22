
import type { ChapterContent } from "../../types";

export const chemistryChapters: ChapterContent[] = [
  {
    id: "solutions",
    title: "Solutions",
    introduction: "Study types of solutions, concentration terms, solubility and colligative properties.",
    notes: [
      {
        id: "solution-basics",
        title: "Types and Concentration of Solutions",
        content: "A solution is a homogeneous mixture of two or more components. The component present in larger quantity is generally called the solvent, while the other component is the solute. Concentration can be expressed as mass percentage, volume percentage, parts per million, mole fraction, molarity and molality.",
        keyPoints: [
          "Molarity (M) = moles of solute / volume of solution in litres.",
          "Molality (m) = moles of solute / mass of solvent in kg.",
          "Mole fraction is the ratio of component moles to total moles.",
          "Molarity changes with temperature; molality does not."
        ]
      },
      {
        id: "solubility",
        title: "Solubility and Henry's Law",
        content: "Solubility is the maximum amount of solute that dissolves in a given amount of solvent under specified conditions. Henry's law states that the partial pressure of a gas above a solution is proportional to its mole fraction in the solution: p = KH x.",
        keyPoints: [
          "Gas solubility generally increases with pressure.",
          "Henry's law: p = KH x.",
          "Temperature affects solubility.",
          "The value of KH depends on the gas, solvent and temperature."
        ]
      },
      {
        id: "colligative",
        title: "Colligative Properties",
        content: "Colligative properties depend on the number of solute particles rather than their chemical identity. The four main properties are relative lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure.",
        keyPoints: [
          "Elevation: ΔTb = Kb m.",
          "Depression: ΔTf = Kf m.",
          "Osmotic pressure: π = CRT.",
          "Van't Hoff factor accounts for association or dissociation."
        ]
      }
    ],
    questions: [
      { id: "ch1", question: "Differentiate between molarity and molality.", answer: "Molarity is the number of moles of solute per litre of solution, whereas molality is the number of moles of solute per kilogram of solvent. Molarity depends on temperature because volume changes, while molality is temperature-independent.", marks: 3, type: "Short Answer" },
      { id: "ch2", question: "What are colligative properties?", answer: "They are properties of dilute solutions that depend on the number of solute particles rather than their chemical nature. Examples include elevation of boiling point and depression of freezing point.", marks: 2, type: "Short Answer" },
      { id: "ch3", question: "Calculate the molarity of a solution containing 0.5 mol solute in 250 mL solution.", answer: "Molarity = moles / volume in litres = 0.5 / 0.25 = 2 M.", explanation: "Convert 250 mL into 0.25 L before substituting.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "electrochemistry",
    title: "Electrochemistry",
    introduction: "Understand electrochemical cells, electrode potentials, the Nernst equation, conductivity and electrolysis.",
    notes: [
      {
        id: "electrochemical-cells",
        title: "Electrochemical Cells",
        content: "An electrochemical cell converts chemical energy into electrical energy through a spontaneous redox reaction. Oxidation occurs at the anode and reduction at the cathode. In a galvanic cell, electrons flow through the external circuit from anode to cathode.",
        keyPoints: [
          "Anode: oxidation.",
          "Cathode: reduction.",
          "Electrons flow from anode to cathode.",
          "Cell potential: E°cell = E°cathode - E°anode."
        ]
      },
      {
        id: "nernst",
        title: "Nernst Equation",
        content: "The Nernst equation relates electrode potential to concentration and temperature. At 298 K, Ecell = E°cell - (0.0591/n) log Q, where n is the number of electrons transferred and Q is the reaction quotient.",
        keyPoints: [
          "Ecell = E°cell - (0.0591/n) log Q at 298 K.",
          "Q is the reaction quotient.",
          "n represents electrons transferred.",
          "A positive cell potential indicates a spontaneous cell reaction under the stated conditions."
        ]
      },
      {
        id: "conductance",
        title: "Conductance and Electrolysis",
        content: "Resistance opposes the flow of current, while conductance is its reciprocal. Conductivity is the conductance of a solution of specified geometry. Molar conductivity is conductivity multiplied by 1000 and divided by concentration when concentration is in mol L−1. Faraday's laws relate the amount of substance deposited to the charge passed.",
        keyPoints: [
          "G = 1/R.",
          "Conductivity: κ = G × cell constant.",
          "Λm = κ × 1000 / C.",
          "Charge Q = It.",
          "Faraday constant is approximately 96500 C mol−1."
        ]
      }
    ],
    questions: [
      { id: "ch4", question: "What happens at the anode and cathode?", answer: "Oxidation occurs at the anode and reduction occurs at the cathode.", marks: 2, type: "Short Answer" },
      { id: "ch5", question: "Write the Nernst equation at 298 K.", answer: "Ecell = E°cell - (0.0591/n) log Q.", marks: 2, type: "Short Answer" },
      { id: "ch6", question: "A current of 2 A flows for 10 seconds. Calculate the charge passed.", answer: "Q = It = 2 × 10 = 20 C.", explanation: "Charge is the product of current and time.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "chemical-kinetics",
    title: "Chemical Kinetics",
    introduction: "Learn reaction rates, rate laws, order, molecularity, integrated rate equations and activation energy.",
    notes: [
      {
        id: "reaction-rate",
        title: "Rate of Reaction",
        content: "Chemical kinetics studies the rates of chemical reactions and the factors affecting them. For a reaction aA + bB → products, the rate can be expressed as -1/a × Δ[A]/Δt or -1/b × Δ[B]/Δt. The negative sign indicates the decrease in reactant concentration.",
        keyPoints: [
          "Rate is change in concentration per unit time.",
          "Reactant concentration decreases with time.",
          "Product concentration increases with time.",
          "Common unit: mol L−1 s−1."
        ]
      },
      {
        id: "rate-law",
        title: "Rate Law and Order",
        content: "For a reaction, the experimentally determined rate law may be rate = k[A]^m[B]^n. The overall order is m+n. The rate constant k is independent of reactant concentrations at a fixed temperature, although it changes with temperature.",
        keyPoints: [
          "Order is the sum of powers in the rate law.",
          "Order is determined experimentally.",
          "Order can be zero, fractional or an integer.",
          "Rate constant units depend on reaction order."
        ]
      },
      {
        id: "integrated-rate",
        title: "First-Order Reactions and Arrhenius Equation",
        content: "For a first-order reaction, k = (2.303/t) log([R]0/[R]). Its half-life is t1/2 = 0.693/k. The Arrhenius equation is k = Ae^(-Ea/RT), relating the rate constant to activation energy and temperature.",
        keyPoints: [
          "First-order half-life = 0.693/k.",
          "First-order rate constant has unit s−1.",
          "Activation energy is the minimum energy barrier for a reaction pathway.",
          "A catalyst provides an alternative pathway with lower activation energy."
        ]
      }
    ],
    questions: [
      { id: "ch7", question: "Define the order of a reaction.", answer: "The order of a reaction is the sum of the powers of concentration terms in its experimentally determined rate law.", marks: 2, type: "Short Answer" },
      { id: "ch8", question: "Write the half-life expression for a first-order reaction.", answer: "t1/2 = 0.693/k.", marks: 2, type: "Short Answer" },
      { id: "ch9", question: "Why does a catalyst increase the reaction rate?", answer: "A catalyst provides an alternative reaction pathway with lower activation energy, increasing the fraction of effective collisions.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "d-and-f-block-elements",
    title: "The d- and f-Block Elements",
    introduction: "Study transition elements, their electronic configurations, oxidation states and important compounds.",
    notes: [
      {
        id: "transition-elements",
        title: "Transition Elements",
        content: "Transition elements are elements whose atoms or common ions have partially filled d subshells. They often show variable oxidation states, coloured ions, catalytic behaviour, complex formation and magnetic properties.",
        keyPoints: [
          "Transition elements generally have partially filled d orbitals.",
          "They commonly show variable oxidation states.",
          "Many transition-metal ions are coloured.",
          "They frequently form coordination compounds."
        ]
      },
      {
        id: "d-block-properties",
        title: "General Properties",
        content: "Transition metals often have high melting points, high densities and good conductivity. Their magnetic behaviour depends on the number of unpaired electrons. Their ions may be coloured due to electronic transitions involving d orbitals.",
        keyPoints: [
          "Unpaired electrons contribute to paramagnetism.",
          "All paired electrons result in diamagnetism.",
          "Catalytic activity is common.",
          "Variable oxidation states arise from similar energies of ns and (n−1)d electrons."
        ]
      },
      {
        id: "f-block",
        title: "Lanthanoids and Actinoids",
        content: "Lanthanoids involve filling of 4f orbitals, while actinoids involve filling of 5f orbitals. Lanthanoids commonly show the +3 oxidation state. Actinoids show a wider range of oxidation states and most are radioactive.",
        keyPoints: [
          "Lanthanoids involve 4f orbitals.",
          "Actinoids involve 5f orbitals.",
          "Lanthanoid contraction is the gradual decrease in size across the series.",
          "Most actinoids are radioactive."
        ]
      }
    ],
    questions: [
      { id: "ch10", question: "Why do transition elements show variable oxidation states?", answer: "The energies of their ns and (n−1)d orbitals are relatively close, allowing different numbers of electrons to participate in bonding.", marks: 2, type: "Short Answer" },
      { id: "ch11", question: "What is lanthanoid contraction?", answer: "It is the gradual decrease in the atomic and ionic radii of lanthanoids with increasing atomic number due to the imperfect shielding of nuclear charge by 4f electrons.", marks: 3, type: "Short Answer" },
      { id: "ch12", question: "Why are many transition-metal compounds coloured?", answer: "Many transition-metal ions have partially filled d orbitals and absorb certain wavelengths of visible light during electronic transitions.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "coordination-compounds",
    title: "Coordination Compounds",
    introduction: "Understand ligands, coordination number, nomenclature, bonding and isomerism.",
    notes: [
      {
        id: "coordination-basics",
        title: "Basic Terms",
        content: "A coordination compound contains a central metal atom or ion surrounded by ligands. Ligands donate electron pairs to the central metal. The coordination number is the number of donor atoms directly bonded to the central metal.",
        keyPoints: [
          "Central metal accepts electron pairs from ligands.",
          "Ligands donate electron pairs.",
          "Coordination number counts directly attached donor atoms.",
          "Chelating ligands attach through multiple donor atoms."
        ]
      },
      {
        id: "nomenclature",
        title: "IUPAC Nomenclature",
        content: "In naming coordination compounds, name the cation before the anion. Within a complex, ligand names are written before the metal name. The oxidation state of the central metal is shown in Roman numerals in parentheses.",
        keyPoints: [
          "Name cation before anion.",
          "Ligands are named before the central metal.",
          "Use prefixes to indicate ligand numbers.",
          "Write oxidation state in Roman numerals."
        ]
      },
      {
        id: "isomerism",
        title: "Bonding and Isomerism",
        content: "Coordination compounds can show structural isomerism and stereoisomerism. Geometrical isomerism includes cis-trans arrangements. Optical isomers are non-superimposable mirror images. Valence bond theory helps explain hybridisation and geometry.",
        keyPoints: [
          "Structural isomers differ in connectivity.",
          "Geometrical isomers differ in spatial arrangement.",
          "Optical isomers are non-superimposable mirror images.",
          "Geometry depends on the coordination environment."
        ]
      }
    ],
    questions: [
      { id: "ch13", question: "Define a ligand.", answer: "A ligand is an ion or molecule that donates one or more electron pairs to a central metal atom or ion to form coordinate bonds.", marks: 2, type: "Short Answer" },
      { id: "ch14", question: "What is the coordination number of cobalt in [Co(NH3)6]Cl3?", answer: "The coordination number is 6 because six ammonia ligands are directly bonded to cobalt.", marks: 2, type: "Short Answer" },
      { id: "ch15", question: "What is geometrical isomerism?", answer: "It is a type of stereoisomerism in which compounds have the same connectivity but differ in the spatial arrangement of ligands, such as cis and trans forms.", marks: 3, type: "Short Answer" }
    ]
  },
  {
    id: "haloalkanes-and-haloarenes",
    title: "Haloalkanes and Haloarenes",
    introduction: "Study the structure, nomenclature, preparation and chemical reactions of organic halogen compounds.",
    notes: [
      {
        id: "organic-halides",
        title: "Classification and Structure",
        content: "Haloalkanes contain halogen atoms attached to saturated carbon atoms, while haloarenes contain halogens directly attached to aromatic rings. They are classified as primary, secondary or tertiary according to the carbon attached to the halogen.",
        keyPoints: [
          "Halogens include F, Cl, Br and I.",
          "Haloalkanes contain an sp3 carbon-halogen bond.",
          "Haloarenes have halogen directly attached to an aromatic ring.",
          "Classification depends on the carbon bearing the halogen."
        ]
      },
      {
        id: "substitution",
        title: "Nucleophilic Substitution",
        content: "Nucleophilic substitution reactions involve replacement of a leaving group by a nucleophile. SN1 reactions proceed through a carbocation intermediate and their rate depends on substrate concentration. SN2 reactions occur in a single concerted step and their rate depends on both substrate and nucleophile concentrations.",
        keyPoints: [
          "SN1 is a two-step mechanism.",
          "SN2 is a one-step mechanism.",
          "Tertiary substrates commonly favour SN1 conditions.",
          "Primary substrates commonly favour SN2 conditions."
        ]
      },
      {
        id: "halo-reactions",
        title: "Important Reactions",
        content: "Haloalkanes undergo substitution and elimination reactions. In elimination, a hydrogen and halogen are removed from adjacent carbon atoms to form an alkene. Haloarenes are generally less reactive towards nucleophilic substitution because the carbon-halogen bond has partial double-bond character.",
        keyPoints: [
          "Substitution replaces the halogen.",
          "Elimination can form alkenes.",
          "Haloarenes resist ordinary nucleophilic substitution.",
          "Reaction conditions affect the major product."
        ]
      }
    ],
    questions: [
      { id: "ch16", question: "Differentiate between SN1 and SN2 reactions.", answer: "SN1 is a two-step reaction involving a carbocation intermediate, and its rate depends on the substrate concentration. SN2 is a one-step concerted reaction, and its rate depends on both substrate and nucleophile concentrations.", marks: 3, type: "Short Answer" },
      { id: "ch17", question: "Why are haloarenes less reactive towards nucleophilic substitution?", answer: "Resonance gives the carbon-halogen bond partial double-bond character, making it shorter and stronger than a typical haloalkane carbon-halogen bond.", marks: 3, type: "Short Answer" }
    ]
  },
  {
    id: "alcohols-phenols-and-ethers",
    title: "Alcohols, Phenols and Ethers",
    introduction: "Understand the structure, preparation, properties and reactions of compounds containing oxygen functional groups.",
    notes: [
      {
        id: "oxygen-compounds",
        title: "Classification and Structure",
        content: "Alcohols contain a hydroxyl group attached to a saturated carbon atom. Phenols contain a hydroxyl group directly attached to an aromatic ring. Ethers contain an oxygen atom bonded to two carbon groups. Their physical and chemical properties depend on their structures and intermolecular forces.",
        keyPoints: [
          "Alcohol functional group: –OH.",
          "Phenol has –OH directly attached to an aromatic ring.",
          "Ether functional group: R–O–R'.",
          "Hydrogen bonding affects boiling points."
        ]
      },
      {
        id: "alcohol-reactions",
        title: "Alcohols and Their Reactions",
        content: "Alcohols can undergo oxidation, dehydration and reactions involving replacement of the hydroxyl group. Primary alcohols can be oxidised to aldehydes and further to carboxylic acids. Secondary alcohols generally form ketones on oxidation.",
        keyPoints: [
          "Primary alcohols can form aldehydes and acids.",
          "Secondary alcohols form ketones on oxidation.",
          "Dehydration produces alkenes.",
          "Alcohols can react with active metals to release hydrogen."
        ]
      },
      {
        id: "phenols-ethers",
        title: "Phenols and Ethers",
        content: "Phenol is more acidic than ordinary alcohols because its conjugate base, the phenoxide ion, is resonance-stabilised. Phenols undergo electrophilic substitution reactions. Ethers can be cleaved by strong hydrogen halides under suitable conditions.",
        keyPoints: [
          "Phenol is more acidic than ethanol.",
          "Phenoxide ion is resonance-stabilised.",
          "Phenols undergo electrophilic substitution.",
          "Ethers can undergo cleavage with HI or HBr."
        ]
      }
    ],
    questions: [
      { id: "ch18", question: "Why is phenol more acidic than ethanol?", answer: "The phenoxide ion formed after loss of H+ is stabilised by resonance, whereas the ethoxide ion does not have comparable resonance stabilisation.", marks: 3, type: "Short Answer" },
      { id: "ch19", question: "What is the product of oxidation of a secondary alcohol?", answer: "A secondary alcohol generally forms a ketone on oxidation.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "aldehydes-ketones-and-carboxylic-acids",
    title: "Aldehydes, Ketones and Carboxylic Acids",
    introduction: "Study carbonyl compounds, their preparation, nucleophilic addition, oxidation, reduction and acidity.",
    notes: [
      {
        id: "carbonyl",
        title: "Carbonyl Compounds",
        content: "Aldehydes contain the –CHO group, while ketones contain a carbonyl group between two carbon groups. The carbonyl carbon is electrophilic because the C=O bond is polar. Nucleophiles can attack this carbon.",
        keyPoints: [
          "Aldehyde group: –CHO.",
          "Ketone group: >C=O.",
          "Carbonyl carbon is electrophilic.",
          "Aldehydes are generally more reactive than ketones towards nucleophilic addition."
        ]
      },
      {
        id: "carbonyl-reactions",
        title: "Important Reactions",
        content: "Aldehydes can be oxidised to carboxylic acids, while ketones resist mild oxidation. Both can undergo reduction to alcohols. Aldehydes and suitable methyl ketones give characteristic reactions such as Tollens' test and the iodoform test, respectively.",
        keyPoints: [
          "Tollens' reagent gives a silver mirror with suitable aldehydes.",
          "Aldehydes can be oxidised to acids.",
          "Reduction of aldehydes gives primary alcohols.",
          "Reduction of ketones gives secondary alcohols."
        ]
      },
      {
        id: "carboxylic-acids",
        title: "Carboxylic Acids",
        content: "Carboxylic acids contain the –COOH group. They are acidic because the carboxylate ion formed after loss of a proton is resonance-stabilised. They react with alcohols in the presence of an acid catalyst to form esters.",
        keyPoints: [
          "Functional group: –COOH.",
          "Carboxylate ions are resonance-stabilised.",
          "Esterification produces an ester and water.",
          "Electron-withdrawing groups generally increase acidity."
        ]
      }
    ],
    questions: [
      { id: "ch20", question: "Why are aldehydes generally more reactive than ketones towards nucleophilic addition?", answer: "Aldehydes have less steric hindrance and a smaller electron-donating effect from carbon groups than ketones, making the carbonyl carbon more accessible and more electrophilic.", marks: 3, type: "Short Answer" },
      { id: "ch21", question: "What is esterification?", answer: "Esterification is the reaction of a carboxylic acid with an alcohol, usually in the presence of an acid catalyst, to form an ester and water.", marks: 2, type: "Short Answer" },
      { id: "ch22", question: "Which test is commonly used to identify aldehydes?", answer: "Tollens' test is commonly used. Suitable aldehydes reduce Tollens' reagent to produce a silver mirror.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "amines",
    title: "Amines",
    introduction: "Explore classification, nomenclature, preparation, basicity and chemical reactions of amines.",
    notes: [
      {
        id: "amine-basics",
        title: "Classification and Structure",
        content: "Amines are derivatives of ammonia in which one or more hydrogen atoms are replaced by alkyl or aryl groups. They are classified as primary, secondary and tertiary amines according to the number of carbon groups attached to nitrogen.",
        keyPoints: [
          "Primary amine: RNH2.",
          "Secondary amine: R2NH.",
          "Tertiary amine: R3N.",
          "Nitrogen has a lone pair of electrons."
        ]
      },
      {
        id: "amine-basicity",
        title: "Basic Nature of Amines",
        content: "Amines act as bases because the nitrogen atom has a lone pair that can accept a proton. Their basicity depends on the availability of this lone pair, solvent effects and the nature of groups attached to nitrogen.",
        keyPoints: [
          "Amines accept protons.",
          "The nitrogen lone pair is responsible for basicity.",
          "Electron-donating groups can increase electron density on nitrogen.",
          "Aniline is less basic than many aliphatic amines because its lone pair is delocalised into the aromatic ring."
        ]
      },
      {
        id: "diazonium",
        title: "Diazonium Salts and Reactions",
        content: "Primary aromatic amines react with nitrous acid at low temperatures to form diazonium salts. Diazonium salts are useful intermediates in preparing substituted aromatic compounds and azo dyes.",
        keyPoints: [
          "Diazotisation is carried out at low temperature.",
          "Benzene diazonium chloride is an important intermediate.",
          "Diazonium groups can be replaced by other groups.",
          "Azo coupling produces coloured compounds."
        ]
      }
    ],
    questions: [
      { id: "ch23", question: "Why is aniline less basic than ethylamine?", answer: "In aniline, the nitrogen lone pair is delocalised into the benzene ring through resonance, making it less available for protonation. In ethylamine, the lone pair is more localised.", marks: 3, type: "Short Answer" },
      { id: "ch24", question: "What is diazotisation?", answer: "Diazotisation is the conversion of a primary aromatic amine into a diazonium salt using nitrous acid at low temperature.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "biomolecules",
    title: "Biomolecules",
    introduction: "Study carbohydrates, proteins, enzymes, vitamins and nucleic acids.",
    notes: [
      {
        id: "carbohydrates",
        title: "Carbohydrates",
        content: "Carbohydrates are biomolecules that include polyhydroxy aldehydes, polyhydroxy ketones and substances that yield these compounds on hydrolysis. They are classified as monosaccharides, oligosaccharides and polysaccharides.",
        keyPoints: [
          "Glucose is an aldohexose.",
          "Fructose is a ketohexose.",
          "Sucrose is a disaccharide.",
          "Starch and cellulose are polysaccharides."
        ]
      },
      {
        id: "proteins",
        title: "Proteins and Enzymes",
        content: "Proteins are polymers of amino acids joined by peptide bonds. Their structure is described at primary, secondary, tertiary and quaternary levels. Enzymes are biological catalysts that speed up biochemical reactions.",
        keyPoints: [
          "Amino acids are protein building blocks.",
          "Peptide bonds connect amino acids.",
          "Protein structure affects function.",
          "Enzymes are biological catalysts."
        ]
      },
      {
        id: "vitamins-nucleic",
        title: "Vitamins and Nucleic Acids",
        content: "Vitamins are organic compounds required in small amounts for normal metabolism. Nucleic acids are polymers of nucleotides. DNA stores hereditary information, while RNA plays several roles in gene expression and protein synthesis.",
        keyPoints: [
          "Vitamins are classified as fat-soluble or water-soluble.",
          "DNA contains deoxyribose sugar.",
          "RNA contains ribose sugar.",
          "A nucleotide contains a sugar, nitrogenous base and phosphate group."
        ]
      }
    ],
    questions: [
      { id: "ch25", question: "What is a peptide bond?", answer: "A peptide bond is the amide linkage, –CO–NH–, formed between the carboxyl group of one amino acid and the amino group of another.", marks: 2, type: "Short Answer" },
      { id: "ch26", question: "Differentiate between DNA and RNA.", answer: "DNA contains deoxyribose sugar and usually exists as a double-stranded molecule. RNA contains ribose sugar and is usually single-stranded.", marks: 3, type: "Short Answer" },
      { id: "ch27", question: "What are enzymes?", answer: "Enzymes are biological catalysts, generally proteins, that increase the rate of biochemical reactions without being consumed in the overall reaction.", marks: 2, type: "Short Answer" }
    ]
  }
];

export default chemistryChapters;
