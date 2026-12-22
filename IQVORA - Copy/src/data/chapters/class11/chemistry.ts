
import type { ChapterContent } from "../../types";

export const chemistryChapters: ChapterContent[] = [
  {
    id: "some-basic-concepts-of-chemistry",
    title: "Some Basic Concepts of Chemistry",
    introduction: "Learn the fundamental laws, mole concept, chemical calculations and stoichiometry used throughout chemistry.",
    notes: [
      {
        id: "basic-laws",
        title: "Laws of Chemical Combination",
        content: "The law of conservation of mass states that mass is neither created nor destroyed in a chemical reaction. The law of definite proportions states that a pure compound always contains the same elements in a fixed proportion by mass. The law of multiple proportions applies when two elements form more than one compound.",
        keyPoints: ["Conservation of mass: total mass remains constant.", "Definite proportions: fixed mass ratio in a compound.", "Multiple proportions: simple whole-number mass ratios.", "Gay-Lussac's law concerns combining volumes of gases."]
      },
      {
        id: "mole-concept",
        title: "Mole Concept and Avogadro Constant",
        content: "One mole contains approximately 6.022 × 10²³ elementary entities. This number is called the Avogadro constant. The number of moles is calculated using n = given mass / molar mass. For gases, the ideal gas equation PV = nRT connects pressure, volume, temperature and amount.",
        keyPoints: ["1 mole = 6.022 × 10²³ entities.", "n = mass / molar mass.", "Number of particles = n × NA.", "At 273.15 K and 1 atm, ideal gas molar volume is approximately 22.4 L."]
      },
      {
        id: "concentration",
        title: "Concentration and Stoichiometry",
        content: "Molarity is the number of moles of solute per litre of solution. Molality is the number of moles of solute per kilogram of solvent. Mole fraction is the ratio of moles of one component to total moles. Stoichiometry uses balanced chemical equations to calculate reactant and product quantities.",
        keyPoints: ["Molarity (M) = moles of solute / volume of solution in litres.", "Molality (m) = moles of solute / mass of solvent in kg.", "Mole fraction = component moles / total moles.", "The limiting reagent is consumed first."]
      }
    ],
    questions: [
      { id: "chem1", question: "Define one mole.", answer: "One mole is the amount of substance containing exactly 6.02214076 × 10²³ specified elementary entities.", marks: 2, type: "Short Answer" },
      { id: "chem2", question: "Calculate the number of moles in 18 g of water. (Molar mass = 18 g mol⁻¹)", answer: "n = given mass / molar mass = 18 / 18 = 1 mol.", marks: 2, type: "Short Answer" },
      { id: "chem3", question: "What is a limiting reagent?", answer: "The limiting reagent is the reactant that gets completely consumed first in a chemical reaction. It determines the maximum amount of product that can be formed.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "structure-of-atom",
    title: "Structure of Atom",
    introduction: "Study atomic models, subatomic particles, electromagnetic radiation, quantum numbers and electronic configuration.",
    notes: [
      {
        id: "atomic-models",
        title: "Atomic Models",
        content: "Thomson proposed the plum-pudding model. Rutherford's alpha-particle scattering experiment established the existence of a small, dense, positively charged nucleus. Bohr proposed that electrons occupy specific permitted energy levels and can move between them by absorbing or emitting energy.",
        keyPoints: ["Electron: negatively charged.", "Proton: positively charged.", "Neutron: electrically neutral.", "The nucleus contains protons and neutrons.", "Bohr's model explains the hydrogen spectrum."]
      },
      {
        id: "quantum-numbers",
        title: "Quantum Numbers and Orbitals",
        content: "Four quantum numbers describe an electron. The principal quantum number n indicates the main energy level. The azimuthal quantum number l identifies the subshell. The magnetic quantum number ml describes orbital orientation, and the spin quantum number ms describes electron spin.",
        keyPoints: ["n = 1, 2, 3, ...", "l ranges from 0 to n−1.", "ml ranges from −l to +l.", "ms = +½ or −½.", "s, p, d and f correspond to l = 0, 1, 2 and 3."]
      },
      {
        id: "electronic-configuration",
        title: "Electronic Configuration",
        content: "Electrons occupy orbitals according to the Aufbau principle, Pauli exclusion principle and Hund's rule. The Aufbau principle fills lower-energy orbitals first. Pauli's principle allows a maximum of two electrons with opposite spins in one orbital. Hund's rule favours single occupation of degenerate orbitals before pairing.",
        keyPoints: ["Maximum electrons in a shell = 2n².", "An orbital holds at most two electrons.", "Subshell capacities: s², p⁶, d¹⁰, f¹⁴.", "Follow Aufbau, Pauli and Hund."]
      }
    ],
    questions: [
      { id: "atom1", question: "State the three main postulates of Bohr's atomic model.", answer: "Electrons move in certain permitted stationary orbits without radiating energy. Each orbit has a definite energy. Radiation is absorbed or emitted when an electron moves between permitted energy levels.", marks: 3, type: "Long Answer" },
      { id: "atom2", question: "What are the four quantum numbers?", answer: "They are principal quantum number (n), azimuthal quantum number (l), magnetic quantum number (ml) and spin quantum number (ms).", marks: 2, type: "Short Answer" },
      { id: "atom3", question: "State Hund's rule.", answer: "Electrons occupy degenerate orbitals singly with parallel spins before pairing begins.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "classification-of-elements-and-periodicity",
    title: "Classification of Elements and Periodicity in Properties",
    introduction: "Understand the modern periodic table and periodic trends in atomic properties.",
    notes: [
      {
        id: "periodic-table",
        title: "Modern Periodic Law and Table",
        content: "The modern periodic law states that the physical and chemical properties of elements are periodic functions of their atomic numbers. The modern periodic table has 7 periods and 18 groups. Elements are classified into s, p, d and f blocks according to the subshell receiving the differentiating electron.",
        keyPoints: ["7 periods and 18 groups.", "Elements in a group have related valence-shell configurations.", "Blocks: s, p, d and f.", "Atomic number determines the position of an element."]
      },
      {
        id: "periodic-trends",
        title: "Periodic Trends",
        content: "Atomic radius generally decreases across a period and increases down a group. Ionisation enthalpy generally increases across a period and decreases down a group. Electronegativity generally increases across a period. Electron gain enthalpy and metallic character also show periodic patterns with some exceptions.",
        keyPoints: ["Atomic radius: generally decreases across, increases down.", "Ionisation enthalpy: generally increases across.", "Electronegativity: generally increases across.", "Metallic character generally increases down a group."]
      },
      {
        id: "valency",
        title: "Valency and Chemical Behaviour",
        content: "The valency of representative elements is related to their valence-shell electron configuration. Elements tend to achieve stable electronic configurations through gaining, losing or sharing electrons. Periodic position helps predict broad chemical behaviour.",
        keyPoints: ["Valence electrons influence chemical properties.", "Noble gases have stable valence shells.", "Periodic trends have exceptions.", "Chemical properties show periodic repetition."]
      }
    ],
    questions: [
      { id: "per1", question: "State the modern periodic law.", answer: "The physical and chemical properties of elements are periodic functions of their atomic numbers.", marks: 2, type: "Short Answer" },
      { id: "per2", question: "Why does atomic radius generally decrease across a period?", answer: "Nuclear charge increases across a period while electrons are added to the same principal shell. The stronger attraction between the nucleus and electrons generally decreases atomic size.", marks: 3, type: "Long Answer" },
      { id: "per3", question: "How many groups and periods are present in the modern periodic table?", answer: "There are 18 groups and 7 periods.", marks: 1, type: "MCQ" }
    ]
  },
  {
    id: "chemical-bonding-and-molecular-structure",
    title: "Chemical Bonding and Molecular Structure",
    introduction: "Explore ionic and covalent bonding, Lewis structures, molecular shapes and bond theories.",
    notes: [
      {
        id: "bond-types",
        title: "Types of Chemical Bonds",
        content: "An ionic bond results from electrostatic attraction between oppositely charged ions. A covalent bond forms when atoms share electron pairs. Coordinate bonding occurs when both shared electrons are contributed by one atom. Bond polarity depends on differences in electronegativity.",
        keyPoints: ["Ionic bond: electrostatic attraction.", "Covalent bond: sharing of electrons.", "Coordinate bond: shared pair donated by one atom.", "Polar bonds have unequal electron sharing."]
      },
      {
        id: "vsepr",
        title: "VSEPR Theory and Molecular Shapes",
        content: "The Valence Shell Electron Pair Repulsion theory predicts molecular geometry by considering repulsions between electron pairs around a central atom. Lone pairs generally repel more strongly than bonding pairs.",
        keyPoints: ["BeCl₂: linear.", "BF₃: trigonal planar.", "CH₄: tetrahedral.", "NH₃: trigonal pyramidal.", "H₂O: bent or V-shaped."]
      },
      {
        id: "bond-theories",
        title: "Hybridisation and Molecular Orbital Theory",
        content: "Hybridisation describes the mixing of atomic orbitals to form equivalent hybrid orbitals. Common examples include sp (linear), sp² (trigonal planar) and sp³ (tetrahedral electron-pair arrangement). Molecular orbital theory describes electrons occupying molecular orbitals formed from atomic orbitals.",
        keyPoints: ["sp: linear geometry.", "sp²: trigonal planar geometry.", "sp³: tetrahedral electron-pair geometry.", "Bond order = ½ (bonding electrons − antibonding electrons)."]
      }
    ],
    questions: [
      { id: "bond1", question: "What is a covalent bond?", answer: "A covalent bond is a chemical bond formed when two atoms share one or more pairs of electrons.", marks: 2, type: "Short Answer" },
      { id: "bond2", question: "Explain the shape of NH₃ using VSEPR theory.", answer: "Nitrogen has three bonding pairs and one lone pair. The electron-pair arrangement is tetrahedral, but the molecular shape is trigonal pyramidal because one position is occupied by a lone pair.", marks: 3, type: "Long Answer" },
      { id: "bond3", question: "Calculate the bond order of a molecule with 8 bonding electrons and 4 antibonding electrons.", answer: "Bond order = ½(8 − 4) = 2.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "chemical-thermodynamics",
    title: "Chemical Thermodynamics",
    introduction: "Study energy changes, enthalpy, entropy, internal energy and spontaneity in chemical processes.",
    notes: [
      {
        id: "thermo-basics",
        title: "System, Surroundings and First Law",
        content: "A thermodynamic system is the part of the universe selected for study. Everything else is the surroundings. The first law of thermodynamics expresses conservation of energy: ΔU = q + w, where q is heat supplied to the system and w is work done on the system under the chemistry sign convention.",
        keyPoints: ["System is the part under study.", "Surroundings are everything else.", "ΔU = q + w.", "Energy is conserved."]
      },
      {
        id: "enthalpy",
        title: "Enthalpy and Heat Changes",
        content: "Enthalpy is defined as H = U + PV. At constant pressure, heat exchanged is equal to enthalpy change under the usual conditions. Exothermic processes release heat and have negative ΔH, while endothermic processes absorb heat and have positive ΔH.",
        keyPoints: ["H = U + PV.", "At constant pressure, qp = ΔH.", "Exothermic: ΔH is negative.", "Endothermic: ΔH is positive.", "Hess's law states that enthalpy change is path independent."]
      },
      {
        id: "entropy-gibbs",
        title: "Entropy and Gibbs Energy",
        content: "Entropy is a measure related to the dispersal of energy and the number of accessible microscopic arrangements. Gibbs energy is G = H − TS. At constant temperature and pressure, a process is spontaneous when ΔG is negative.",
        keyPoints: ["G = H − TS.", "ΔG = ΔH − TΔS.", "ΔG < 0: spontaneous.", "ΔG = 0: equilibrium.", "ΔG > 0: non-spontaneous in the forward direction."]
      }
    ],
    questions: [
      { id: "thermo1", question: "State the first law of thermodynamics.", answer: "Energy can neither be created nor destroyed. It can only be transformed from one form into another. In chemistry, ΔU = q + w.", marks: 2, type: "Short Answer" },
      { id: "thermo2", question: "Differentiate between exothermic and endothermic reactions.", answer: "Exothermic reactions release heat and have negative enthalpy change. Endothermic reactions absorb heat and have positive enthalpy change.", marks: 2, type: "Short Answer" },
      { id: "thermo3", question: "What is the condition for spontaneity in terms of Gibbs energy?", answer: "At constant temperature and pressure, a process is spontaneous when ΔG < 0. At equilibrium, ΔG = 0.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "equilibrium",
    title: "Equilibrium",
    introduction: "Understand dynamic equilibrium, equilibrium constants, Le Chatelier's principle and ionic equilibrium.",
    notes: [
      {
        id: "chemical-equilibrium",
        title: "Chemical Equilibrium",
        content: "Chemical equilibrium is a dynamic state in a reversible reaction where forward and reverse reaction rates are equal. The equilibrium constant Kc is expressed using equilibrium concentrations, with each concentration raised to its stoichiometric coefficient.",
        keyPoints: ["Forward rate equals reverse rate at equilibrium.", "Equilibrium is dynamic.", "Kc depends on temperature.", "Pure solids and liquids are omitted from the equilibrium expression."]
      },
      {
        id: "le-chatelier",
        title: "Le Chatelier's Principle",
        content: "When a system at equilibrium is disturbed by a change in concentration, pressure or temperature, it shifts in a direction that tends to oppose the disturbance. A catalyst speeds up the attainment of equilibrium but does not change the equilibrium constant.",
        keyPoints: ["Concentration changes can shift equilibrium.", "Pressure changes matter for gaseous equilibria.", "Temperature changes affect K.", "A catalyst does not change the equilibrium position."]
      },
      {
        id: "ionic-equilibrium",
        title: "Ionic Equilibrium and pH",
        content: "Acids and bases can be described using different theories. The pH of a solution is defined as −log[H⁺] for the usual dilute-solution treatment. Buffer solutions resist significant changes in pH when small quantities of acid or base are added.",
        keyPoints: ["pH = −log[H⁺].", "pOH = −log[OH⁻].", "At 25°C, pH + pOH = 14 for dilute aqueous solutions.", "Buffers resist changes in pH.", "Ka and Kb describe acid and base ionisation."]
      }
    ],
    questions: [
      { id: "eq1", question: "What is dynamic equilibrium?", answer: "Dynamic equilibrium is a state in a reversible reaction where forward and reverse reaction rates are equal, so macroscopic concentrations remain constant.", marks: 2, type: "Short Answer" },
      { id: "eq2", question: "State Le Chatelier's principle.", answer: "When a system at equilibrium is disturbed, it shifts in a direction that tends to reduce the effect of the disturbance.", marks: 2, type: "Short Answer" },
      { id: "eq3", question: "Calculate the pH of a solution with [H⁺] = 10⁻³ mol L⁻¹.", answer: "pH = −log(10⁻³) = 3.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "redox-reactions",
    title: "Redox Reactions",
    introduction: "Learn oxidation, reduction, oxidation numbers and methods for balancing redox equations.",
    notes: [
      {
        id: "redox-concepts",
        title: "Oxidation and Reduction",
        content: "Oxidation involves loss of electrons or an increase in oxidation number. Reduction involves gain of electrons or a decrease in oxidation number. Both processes occur simultaneously in a redox reaction.",
        keyPoints: ["Oxidation: loss of electrons.", "Reduction: gain of electrons.", "Oxidising agent gets reduced.", "Reducing agent gets oxidised."]
      },
      {
        id: "oxidation-number",
        title: "Oxidation Number Rules",
        content: "The oxidation number of an element in its free state is zero. For a monatomic ion, it equals the ionic charge. Oxygen is usually −2 and hydrogen is usually +1, with recognised exceptions. The sum of oxidation numbers equals the overall charge.",
        keyPoints: ["Free element: oxidation number 0.", "Monatomic ion: equals ionic charge.", "Oxygen is usually −2.", "Hydrogen is usually +1.", "Sum equals total species charge."]
      },
      {
        id: "redox-balancing",
        title: "Balancing Redox Reactions",
        content: "Redox equations can be balanced using the oxidation-number method or the ion-electron method. In the ion-electron method, half-reactions are balanced separately for atoms and charge, then combined.",
        keyPoints: ["Balance atoms other than O and H first.", "Balance oxygen using H₂O.", "Balance hydrogen using H⁺ in acidic medium.", "Balance charge using electrons.", "Combine half-reactions after equalising electrons."]
      }
    ],
    questions: [
      { id: "red1", question: "Define oxidation and reduction in terms of electrons.", answer: "Oxidation is the loss of electrons, while reduction is the gain of electrons.", marks: 2, type: "Short Answer" },
      { id: "red2", question: "Find the oxidation number of sulphur in H₂SO₄.", answer: "Let the oxidation number of sulphur be x. 2(+1) + x + 4(−2) = 0. Therefore x = +6.", marks: 2, type: "Short Answer" },
      { id: "red3", question: "What is the difference between an oxidising agent and a reducing agent?", answer: "An oxidising agent accepts electrons and gets reduced. A reducing agent donates electrons and gets oxidised.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "organic-chemistry-basic-principles",
    title: "Organic Chemistry: Some Basic Principles and Techniques",
    introduction: "Learn the fundamentals of organic compounds, nomenclature, electronic effects, reaction intermediates and purification.",
    notes: [
      {
        id: "organic-basics",
        title: "Classification and Nomenclature",
        content: "Organic compounds are classified according to their carbon skeletons and functional groups. IUPAC nomenclature provides systematic names. The basic naming process involves selecting the parent chain, identifying the principal functional group, numbering the chain and naming substituents.",
        keyPoints: ["Carbon chains may be straight, branched or cyclic.", "Functional groups determine characteristic reactions.", "Choose the longest suitable parent chain.", "Number to give important groups the lowest possible locants."]
      },
      {
        id: "organic-effects",
        title: "Electronic Effects",
        content: "Inductive effect involves permanent displacement of sigma electrons due to electronegativity differences. Resonance involves delocalisation of electrons. Hyperconjugation involves interaction of sigma bonds with an adjacent empty or partially filled orbital or pi system.",
        keyPoints: ["Inductive effect operates through sigma bonds.", "Resonance involves electron delocalisation.", "Hyperconjugation stabilises certain structures.", "Electronic effects influence stability and reactivity."]
      },
      {
        id: "organic-intermediates",
        title: "Reaction Intermediates and Techniques",
        content: "Important reaction intermediates include carbocations, carbanions and free radicals. Organic compounds can be purified using crystallisation, sublimation, distillation and chromatography. Elemental analysis helps determine the composition of organic compounds.",
        keyPoints: ["Carbocation carries a positive charge.", "Carbanion carries a negative charge.", "Free radical has an unpaired electron.", "Chromatography separates components.", "Distillation separates liquids based on volatility."]
      }
    ],
    questions: [
      { id: "org1", question: "What is a functional group?", answer: "A functional group is an atom or group of atoms in an organic molecule that determines its characteristic chemical reactions.", marks: 2, type: "Short Answer" },
      { id: "org2", question: "Differentiate between inductive effect and resonance effect.", answer: "The inductive effect is the displacement of sigma electrons due to electronegativity differences and is transmitted through sigma bonds. Resonance involves delocalisation of electrons across a conjugated system.", marks: 3, type: "Long Answer" },
      { id: "org3", question: "Name two methods used to purify organic compounds.", answer: "Crystallisation and distillation are two common purification methods. Sublimation and chromatography are also used in suitable cases.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "hydrocarbons",
    title: "Hydrocarbons",
    introduction: "Study the structure, nomenclature, preparation and reactions of alkanes, alkenes, alkynes and aromatic hydrocarbons.",
    notes: [
      {
        id: "alkanes",
        title: "Alkanes",
        content: "Alkanes are saturated hydrocarbons containing only carbon-carbon single bonds. Their general formula for open-chain compounds is CnH2n+2. They commonly undergo substitution reactions, including halogenation under suitable conditions.",
        keyPoints: ["General formula: CnH2n+2.", "They contain only single bonds.", "They are relatively less reactive.", "They undergo substitution reactions."]
      },
      {
        id: "alkenes-alkynes",
        title: "Alkenes and Alkynes",
        content: "Alkenes contain at least one carbon-carbon double bond and have the open-chain general formula CnH2n for one double bond. Alkynes contain at least one triple bond and have the general formula CnH2n−2 for one triple bond. Both commonly undergo addition reactions.",
        keyPoints: ["Alkenes contain C=C bonds.", "Alkynes contain C≡C bonds.", "Addition reactions are characteristic.", "Unsaturation can be tested using suitable reagents."]
      },
      {
        id: "aromatic",
        title: "Aromatic Hydrocarbons",
        content: "Benzene is an important aromatic hydrocarbon with a delocalised pi-electron system. It is commonly represented by a hexagonal ring. Benzene generally undergoes electrophilic substitution reactions rather than ordinary addition reactions.",
        keyPoints: ["Benzene has formula C₆H₆.", "Its pi electrons are delocalised.", "It has unusual stability.", "Electrophilic substitution is characteristic."]
      }
    ],
    questions: [
      { id: "hyd1", question: "Write the general formula of open-chain alkanes.", answer: "The general formula is CnH2n+2.", marks: 1, type: "MCQ" },
      { id: "hyd2", question: "Differentiate between alkanes and alkenes.", answer: "Alkanes are saturated hydrocarbons containing only carbon-carbon single bonds. Alkenes are unsaturated hydrocarbons containing at least one carbon-carbon double bond.", marks: 2, type: "Short Answer" },
      { id: "hyd3", question: "Why does benzene generally undergo substitution rather than addition?", answer: "Substitution reactions preserve the delocalised aromatic pi-electron system. Addition would disrupt this stabilisation, so substitution is generally favoured.", marks: 3, type: "Long Answer" }
    ]
  },
  {
    id: "environmental-chemistry",
    title: "Environmental Chemistry",
    introduction: "Understand atmospheric pollution, water pollution, greenhouse gases, ozone depletion and environmental protection.",
    notes: [
      {
        id: "air-pollution",
        title: "Atmospheric Pollution",
        content: "Air pollution occurs when harmful substances enter the atmosphere at concentrations that damage health or ecosystems. Major pollutants include particulate matter, carbon monoxide, sulphur dioxide and nitrogen oxides. Photochemical smog forms through reactions involving nitrogen oxides and hydrocarbons in sunlight.",
        keyPoints: ["Particulate matter affects respiratory health.", "SO₂ and nitrogen oxides contribute to acid deposition.", "Photochemical smog involves sunlight-driven reactions.", "Pollution control reduces environmental damage."]
      },
      {
        id: "water-pollution",
        title: "Water Pollution",
        content: "Water pollution results from harmful chemicals, pathogens and excessive nutrients entering water bodies. High biochemical oxygen demand indicates substantial biodegradable organic pollution. Eutrophication is excessive nutrient enrichment that can cause algal blooms and oxygen depletion.",
        keyPoints: ["BOD indicates oxygen demand from biodegradable matter.", "Eutrophication involves nutrient enrichment.", "Untreated sewage can pollute water.", "Safe water treatment protects public health."]
      },
      {
        id: "environmental-protection",
        title: "Greenhouse Effect and Ozone Depletion",
        content: "Greenhouse gases absorb and emit infrared radiation, contributing to warming. Ozone in the stratosphere absorbs much of the Sun's harmful ultraviolet radiation. Certain ozone-depleting substances can cause a reduction in the ozone layer.",
        keyPoints: ["Carbon dioxide and methane are greenhouse gases.", "The enhanced greenhouse effect contributes to global warming.", "Stratospheric ozone absorbs UV radiation.", "Ozone-depleting substances damage the ozone layer.", "The 3Rs are reduce, reuse and recycle."]
      }
    ],
    questions: [
      { id: "env1", question: "What is photochemical smog?", answer: "Photochemical smog is a type of air pollution formed when nitrogen oxides and volatile organic compounds react in sunlight, producing secondary pollutants such as ozone.", marks: 2, type: "Short Answer" },
      { id: "env2", question: "What is eutrophication?", answer: "Eutrophication is excessive nutrient enrichment of a water body, often leading to algal blooms, reduced dissolved oxygen and harm to aquatic life.", marks: 2, type: "Short Answer" },
      { id: "env3", question: "Explain the greenhouse effect.", answer: "Greenhouse gases absorb and emit infrared radiation, retaining energy in the Earth-atmosphere system. An enhanced greenhouse effect due to increased greenhouse gas concentrations contributes to global warming.", marks: 3, type: "Long Answer" }
    ]
  }
];

export default chemistryChapters;
