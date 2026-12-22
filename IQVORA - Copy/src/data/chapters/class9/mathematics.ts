import type { ChapterContent } from "../../types";

const chapters: ChapterContent[] = [
  {
    id: "number-systems",
    title: "Number Systems",
    introduction:
      "Explore real numbers, rational and irrational numbers, and decimal expansions.",
    notes: [
      {
        id: "real-numbers",
        title: "Real Numbers",
        content:
          "Real numbers include both rational and irrational numbers. They can be represented on the number line.",
        keyPoints: [
          "Rational numbers can be written as p/q, where q is not zero.",
          "Irrational numbers cannot be expressed as p/q.",
          "Every real number has a unique position on the number line."
        ]
      },
      {
        id: "decimal-expansion",
        title: "Decimal Expansions",
        content:
          "Rational numbers have terminating or non-terminating recurring decimal expansions. Irrational numbers have non-terminating, non-recurring decimal expansions.",
        keyPoints: [
          "Terminating decimals end.",
          "Recurring decimals repeat a pattern.",
          "Irrational decimals never terminate or repeat."
        ]
      }
    ],
    questions: [
      {
        id: "ns-q1",
        question: "Is √2 rational or irrational?",
        answer: "Irrational.",
        explanation: "√2 cannot be expressed as a ratio of two integers.",
        marks: 1,
        type: "MCQ"
      },
      {
        id: "ns-q2",
        question: "Define a rational number.",
        answer:
          "A number expressible as p/q, where p and q are integers and q ≠ 0.",
        marks: 2,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "polynomials",
    title: "Polynomials",
    introduction:
      "Learn about algebraic expressions, polynomial types, zeroes and factorisation.",
    notes: [
      {
        id: "poly-basics",
        title: "Introduction to Polynomials",
        content:
          "A polynomial is an algebraic expression containing variables with non-negative integer powers.",
        keyPoints: [
          "A polynomial has terms with numerical coefficients.",
          "The highest power of the variable is its degree.",
          "Examples: x + 2, x² + 3x + 1."
        ]
      },
      {
        id: "poly-zeroes",
        title: "Zeroes of a Polynomial",
        content:
          "A zero of a polynomial is a value of the variable that makes the polynomial equal to zero.",
        keyPoints: [
          "For p(x), a zero satisfies p(x) = 0.",
          "A linear polynomial has at most one zero.",
          "A quadratic polynomial has at most two zeroes."
        ]
      }
    ],
    questions: [
      {
        id: "p-q1",
        question: "Find the degree of 5x³ + 2x² - 7.",
        answer: "3",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "p-q2",
        question: "Find the zero of p(x) = x - 5.",
        answer: "x = 5",
        explanation: "Put p(x) = 0, so x - 5 = 0.",
        marks: 2,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "coordinate-geometry",
    title: "Coordinate Geometry",
    introduction:
      "Understand the Cartesian plane, axes, quadrants and plotting points.",
    notes: [
      {
        id: "coordinates",
        title: "Cartesian Plane",
        content:
          "The Cartesian plane is formed by two perpendicular number lines called the x-axis and y-axis.",
        keyPoints: [
          "The horizontal axis is the x-axis.",
          "The vertical axis is the y-axis.",
          "Their intersection is the origin (0,0)."
        ]
      }
    ],
    questions: [
      {
        id: "cg-q1",
        question: "What are the coordinates of the origin?",
        answer: "(0, 0)",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "cg-q2",
        question: "In which quadrant does (-3, 4) lie?",
        answer: "Second quadrant.",
        marks: 1,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "linear-equations",
    title: "Linear Equations in Two Variables",
    introduction:
      "Study equations involving two variables and their graphical representation.",
    notes: [
      {
        id: "linear-form",
        title: "Standard Form",
        content:
          "A linear equation in two variables can be written as ax + by + c = 0, where a and b are not both zero.",
        keyPoints: [
          "It has two variables, usually x and y.",
          "A solution is an ordered pair.",
          "Its graph is a straight line."
        ]
      }
    ],
    questions: [
      {
        id: "le-q1",
        question: "Give one solution of x + y = 5.",
        answer: "(2, 3)",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "le-q2",
        question: "What is the graph of a linear equation in two variables?",
        answer: "A straight line.",
        marks: 1,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "introduction-to-geometry",
    title: "Introduction to Euclid's Geometry",
    introduction:
      "Explore the foundations of geometry through definitions, axioms and postulates.",
    notes: [
      {
        id: "euclid",
        title: "Euclid's Geometry",
        content:
          "Euclidean geometry is based on definitions, axioms and postulates.",
        keyPoints: [
          "Axioms are general mathematical truths.",
          "Postulates are assumptions specific to geometry.",
          "Theorems are statements proved using accepted results."
        ]
      }
    ],
    questions: [
      {
        id: "eg-q1",
        question: "What is an axiom?",
        answer: "A statement accepted as true without proof.",
        marks: 2,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "lines-and-angles",
    title: "Lines and Angles",
    introduction:
      "Learn angle relationships formed by intersecting and parallel lines.",
    notes: [
      {
        id: "angle-pairs",
        title: "Angle Relationships",
        content:
          "When two lines intersect, they form vertically opposite angles and adjacent angles.",
        keyPoints: [
          "Vertically opposite angles are equal.",
          "A linear pair adds up to 180°.",
          "Angles around a point add up to 360°."
        ]
      }
    ],
    questions: [
      {
        id: "la-q1",
        question: "What is the sum of angles in a linear pair?",
        answer: "180°",
        marks: 1,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "triangles",
    title: "Triangles",
    introduction:
      "Understand triangle properties, congruence rules and inequalities.",
    notes: [
      {
        id: "triangle-properties",
        title: "Triangle Properties",
        content:
          "A triangle is a polygon with three sides and three angles.",
        keyPoints: [
          "The sum of interior angles is 180°.",
          "Congruent triangles have equal corresponding sides and angles.",
          "SSS, SAS, ASA and RHS are congruence criteria."
        ]
      }
    ],
    questions: [
      {
        id: "tr-q1",
        question: "What is the sum of the interior angles of a triangle?",
        answer: "180°",
        marks: 1,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "quadrilaterals",
    title: "Quadrilaterals",
    introduction:
      "Explore properties of parallelograms and other four-sided polygons.",
    notes: [
      {
        id: "quad-properties",
        title: "Properties",
        content:
          "A quadrilateral is a polygon with four sides.",
        keyPoints: [
          "The sum of interior angles is 360°.",
          "Opposite sides of a parallelogram are equal.",
          "Diagonals of a parallelogram bisect each other."
        ]
      }
    ],
    questions: [
      {
        id: "qv-q1",
        question: "What is the sum of interior angles of a quadrilateral?",
        answer: "360°",
        marks: 1,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "areas-of-parallelograms",
    title: "Areas of Parallelograms and Triangles",
    introduction:
      "Learn area relationships between parallelograms and triangles.",
    notes: [
      {
        id: "area-formulas",
        title: "Area Formulas",
        content:
          "The area of a parallelogram is base multiplied by height. The area of a triangle is half the product of its base and height.",
        keyPoints: [
          "Parallelogram area = base × height.",
          "Triangle area = ½ × base × height.",
          "Figures on the same base and between the same parallels have useful area relationships."
        ]
      }
    ],
    questions: [
      {
        id: "ap-q1",
        question: "Find the area of a triangle with base 8 cm and height 5 cm.",
        answer: "20 cm²",
        explanation: "Area = ½ × 8 × 5 = 20 cm².",
        marks: 2,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "circles",
    title: "Circles",
    introduction:
      "Study chords, arcs, angles and important circle theorems.",
    notes: [
      {
        id: "circle-properties",
        title: "Circle Properties",
        content:
          "A circle is the set of points in a plane at a fixed distance from a fixed point called the centre.",
        keyPoints: [
          "Equal chords subtend equal angles at the centre.",
          "The perpendicular from the centre to a chord bisects it.",
          "Equal chords are equidistant from the centre."
        ]
      }
    ],
    questions: [
      {
        id: "ci-q1",
        question: "What is the longest chord of a circle?",
        answer: "Diameter.",
        marks: 1,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "constructions",
    title: "Constructions",
    introduction:
      "Learn geometric constructions using a ruler and compass.",
    notes: [
      {
        id: "construction-basics",
        title: "Basic Constructions",
        content:
          "Geometric constructions use precise ruler-and-compass methods to create figures and bisect angles or line segments.",
        keyPoints: [
          "A perpendicular bisector divides a segment into two equal parts at 90°.",
          "An angle bisector divides an angle into two equal angles.",
          "Construction steps should be accurate."
        ]
      }
    ],
    questions: [
      {
        id: "co-q1",
        question: "What does an angle bisector do?",
        answer: "It divides an angle into two equal angles.",
        marks: 1,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "herons-formula",
    title: "Heron's Formula",
    introduction:
      "Calculate the area of a triangle when all three sides are known.",
    notes: [
      {
        id: "heron",
        title: "Heron's Formula",
        content:
          "For a triangle with sides a, b and c, the semi-perimeter is s = (a + b + c)/2. Its area is √[s(s-a)(s-b)(s-c)].",
        keyPoints: [
          "Semi-perimeter: s = (a + b + c)/2.",
          "Area = √[s(s-a)(s-b)(s-c)].",
          "Use consistent units."
        ]
      }
    ],
    questions: [
      {
        id: "hf-q1",
        question: "Find the semi-perimeter of a triangle with sides 3, 4 and 5 cm.",
        answer: "6 cm",
        explanation: "s = (3 + 4 + 5)/2 = 6 cm.",
        marks: 2,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "surface-areas-volumes",
    title: "Surface Areas and Volumes",
    introduction:
      "Explore surface area and volume calculations for three-dimensional solids.",
    notes: [
      {
        id: "solid-formulas",
        title: "Important Formulas",
        content:
          "Solids such as cubes, cuboids, cylinders, cones and spheres have different surface area and volume formulas.",
        keyPoints: [
          "Cube volume = a³.",
          "Cuboid volume = l × b × h.",
          "Cylinder volume = πr²h.",
          "Cylinder curved surface area = 2πrh."
        ]
      }
    ],
    questions: [
      {
        id: "sv-q1",
        question: "Find the volume of a cube of side 3 cm.",
        answer: "27 cm³",
        explanation: "Volume = 3³ = 27 cm³.",
        marks: 2,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "statistics",
    title: "Statistics",
    introduction:
      "Learn how to organise, represent and interpret data.",
    notes: [
      {
        id: "statistics-basics",
        title: "Measures of Central Tendency",
        content:
          "Statistics helps collect, organise, analyse and interpret numerical data.",
        keyPoints: [
          "Mean = sum of observations / number of observations.",
          "Median is the middle observation after arranging data.",
          "Mode is the observation occurring most frequently."
        ]
      }
    ],
    questions: [
      {
        id: "st-q1",
        question: "Find the mean of 2, 4, 6 and 8.",
        answer: "5",
        explanation: "Mean = (2 + 4 + 6 + 8)/4 = 5.",
        marks: 2,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "probability",
    title: "Probability",
    introduction:
      "Understand experimental probability and the likelihood of events.",
    notes: [
      {
        id: "probability-basics",
        title: "Probability",
        content:
          "Probability measures how likely an event is to occur.",
        keyPoints: [
          "Probability ranges from 0 to 1.",
          "P(E) = Number of favourable outcomes / Total equally likely outcomes.",
          "An impossible event has probability 0.",
          "A certain event has probability 1."
        ]
      }
    ],
    questions: [
      {
        id: "pr-q1",
        question: "What is the probability of getting a head when tossing a fair coin?",
        answer: "1/2",
        marks: 1,
        type: "Short Answer"
      }
    ]
  }
];

export const mathematicsChapters = chapters;
export default chapters;