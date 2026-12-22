
import type { ChapterContent } from "../../types";

export const scienceChapters: ChapterContent[] = [
  {
    id: "matter-in-our-surroundings",
    title: "Matter in Our Surroundings",
    introduction:
      "Understand the nature of matter, its particles, states and the changes that occur when temperature or pressure changes.",
    notes: [
      {
        id: "nature-of-matter",
        title: "Nature of Matter",
        content:
          "Matter is anything that has mass and occupies space. Everything around us, including air, water and objects, is made of matter.",
        keyPoints: [
          "Matter is made up of tiny particles.",
          "Particles have spaces between them.",
          "Particles are continuously moving.",
          "Particles attract one another.",
        ],
      },
      {
        id: "states-of-matter",
        title: "Three States of Matter",
        content:
          "The three common states are solid, liquid and gas. Solids have a fixed shape and volume, liquids have a fixed volume but no fixed shape, and gases have neither a fixed shape nor a fixed volume.",
        keyPoints: [
          "Solids are generally rigid and least compressible.",
          "Liquids can flow and take the shape of their container.",
          "Gases spread to fill the available space.",
          "Diffusion is generally fastest in gases.",
        ],
      },
      {
        id: "change-of-state",
        title: "Change of State",
        content:
          "Matter changes state when temperature or pressure changes. Melting changes a solid into a liquid, freezing changes a liquid into a solid, vaporisation changes a liquid into a gas, and condensation changes a gas into a liquid.",
        keyPoints: [
          "Melting point: temperature at which a solid melts.",
          "Boiling point: temperature at which a liquid boils.",
          "Latent heat is absorbed or released during a change of state.",
          "Evaporation occurs at the surface of a liquid.",
        ],
      },
    ],
    questions: [
      {
        id: "mis-q1",
        question: "Which state of matter is generally the most compressible?",
        answer: "Gas.",
        explanation: "Gas particles have large spaces between them, so they can be compressed easily.",
        marks: 1,
        type: "MCQ",
      },
      {
        id: "mis-q2",
        question: "Define diffusion.",
        answer: "Diffusion is the intermixing of particles of two or more substances on their own.",
        explanation: "It occurs because particles are continuously moving.",
        marks: 2,
        type: "Short Answer",
      },
      {
        id: "mis-q3",
        question: "Differentiate between evaporation and boiling.",
        answer:
          "Evaporation is a surface phenomenon that can occur at any temperature below the boiling point. Boiling occurs throughout the liquid at a fixed temperature for a given pressure.",
        marks: 3,
        type: "Long Answer",
      },
    ],
  },
  {
    id: "is-matter-around-us-pure",
    title: "Is Matter Around Us Pure?",
    introduction:
      "Explore pure substances, mixtures, solutions, suspensions, colloids and methods used to separate their components.",
    notes: [
      {
        id: "pure-substances-mixtures",
        title: "Pure Substances and Mixtures",
        content:
          "A pure substance contains only one kind of particle and has a fixed composition. A mixture contains two or more substances physically combined in any proportion.",
        keyPoints: [
          "Elements and compounds are pure substances.",
          "Mixtures may be homogeneous or heterogeneous.",
          "Components of mixtures retain their individual properties.",
          "Mixtures can usually be separated by physical methods.",
        ],
      },
      {
        id: "solutions",
        title: "Solutions",
        content:
          "A solution is a homogeneous mixture of two or more substances. The substance that dissolves is the solute, and the substance in which it dissolves is the solvent.",
        keyPoints: [
          "Solutions have uniform composition.",
          "A true solution does not scatter a beam of light.",
          "Concentration describes the amount of solute in a solution.",
          "A saturated solution cannot dissolve more solute at a given temperature.",
        ],
      },
      {
        id: "separation-techniques",
        title: "Separation of Mixtures",
        content:
          "Different separation techniques are chosen according to differences in physical properties such as particle size, solubility, boiling point and density.",
        keyPoints: [
          "Filtration separates insoluble solids from liquids.",
          "Evaporation can recover a dissolved solid.",
          "Distillation separates substances using differences in boiling points.",
          "Chromatography separates components based on their movement through a medium.",
        ],
      },
    ],
    questions: [
      {
        id: "imaup-q1",
        question: "Which of these is a homogeneous mixture?",
        answer: "Salt dissolved completely in water.",
        explanation: "Its composition is uniform throughout.",
        marks: 1,
        type: "MCQ",
      },
      {
        id: "imaup-q2",
        question: "What is the Tyndall effect?",
        answer:
          "The scattering of light by particles of a colloid is called the Tyndall effect.",
        explanation: "It makes the path of a light beam visible in a colloid.",
        marks: 2,
        type: "Short Answer",
      },
      {
        id: "imaup-q3",
        question: "Explain how you would separate a mixture of sand, salt and water.",
        answer:
          "First, filter the mixture to separate sand. Then evaporate the salt solution to recover salt. Crystallisation may be used to obtain purer salt crystals.",
        marks: 3,
        type: "Long Answer",
      },
    ],
  },
  {
    id: "atoms-and-molecules",
    title: "Atoms and Molecules",
    introduction:
      "Learn the laws of chemical combination, atomic symbols, molecular formulae, ions and mole calculations.",
    notes: [
      {
        id: "laws-of-chemical-combination",
        title: "Laws of Chemical Combination",
        content:
          "The law of conservation of mass states that mass is neither created nor destroyed in a chemical reaction. The law of constant proportions states that a pure compound always contains the same elements in the same proportion by mass.",
        keyPoints: [
          "Mass of reactants equals mass of products in a closed system.",
          "A compound has a fixed composition by mass.",
          "Chemical reactions rearrange atoms.",
        ],
      },
      {
        id: "atomic-molecular-mass",
        title: "Atomic and Molecular Mass",
        content:
          "Atomic mass is the relative mass of an atom compared with one-twelfth of the mass of a carbon-12 atom. Molecular mass is the sum of the atomic masses of all atoms in a molecule.",
        keyPoints: [
          "Atomic mass is expressed in atomic mass units (u).",
          "Molecular mass is calculated by adding atomic masses.",
          "Formula unit mass is used for ionic compounds.",
          "Use the chemical formula to count each type of atom.",
        ],
      },
      {
        id: "mole-concept",
        title: "The Mole Concept",
        content:
          "One mole is the amount of substance containing approximately 6.022 × 10²³ elementary entities. This number is called the Avogadro constant.",
        keyPoints: [
          "1 mole = 6.022 × 10²³ particles.",
          "Number of moles = Given mass / Molar mass.",
          "Mass = Number of moles × Molar mass.",
          "Always include the correct units in numerical answers.",
        ],
      },
    ],
    questions: [
      {
        id: "am-q1",
        question: "What is the chemical formula of water?",
        answer: "H₂O.",
        marks: 1,
        type: "MCQ",
      },
      {
        id: "am-q2",
        question: "State the law of conservation of mass.",
        answer:
          "Mass can neither be created nor destroyed in a chemical reaction. The total mass remains constant.",
        marks: 2,
        type: "Short Answer",
      },
      {
        id: "am-q3",
        question: "Calculate the molecular mass of H₂SO₄. (H = 1 u, S = 32 u, O = 16 u)",
        answer: "2(1) + 32 + 4(16) = 98 u.",
        explanation: "Add the atomic masses of all atoms present in one molecule.",
        marks: 3,
        type: "Long Answer",
      },
    ],
  },
  {
    id: "structure-of-the-atom",
    title: "Structure of the Atom",
    introduction:
      "Discover subatomic particles, atomic models, atomic number, mass number, isotopes and isobars.",
    notes: [
      {
        id: "subatomic-particles",
        title: "Subatomic Particles",
        content:
          "Atoms contain electrons, protons and neutrons. Protons are positively charged, electrons are negatively charged, and neutrons have no charge.",
        keyPoints: [
          "Protons are found in the nucleus.",
          "Neutrons are found in the nucleus.",
          "Electrons occupy shells around the nucleus.",
          "A neutral atom has equal numbers of protons and electrons.",
        ],
      },
      {
        id: "atomic-models",
        title: "Atomic Models",
        content:
          "Thomson proposed the plum-pudding model. Rutherford proposed a nuclear model based on the alpha-particle scattering experiment. Bohr suggested that electrons occupy fixed energy shells.",
        keyPoints: [
          "Rutherford discovered the small, positively charged nucleus.",
          "Most of the atom is empty space.",
          "Bohr described fixed energy levels for electrons.",
          "The nucleus contains nearly all the mass of an atom.",
        ],
      },
      {
        id: "atomic-number-mass-number",
        title: "Atomic Number and Mass Number",
        content:
          "Atomic number (Z) is the number of protons. Mass number (A) is the total number of protons and neutrons.",
        keyPoints: [
          "Z = Number of protons.",
          "A = Number of protons + Number of neutrons.",
          "Neutrons = A − Z.",
          "Isotopes have the same atomic number but different mass numbers.",
          "Isobars have the same mass number but different atomic numbers.",
        ],
      },
    ],
    questions: [
      {
        id: "sta-q1",
        question: "Which subatomic particle has no electric charge?",
        answer: "Neutron.",
        marks: 1,
        type: "MCQ",
      },
      {
        id: "sta-q2",
        question: "Define atomic number.",
        answer: "Atomic number is the number of protons present in the nucleus of an atom.",
        marks: 2,
        type: "Short Answer",
      },
      {
        id: "sta-q3",
        question: "An atom has atomic number 11 and mass number 23. Find its protons, electrons and neutrons.",
        answer: "Protons = 11, electrons = 11 (for a neutral atom), neutrons = 23 − 11 = 12.",
        marks: 3,
        type: "Long Answer",
      },
    ],
  },
  {
    id: "fundamental-unit-of-life",
    title: "The Fundamental Unit of Life",
    introduction:
      "Study the cell as the basic structural and functional unit of life, including its organelles and their functions.",
    notes: [
      {
        id: "cell-discovery",
        title: "Cell and Cell Theory",
        content:
          "The cell is the basic structural and functional unit of life. Robert Hooke observed cells in cork, while Anton van Leeuwenhoek observed living cells.",
        keyPoints: [
          "All living organisms are made of cells.",
          "Cells perform essential life processes.",
          "Organisms may be unicellular or multicellular.",
          "New cells arise from pre-existing cells.",
        ],
      },
      {
        id: "cell-organelles",
        title: "Cell Organelles",
        content:
          "Cell organelles perform specialised functions. The nucleus controls cell activities, mitochondria release energy, and ribosomes help make proteins.",
        keyPoints: [
          "Mitochondria are associated with cellular respiration.",
          "Ribosomes are the sites of protein synthesis.",
          "The endoplasmic reticulum helps in synthesis and transport.",
          "Golgi apparatus modifies and packages materials.",
          "Lysosomes contain digestive enzymes.",
        ],
      },
      {
        id: "plant-animal-cells",
        title: "Plant and Animal Cells",
        content:
          "Plant cells generally have a cell wall, plastids and a large central vacuole. Animal cells do not have a cell wall or plastids.",
        keyPoints: [
          "The cell membrane is selectively permeable.",
          "The cell wall provides support and protection in plant cells.",
          "Chloroplasts contain chlorophyll for photosynthesis.",
          "Vacuoles store materials and help maintain cell turgidity.",
        ],
      },
    ],
    questions: [
      {
        id: "ful-q1",
        question: "Which organelle is called the powerhouse of the cell?",
        answer: "Mitochondria.",
        marks: 1,
        type: "MCQ",
      },
      {
        id: "ful-q2",
        question: "What is the function of the cell membrane?",
        answer:
          "It forms the boundary of the cell and regulates the movement of substances into and out of the cell.",
        marks: 2,
        type: "Short Answer",
      },
      {
        id: "ful-q3",
        question: "Differentiate between plant cells and animal cells.",
        answer:
          "Plant cells generally have a cell wall, plastids and a large central vacuole. Animal cells lack a cell wall and plastids and usually have smaller vacuoles.",
        marks: 3,
        type: "Long Answer",
      },
    ],
  },
  {
    id: "tissues",
    title: "Tissues",
    introduction:
      "Understand how groups of similar cells form tissues and how plant and animal tissues perform specialised functions.",
    notes: [
      {
        id: "plant-tissues",
        title: "Plant Tissues",
        content:
          "Plant tissues are broadly classified as meristematic and permanent tissues. Meristematic tissues actively divide, while permanent tissues have specialised functions.",
        keyPoints: [
          "Apical meristem increases length.",
          "Lateral meristem increases girth.",
          "Parenchyma stores food and may perform photosynthesis.",
          "Collenchyma provides flexible support.",
          "Sclerenchyma provides strength.",
        ],
      },
      {
        id: "conducting-tissues",
        title: "Conducting Tissues",
        content:
          "Xylem and phloem are complex permanent tissues. Xylem mainly transports water and minerals, while phloem transports prepared food.",
        keyPoints: [
          "Xylem includes tracheids, vessels, xylem parenchyma and fibres.",
          "Phloem includes sieve tubes, companion cells, phloem parenchyma and fibres.",
          "Xylem generally transports water upward from roots.",
          "Phloem transports food from source to sink.",
        ],
      },
      {
        id: "animal-tissues",
        title: "Animal Tissues",
        content:
          "Animal tissues include epithelial, connective, muscular and nervous tissues. Each type is adapted to perform particular functions.",
        keyPoints: [
          "Epithelial tissue covers surfaces and lines organs.",
          "Connective tissue supports and connects body parts.",
          "Muscular tissue produces movement.",
          "Nervous tissue receives and transmits impulses.",
        ],
      },
    ],
    questions: [
      {
        id: "tis-q1",
        question: "Which plant tissue transports water?",
        answer: "Xylem.",
        marks: 1,
        type: "MCQ",
      },
      {
        id: "tis-q2",
        question: "What is the function of meristematic tissue?",
        answer: "Meristematic tissue divides actively and helps plants grow.",
        marks: 2,
        type: "Short Answer",
      },
      {
        id: "tis-q3",
        question: "Differentiate between xylem and phloem.",
        answer:
          "Xylem mainly transports water and minerals, while phloem transports prepared food. Xylem transport is generally upward, whereas phloem transport can occur in different directions according to the plant's needs.",
        marks: 3,
        type: "Long Answer",
      },
    ],
  },
  {
    id: "motion",
    title: "Motion",
    introduction:
      "Learn how to describe motion using distance, displacement, speed, velocity, acceleration and graphical representations.",
    notes: [
      {
        id: "distance-displacement",
        title: "Distance and Displacement",
        content:
          "Distance is the total length of the actual path travelled. Displacement is the shortest straight-line change in position from the initial to the final point, including direction.",
        keyPoints: [
          "Distance is a scalar quantity.",
          "Displacement is a vector quantity.",
          "Distance is always non-negative.",
          "Magnitude of displacement cannot exceed distance.",
        ],
      },
      {
        id: "speed-velocity",
        title: "Speed and Velocity",
        content:
          "Speed is the distance travelled per unit time. Velocity is displacement per unit time and includes direction.",
        keyPoints: [
          "Speed = Distance / Time.",
          "Average velocity = Total displacement / Total time.",
          "SI unit of speed and velocity is m/s.",
          "Uniform motion covers equal distances in equal time intervals.",
        ],
      },
      {
        id: "acceleration-equations",
        title: "Acceleration and Equations of Motion",
        content:
          "Acceleration is the rate of change of velocity with time. For uniform acceleration, the equations of motion can be used to solve numerical problems.",
        keyPoints: [
          "a = (v − u) / t",
          "v = u + at",
          "s = ut + ½at²",
          "v² = u² + 2as",
          "u = Initial velocity, v = Final velocity, t = Time, s = Displacement.",
        ],
      },
    ],
    questions: [
      {
        id: "mot-q1",
        question: "What is the SI unit of acceleration?",
        answer: "m/s².",
        marks: 1,
        type: "MCQ",
      },
      {
        id: "mot-q2",
        question: "Differentiate between distance and displacement.",
        answer:
          "Distance is the total path length and is scalar. Displacement is the shortest directed change in position and is vector.",
        marks: 2,
        type: "Short Answer",
      },
      {
        id: "mot-q3",
        question: "A car starts from rest and accelerates uniformly at 2 m/s² for 5 seconds. Calculate its final velocity and displacement.",
        answer:
          "Given u = 0, a = 2 m/s², t = 5 s. Final velocity: v = u + at = 0 + 2 × 5 = 10 m/s. Displacement: s = ut + ½at² = 0 + ½ × 2 × 25 = 25 m.",
        marks: 3,
        type: "Long Answer",
      },
    ],
  },
  {
    id: "force-and-laws-of-motion",
    title: "Force and Laws of Motion",
    introduction:
      "Explore balanced and unbalanced forces, inertia, momentum and Newton's three laws of motion.",
    notes: [
      {
        id: "force-inertia",
        title: "Force and Inertia",
        content:
          "A force is a push or pull that can change an object's state of motion, direction or shape. Inertia is the tendency of an object to resist a change in its state of rest or motion.",
        keyPoints: [
          "Force is a vector quantity.",
          "SI unit of force is newton (N).",
          "Mass is a measure of inertia.",
          "Balanced forces do not change the state of motion.",
        ],
      },
      {
        id: "newtons-laws",
        title: "Newton's Laws of Motion",
        content:
          "Newton's first law describes inertia. The second law relates force to the rate of change of momentum. The third law states that every action has an equal and opposite reaction.",
        keyPoints: [
          "First law: An object maintains its state unless acted upon by an unbalanced force.",
          "Second law: F = ma for constant mass.",
          "Third law: Action and reaction are equal and opposite.",
          "Action and reaction act on different objects.",
        ],
      },
      {
        id: "momentum",
        title: "Momentum and Conservation",
        content:
          "Momentum is the product of mass and velocity. In an isolated system, total momentum remains constant if no external force acts on the system.",
        keyPoints: [
          "Momentum p = mv.",
          "SI unit is kg m/s.",
          "Impulse = Change in momentum.",
          "Total momentum before collision equals total momentum after collision in an isolated system.",
        ],
      },
    ],
    questions: [
      {
        id: "flm-q1",
        question: "What is the SI unit of momentum?",
        answer: "kg m/s.",
        marks: 1,
        type: "MCQ",
      },
      {
        id: "flm-q2",
        question: "State Newton's third law of motion.",
        answer:
          "For every action, there is an equal and opposite reaction. These forces act on two different bodies.",
        marks: 2,
        type: "Short Answer",
      },
      {
        id: "flm-q3",
        question: "A force of 20 N acts on a body of mass 5 kg. Calculate its acceleration.",
        answer: "Using F = ma, a = F/m = 20/5 = 4 m/s².",
        marks: 3,
        type: "Long Answer",
      },
    ],
  },
  {
    id: "gravitation",
    title: "Gravitation",
    introduction:
      "Study universal gravitation, free fall, acceleration due to gravity, mass, weight, thrust, pressure and buoyancy.",
    notes: [
      {
        id: "universal-gravitation",
        title: "Universal Law of Gravitation",
        content:
          "Every object in the universe attracts every other object with a force proportional to the product of their masses and inversely proportional to the square of the distance between their centres.",
        keyPoints: [
          "F = Gm₁m₂/r².",
          "G is the universal gravitational constant.",
          "Gravitational force is always attractive.",
          "The force acts along the line joining the centres.",
        ],
      },
      {
        id: "free-fall-weight",
        title: "Free Fall, Mass and Weight",
        content:
          "An object falling under the influence of gravity alone is in free fall. Its acceleration near Earth's surface is approximately 9.8 m/s².",
        keyPoints: [
          "g ≈ 9.8 m/s² near Earth's surface.",
          "Weight W = mg.",
          "Mass remains constant with location.",
          "Weight changes when gravitational acceleration changes.",
        ],
      },
      {
        id: "buoyancy-pressure",
        title: "Thrust, Pressure and Buoyancy",
        content:
          "Pressure is thrust per unit area. A fluid exerts an upward buoyant force on an object immersed in it. Archimedes' principle relates buoyant force to the weight of displaced fluid.",
        keyPoints: [
          "Pressure = Thrust / Area.",
          "SI unit of pressure is pascal (Pa).",
          "Buoyant force acts upward.",
          "An object floats when the forces acting on it balance.",
        ],
      },
    ],
    questions: [
      {
        id: "gra-q1",
        question: "What is the approximate value of g on Earth?",
        answer: "9.8 m/s².",
        marks: 1,
        type: "MCQ",
      },
      {
        id: "gra-q2",
        question: "Differentiate between mass and weight.",
        answer:
          "Mass is the amount of matter in an object and remains constant. Weight is the gravitational force acting on the object and depends on gravitational acceleration.",
        marks: 2,
        type: "Short Answer",
      },
      {
        id: "gra-q3",
        question: "State Archimedes' principle.",
        answer:
          "When a body is immersed wholly or partially in a fluid, it experiences an upward buoyant force equal to the weight of the fluid displaced by it.",
        marks: 3,
        type: "Long Answer",
      },
    ],
  },
  {
    id: "work-and-energy",
    title: "Work and Energy",
    introduction:
      "Understand scientific work, kinetic and potential energy, the work-energy relationship and conservation of energy.",
    notes: [
      {
        id: "work",
        title: "Work",
        content:
          "Work is done when a force produces displacement in its direction or has a component along the displacement. For a constant force in the direction of motion, work is force multiplied by displacement.",
        keyPoints: [
          "W = F × s for force along displacement.",
          "SI unit of work is joule (J).",
          "Work is positive when force and displacement are in the same direction.",
          "Work is negative when they are in opposite directions.",
          "Work is zero when displacement is zero.",
        ],
      },
      {
        id: "kinetic-potential-energy",
        title: "Kinetic and Potential Energy",
        content:
          "Kinetic energy is the energy possessed by a body due to its motion. Potential energy is stored energy due to position or configuration.",
        keyPoints: [
          "Kinetic energy KE = ½mv².",
          "Gravitational potential energy PE = mgh.",
          "Mass is measured in kilograms.",
          "Height is measured relative to a chosen reference level.",
        ],
      },
      {
        id: "conservation-energy",
        title: "Law of Conservation of Energy",
        content:
          "Energy can neither be created nor destroyed. It can only change from one form to another, so the total energy of an isolated system remains constant.",
        keyPoints: [
          "Energy is measured in joules.",
          "Energy transformations occur in everyday devices.",
          "Mechanical energy is the sum of kinetic and potential energy.",
          "Power = Work / Time.",
          "SI unit of power is watt (W).",
        ],
      },
    ],
    questions: [
      {
        id: "wae-q1",
        question: "What is the SI unit of work?",
        answer: "Joule (J).",
        marks: 1,
        type: "MCQ",
      },
      {
        id: "wae-q2",
        question: "Define kinetic energy.",
        answer: "Kinetic energy is the energy possessed by an object due to its motion.",
        marks: 2,
        type: "Short Answer",
      },
      {
        id: "wae-q3",
        question: "A body of mass 2 kg moves at 3 m/s. Calculate its kinetic energy.",
        answer: "KE = ½mv² = ½ × 2 × 3² = 9 J.",
        marks: 3,
        type: "Long Answer",
      },
    ],
  },
  {
    id: "sound",
    title: "Sound",
    introduction:
      "Learn how sound is produced, how it travels through a medium, and how frequency, amplitude and speed affect sound.",
    notes: [
      {
        id: "production-propagation",
        title: "Production and Propagation of Sound",
        content:
          "Sound is produced by vibrating objects. It travels through a material medium as a mechanical wave and cannot travel through a vacuum.",
        keyPoints: [
          "Sound needs a medium to travel.",
          "In air, sound generally travels as longitudinal waves.",
          "Compressions are regions of high pressure.",
          "Rarefactions are regions of low pressure.",
        ],
      },
      {
        id: "sound-characteristics",
        title: "Characteristics of Sound",
        content:
          "Frequency determines pitch, amplitude is related to loudness, and waveform determines quality or timbre. The speed of sound depends on the medium and its conditions.",
        keyPoints: [
          "Frequency is measured in hertz (Hz).",
          "Time period T = 1/f.",
          "Wave speed v = fλ.",
          "Amplitude is the maximum displacement from the mean position.",
        ],
      },
      {
        id: "echo-ultrasound",
        title: "Echo and Ultrasound",
        content:
          "An echo is reflected sound heard separately from the original sound. Ultrasound has a frequency greater than 20,000 Hz and is used in several applications.",
        keyPoints: [
          "Reflection of sound follows the laws of reflection.",
          "Persistence of hearing is about 0.1 second.",
          "Ultrasound is used in medical imaging.",
          "SONAR uses reflected sound to detect underwater objects and measure distances.",
        ],
      },
    ],
    questions: [
      {
        id: "sou-q1",
        question: "Can sound travel through a vacuum?",
        answer: "No.",
        explanation: "Sound requires a material medium for propagation.",
        marks: 1,
        type: "MCQ",
      },
      {
        id: "sou-q2",
        question: "What is the relationship between frequency and time period?",
        answer: "Frequency and time period are reciprocals: f = 1/T and T = 1/f.",
        marks: 2,
        type: "Short Answer",
      },
      {
        id: "sou-q3",
        question: "Explain how an echo is produced.",
        answer:
          "An echo is produced when sound waves reflect from a distant surface and return to the listener after a sufficient time interval to be heard separately from the original sound.",
        marks: 3,
        type: "Long Answer",
      },
    ],
  },
  {
    id: "improvement-in-food-resources",
    title: "Improvement in Food Resources",
    introduction:
      "Explore ways to improve crop production, protect crops, manage livestock and increase food availability.",
    notes: [
      {
        id: "crop-variety-improvement",
        title: "Crop Variety Improvement",
        content:
          "Crop variety improvement aims to develop plants with desirable characteristics such as higher yield, improved quality, disease resistance and tolerance to environmental conditions.",
        keyPoints: [
          "Hybridisation combines desirable traits.",
          "Crop variety selection considers yield and quality.",
          "Resistance to pests and diseases reduces crop losses.",
          "Adaptability helps crops grow under different conditions.",
        ],
      },
      {
        id: "crop-production-management",
        title: "Crop Production Management",
        content:
          "Crop production management includes nutrient management, irrigation and cropping patterns. Proper agricultural practices help improve productivity.",
        keyPoints: [
          "Manure adds organic matter to soil.",
          "Fertilisers supply specific plant nutrients.",
          "Irrigation provides water to crops.",
          "Mixed cropping, intercropping and crop rotation are cropping patterns.",
        ],
      },
      {
        id: "crop-protection-animal-husbandry",
        title: "Crop Protection and Animal Husbandry",
        content:
          "Crop protection prevents damage from weeds, pests and diseases. Animal husbandry involves scientific management of livestock for useful products.",
        keyPoints: [
          "Weeds compete with crops for resources.",
          "Proper storage protects grains from moisture and pests.",
          "Cattle farming provides milk and draught labour.",
          "Poultry farming provides eggs and meat.",
          "Fish production includes capture fishing and culture fishery.",
        ],
      },
    ],
    questions: [
      {
        id: "iffr-q1",
        question: "What is animal husbandry?",
        answer:
          "Animal husbandry is the scientific management and breeding of livestock for useful products.",
        marks: 1,
        type: "MCQ",
      },
      {
        id: "iffr-q2",
        question: "What is crop rotation?",
        answer:
          "Crop rotation is the practice of growing different crops on the same land in a planned sequence.",
        marks: 2,
        type: "Short Answer",
      },
      {
        id: "iffr-q3",
        question: "Explain any three methods of improving crop production.",
        answer:
          "Crop variety improvement develops plants with desirable traits. Crop production management improves nutrient supply and irrigation. Crop protection management controls weeds, pests and diseases and reduces storage losses.",
        marks: 3,
        type: "Long Answer",
      },
    ],
  },
];

export default scienceChapters;
