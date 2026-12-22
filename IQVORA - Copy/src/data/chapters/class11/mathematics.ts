
import type { ChapterContent } from "../../types";

export const mathematicsChapters: ChapterContent[] = [
  {
    id: "sets",
    title: "Sets",
    introduction:
      "Sets are well-defined collections of objects. This chapter introduces set notation, types of sets, subsets, operations on sets and their representation using Venn diagrams.",
    notes: [
      {
        id: "set-basics",
        title: "Introduction and Representation of Sets",
        content:
          "A set is a well-defined collection of distinct objects called elements. Sets are generally represented by capital letters and their elements by curly brackets. A set can be represented in roster form, such as A = {1, 2, 3}, or set-builder form, such as A = {x : x is a natural number less than 4}. The empty set contains no elements. A universal set contains all objects under consideration.",
        keyPoints: [
          "The symbol ∈ means belongs to.",
          "The symbol ∉ means does not belong to.",
          "The empty set is denoted by ∅.",
          "The number of elements in A is denoted by n(A)."
        ]
      },
      {
        id: "subsets",
        title: "Subsets and Power Sets",
        content:
          "A is a subset of B if every element of A is also an element of B, written A ⊆ B. A proper subset is a subset that is not equal to the original set. If a set has n elements, its power set contains 2ⁿ subsets. Two sets are equal when they contain exactly the same elements.",
        keyPoints: [
          "Every set is a subset of itself.",
          "The empty set is a subset of every set.",
          "A set with n elements has 2ⁿ subsets.",
          "The power set of A is denoted by P(A)."
        ]
      },
      {
        id: "set-operations",
        title: "Operations on Sets",
        content:
          "Union A ∪ B contains elements belonging to A or B or both. Intersection A ∩ B contains common elements. Difference A - B contains elements in A but not in B. The complement A' contains elements of the universal set that are not in A. De Morgan's laws are (A ∪ B)' = A' ∩ B' and (A ∩ B)' = A' ∪ B'.",
        keyPoints: [
          "A ∪ B combines elements of both sets.",
          "A ∩ B contains common elements.",
          "A - B is not generally equal to B - A.",
          "n(A ∪ B) = n(A) + n(B) - n(A ∩ B)."
        ]
      }
    ],
    questions: [
      {
        id: "s1",
        question: "What is a well-defined set? Give an example.",
        answer:
          "A set is a well-defined collection in which it is possible to determine whether an object belongs to it. For example, the set of even natural numbers less than 10 is {2, 4, 6, 8}.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "s2",
        question: "If A = {1, 2, 3} and B = {2, 3, 4}, find A ∪ B and A ∩ B.",
        answer:
          "A ∪ B = {1, 2, 3, 4} and A ∩ B = {2, 3}.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "s3",
        question: "How many subsets does a set containing 5 elements have?",
        answer: "Number of subsets = 2⁵ = 32.",
        explanation:
          "A set with n distinct elements has 2ⁿ subsets.",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "s4",
        question: "State and explain De Morgan's laws.",
        answer:
          "De Morgan's laws are (A ∪ B)' = A' ∩ B' and (A ∩ B)' = A' ∪ B'. The complement of a union is the intersection of the complements, while the complement of an intersection is the union of the complements.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "relations-and-functions",
    title: "Relations and Functions",
    introduction:
      "This chapter introduces Cartesian products, relations, domain, codomain, range and different types of functions.",
    notes: [
      {
        id: "cartesian-product",
        title: "Cartesian Product",
        content:
          "The Cartesian product of sets A and B is the set of all ordered pairs (a, b), where a belongs to A and b belongs to B. It is denoted by A × B. If n(A) = m and n(B) = n, then n(A × B) = mn. In general, A × B is not equal to B × A.",
        keyPoints: [
          "Order matters in an ordered pair.",
          "A × B contains all possible ordered pairs.",
          "n(A × B) = n(A)n(B).",
          "A × ∅ = ∅."
        ]
      },
      {
        id: "relations",
        title: "Relations",
        content:
          "A relation from A to B is any subset of A × B. The domain consists of the first components of the ordered pairs, and the range consists of the second components that actually occur. A relation on A is a subset of A × A.",
        keyPoints: [
          "Every relation from A to B is a subset of A × B.",
          "Domain contains first components.",
          "Range contains actual second components.",
          "The range is always a subset of the codomain."
        ]
      },
      {
        id: "functions",
        title: "Functions and Their Types",
        content:
          "A function from A to B assigns exactly one element of B to every element of A. A function is one-one if distinct inputs have distinct outputs. It is onto if every element of the codomain is an output. A bijection is both one-one and onto. Common real functions include identity, constant, polynomial, modulus, signum and greatest integer functions.",
        keyPoints: [
          "Every input must have exactly one output.",
          "One-one means different inputs have different outputs.",
          "Onto means range equals codomain.",
          "A function can be many-one without being one-one."
        ]
      }
    ],
    questions: [
      {
        id: "rf1",
        question: "Define the Cartesian product of two sets.",
        answer:
          "The Cartesian product A × B is the set of all ordered pairs (a, b), where a ∈ A and b ∈ B.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "rf2",
        question: "If A = {1, 2} and B = {a, b}, find A × B.",
        answer:
          "A × B = {(1, a), (1, b), (2, a), (2, b)}.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "rf3",
        question: "What is the difference between domain and range?",
        answer:
          "The domain is the set of all allowed input values. The range is the set of output values actually obtained from those inputs.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "rf4",
        question: "Explain one-one and onto functions with examples.",
        answer:
          "A one-one function maps distinct inputs to distinct outputs. For example, f(x) = 2x on real numbers. An onto function has every element of its codomain as an output. For example, f(x) = x³ from real numbers to real numbers. A function satisfying both properties is bijective.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "trigonometric-functions",
    title: "Trigonometric Functions",
    introduction:
      "This chapter extends trigonometry to real numbers, introduces radian measure, trigonometric functions, identities and trigonometric graphs.",
    notes: [
      {
        id: "angle-measure",
        title: "Angles and Radian Measure",
        content:
          "An angle can be measured in degrees or radians. One complete revolution is 360° or 2π radians. The conversion relations are 180° = π radians, radians = degrees × π/180 and degrees = radians × 180/π. For a circle of radius r, arc length s = rθ when θ is measured in radians.",
        keyPoints: [
          "π radians = 180°.",
          "2π radians = 360°.",
          "Arc length s = rθ.",
          "Sector area = ½r²θ when θ is in radians."
        ]
      },
      {
        id: "trig-functions",
        title: "Trigonometric Functions",
        content:
          "The six trigonometric functions are sin x, cos x, tan x, cosec x, sec x and cot x. They are defined using ratios of sides for acute angles and extended to real numbers using the unit circle. The basic identities include sin²x + cos²x = 1, 1 + tan²x = sec²x and 1 + cot²x = cosec²x.",
        keyPoints: [
          "tan x = sin x / cos x.",
          "cot x = cos x / sin x.",
          "sec x = 1 / cos x.",
          "cosec x = 1 / sin x."
        ]
      },
      {
        id: "trig-properties",
        title: "Signs, Periodicity and Graphs",
        content:
          "Trigonometric functions have specific signs in different quadrants. Sine is positive in quadrants I and II, cosine in I and IV, and tangent in I and III. Sine and cosine have period 2π, while tangent has period π. The graphs of sine and cosine are bounded between -1 and 1.",
        keyPoints: [
          "sin(-x) = -sin x.",
          "cos(-x) = cos x.",
          "tan(-x) = -tan x.",
          "The period of tan x is π."
        ]
      }
    ],
    questions: [
      {
        id: "tr1",
        question: "Convert 150° into radians.",
        answer: "150 × π/180 = 5π/6 radians.",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "tr2",
        question: "Convert 7π/6 radians into degrees.",
        answer: "(7π/6) × (180/π) = 210°.",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "tr3",
        question: "Prove that 1 + tan²θ = sec²θ.",
        answer:
          "Starting with sin²θ + cos²θ = 1, divide every term by cos²θ. This gives tan²θ + 1 = sec²θ.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "tr4",
        question: "Find the exact values of sin 30°, cos 60° and tan 45°.",
        answer: "sin 30° = 1/2, cos 60° = 1/2 and tan 45° = 1.",
        marks: 2,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "complex-numbers-and-quadratic-equations",
    title: "Complex Numbers and Quadratic Equations",
    introduction:
      "This chapter introduces imaginary and complex numbers, their algebraic operations, conjugates, modulus and solutions of quadratic equations.",
    notes: [
      {
        id: "complex-numbers",
        title: "Introduction to Complex Numbers",
        content:
          "The imaginary unit i is defined by i² = -1. A complex number is written as z = a + ib, where a and b are real numbers. The real part is Re(z) = a and the imaginary part is Im(z) = b. Complex numbers are equal when their real parts and imaginary parts are separately equal.",
        keyPoints: [
          "i² = -1.",
          "i³ = -i and i⁴ = 1.",
          "Powers of i repeat in a cycle of four.",
          "A complex number has the form a + ib."
        ]
      },
      {
        id: "complex-operations",
        title: "Operations and Conjugates",
        content:
          "Complex numbers can be added, subtracted, multiplied and divided. The conjugate of z = a + ib is z̄ = a - ib. The modulus is |z| = √(a²+b²). The product z z̄ = |z|² = a²+b². Division is performed by multiplying numerator and denominator by the conjugate of the denominator.",
        keyPoints: [
          "Conjugate changes the sign of the imaginary part.",
          "z + z̄ = 2Re(z).",
          "z - z̄ = 2i Im(z).",
          "z z̄ = |z|²."
        ]
      },
      {
        id: "quadratic-equations",
        title: "Quadratic Equations",
        content:
          "A quadratic equation is ax² + bx + c = 0, where a ≠ 0. Its roots are x = [-b ± √(b²-4ac)]/(2a). The discriminant D = b²-4ac determines the nature of roots. If D is positive, roots are distinct and real; if zero, roots are equal and real; if negative, roots are non-real complex conjugates when coefficients are real.",
        keyPoints: [
          "Sum of roots = -b/a.",
          "Product of roots = c/a.",
          "D = b² - 4ac.",
          "For real coefficients, non-real roots occur in conjugate pairs."
        ]
      }
    ],
    questions: [
      {
        id: "cn1",
        question: "Simplify i²⁷.",
        answer:
          "Since powers of i repeat every four powers, i²⁷ = i³ = -i.",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "cn2",
        question: "Find the modulus and conjugate of z = 3 + 4i.",
        answer:
          "Conjugate = 3 - 4i. Modulus = √(3² + 4²) = 5.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "cn3",
        question: "Find the nature of roots of 2x² + 3x + 5 = 0.",
        answer:
          "D = 3² - 4(2)(5) = 9 - 40 = -31. Since D is negative, the roots are non-real complex conjugates.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "cn4",
        question: "Solve x² - 5x + 6 = 0.",
        answer:
          "Factorising: (x - 2)(x - 3) = 0. Therefore, x = 2 or x = 3.",
        marks: 2,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "linear-inequalities",
    title: "Linear Inequalities",
    introduction:
      "Linear inequalities describe relationships involving greater than or less than symbols. This chapter covers their algebraic solution and graphical representation.",
    notes: [
      {
        id: "inequality-rules",
        title: "Rules of Inequalities",
        content:
          "An inequality compares two expressions using symbols such as <, >, ≤ and ≥. Adding or subtracting the same number on both sides preserves the inequality sign. Multiplying or dividing both sides by a positive number preserves the sign, but multiplying or dividing by a negative number reverses it.",
        keyPoints: [
          "Adding the same quantity to both sides preserves the sign.",
          "Multiplication by a negative number reverses the sign.",
          "The solution is generally an interval of real numbers.",
          "Check the solution using a test value."
        ]
      },
      {
        id: "solving-inequalities",
        title: "Solving Linear Inequalities",
        content:
          "To solve a linear inequality, simplify both sides, collect variable terms on one side and constants on the other, then isolate the variable. If dividing by a negative coefficient, reverse the inequality sign. Represent the final answer using interval notation or a number line.",
        keyPoints: [
          "Treat both sides algebraically like an equation.",
          "Remember to reverse the sign when multiplying or dividing by a negative.",
          "Use an open endpoint for strict inequalities.",
          "Use a closed endpoint for inclusive inequalities."
        ]
      },
      {
        id: "graphical-inequalities",
        title: "Graphical Representation",
        content:
          "A linear inequality in one variable can be represented on a number line. For two variables, a linear inequality represents a half-plane bounded by a straight line. A solid boundary is used for ≤ or ≥, while a dashed boundary is used for < or >.",
        keyPoints: [
          "A strict inequality excludes its boundary.",
          "An inclusive inequality includes its boundary.",
          "Use a test point to identify the required half-plane.",
          "The intersection of inequalities gives their common solution region."
        ]
      }
    ],
    questions: [
      {
        id: "li1",
        question: "Solve 3x - 5 > 7.",
        answer: "3x > 12, so x > 4.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "li2",
        question: "Solve -2x + 6 ≤ 10.",
        answer:
          "-2x ≤ 4. Dividing by -2 reverses the sign, so x ≥ -2.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "li3",
        question: "Why does the inequality sign reverse when multiplying by a negative number?",
        answer:
          "Multiplication by a negative number reverses the order of real numbers. For example, 2 < 5 but -2 > -5.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "li4",
        question: "Explain how a linear inequality in two variables is represented graphically.",
        answer:
          "First draw the boundary line by replacing the inequality sign with equality. Use a solid line for inclusive inequalities and a dashed line for strict inequalities. Test a point not on the line to identify the half-plane satisfying the inequality.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "permutations-and-combinations",
    title: "Permutations and Combinations",
    introduction:
      "This chapter studies counting methods. Permutations deal with arrangements where order matters, while combinations deal with selections where order does not matter.",
    notes: [
      {
        id: "counting-principles",
        title: "Fundamental Counting Principles",
        content:
          "The addition principle applies when one of several mutually exclusive choices is made. The multiplication principle applies when a task consists of successive stages. If one stage can be completed in m ways and another in n ways, the two stages can be completed in mn ways.",
        keyPoints: [
          "Addition principle is used for alternatives.",
          "Multiplication principle is used for successive stages.",
          "List cases carefully to avoid double counting.",
          "Factorials are useful in counting arrangements."
        ]
      },
      {
        id: "permutations",
        title: "Permutations",
        content:
          "A permutation is an arrangement of objects in a particular order. The number of arrangements of n distinct objects taken r at a time is nPr = n!/(n-r)!. The number of arrangements of all n distinct objects is n!. By convention, 0! = 1.",
        keyPoints: [
          "Order matters in permutations.",
          "nPr = n!/(n-r)!.",
          "nP0 = 1.",
          "nPn = n!."
        ]
      },
      {
        id: "combinations",
        title: "Combinations",
        content:
          "A combination is a selection of objects without considering their order. The number of ways to choose r objects from n distinct objects is nCr = n!/[r!(n-r)!]. Important identities include nCr = nC(n-r) and nCr + nC(r-1) = (n+1)Cr.",
        keyPoints: [
          "Order does not matter in combinations.",
          "nCr = nPr/r!.",
          "nC0 = nCn = 1.",
          "nCr = nC(n-r)."
        ]
      }
    ],
    questions: [
      {
        id: "pc1",
        question: "Evaluate 5!.",
        answer: "5! = 5 × 4 × 3 × 2 × 1 = 120.",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "pc2",
        question: "Find 6P2.",
        answer: "6P2 = 6!/(6-2)! = 6 × 5 = 30.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "pc3",
        question: "Find the number of ways to choose 3 students from 8 students.",
        answer:
          "8C3 = 8!/(3!5!) = (8 × 7 × 6)/(3 × 2 × 1) = 56.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "pc4",
        question: "Differentiate between permutations and combinations with examples.",
        answer:
          "A permutation is an arrangement where order matters, such as assigning first, second and third positions. A combination is a selection where order does not matter, such as choosing three students for a committee.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "binomial-theorem",
    title: "Binomial Theorem",
    introduction:
      "The binomial theorem provides a systematic way to expand expressions involving powers of two terms and introduces binomial coefficients.",
    notes: [
      {
        id: "binomial-expansion",
        title: "Binomial Theorem for Positive Integral Index",
        content:
          "For a non-negative integer n, (x + y)ⁿ = Σ from r = 0 to n of nCr xⁿ⁻ʳ yʳ. The expansion contains n + 1 terms. The coefficients are binomial coefficients and are symmetrical: nCr = nC(n-r).",
        keyPoints: [
          "The expansion has n + 1 terms.",
          "The general term is T(r+1) = nCr xⁿ⁻ʳ yʳ.",
          "The sum of binomial coefficients is 2ⁿ.",
          "The coefficients are symmetrical."
        ]
      },
      {
        id: "general-term",
        title: "General Term and Middle Term",
        content:
          "The (r+1)th term in the expansion of (x+y)ⁿ is T(r+1) = nCr xⁿ⁻ʳ yʳ. If n is even, there is one middle term, T(n/2+1). If n is odd, there are two middle terms, T((n+1)/2) and T((n+3)/2).",
        keyPoints: [
          "The first term corresponds to r = 0.",
          "The last term corresponds to r = n.",
          "For even n, there is one middle term.",
          "For odd n, there are two middle terms."
        ]
      },
      {
        id: "binomial-properties",
        title: "Properties of Binomial Coefficients",
        content:
          "Binomial coefficients satisfy nC0 = nCn = 1, nCr = nC(n-r), and nCr + nC(r-1) = (n+1)Cr. The sum of all coefficients in the expansion is obtained by putting x = 1 and y = 1, giving 2ⁿ.",
        keyPoints: [
          "nC0 = 1.",
          "nC1 = n.",
          "Σ nCr = 2ⁿ.",
          "Use the general term to identify a required coefficient."
        ]
      }
    ],
    questions: [
      {
        id: "bt1",
        question: "Write the binomial expansion of (x + y)³.",
        answer:
          "(x + y)³ = x³ + 3x²y + 3xy² + y³.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "bt2",
        question: "Find the coefficient of x² in (x + 2)⁴.",
        answer:
          "The required term is 4C2 x² × 2². Coefficient = 6 × 4 = 24.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "bt3",
        question: "Write the general term in the expansion of (x + y)ⁿ.",
        answer: "T(r+1) = nCr xⁿ⁻ʳ yʳ.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "bt4",
        question: "Find the middle term in the expansion of (x + 1)⁶.",
        answer:
          "Since n = 6 is even, there is one middle term, T(6/2 + 1) = T4. T4 = 6C3 x³ = 20x³.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "sequences-and-series",
    title: "Sequences and Series",
    introduction:
      "This chapter covers sequences, series, arithmetic progressions, geometric progressions and important summation formulae.",
    notes: [
      {
        id: "sequences-series",
        title: "Sequences and Series",
        content:
          "A sequence is an ordered list of numbers following a rule. A series is the sum of the terms of a sequence. A finite sequence has a limited number of terms, while an infinite sequence continues without end. The nth term is the general term used to calculate a term at a particular position.",
        keyPoints: [
          "A sequence lists terms in order.",
          "A series is the sum of sequence terms.",
          "The nth term is denoted by an.",
          "A sequence need not be increasing or decreasing."
        ]
      },
      {
        id: "arithmetic-progression",
        title: "Arithmetic Progression",
        content:
          "An arithmetic progression (AP) is a sequence in which the difference between consecutive terms is constant. This constant is the common difference d. The nth term is an = a + (n-1)d. The sum of the first n terms is Sn = n/2[2a + (n-1)d] or Sn = n/2(a+l), where l is the last term.",
        keyPoints: [
          "Common difference d = a₂ - a₁.",
          "nth term: an = a + (n-1)d.",
          "Sum: Sn = n/2[2a + (n-1)d].",
          "The arithmetic mean of a and b is (a+b)/2."
        ]
      },
      {
        id: "geometric-progression",
        title: "Geometric Progression",
        content:
          "A geometric progression (GP) has a constant ratio between consecutive non-zero terms. The nth term is an = arⁿ⁻¹. For r ≠ 1, the sum of the first n terms is Sn = a(rⁿ-1)/(r-1). If |r| < 1, the sum to infinity is S∞ = a/(1-r).",
        keyPoints: [
          "Common ratio r = a₂/a₁.",
          "nth term: an = arⁿ⁻¹.",
          "For |r| < 1, S∞ = a/(1-r).",
          "The geometric mean of positive a and b is √ab."
        ]
      }
    ],
    questions: [
      {
        id: "ss1",
        question: "Find the 10th term of the AP 3, 7, 11, 15, ...",
        answer:
          "a = 3, d = 4. a10 = 3 + (10-1)4 = 39.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "ss2",
        question: "Find the sum of the first 20 natural numbers.",
        answer: "S20 = 20(21)/2 = 210.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "ss3",
        question: "Find the 6th term of the GP 2, 6, 18, 54, ...",
        answer:
          "a = 2 and r = 3. a6 = 2 × 3⁵ = 486.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "ss4",
        question: "Find the sum to infinity of the GP 8, 4, 2, 1, ...",
        answer:
          "a = 8 and r = 1/2. Since |r| < 1, S∞ = 8/(1-1/2) = 16.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "straight-lines",
    title: "Straight Lines",
    introduction:
      "This chapter introduces coordinate geometry of straight lines, slopes, angles between lines and different forms of the equation of a line.",
    notes: [
      {
        id: "slope",
        title: "Slope and Angle of a Line",
        content:
          "The slope of a non-vertical line is the tangent of the angle it makes with the positive x-axis. If a line passes through (x₁,y₁) and (x₂,y₂), its slope is m = (y₂-y₁)/(x₂-x₁), provided x₂ ≠ x₁. Parallel lines have equal slopes, while perpendicular non-vertical lines satisfy m₁m₂ = -1.",
        keyPoints: [
          "Slope measures steepness and direction.",
          "Horizontal lines have slope zero.",
          "Vertical lines have undefined slope.",
          "Parallel lines have equal slopes."
        ]
      },
      {
        id: "line-equations",
        title: "Different Forms of Straight Lines",
        content:
          "The slope-intercept form is y = mx + c. The point-slope form is y-y₁ = m(x-x₁). The two-point form is (y-y₁)/(y₂-y₁) = (x-x₁)/(x₂-x₁). The intercept form is x/a + y/b = 1. The general form is Ax + By + C = 0.",
        keyPoints: [
          "Slope-intercept form: y = mx + c.",
          "Point-slope form: y-y₁ = m(x-x₁).",
          "General form: Ax + By + C = 0.",
          "Intercept form: x/a + y/b = 1."
        ]
      },
      {
        id: "distance-lines",
        title: "Angle and Distance",
        content:
          "The angle θ between lines with slopes m₁ and m₂ satisfies tan θ = |(m₂-m₁)/(1+m₁m₂)|, when the denominator is non-zero. The perpendicular distance of a point (x₁,y₁) from Ax + By + C = 0 is |Ax₁+By₁+C|/√(A²+B²).",
        keyPoints: [
          "Parallel lines have zero angle between them.",
          "Perpendicular lines meet at 90°.",
          "Use absolute value for perpendicular distance.",
          "A vertical line has an undefined slope."
        ]
      }
    ],
    questions: [
      {
        id: "sl1",
        question: "Find the slope of the line passing through (2, 3) and (4, 7).",
        answer: "m = (7-3)/(4-2) = 4/2 = 2.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "sl2",
        question: "Find the equation of a line with slope 3 passing through (1, 2).",
        answer:
          "Using y-y₁ = m(x-x₁): y-2 = 3(x-1), so y = 3x-1.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "sl3",
        question: "Find the slope of a line perpendicular to a line with slope 2.",
        answer: "m₁m₂ = -1, so 2m₂ = -1 and m₂ = -1/2.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "sl4",
        question: "Find the equation of the line passing through (2, 3) and (4, 7).",
        answer:
          "Slope m = (7-3)/(4-2) = 2. Using point-slope form: y-3 = 2(x-2), giving y = 2x-1.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "conic-sections",
    title: "Conic Sections",
    introduction:
      "Conic sections are curves obtained by intersecting a plane with a double-napped cone. The chapter covers circles, parabolas, ellipses and hyperbolas.",
    notes: [
      {
        id: "conics-introduction",
        title: "Introduction to Conic Sections",
        content:
          "The main conic sections are circle, parabola, ellipse and hyperbola. A circle is the locus of points at a fixed distance from a fixed centre. A parabola is the locus of points equidistant from a fixed focus and directrix. An ellipse has a constant sum of distances from two foci, while a hyperbola has a constant absolute difference of distances from two foci.",
        keyPoints: [
          "Circle: fixed distance from centre.",
          "Parabola: equal distances from focus and directrix.",
          "Ellipse: constant sum of focal distances.",
          "Hyperbola: constant absolute difference of focal distances."
        ]
      },
      {
        id: "circle-parabola",
        title: "Circle and Parabola",
        content:
          "The equation of a circle with centre (h,k) and radius r is (x-h)² + (y-k)² = r². A circle centred at the origin has equation x²+y²=r². Standard parabolas include y² = 4ax, x² = 4ay, y² = -4ax and x² = -4ay. For y² = 4ax, focus is (a,0) and directrix is x = -a.",
        keyPoints: [
          "Circle at origin: x² + y² = r².",
          "Parabola y² = 4ax opens right when a > 0.",
          "Focus of y² = 4ax is (a,0).",
          "Directrix of y² = 4ax is x = -a."
        ]
      },
      {
        id: "ellipse-hyperbola",
        title: "Ellipse and Hyperbola",
        content:
          "The standard ellipse x²/a² + y²/b² = 1 has foci on the x-axis when a > b, with c² = a²-b². The standard hyperbola x²/a² - y²/b² = 1 has c² = a²+b². Their eccentricities are e = c/a, with 0 < e < 1 for an ellipse and e > 1 for a hyperbola.",
        keyPoints: [
          "Ellipse: c² = a²-b² when a > b.",
          "Hyperbola: c² = a²+b².",
          "Ellipse eccentricity is less than 1.",
          "Hyperbola eccentricity is greater than 1."
        ]
      }
    ],
    questions: [
      {
        id: "cs1",
        question: "Find the centre and radius of x² + y² = 25.",
        answer: "Centre = (0,0), radius = 5.",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "cs2",
        question: "Find the focus and directrix of y² = 12x.",
        answer:
          "Comparing with y² = 4ax, 4a = 12 so a = 3. Focus = (3,0), directrix = x = -3.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "cs3",
        question: "Write the standard equation of an ellipse with major axis along the x-axis.",
        answer: "x²/a² + y²/b² = 1, where a > b > 0.",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "cs4",
        question: "Differentiate between an ellipse and a hyperbola using eccentricity.",
        answer:
          "The eccentricity of an ellipse lies between 0 and 1. The eccentricity of a hyperbola is greater than 1. A circle is a special case of an ellipse with eccentricity zero.",
        marks: 2,
        type: "Short Answer"
      }
    ]
  },
  {
    id: "introduction-to-three-dimensional-geometry",
    title: "Introduction to Three Dimensional Geometry",
    introduction:
      "This chapter extends coordinate geometry into three dimensions using three mutually perpendicular axes and coordinates of points in space.",
    notes: [
      {
        id: "3d-coordinates",
        title: "Coordinates in Three Dimensions",
        content:
          "Three-dimensional space is described using three mutually perpendicular coordinate axes: X, Y and Z. A point is represented by an ordered triple (x,y,z). The coordinate planes are XY, YZ and ZX. The distance of a point from the origin is √(x²+y²+z²).",
        keyPoints: [
          "A point in 3D has three coordinates.",
          "The coordinate planes are XY, YZ and ZX.",
          "The origin is (0,0,0).",
          "Signs of coordinates determine the octant."
        ]
      },
      {
        id: "3d-distance",
        title: "Distance Formula",
        content:
          "The distance between P(x₁,y₁,z₁) and Q(x₂,y₂,z₂) is PQ = √[(x₂-x₁)² + (y₂-y₁)² + (z₂-z₁)²]. The distance formula is obtained by applying the Pythagorean theorem in three dimensions.",
        keyPoints: [
          "Use differences of corresponding coordinates.",
          "Square each difference before adding.",
          "Take the square root of the total.",
          "Distance is always non-negative."
        ]
      },
      {
        id: "3d-section",
        title: "Section Formula",
        content:
          "If a point P divides the line segment joining A(x₁,y₁,z₁) and B(x₂,y₂,z₂) internally in the ratio m:n, its coordinates are [(mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n), (mz₂+nz₁)/(m+n)]. The midpoint is obtained by putting m = n = 1.",
        keyPoints: [
          "The section formula works coordinate by coordinate.",
          "For internal division, use a positive ratio.",
          "Midpoint is the special case 1:1.",
          "Check the order of the points and ratio carefully."
        ]
      }
    ],
    questions: [
      {
        id: "3d1",
        question: "Find the distance of the point (2, 3, 6) from the origin.",
        answer:
          "d = √(2²+3²+6²) = √49 = 7 units.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "3d2",
        question: "Find the distance between (1, 2, 3) and (4, 6, 3).",
        answer:
          "d = √[(4-1)²+(6-2)²+(3-3)²] = √(9+16) = 5 units.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "3d3",
        question: "Find the midpoint of (2, 4, 6) and (4, 6, 8).",
        answer: "Midpoint = (3, 5, 7).",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "3d4",
        question: "Explain the section formula in three-dimensional geometry.",
        answer:
          "If P divides AB internally in the ratio m:n, its coordinates are [(mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n), (mz₂+nz₁)/(m+n)]. The formula is applied separately to the x, y and z coordinates.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "limits-and-derivatives",
    title: "Limits and Derivatives",
    introduction:
      "This chapter introduces the idea of a limit, continuity at an intuitive level and derivatives as rates of change and slopes of tangent lines.",
    notes: [
      {
        id: "limits",
        title: "Limits of Functions",
        content:
          "The limit of a function f(x) as x approaches a is the value that f(x) approaches when x gets close to a, if that limiting value exists. A limit may exist even when f(a) is undefined. For a two-sided limit to exist, the left-hand and right-hand limits must be equal.",
        keyPoints: [
          "A limit describes nearby behaviour.",
          "Left-hand limit is written lim x→a⁻ f(x).",
          "Right-hand limit is written lim x→a⁺ f(x).",
          "A two-sided limit exists when both one-sided limits agree."
        ]
      },
      {
        id: "limit-laws",
        title: "Important Limits",
        content:
          "Important standard limits include lim x→0 (sin x)/x = 1, lim x→0 (tan x)/x = 1 and lim x→0 (1-cos x)/x² = 1/2. These trigonometric limits use radians. Algebraic simplification, factorisation and rationalisation are useful techniques for evaluating limits.",
        keyPoints: [
          "Standard trigonometric limits require radians.",
          "Factorise before substituting when direct substitution gives 0/0.",
          "Rationalise expressions containing radicals when useful.",
          "Check left-hand and right-hand limits at piecewise boundaries."
        ]
      },
      {
        id: "derivatives",
        title: "Derivatives",
        content:
          "The derivative of f(x) is defined by f'(x) = lim h→0 [f(x+h)-f(x)]/h, provided the limit exists. Geometrically, it is the slope of the tangent to the curve. Physically, it represents an instantaneous rate of change. Basic derivatives include d(xⁿ)/dx = nxⁿ⁻¹, d(sin x)/dx = cos x and d(cos x)/dx = -sin x.",
        keyPoints: [
          "Derivative represents instantaneous rate of change.",
          "Derivative of a constant is zero.",
          "d(xⁿ)/dx = nxⁿ⁻¹.",
          "d(sin x)/dx = cos x."
        ]
      }
    ],
    questions: [
      {
        id: "ld1",
        question: "Evaluate lim x→2 (x² - 4)/(x - 2).",
        answer:
          "Factorising, (x²-4)/(x-2) = (x+2). The limit is 2+2 = 4.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "ld2",
        question: "Evaluate lim x→0 sin x/x.",
        answer: "The standard limit is 1, with x measured in radians.",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "ld3",
        question: "Find the derivative of x³ using the basic differentiation rule.",
        answer: "d(x³)/dx = 3x².",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "ld4",
        question: "Explain the geometrical and physical meaning of a derivative.",
        answer:
          "Geometrically, the derivative at a point gives the slope of the tangent to the graph at that point. Physically, it represents the instantaneous rate of change of one quantity with respect to another, such as velocity being the derivative of displacement with respect to time.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "statistics",
    title: "Statistics",
    introduction:
      "Statistics deals with the collection, organisation, analysis and interpretation of numerical data. This chapter covers measures of dispersion, mean deviation and standard deviation.",
    notes: [
      {
        id: "dispersion",
        title: "Measures of Dispersion",
        content:
          "Dispersion describes how spread out data values are. Range is the difference between the largest and smallest observations. Mean deviation measures the average absolute deviation from a chosen central value. Variance is the mean of squared deviations from the arithmetic mean, and standard deviation is the positive square root of variance.",
        keyPoints: [
          "Range = maximum value - minimum value.",
          "Dispersion measures spread.",
          "Standard deviation is expressed in the same unit as the data.",
          "Variance is measured in squared units."
        ]
      },
      {
        id: "mean-deviation",
        title: "Mean Deviation",
        content:
          "For observations x₁, x₂, ..., xₙ, mean deviation about a value a is MD = Σ|xᵢ-a|/n. For a frequency distribution, MD = Σfᵢ|xᵢ-a|/Σfᵢ. The value a may be the mean or median depending on the question.",
        keyPoints: [
          "Use absolute deviations.",
          "Divide by the total number of observations.",
          "For frequency data, multiply deviations by frequencies.",
          "Read carefully whether deviation is about mean or median."
        ]
      },
      {
        id: "standard-deviation",
        title: "Variance and Standard Deviation",
        content:
          "For ungrouped data, variance σ² = Σ(xᵢ-x̄)²/n and standard deviation σ = √[Σ(xᵢ-x̄)²/n]. For frequency data, σ = √[Σfᵢ(xᵢ-x̄)²/Σfᵢ]. The shortcut form for ungrouped data is σ² = Σxᵢ²/n - x̄².",
        keyPoints: [
          "Find the mean before calculating deviations.",
          "Square deviations before adding.",
          "Standard deviation cannot be negative.",
          "A smaller standard deviation indicates less spread around the mean."
        ]
      }
    ],
    questions: [
      {
        id: "st1",
        question: "Find the range of 4, 7, 9, 12, 15.",
        answer: "Range = 15 - 4 = 11.",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "st2",
        question: "Find the mean of 2, 4, 6, 8, 10.",
        answer: "Mean = (2+4+6+8+10)/5 = 6.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "st3",
        question: "Find the variance of 2, 4, 6.",
        answer:
          "Mean = 4. Variance = [(2-4)²+(4-4)²+(6-4)²]/3 = (4+0+4)/3 = 8/3.",
        marks: 3,
        type: "Short Answer"
      },
      {
        id: "st4",
        question: "Differentiate between variance and standard deviation.",
        answer:
          "Variance is the average of squared deviations from the mean. Standard deviation is the positive square root of variance. Variance uses squared units, while standard deviation has the same unit as the original observations.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "probability",
    title: "Probability",
    introduction:
      "Probability measures the likelihood of an event. This chapter introduces random experiments, sample spaces, events and basic probability rules.",
    notes: [
      {
        id: "probability-basics",
        title: "Random Experiments and Sample Spaces",
        content:
          "A random experiment is an experiment whose exact outcome cannot be predicted with certainty. The sample space is the set of all possible outcomes, while an event is a subset of the sample space. An elementary event contains exactly one outcome. The sure event is the entire sample space and the impossible event is the empty set.",
        keyPoints: [
          "Sample space is denoted by S.",
          "An event is a subset of S.",
          "The sure event has probability 1.",
          "The impossible event has probability 0."
        ]
      },
      {
        id: "probability-rules",
        title: "Probability of Events",
        content:
          "For equally likely outcomes, the probability of event A is P(A) = n(A)/n(S). Probability always lies between 0 and 1. The complement of A is denoted by A' and P(A') = 1-P(A). The addition rule is P(A∪B) = P(A)+P(B)-P(A∩B).",
        keyPoints: [
          "0 ≤ P(A) ≤ 1.",
          "P(S) = 1.",
          "P(∅) = 0.",
          "P(A') = 1-P(A)."
        ]
      },
      {
        id: "mutually-exclusive-events",
        title: "Mutually Exclusive and Exhaustive Events",
        content:
          "Two events are mutually exclusive if they cannot occur together, so A ∩ B = ∅. For mutually exclusive events, P(A∪B) = P(A)+P(B). Events are exhaustive if their union is the entire sample space. Complementary events are mutually exclusive and exhaustive.",
        keyPoints: [
          "Mutually exclusive events have no common outcomes.",
          "Exhaustive events cover the entire sample space.",
          "For mutually exclusive events, P(A∩B) = 0.",
          "Do not use the mutually exclusive addition rule when events overlap."
        ]
      }
    ],
    questions: [
      {
        id: "pr1",
        question: "A fair coin is tossed once. Find the probability of getting a head.",
        answer: "P(H) = 1/2.",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "pr2",
        question: "A fair die is rolled. Find the probability of getting an even number.",
        answer:
          "Even outcomes are {2, 4, 6}. P(even) = 3/6 = 1/2.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "pr3",
        question: "If P(A) = 0.35, find P(A').",
        answer: "P(A') = 1 - 0.35 = 0.65.",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "pr4",
        question: "State and explain the addition theorem of probability.",
        answer:
          "For any two events A and B, P(A∪B) = P(A)+P(B)-P(A∩B). The intersection is subtracted because outcomes common to both events would otherwise be counted twice.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  }
];

export default mathematicsChapters;
