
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

export const scienceChapters: ChapterContent[] = [
  // 1. CHEMICAL REACTIONS AND EQUATIONS
  {
    id: "chemical-reactions",
    title: "Chemical Reactions and Equations",
    introduction:
      "Chemical reactions involve the transformation of reactants into new substances called products. This chapter explores how reactions are represented, balanced and classified.",
    notes: [
      note(
        "chemical-reactions-basics",
        "Chemical Reactions and Their Characteristics",
        `A chemical reaction is a process in which one or more substances undergo a chemical change to form new substances.

Common observations indicating a chemical reaction include:
• Change in colour
• Evolution of a gas
• Formation of a precipitate
• Change in temperature
• Change in state

A chemical equation represents a reaction using symbols and formulae. Reactants are written on the left and products on the right.

A balanced chemical equation contains an equal number of atoms of every element on both sides. This follows the law of conservation of mass.`,
        [
          "Reactants are the starting substances.",
          "Products are the substances formed.",
          "A balanced equation obeys conservation of mass.",
          "State symbols: (s), (l), (g), and (aq).",
          "Conditions such as heat or sunlight may be written above the arrow."
        ]
      ),
      note(
        "types-of-reactions",
        "Types of Chemical Reactions",
        `1. Combination reaction: Two or more substances combine to form one product.
Example: CaO + H₂O → Ca(OH)₂

2. Decomposition reaction: One compound breaks into simpler substances.
Example: CaCO₃ → CaO + CO₂

3. Displacement reaction: A more reactive element displaces a less reactive element.
Example: Zn + CuSO₄ → ZnSO₄ + Cu

4. Double displacement reaction: Ions are exchanged between two compounds.
Example: Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl

5. Oxidation: Addition of oxygen or removal of hydrogen.
6. Reduction: Removal of oxygen or addition of hydrogen.

Oxidation and reduction occurring together are called redox reactions.`,
        [
          "Combination produces a single product.",
          "Decomposition is the opposite of combination.",
          "Displacement depends on relative reactivity.",
          "Double displacement involves exchange of ions.",
          "Oxidation and reduction occur together in redox reactions."
        ]
      )
    ],
    questions: [
      question(
        "cr-q1",
        "Why should a chemical equation be balanced?",
        "A chemical equation must be balanced to satisfy the law of conservation of mass. Matter is neither created nor destroyed during a chemical reaction, so the number of atoms of each element must remain equal on both sides.",
        2,
        "Short Answer"
      ),
      question(
        "cr-q2",
        "Explain combination, decomposition and displacement reactions with one example each.",
        "Combination: Two or more reactants form one product. CaO + H₂O → Ca(OH)₂.\n\nDecomposition: One compound breaks into simpler substances. CaCO₃ → CaO + CO₂.\n\nDisplacement: A more reactive element replaces a less reactive element. Zn + CuSO₄ → ZnSO₄ + Cu.",
        5,
        "Long Answer"
      ),
      question(
        "cr-q3",
        "Which type of reaction is represented by 2AgCl → 2Ag + Cl₂ in sunlight?",
        "It is a photochemical decomposition reaction because silver chloride breaks down into silver and chlorine in the presence of sunlight.",
        1,
        "MCQ"
      )
    ]
  },

  // 2. ACIDS, BASES AND SALTS
  {
    id: "acids-bases-salts",
    title: "Acids, Bases and Salts",
    introduction:
      "Acids and bases are important chemical substances that can be identified using indicators and the pH scale. Their reactions produce useful salts and other products.",
    notes: [
      note(
        "acid-base-properties",
        "Properties of Acids and Bases",
        `Acids produce hydrogen ions (H⁺) in aqueous solution. Bases produce hydroxide ions (OH⁻) in aqueous solution.

Acids generally taste sour, while bases generally feel soapy. These substances should never be identified by tasting or touching them.

Indicators help identify acids and bases:
• Blue litmus turns red in acid.
• Red litmus turns blue in base.
• Phenolphthalein is colourless in acid and pink in base.
• Methyl orange is red in acid and yellow in base.

Neutralisation is the reaction between an acid and a base to produce salt and water.

Example:
HCl + NaOH → NaCl + H₂O`,
        [
          "Acids produce H⁺ ions in water.",
          "Bases produce OH⁻ ions in water.",
          "Neutralisation produces salt and water.",
          "Never taste or directly touch chemicals.",
          "Indicators help identify acidic and basic solutions."
        ]
      ),
      note(
        "ph-scale-salts",
        "pH Scale and Important Salts",
        `The pH scale measures how acidic or basic an aqueous solution is. Its usual school-level range is 0 to 14.

• pH below 7: Acidic
• pH equal to 7: Neutral
• pH above 7: Basic

A lower pH indicates greater acidity, while a higher pH indicates greater basicity.

Important salts:

1. Baking soda: NaHCO₃
Used in baking and some fire extinguishers.

2. Washing soda: Na₂CO₃·10H₂O
Used in cleaning and removing permanent hardness of water.

3. Bleaching powder: CaOCl₂
Used for disinfecting drinking water and bleaching.

4. Plaster of Paris: CaSO₄·½H₂O
Used for making casts and decorative materials.

Water of crystallisation is the fixed number of water molecules present in one formula unit of a crystalline salt.`,
        [
          "pH 7 is neutral at approximately 25°C.",
          "Acidic solutions have pH below 7.",
          "Basic solutions have pH above 7.",
          "Baking soda: NaHCO₃.",
          "Washing soda: Na₂CO₃·10H₂O.",
          "Plaster of Paris: CaSO₄·½H₂O."
        ]
      )
    ],
    questions: [
      question(
        "abs-q1",
        "What is the pH of a neutral solution at approximately 25°C?",
        "The pH of a neutral solution is 7.",
        1,
        "MCQ"
      ),
      question(
        "abs-q2",
        "What happens when an acid reacts with a base?",
        "A neutralisation reaction takes place. Salt and water are generally formed. For example: HCl + NaOH → NaCl + H₂O.",
        2,
        "Short Answer"
      ),
      question(
        "abs-q3",
        "Explain the pH scale and mention two uses of pH knowledge in everyday life.",
        "The pH scale measures the acidic or basic nature of aqueous solutions. A pH below 7 is acidic, 7 is neutral and above 7 is basic.\n\nUses:\n1. It helps understand why tooth decay becomes more likely when the pH in the mouth falls below about 5.5.\n2. It helps farmers determine whether soil needs treatment to improve its pH for crop growth.",
        5,
        "Long Answer"
      )
    ]
  },

  // 3. METALS AND NON-METALS
  {
    id: "metals-non-metals",
    title: "Metals and Non-metals",
    introduction:
      "Metals and non-metals have different physical and chemical properties. Their reactivity determines how they react with oxygen, water, acids and other substances.",
    notes: [
      note(
        "properties-metals-nonmetals",
        "Physical and Chemical Properties",
        `Metals are generally lustrous, malleable, ductile and good conductors of heat and electricity.

Non-metals are generally dull, brittle in solid form and poor conductors. Graphite is an important exception because it conducts electricity.

Chemical properties:

• Metals react with oxygen to form metal oxides.
• Many metals react with water to form hydroxides or oxides and hydrogen.
• Metals above hydrogen in the reactivity series generally react with dilute acids to release hydrogen.
• Non-metals generally form acidic or neutral oxides.

Ionic compounds are formed through the transfer of electrons. They generally have high melting and boiling points and conduct electricity in molten or aqueous states, but not in solid states.`,
        [
          "Metals are generally malleable and ductile.",
          "Graphite is a non-metal that conducts electricity.",
          "Metal oxides are generally basic.",
          "Ionic compounds conduct electricity when molten or dissolved in water.",
          "Metals above hydrogen can generally displace hydrogen from dilute acids."
        ]
      ),
      note(
        "reactivity-metallurgy",
        "Reactivity Series and Extraction of Metals",
        `The reactivity series arranges metals in decreasing order of reactivity.

A simplified series:
K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Hg > Ag > Au

A more reactive metal can displace a less reactive metal from its salt solution.

Extraction depends on the reactivity of the metal:
• Highly reactive metals are extracted using electrolysis.
• Moderately reactive metals are commonly extracted by reduction of their oxides.
• Low-reactivity metals may occur in their native state.

Corrosion is the gradual destruction of metals due to reactions with the environment.

Rusting of iron requires oxygen and moisture. Painting, oiling, galvanisation and alloying can help prevent corrosion.`,
        [
          "Potassium and sodium are highly reactive.",
          "Gold and platinum are among the least reactive metals.",
          "Extraction methods depend on reactivity.",
          "Rusting requires oxygen and moisture.",
          "Galvanisation protects iron using a zinc coating."
        ]
      )
    ],
    questions: [
      question(
        "mn-q1",
        "Which non-metal is a good conductor of electricity?",
        "Graphite, an allotrope of carbon, conducts electricity.",
        1,
        "MCQ"
      ),
      question(
        "mn-q2",
        "Why do ionic compounds conduct electricity in molten state but not in solid state?",
        "In the solid state, ions are fixed in their positions and cannot move freely. In the molten state, ions become mobile and can carry electric current.",
        2,
        "Short Answer"
      ),
      question(
        "mn-q3",
        "Explain the reactivity series and how it helps in predicting displacement reactions.",
        "The reactivity series arranges metals in decreasing order of their chemical reactivity. A metal higher in the series can displace a metal lower in the series from its salt solution.\n\nFor example, zinc is more reactive than copper, so zinc displaces copper from copper sulphate solution:\nZn + CuSO₄ → ZnSO₄ + Cu.",
        3,
        "Long Answer"
      )
    ]
  },

  // 4. CARBON AND ITS COMPOUNDS
  {
    id: "carbon-compounds",
    title: "Carbon and Its Compounds",
    introduction:
      "Carbon forms a huge variety of compounds because of its tetravalency and ability to bond with other carbon atoms. These compounds are essential to living organisms and everyday materials.",
    notes: [
      note(
        "carbon-bonding",
        "Covalent Bonding and Carbon's Properties",
        `Carbon has atomic number 6 and electronic configuration 2,4. It has four electrons in its outermost shell.

Carbon generally forms covalent bonds by sharing electrons rather than gaining or losing four electrons.

Two important properties explain the large number of carbon compounds:

1. Tetravalency: Carbon forms four covalent bonds.
2. Catenation: Carbon atoms bond with other carbon atoms to form chains, branches and rings.

Saturated hydrocarbons contain only single carbon-carbon bonds.

Unsaturated hydrocarbons contain at least one double or triple carbon-carbon bond.

A homologous series is a family of organic compounds with the same functional group and general formula. Consecutive members differ by a –CH₂– unit and 14 u in molecular mass.`,
        [
          "Carbon has valency 4.",
          "Tetravalency means forming four covalent bonds.",
          "Catenation means bonding between carbon atoms.",
          "Alkanes are saturated hydrocarbons.",
          "Alkenes contain a double bond.",
          "Alkynes contain a triple bond.",
          "Successive homologues differ by CH₂."
        ]
      ),
      note(
        "functional-groups-reactions",
        "Functional Groups and Important Reactions",
        `A functional group is an atom or group of atoms that determines the characteristic chemical properties of an organic compound.

Important functional groups:
• Alcohol: –OH
• Aldehyde: –CHO
• Ketone: >C=O
• Carboxylic acid: –COOH
• Halo group: –Cl, –Br or –I

Important reactions:

Combustion: Carbon compounds burn in oxygen, generally producing carbon dioxide and water when combustion is complete.

Oxidation: Alcohols can be oxidised to carboxylic acids using suitable oxidising agents.

Addition: Unsaturated hydrocarbons add hydrogen in the presence of a catalyst such as nickel.

Substitution: In saturated hydrocarbons, one or more hydrogen atoms can be replaced by other atoms.

Ethanol has the formula C₂H₅OH. Ethanoic acid has the formula CH₃COOH.

Soaps form micelles that help remove oily dirt. Detergents can work in hard water more effectively than ordinary soaps.`,
        [
          "Alcohol group: –OH.",
          "Carboxylic acid group: –COOH.",
          "Addition reactions are typical of unsaturated compounds.",
          "Substitution reactions are typical of saturated hydrocarbons.",
          "Ethanol: C₂H₅OH.",
          "Ethanoic acid: CH₃COOH.",
          "Soaps form micelles."
        ]
      )
    ],
    questions: [
      question(
        "cc-q1",
        "What is catenation?",
        "Catenation is the ability of an element, especially carbon, to form bonds with its own atoms and create chains, branches or rings.",
        2,
        "Short Answer"
      ),
      question(
        "cc-q2",
        "Why does carbon form a large number of compounds?",
        "Carbon forms a large number of compounds because of tetravalency and catenation. It can form four covalent bonds and link with other carbon atoms to form long chains, branched structures and rings.",
        3,
        "Short Answer"
      ),
      question(
        "cc-q3",
        "Differentiate between saturated and unsaturated hydrocarbons.",
        "Saturated hydrocarbons contain only single bonds between carbon atoms. Example: ethane (C₂H₆).\n\nUnsaturated hydrocarbons contain at least one double or triple bond. Examples: ethene (C₂H₄) and ethyne (C₂H₂).",
        3,
        "Long Answer"
      )
    ]
  },

  // 5. LIFE PROCESSES
  {
    id: "life-processes",
    title: "Life Processes",
    introduction:
      "Living organisms perform essential life processes to maintain their bodies and survive. This chapter covers nutrition, respiration, transportation and excretion.",
    notes: [
      note(
        "nutrition",
        "Nutrition in Living Organisms",
        `Nutrition is the process by which organisms obtain food and use it for energy, growth and repair.

Autotrophic nutrition: Organisms prepare their own food, usually through photosynthesis.

Photosynthesis:
6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂
(in the presence of sunlight and chlorophyll)

The main requirements are carbon dioxide, water, sunlight and chlorophyll.

Heterotrophic nutrition: Organisms obtain food from other organisms.

Types include:
• Holozoic nutrition
• Saprophytic nutrition
• Parasitic nutrition

In humans, digestion begins in the mouth. The stomach, small intestine and other digestive organs help break down food and absorb nutrients.

The small intestine is the main site of absorption of digested food.`,
        [
          "Photosynthesis converts light energy into chemical energy.",
          "Chlorophyll absorbs light energy.",
          "Autotrophs prepare their own food.",
          "Heterotrophs depend on other organisms.",
          "The small intestine is the main site of nutrient absorption."
        ]
      ),
      note(
        "respiration-transport-excretion",
        "Respiration, Transportation and Excretion",
        `Respiration is the breakdown of food to release energy.

Aerobic respiration uses oxygen and generally releases more energy.

Anaerobic respiration occurs without oxygen and releases less energy.

In humans, the respiratory system exchanges oxygen and carbon dioxide through alveoli in the lungs.

Transportation:
• The human heart pumps blood throughout the body.
• Arteries generally carry blood away from the heart.
• Veins generally carry blood towards the heart.
• Capillaries allow exchange of materials.
• Xylem transports water and minerals in plants.
• Phloem transports food in plants.

Excretion is the removal of metabolic waste.

The kidneys filter blood and form urine. The functional unit of the kidney is the nephron.`,
        [
          "Aerobic respiration uses oxygen.",
          "Alveoli provide a large surface area for gas exchange.",
          "The heart has four chambers.",
          "Xylem transports water and minerals.",
          "Phloem transports food.",
          "Nephron is the functional unit of the kidney."
        ]
      )
    ],
    questions: [
      question(
        "lp-q1",
        "What is the site of photosynthesis in plant cells?",
        "Photosynthesis mainly occurs in chloroplasts, which contain chlorophyll.",
        1,
        "MCQ"
      ),
      question(
        "lp-q2",
        "What is the function of alveoli in the lungs?",
        "Alveoli provide a large surface area for the exchange of oxygen and carbon dioxide between air and blood.",
        2,
        "Short Answer"
      ),
      question(
        "lp-q3",
        "Explain how the human heart maintains double circulation.",
        "The human heart has four chambers. The right side receives deoxygenated blood and pumps it to the lungs for oxygenation. The left side receives oxygenated blood from the lungs and pumps it to the rest of the body.\n\nBlood passes through the heart twice during one complete circulation, which is called double circulation. It helps prevent the mixing of oxygenated and deoxygenated blood.",
        5,
        "Long Answer"
      )
    ]
  },

  // 6. CONTROL AND COORDINATION
  {
    id: "control-coordination",
    title: "Control and Coordination",
    introduction:
      "Organisms coordinate their activities through nervous and hormonal systems. Plants also respond to environmental changes using chemical signals and growth movements.",
    notes: [
      note(
        "nervous-system",
        "Nervous System and Reflex Action",
        `The nervous system controls and coordinates body activities through electrical impulses.

The basic structural and functional unit of the nervous system is the neuron.

A neuron has three main parts:
• Dendrites: Receive information.
• Cell body: Contains the nucleus.
• Axon: Carries impulses away from the cell body.

A reflex action is a quick, automatic response to a stimulus. The pathway followed by a nerve impulse during a reflex action is called a reflex arc.

The central nervous system consists of the brain and spinal cord.

The brain has three major regions:
• Forebrain: Thinking, memory and sensory interpretation.
• Midbrain: Helps coordinate certain visual and auditory responses.
• Hindbrain: Includes the cerebellum, pons and medulla.

The cerebellum helps maintain posture and balance.`,
        [
          "Neuron is the basic unit of the nervous system.",
          "Dendrites receive information.",
          "Axons carry impulses away from the cell body.",
          "Reflex actions are rapid and automatic.",
          "The brain and spinal cord form the central nervous system."
        ]
      ),
      note(
        "hormones-plants",
        "Hormones and Coordination in Plants",
        `Hormones are chemical messengers produced by endocrine glands.

Important human hormones:
• Insulin: Helps regulate blood glucose.
• Thyroxine: Regulates metabolism and requires iodine.
• Adrenaline: Prepares the body for emergency situations.
• Growth hormone: Helps regulate growth.
• Testosterone and oestrogen: Help regulate sexual development.

Plants do not have a nervous system like animals. They respond to stimuli using chemical signals.

Plant movements:
• Phototropism: Response to light.
• Geotropism: Response to gravity.
• Hydrotropism: Response to water.
• Thigmotropism: Response to touch.

Auxin is a plant hormone that plays an important role in cell elongation and phototropic responses.`,
        [
          "Hormones are chemical messengers.",
          "Insulin helps regulate blood glucose.",
          "Thyroxine requires iodine.",
          "Adrenaline prepares the body for emergencies.",
          "Auxin helps regulate plant growth.",
          "Phototropism is growth in response to light."
        ]
      )
    ],
    questions: [
      question(
        "ccn-q1",
        "What is the structural and functional unit of the nervous system?",
        "The neuron is the structural and functional unit of the nervous system.",
        1,
        "MCQ"
      ),
      question(
        "ccn-q2",
        "What is a reflex action?",
        "A reflex action is a rapid, automatic and involuntary response to a stimulus. It generally occurs through a reflex arc.",
        2,
        "Short Answer"
      ),
      question(
        "ccn-q3",
        "Differentiate between nervous coordination and hormonal coordination.",
        "Nervous coordination uses electrical impulses transmitted through neurons. It is generally fast and its effects are usually short-lived.\n\nHormonal coordination uses chemical messengers carried through blood. It is generally slower, and its effects may last longer.",
        3,
        "Long Answer"
      )
    ]
  },

  // 7. HOW DO ORGANISMS REPRODUCE?
  {
    id: "reproduction",
    title: "How Do Organisms Reproduce?",
    introduction:
      "Reproduction allows organisms to produce offspring and continue their species. Organisms use a variety of asexual and sexual reproductive methods.",
    notes: [
      note(
        "asexual-reproduction",
        "Asexual Reproduction",
        `Asexual reproduction involves a single parent and generally does not involve the formation or fusion of gametes.

Common methods include:

1. Fission: A parent organism divides into two or more individuals.
Example: Binary fission in Amoeba.

2. Multiple fission: One parent cell produces many daughter cells.
Example: Plasmodium.

3. Budding: A small outgrowth develops into a new individual.
Example: Hydra and yeast.

4. Fragmentation: The organism breaks into fragments that develop into new individuals.
Example: Spirogyra.

5. Regeneration: Certain organisms can develop complete individuals from body parts.
Example: Planaria.

6. Vegetative propagation: New plants grow from vegetative parts such as stems, roots or leaves.

7. Spore formation: Spores develop into new organisms under suitable conditions.
Example: Rhizopus.`,
        [
          "Asexual reproduction generally involves one parent.",
          "Binary fission occurs in Amoeba.",
          "Budding occurs in Hydra and yeast.",
          "Fragmentation occurs in Spirogyra.",
          "Vegetative propagation uses plant parts.",
          "Rhizopus reproduces through spores."
        ]
      ),
      note(
        "sexual-reproduction",
        "Sexual Reproduction in Plants and Humans",
        `Sexual reproduction involves the formation and fusion of male and female gametes.

In flowering plants:
• Stamen is the male reproductive part.
• Carpel or pistil is the female reproductive part.
• Pollination is the transfer of pollen grains from anther to stigma.
• Fertilisation is the fusion of male and female gametes.
• After fertilisation, the ovule develops into a seed and the ovary generally develops into a fruit.

In humans, the male reproductive system produces sperm and the female reproductive system produces ova.

Fertilisation generally occurs in the fallopian tube. The resulting zygote divides and develops into an embryo.

Reproductive health includes awareness, hygiene, informed decisions and prevention of sexually transmitted infections.`,
        [
          "Sexual reproduction involves fusion of gametes.",
          "Stamen is the male part of a flower.",
          "Carpel is the female part of a flower.",
          "Pollination occurs before fertilisation.",
          "The ovule develops into a seed.",
          "The ovary generally develops into a fruit.",
          "Human fertilisation generally occurs in the fallopian tube."
        ]
      )
    ],
    questions: [
      question(
        "rep-q1",
        "What is pollination?",
        "Pollination is the transfer of pollen grains from the anther to the stigma of a flower.",
        1,
        "MCQ"
      ),
      question(
        "rep-q2",
        "Differentiate between binary fission and budding.",
        "In binary fission, one parent organism divides into two daughter organisms. In budding, a small outgrowth develops on the parent and eventually separates to form a new individual.",
        2,
        "Short Answer"
      ),
      question(
        "rep-q3",
        "Explain the process of fertilisation in flowering plants.",
        "Pollination transfers pollen grains from the anther to the stigma. A pollen tube then grows towards the ovule through the style. The male gamete travels through the pollen tube and fuses with the female gamete inside the ovule. This fusion is called fertilisation. The fertilised egg develops into an embryo, and the ovule develops into a seed.",
        5,
        "Long Answer"
      )
    ]
  },

  // 8. HEREDITY
  {
    id: "heredity",
    title: "Heredity",
    introduction:
      "Heredity is the transmission of traits from parents to offspring. This chapter introduces genes, inherited variations and the basic principles of inheritance.",
    notes: [
      note(
        "heredity-genes",
        "Heredity, Genes and Traits",
        `Heredity is the transmission of characteristics from parents to offspring.

A gene is a segment of DNA that carries information influencing a particular trait.

DNA is the hereditary material in most organisms. Genes are located on chromosomes.

An organism receives genetic material from both parents during sexual reproduction.

A trait is a specific characteristic of an organism, such as seed shape or height.

In Mendel's experiments, contrasting traits of pea plants were studied.

A dominant trait is expressed in a heterozygous condition, while a recessive trait is expressed when two recessive alleles are present.

Genotype refers to the genetic constitution of an organism. Phenotype refers to its observable characteristics.`,
        [
          "Heredity transfers traits between generations.",
          "Genes are segments of DNA.",
          "Genes are located on chromosomes.",
          "Dominant alleles can mask recessive alleles.",
          "Genotype means genetic constitution.",
          "Phenotype means observable characteristics."
        ]
      ),
      note(
        "mendel-sex-determination",
        "Mendel's Experiments and Sex Determination",
        `Mendel used pea plants to study inheritance.

For a simple monohybrid cross:
TT × tt

All first-generation offspring are Tt and show the dominant trait.

When two Tt individuals are crossed:
Tt × Tt

The genotypic ratio is:
1 TT : 2 Tt : 1 tt

The phenotypic ratio is:
3 dominant : 1 recessive

In humans, females usually have XX sex chromosomes and males usually have XY sex chromosomes.

The egg normally contributes an X chromosome. Sperm may contribute either X or Y.

Therefore:
• X-bearing sperm + X-bearing egg → XX
• Y-bearing sperm + X-bearing egg → XY

The chromosome contributed by the sperm determines the usual chromosomal sex of the child.`,
        [
          "Mendel is known for foundational work on inheritance.",
          "The monohybrid phenotypic ratio is 3:1.",
          "The monohybrid genotypic ratio is 1:2:1.",
          "Typical female sex chromosomes: XX.",
          "Typical male sex chromosomes: XY.",
          "The sperm contributes either an X or a Y chromosome."
        ]
      )
    ],
    questions: [
      question(
        "her-q1",
        "What is a gene?",
        "A gene is a segment of DNA that carries hereditary information and influences a particular trait.",
        1,
        "MCQ"
      ),
      question(
        "her-q2",
        "What is the phenotypic ratio in a typical monohybrid cross between two heterozygous parents with complete dominance?",
        "The phenotypic ratio is 3:1, meaning three offspring show the dominant trait for every one showing the recessive trait.",
        2,
        "Short Answer"
      ),
      question(
        "her-q3",
        "Explain how sex is determined in humans.",
        "In humans, females usually have XX sex chromosomes and males usually have XY sex chromosomes. The egg contributes an X chromosome, while sperm can contribute either X or Y. An X-bearing sperm usually produces an XX combination, while a Y-bearing sperm usually produces an XY combination.",
        3,
        "Long Answer"
      )
    ]
  },

  // 9. LIGHT – REFLECTION AND REFRACTION
  {
    id: "light",
    title: "Light – Reflection and Refraction",
    introduction:
      "Light travels in straight lines in a uniform medium and changes direction when reflected or refracted. This chapter explains image formation by mirrors and lenses.",
    notes: [
      note(
        "reflection-mirrors",
        "Reflection and Spherical Mirrors",
        `Reflection is the bouncing back of light into the same medium after striking a surface.

Laws of reflection:
1. The angle of incidence equals the angle of reflection.
2. The incident ray, reflected ray and normal lie in the same plane.

A spherical mirror is a reflecting surface that forms part of a sphere.

Concave mirrors converge parallel rays, while convex mirrors diverge parallel rays.

Important mirror formula:
1/f = 1/v + 1/u

Magnification:
m = hᵢ/hₒ = -v/u

Here:
f = focal length
v = image distance
u = object distance
hᵢ = image height
hₒ = object height

The Cartesian sign convention must be followed while solving numerical problems.`,
        [
          "Angle of incidence = angle of reflection.",
          "Concave mirrors can form real or virtual images.",
          "Convex mirrors always form virtual, erect and diminished images for real objects.",
          "Mirror formula: 1/f = 1/v + 1/u.",
          "Magnification: m = -v/u."
        ]
      ),
      note(
        "refraction-lenses",
        "Refraction and Lenses",
        `Refraction is the change in direction of light when it passes obliquely from one transparent medium to another because its speed changes.

A convex lens is thicker at the centre and generally converges parallel rays.

A concave lens is thinner at the centre and diverges parallel rays.

Lens formula:
1/f = 1/v - 1/u

Magnification:
m = hᵢ/hₒ = v/u

Power of a lens:
P = 1/f

Here focal length must be measured in metres. The SI unit of power is dioptre (D).

The power of a convex lens is positive, while that of a concave lens is negative.

The sign convention is essential for correct numerical answers.`,
        [
          "Refraction occurs due to a change in light speed between media.",
          "Convex lenses converge parallel rays.",
          "Concave lenses diverge parallel rays.",
          "Lens formula: 1/f = 1/v - 1/u.",
          "Power: P = 1/f in metres.",
          "SI unit of lens power is dioptre."
        ]
      )
    ],
    questions: [
      question(
        "light-q1",
        "State the two laws of reflection.",
        "1. The angle of incidence is equal to the angle of reflection.\n2. The incident ray, reflected ray and normal at the point of incidence lie in the same plane.",
        2,
        "Short Answer"
      ),
      question(
        "light-q2",
        "A lens has a focal length of +0.5 m. Calculate its power.",
        "P = 1/f = 1/0.5 = +2 D.\nThe power of the lens is +2 dioptres.",
        2,
        "Short Answer"
      ),
      question(
        "light-q3",
        "Differentiate between concave and convex mirrors.",
        "A concave mirror has its reflecting surface curved inward and converges parallel rays. It can form real or virtual images depending on object position.\n\nA convex mirror has its reflecting surface curved outward and diverges parallel rays. It forms virtual, erect and diminished images for real objects.",
        3,
        "Long Answer"
      )
    ]
  },

  // 10. THE HUMAN EYE AND THE COLOURFUL WORLD
  {
    id: "human-eye",
    title: "The Human Eye and the Colourful World",
    introduction:
      "The human eye is a natural optical instrument. This chapter explains vision, common defects of the eye and optical phenomena in the atmosphere.",
    notes: [
      note(
        "human-eye-structure",
        "Structure and Working of the Human Eye",
        `The human eye functions like a camera and forms images on the retina.

Important parts:
• Cornea: Transparent front surface that provides most of the eye's refraction.
• Iris: Controls the size of the pupil.
• Pupil: Opening through which light enters.
• Eye lens: Focuses light onto the retina.
• Ciliary muscles: Change the curvature and focal length of the lens.
• Retina: Light-sensitive layer where the image forms.
• Optic nerve: Carries visual information to the brain.

Accommodation is the ability of the eye lens to adjust its focal length to focus on objects at different distances.

For a normal human eye:
• Near point: Approximately 25 cm.
• Far point: Infinity.`,
        [
          "Retina is the light-sensitive layer.",
          "Iris controls pupil size.",
          "Ciliary muscles change the lens curvature.",
          "Accommodation helps focus on near and distant objects.",
          "Near point of a normal eye is approximately 25 cm.",
          "Far point of a normal eye is infinity."
        ]
      ),
      note(
        "eye-defects-atmosphere",
        "Defects of Vision and Atmospheric Phenomena",
        `Myopia (short-sightedness): A person sees nearby objects clearly but distant objects appear blurred. It is corrected using a concave lens.

Hypermetropia (long-sightedness): A person sees distant objects more clearly than nearby objects. It is corrected using a convex lens.

Presbyopia: An age-related reduction in the eye's accommodation ability. It may be corrected using suitable convex or bifocal lenses.

Dispersion is the splitting of white light into its constituent colours.

A rainbow forms due to refraction, dispersion and internal reflection of sunlight in water droplets.

Scattering of light explains the blue colour of the sky. Red light is scattered less than shorter wavelengths, which helps explain the reddish appearance of the Sun near sunrise and sunset.`,
        [
          "Myopia is corrected using a concave lens.",
          "Hypermetropia is corrected using a convex lens.",
          "Presbyopia is associated with ageing.",
          "Dispersion splits white light into colours.",
          "The sky appears blue due to scattering.",
          "The Sun appears reddish near sunrise and sunset because shorter wavelengths are scattered more."
        ]
      )
    ],
    questions: [
      question(
        "he-q1",
        "Which lens is used to correct myopia?",
        "A concave lens is used to correct myopia.",
        1,
        "MCQ"
      ),
      question(
        "he-q2",
        "Why does the sky appear blue?",
        "The molecules and fine particles in the atmosphere scatter shorter wavelengths of visible light more effectively than longer wavelengths. Blue light is scattered strongly, making the sky appear blue.",
        2,
        "Short Answer"
      ),
      question(
        "he-q3",
        "Explain myopia and hypermetropia with their corrections.",
        "Myopia is short-sightedness. Distant objects appear blurred because their images form in front of the retina. It is corrected using a concave lens.\n\nHypermetropia is long-sightedness. Nearby objects appear blurred because their images would form behind the retina. It is corrected using a convex lens.",
        5,
        "Long Answer"
      )
    ]
  },

  // 11. ELECTRICITY
  {
    id: "electricity",
    title: "Electricity",
    introduction:
      "Electricity is essential to modern life. This chapter introduces electric current, potential difference, resistance, circuit laws and electrical power.",
    notes: [
      note(
        "current-ohms-law",
        "Electric Current, Potential Difference and Ohm's Law",
        `Electric current is the rate of flow of electric charge.

I = Q/t

SI unit: ampere (A).

Potential difference is the work done per unit charge to move a charge between two points.

V = W/Q

SI unit: volt (V).

Resistance is the opposition offered by a conductor to the flow of electric current.

Ohm's law states that the current through a conductor is directly proportional to the potential difference across it, provided physical conditions such as temperature remain constant.

V = IR

Resistance depends on:
• Length of conductor
• Cross-sectional area
• Material
• Temperature

For a uniform conductor:
R = ρL/A

Here ρ is resistivity, L is length and A is cross-sectional area.`,
        [
          "Current: I = Q/t.",
          "Potential difference: V = W/Q.",
          "Ohm's law: V = IR.",
          "SI unit of current is ampere.",
          "SI unit of resistance is ohm.",
          "Resistance increases with length.",
          "Resistance decreases with cross-sectional area."
        ]
      ),
      note(
        "series-parallel-power",
        "Series Circuits, Parallel Circuits and Electric Power",
        `In a series combination:
• The same current flows through every resistor.
• Equivalent resistance is the sum of individual resistances.

R = R₁ + R₂ + R₃

In a parallel combination:
• The potential difference across each resistor is the same.
• Total current is the sum of branch currents.

1/R = 1/R₁ + 1/R₂ + 1/R₃

Electric power is the rate at which electrical energy is consumed or converted.

P = VI

Using Ohm's law:
P = I²R
P = V²/R

Electrical energy:
E = Pt

Commercial unit of electrical energy: kilowatt-hour (kWh).

1 kWh = 3.6 × 10⁶ J.`,
        [
          "Series: same current through all resistors.",
          "Parallel: same potential difference across each branch.",
          "Series equivalent resistance: R₁ + R₂ + R₃.",
          "Parallel equivalent resistance: 1/R = 1/R₁ + 1/R₂ + 1/R₃.",
          "Power: P = VI = I²R = V²/R.",
          "1 kWh = 3.6 × 10⁶ joules."
        ]
      )
    ],
    questions: [
      question(
        "elec-q1",
        "A current of 2 A flows for 10 seconds. Calculate the charge transferred.",
        "Q = It = 2 × 10 = 20 C.\nThe charge transferred is 20 coulombs.",
        2,
        "Short Answer"
      ),
      question(
        "elec-q2",
        "State Ohm's law.",
        "At constant temperature and other physical conditions, the current flowing through a conductor is directly proportional to the potential difference across it. Mathematically, V = IR.",
        2,
        "Short Answer"
      ),
      question(
        "elec-q3",
        "Two resistors of 2 Ω and 4 Ω are connected in series to a 12 V battery. Calculate the equivalent resistance and current.",
        "Equivalent resistance:\nR = 2 + 4 = 6 Ω.\n\nUsing Ohm's law:\nI = V/R = 12/6 = 2 A.\n\nTherefore, the equivalent resistance is 6 Ω and the current is 2 A.",
        3,
        "Long Answer"
      )
    ]
  },

  // 12. MAGNETIC EFFECTS OF ELECTRIC CURRENT
  {
    id: "magnetic-effects",
    title: "Magnetic Effects of Electric Current",
    introduction:
      "Electric current produces magnetic effects. This chapter explores magnetic fields, electromagnets, electric motors and domestic electric circuits.",
    notes: [
      note(
        "magnetic-fields",
        "Magnetic Fields and Their Properties",
        `A magnetic field is the region around a magnet or current-carrying conductor where magnetic force can be experienced.

Magnetic field lines:
• Emerge from the north pole and enter the south pole outside a magnet.
• Form closed continuous curves.
• Never intersect one another.
• Are closer together where the magnetic field is stronger.

The magnetic field around a straight current-carrying conductor consists of concentric circles.

The direction of the magnetic field can be determined using the right-hand thumb rule.

A current-carrying circular coil produces a magnetic field similar to that of a bar magnet.

A solenoid is a long cylindrical coil of insulated copper wire. It produces a magnetic field similar to that of a bar magnet when current flows through it.`,
        [
          "Magnetic field lines form closed curves.",
          "Field lines never intersect.",
          "Field lines are closer together in stronger fields.",
          "Right-hand thumb rule gives the field direction around a straight conductor.",
          "A solenoid behaves like a bar magnet."
        ]
      ),
      note(
        "motor-domestic-circuits",
        "Electric Motor and Domestic Electric Circuits",
        `An electric motor converts electrical energy into mechanical energy.

It works on the principle that a current-carrying conductor placed in a magnetic field experiences a force.

Fleming's left-hand rule gives the direction of force:
• Forefinger: Magnetic field
• Middle finger: Current
• Thumb: Force or motion

Electromagnetic induction is the production of an electric current or potential difference due to a changing magnetic field.

A domestic electric circuit generally uses live, neutral and earth wires.

The earth wire provides a low-resistance path for leakage current and helps protect people from electric shock.

A fuse is a safety device that melts when excessive current flows through a circuit.

Overloading occurs when too many appliances draw excessive current from a circuit.

Short circuiting occurs when live and neutral wires come into direct contact, causing a sudden increase in current.`,
        [
          "An electric motor converts electrical energy into mechanical energy.",
          "A motor works due to force on a current-carrying conductor in a magnetic field.",
          "Fleming's left-hand rule determines force direction.",
          "Electromagnetic induction involves a changing magnetic field.",
          "Earth wire is an important safety feature.",
          "A fuse protects against excessive current."
        ]
      )
    ],
    questions: [
      question(
        "mag-q1",
        "What is the shape of the magnetic field lines around a straight current-carrying conductor?",
        "The magnetic field lines are concentric circles centred on the conductor.",
        1,
        "MCQ"
      ),
      question(
        "mag-q2",
        "State the principle of an electric motor.",
        "An electric motor works on the principle that a current-carrying conductor placed in a magnetic field experiences a force.",
        2,
        "Short Answer"
      ),
      question(
        "mag-q3",
        "Explain the role of the earth wire and fuse in domestic electric circuits.",
        "The earth wire provides a low-resistance path for leakage current and helps prevent electric shock by keeping the metal body of an appliance near earth potential.\n\nA fuse is a safety device that melts when current exceeds a safe limit, breaking the circuit and protecting appliances and wiring.",
        3,
        "Long Answer"
      )
    ]
  },

  // 13. OUR ENVIRONMENT
  {
    id: "environment",
    title: "Our Environment",
    introduction:
      "The environment includes living organisms and the physical surroundings with which they interact. This chapter explains ecosystems, food chains, energy flow and waste management.",
    notes: [
      note(
        "ecosystem-food-chain",
        "Ecosystems and Food Chains",
        `An ecosystem is a functional unit in which living organisms interact with one another and with their physical environment.

Components:
• Biotic: Living components such as plants, animals and microorganisms.
• Abiotic: Non-living components such as air, water, soil and sunlight.

Producers prepare their own food, usually through photosynthesis.

Consumers depend on other organisms for food.

Decomposers break down dead organisms and organic waste, returning nutrients to the environment.

A food chain represents the transfer of food and energy from one organism to another.

Example:
Grass → Grasshopper → Frog → Snake

Each step in a food chain is called a trophic level.

According to the 10% law, only about 10% of the energy at one trophic level is transferred to the next trophic level.`,
        [
          "An ecosystem contains biotic and abiotic components.",
          "Producers form the first trophic level.",
          "Consumers obtain energy by feeding on other organisms.",
          "Decomposers recycle nutrients.",
          "Food chains show feeding relationships.",
          "Approximately 10% of energy transfers to the next trophic level."
        ]
      ),
      note(
        "ozone-waste-management",
        "Ozone Layer and Waste Management",
        `The ozone layer is present in the stratosphere and absorbs much of the harmful ultraviolet radiation from the Sun.

Ozone depletion has been linked to substances such as chlorofluorocarbons (CFCs).

Biodegradable substances can be broken down by microorganisms.
Examples: Vegetable peels and paper.

Non-biodegradable substances do not break down easily through natural biological processes.
Examples: Many plastics and certain synthetic materials.

Non-biodegradable waste may accumulate in the environment and enter food chains.

Biological magnification is the increase in concentration of certain harmful, non-biodegradable substances at successive trophic levels.

Responsible waste management includes:
• Reduce unnecessary consumption.
• Reuse materials where possible.
• Recycle suitable materials.
• Segregate waste.
• Compost biodegradable organic waste.`,
        [
          "The ozone layer absorbs harmful ultraviolet radiation.",
          "CFCs contribute to ozone depletion.",
          "Biodegradable waste can be broken down by microorganisms.",
          "Non-biodegradable substances may persist in ecosystems.",
          "Biological magnification increases pollutant concentration at higher trophic levels.",
          "Reduce, reuse and recycle help manage waste."
        ]
      )
    ],
    questions: [
      question(
        "env-q1",
        "What is the role of decomposers in an ecosystem?",
        "Decomposers break down dead organisms and organic waste, returning nutrients to the environment.",
        2,
        "Short Answer"
      ),
      question(
        "env-q2",
        "State the 10% law of energy transfer.",
        "According to the 10% law, approximately 10% of the energy available at one trophic level is transferred to the next trophic level.",
        2,
        "Short Answer"
      ),
      question(
        "env-q3",
        "What is biological magnification? Why is it harmful?",
        "Biological magnification is the increase in concentration of certain harmful, non-biodegradable substances at successive trophic levels of a food chain.\n\nIt is harmful because organisms at higher trophic levels may accumulate large concentrations of toxic substances, which can damage their health and affect ecosystem balance.",
        3,
        "Long Answer"
      )
    ]
  }
];

export default scienceChapters;
