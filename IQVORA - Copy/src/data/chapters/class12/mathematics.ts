
import type { ChapterContent } from "../../types";

export const mathematicsChapters: ChapterContent[] = [
  {
    id: "relations-and-functions",
    title: "Relations and Functions",
    introduction: "Understand relations, types of relations, functions and their properties.",
    notes: [
      {
        id: "relations",
        title: "Types of Relations",
        content: "A relation from set A to set B is a subset of A × B. A relation on a set may be reflexive, symmetric, transitive or an equivalence relation. An equivalence relation satisfies all three properties: reflexivity, symmetry and transitivity.",
        keyPoints: ["A relation is a subset of Cartesian product.", "Reflexive: (a,a) belongs to R.", "Symmetric: aRb implies bRa.", "Transitive: aRb and bRc imply aRc."]
      },
      {
        id: "functions",
        title: "Types of Functions",
        content: "A function assigns exactly one output to every input in its domain. A one-one function maps distinct inputs to distinct outputs. An onto function has its entire codomain as its range. A function that is both one-one and onto is bijective.",
        keyPoints: ["Domain: set of inputs.", "Codomain: declared output set.", "Range: actual outputs.", "Bijective means one-one and onto."]
      },
      {
        id: "composition",
        title: "Composition and Inverse",
        content: "For functions f and g, the composite function is (g∘f)(x) = g(f(x)). A function has an inverse function if it is bijective. The inverse reverses the mapping: f⁻¹(f(x)) = x.",
        keyPoints: ["(g∘f)(x) = g(f(x)).", "Composition is generally not commutative.", "An inverse exists for a bijective function.", "f⁻¹∘f = identity function."]
      }
    ],
    questions: [
      { id: "m1", question: "What is a one-one function?", answer: "A function f is one-one if f(a) = f(b) implies a = b for all elements in its domain.", marks: 2, type: "Short Answer" },
      { id: "m2", question: "When does a function have an inverse?", answer: "A function has an inverse function when it is bijective, meaning it is both one-one and onto.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "inverse-trigonometric-functions",
    title: "Inverse Trigonometric Functions",
    introduction: "Study principal value branches, domains, ranges and identities of inverse trigonometric functions.",
    notes: [
      {
        id: "principal-values",
        title: "Principal Value Branches",
        content: "Inverse trigonometric functions return principal values from restricted ranges. For example, sin⁻¹x has domain [−1,1] and range [−π/2, π/2]. cos⁻¹x has range [0,π], while tan⁻¹x has range (−π/2,π/2).",
        keyPoints: ["sin⁻¹x domain: [−1,1].", "sin⁻¹x range: [−π/2,π/2].", "cos⁻¹x range: [0,π].", "tan⁻¹x range: (−π/2,π/2)."]
      },
      {
        id: "inverse-identities",
        title: "Important Identities",
        content: "For x in [−1,1], sin⁻¹x + cos⁻¹x = π/2. Also, tan⁻¹x + tan⁻¹(1/x) equals π/2 for x > 0 and −π/2 for x < 0.",
        keyPoints: ["sin⁻¹x + cos⁻¹x = π/2.", "tan⁻¹(−x) = −tan⁻¹x.", "Always check principal value ranges.", "Inverse trigonometric functions are not reciprocals."]
      }
    ],
    questions: [
      { id: "m3", question: "Find the principal value of sin⁻¹(1/2).", answer: "π/6, because π/6 lies in the principal range [−π/2, π/2] and sin(π/6) = 1/2.", marks: 2, type: "Short Answer" },
      { id: "m4", question: "State the relation between sin⁻¹x and cos⁻¹x.", answer: "For x ∈ [−1,1], sin⁻¹x + cos⁻¹x = π/2.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "matrices",
    title: "Matrices",
    introduction: "Learn matrix notation, types, operations, transpose and symmetric matrices.",
    notes: [
      {
        id: "matrix-types",
        title: "Types of Matrices",
        content: "A matrix is a rectangular arrangement of numbers in rows and columns. Its order is m × n. Important types include row, column, square, diagonal, scalar, identity and zero matrices.",
        keyPoints: ["Order = rows × columns.", "A square matrix has equal rows and columns.", "Identity matrix has diagonal entries 1.", "A diagonal matrix has zero off-diagonal entries."]
      },
      {
        id: "matrix-operations",
        title: "Matrix Operations",
        content: "Matrices of the same order can be added or subtracted. Matrix multiplication AB is defined when the number of columns of A equals the number of rows of B. Matrix multiplication is generally not commutative.",
        keyPoints: ["Addition requires equal orders.", "AB may not equal BA.", "Matrix multiplication is associative.", "Scalar multiplication multiplies every entry."]
      },
      {
        id: "transpose",
        title: "Transpose and Symmetric Matrices",
        content: "The transpose of A is obtained by interchanging rows and columns. A symmetric matrix satisfies Aᵀ = A, while a skew-symmetric matrix satisfies Aᵀ = −A.",
        keyPoints: ["(Aᵀ)ᵀ = A.", "(A+B)ᵀ = Aᵀ+Bᵀ.", "(AB)ᵀ = BᵀAᵀ.", "Diagonal entries of a skew-symmetric matrix are zero."]
      }
    ],
    questions: [
      { id: "m5", question: "When is matrix multiplication AB defined?", answer: "If A is of order m × n and B is of order n × p, then AB is defined and has order m × p.", marks: 2, type: "Short Answer" },
      { id: "m6", question: "Define a symmetric matrix.", answer: "A square matrix A is symmetric if Aᵀ = A.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "determinants",
    title: "Determinants",
    introduction: "Understand determinants, their properties, minors, cofactors and applications in solving linear equations.",
    notes: [
      {
        id: "determinant-basics",
        title: "Determinants and Properties",
        content: "A determinant is a scalar associated with a square matrix. For a 2 × 2 matrix, |a b; c d| = ad − bc. Interchanging two rows changes the sign, while multiplying a row by k multiplies the determinant by k.",
        keyPoints: ["Determinants are defined for square matrices.", "For 2 × 2: ad − bc.", "Equal or proportional rows give determinant zero.", "Determinant of a triangular matrix is the product of diagonal entries."]
      },
      {
        id: "minors-cofactors",
        title: "Minors and Cofactors",
        content: "The minor Mij is the determinant obtained by deleting row i and column j. The cofactor is Aij = (−1)^(i+j)Mij. Expansion along any row or column gives the same determinant.",
        keyPoints: ["Cofactor sign follows (−1)^(i+j).", "Expand along a convenient row or column.", "Adjoint is the transpose of the cofactor matrix."]
      },
      {
        id: "inverse-determinants",
        title: "Inverse and Applications",
        content: "A square matrix A has an inverse if det(A) ≠ 0. Its inverse is A⁻¹ = adj(A)/det(A). Determinants can also be used to find the area of a triangle and solve systems of linear equations.",
        keyPoints: ["A⁻¹ = adj(A)/|A|.", "Inverse exists only when determinant is non-zero.", "Area of triangle = ½ absolute determinant.", "Cramer's rule uses determinants."]
      }
    ],
    questions: [
      { id: "m7", question: "When is a square matrix singular?", answer: "A square matrix is singular if its determinant is zero.", marks: 2, type: "Short Answer" },
      { id: "m8", question: "Write the formula for the inverse of a non-singular matrix.", answer: "A⁻¹ = adj(A)/|A|, provided |A| ≠ 0.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "continuity-and-differentiability",
    title: "Continuity and Differentiability",
    introduction: "Study continuity, differentiability, derivative rules, chain rule and derivatives of inverse trigonometric functions.",
    notes: [
      {
        id: "continuity",
        title: "Continuity of a Function",
        content: "A function f is continuous at x = a if its limit exists and equals its function value: lim(x→a) f(x) = f(a). For piecewise functions, check left-hand limit, right-hand limit and function value.",
        keyPoints: ["LHL = RHL = f(a).", "Continuity implies existence of the limit.", "Differentiability implies continuity.", "Continuity does not always imply differentiability."]
      },
      {
        id: "derivatives",
        title: "Rules of Differentiation",
        content: "The derivative represents the instantaneous rate of change. Important rules include the product rule, quotient rule and chain rule. If y = u/v, then dy/dx = (v du/dx − u dv/dx)/v².",
        keyPoints: ["d(xⁿ)/dx = nxⁿ⁻¹.", "Product rule: (uv)' = u'v + uv'.", "Quotient rule: (u/v)' = (vu' − uv')/v².", "Chain rule: dy/dx = (dy/du)(du/dx)."]
      },
      {
        id: "special-derivatives",
        title: "Trigonometric and Inverse Trigonometric Derivatives",
        content: "Important derivatives include d(sin x)/dx = cos x, d(cos x)/dx = −sin x, d(tan x)/dx = sec²x and d(sin⁻¹x)/dx = 1/√(1−x²). Apply the chain rule when the argument is a function of x.",
        keyPoints: ["d(sin x)/dx = cos x.", "d(cos x)/dx = −sin x.", "d(tan x)/dx = sec²x.", "d(sin⁻¹x)/dx = 1/√(1−x²)."]
      }
    ],
    questions: [
      { id: "m9", question: "State the condition for continuity at x = a.", answer: "A function is continuous at x = a if lim(x→a)f(x) = f(a), equivalently LHL = RHL = f(a).", marks: 2, type: "Short Answer" },
      { id: "m10", question: "Differentiate x² sin x.", answer: "Using the product rule, d(x² sin x)/dx = 2x sin x + x² cos x.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "applications-of-derivatives",
    title: "Applications of Derivatives",
    introduction: "Apply derivatives to rates of change, tangents, normals, increasing and decreasing functions and maxima and minima.",
    notes: [
      {
        id: "rate-of-change",
        title: "Rate of Change",
        content: "If y depends on x and x changes with time, the rate of change of y with time is dy/dt = (dy/dx)(dx/dt). Derivatives are used to calculate rates in physical and geometric problems.",
        keyPoints: ["Use the chain rule.", "Keep units consistent.", "Identify the dependent variables.", "Differentiate before substituting known values when appropriate."]
      },
      {
        id: "tangent-normal",
        title: "Tangents and Normals",
        content: "For a curve y = f(x), the slope of the tangent at x = a is f'(a). The tangent equation is y − f(a) = f'(a)(x − a). The normal is perpendicular to the tangent and has slope −1/f'(a), when the tangent slope is non-zero.",
        keyPoints: ["Tangent slope = dy/dx.", "Normal slope = −1/(tangent slope).", "Use point-slope form.", "Handle horizontal or vertical tangents separately."]
      },
      {
        id: "maxima-minima",
        title: "Increasing, Decreasing and Extrema",
        content: "A function is increasing where f'(x) > 0 and decreasing where f'(x) < 0. At an interior local extremum, f'(x) = 0 or the derivative may not exist. The second derivative test can classify stationary points.",
        keyPoints: ["f'(x) > 0: increasing.", "f'(x) < 0: decreasing.", "f'(a) = 0 gives a stationary point.", "f''(a) > 0: local minimum.", "f''(a) < 0: local maximum."]
      }
    ],
    questions: [
      { id: "m11", question: "Find the slope of the tangent to y = x² at x = 3.", answer: "dy/dx = 2x. At x = 3, slope = 6.", marks: 2, type: "Short Answer" },
      { id: "m12", question: "What is the second derivative test for a local maximum?", answer: "If f'(a) = 0 and f''(a) < 0, then f has a local maximum at x = a.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "integrals",
    title: "Integrals",
    introduction: "Learn indefinite and definite integration, substitution, partial fractions and integration by parts.",
    notes: [
      {
        id: "indefinite-integrals",
        title: "Indefinite Integration",
        content: "Integration is the reverse process of differentiation. An indefinite integral includes an arbitrary constant C. Important results include ∫xⁿ dx = xⁿ⁺¹/(n+1) + C for n ≠ −1 and ∫1/x dx = ln|x| + C.",
        keyPoints: ["∫xⁿ dx = xⁿ⁺¹/(n+1) + C, n ≠ −1.", "∫1/x dx = ln|x| + C.", "∫eˣ dx = eˣ + C.", "Always include the constant of integration."]
      },
      {
        id: "integration-methods",
        title: "Methods of Integration",
        content: "Common methods include substitution, integration by parts and partial fractions. Integration by parts is ∫u dv = uv − ∫v du. Choose u and dv carefully to simplify the remaining integral.",
        keyPoints: ["Substitution simplifies the integrand.", "∫u dv = uv − ∫v du.", "Partial fractions apply to suitable rational functions.", "Check results by differentiation."]
      },
      {
        id: "definite-integrals",
        title: "Definite Integrals",
        content: "A definite integral represents the accumulated signed area over an interval. The fundamental theorem gives ∫aᵇ f(x)dx = F(b) − F(a), where F' = f. Useful properties include reversing limits changes the sign and equal limits give zero.",
        keyPoints: ["∫aᵇ f(x)dx = F(b) − F(a).", "∫aᵃ f(x)dx = 0.", "∫aᵇ f(x)dx = −∫bᵃ f(x)dx.", "Use symmetry where applicable."]
      }
    ],
    questions: [
      { id: "m13", question: "Evaluate ∫x³ dx.", answer: "x⁴/4 + C.", marks: 2, type: "Short Answer" },
      { id: "m14", question: "State the integration by parts formula.", answer: "∫u dv = uv − ∫v du.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "applications-of-integrals",
    title: "Applications of Integrals",
    introduction: "Use definite integrals to calculate areas bounded by curves and lines.",
    notes: [
      {
        id: "area-under-curve",
        title: "Area Under a Curve",
        content: "The area between y = f(x), the x-axis and vertical lines x = a and x = b is ∫aᵇ f(x)dx when f(x) is non-negative throughout the interval. If the curve lies below the x-axis, use the absolute value for geometric area.",
        keyPoints: ["Area = ∫aᵇ f(x)dx for f(x) ≥ 0.", "Geometric area is non-negative.", "Split the interval if the curve crosses the axis."]
      },
      {
        id: "area-between-curves",
        title: "Area Between Two Curves",
        content: "If upper curve is y = f(x) and lower curve is y = g(x), the enclosed area is ∫aᵇ [f(x) − g(x)]dx. Find intersection points to determine the limits of integration.",
        keyPoints: ["Area = ∫aᵇ (upper − lower)dx.", "Find intersection points first.", "Sketching helps identify upper and lower curves.", "Split intervals if the curves exchange positions."]
      }
    ],
    questions: [
      { id: "m15", question: "Write the formula for area between two curves y = f(x) and y = g(x), where f(x) is above g(x).", answer: "Area = ∫aᵇ [f(x) − g(x)] dx, where a and b are the intersection or boundary limits.", marks: 2, type: "Short Answer" },
      { id: "m16", question: "Why is geometric area always non-negative?", answer: "Geometric area measures physical region size. If a definite integral is negative because a curve lies below the x-axis, take its absolute value or split the region appropriately.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "differential-equations",
    title: "Differential Equations",
    introduction: "Understand order, degree, formation and solution of differential equations.",
    notes: [
      {
        id: "de-basics",
        title: "Order and Degree",
        content: "A differential equation contains derivatives of a dependent variable with respect to an independent variable. Order is the highest order derivative present. Degree is the power of the highest order derivative after the equation is expressed as a polynomial in derivatives.",
        keyPoints: ["Order is the highest derivative order.", "Degree is defined only when polynomial in derivatives.", "A general solution contains arbitrary constants.", "A particular solution is obtained using conditions."]
      },
      {
        id: "separable",
        title: "Variable Separable Equations",
        content: "For a separable equation dy/dx = f(x)g(y), rearrange to dy/g(y) = f(x)dx and integrate both sides. Include the constant of integration.",
        keyPoints: ["Separate x and y terms.", "Integrate both sides.", "Include the integration constant.", "Use initial conditions for a particular solution."]
      },
      {
        id: "linear-de",
        title: "First-Order Linear Differential Equations",
        content: "A first-order linear differential equation has the form dy/dx + Py = Q. Its integrating factor is IF = e^(∫P dx), and the solution is y(IF) = ∫Q(IF)dx + C.",
        keyPoints: ["Standard form: dy/dx + Py = Q.", "IF = e^(∫P dx).", "Solution: y·IF = ∫Q·IF dx + C.", "Identify P and Q correctly."]
      }
    ],
    questions: [
      { id: "m17", question: "Find the order and degree of (d²y/dx²)³ + (dy/dx)² + y = 0.", answer: "Order = 2 and degree = 3, because the highest derivative is the second derivative and its power is 3.", marks: 2, type: "Short Answer" },
      { id: "m18", question: "Write the integrating factor of dy/dx + Py = Q.", answer: "IF = e^(∫P dx).", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "vector-algebra",
    title: "Vector Algebra",
    introduction: "Study vectors, components, dot product, cross product and geometrical applications.",
    notes: [
      {
        id: "vectors",
        title: "Vectors and Components",
        content: "A vector has both magnitude and direction. In three dimensions, a vector can be expressed as a = a₁i + a₂j + a₃k. Its magnitude is √(a₁² + a₂² + a₃²). A unit vector has magnitude one.",
        keyPoints: ["Vectors have magnitude and direction.", "i, j and k are Cartesian unit vectors.", "|a| = √(a₁²+a₂²+a₃²).", "Unit vector along a = a/|a|."]
      },
      {
        id: "dot-product",
        title: "Scalar or Dot Product",
        content: "The dot product of vectors a and b is a·b = |a||b|cosθ. It is a scalar. If a·b = 0 for non-zero vectors, the vectors are perpendicular.",
        keyPoints: ["a·b = |a||b|cosθ.", "i·i = j·j = k·k = 1.", "i·j = j·k = k·i = 0.", "Dot product is commutative."]
      },
      {
        id: "cross-product",
        title: "Vector or Cross Product",
        content: "The cross product is a vector perpendicular to both vectors, with magnitude |a×b| = |a||b|sinθ. Its direction is determined by the right-hand rule. The cross product is anti-commutative.",
        keyPoints: ["|a×b| = |a||b|sinθ.", "a×b = −b×a.", "Parallel vectors have zero cross product.", "Magnitude represents parallelogram area."]
      }
    ],
    questions: [
      { id: "m19", question: "When are two non-zero vectors perpendicular?", answer: "Two non-zero vectors are perpendicular when their dot product is zero: a·b = 0.", marks: 2, type: "Short Answer" },
      { id: "m20", question: "What is the magnitude of a × b?", answer: "|a × b| = |a||b|sinθ, where θ is the angle between the vectors.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "three-dimensional-geometry",
    title: "Three Dimensional Geometry",
    introduction: "Learn direction ratios, direction cosines, equations of lines and angles between lines.",
    notes: [
      {
        id: "direction-cosines",
        title: "Direction Ratios and Cosines",
        content: "Direction cosines l, m and n are the cosines of angles made by a line with the positive coordinate axes. They satisfy l² + m² + n² = 1. Direction ratios are proportional to the direction cosines.",
        keyPoints: ["l² + m² + n² = 1.", "Direction ratios are proportional to direction cosines.", "A line has a direction vector.", "Use consistent coordinate signs."]
      },
      {
        id: "line-equations",
        title: "Equations of a Line in 3D",
        content: "A line passing through point (x₁,y₁,z₁) with direction ratios a,b,c has symmetric equation (x−x₁)/a = (y−y₁)/b = (z−z₁)/c. Its vector equation is r = a + λb, where a is the position vector of a point and b is the direction vector.",
        keyPoints: ["Symmetric line equation uses direction ratios.", "Vector equation: r = a + λb.", "λ is a real parameter.", "Check if a direction ratio is zero before dividing."]
      },
      {
        id: "angles-lines",
        title: "Angle Between Two Lines",
        content: "If two lines have direction vectors b₁ and b₂, the cosine of the angle between them is |b₁·b₂|/(|b₁||b₂|) for the acute angle. Parallel lines have proportional direction vectors.",
        keyPoints: ["cosθ = |b₁·b₂|/(|b₁||b₂|).", "Parallel lines have proportional direction vectors.", "Perpendicular directions have dot product zero."]
      }
    ],
    questions: [
      { id: "m21", question: "State the relation between direction cosines.", answer: "If l, m and n are direction cosines, then l² + m² + n² = 1.", marks: 2, type: "Short Answer" },
      { id: "m22", question: "Write the vector equation of a line in 3D.", answer: "r = a + λb, where a is the position vector of a point on the line and b is a direction vector.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "linear-programming",
    title: "Linear Programming",
    introduction: "Learn objective functions, constraints, feasible regions and graphical optimisation.",
    notes: [
      {
        id: "lpp-model",
        title: "Formulation of an LPP",
        content: "A linear programming problem optimises a linear objective function subject to linear constraints. Variables must satisfy the given inequalities and usually non-negativity conditions x ≥ 0 and y ≥ 0.",
        keyPoints: ["Objective function is linear.", "Constraints are linear inequalities.", "Include non-negativity restrictions when required.", "Feasible region satisfies every constraint."]
      },
      {
        id: "feasible-region",
        title: "Feasible Region and Corner Points",
        content: "The feasible region is the common region satisfying all constraints. For a bounded feasible polygon, an optimum occurs at at least one corner point. Evaluate the objective function at each feasible corner point.",
        keyPoints: ["Graph each boundary line.", "Identify the common feasible region.", "Find corner coordinates.", "Evaluate the objective function at each corner."]
      }
    ],
    questions: [
      { id: "m23", question: "What is a feasible region?", answer: "The feasible region is the common region containing all points that satisfy every constraint of a linear programming problem.", marks: 2, type: "Short Answer" },
      { id: "m24", question: "How is the optimum value found graphically?", answer: "Find all corner points of the feasible region, evaluate the objective function at each and compare the values.", marks: 3, type: "Short Answer" }
    ]
  },
  {
    id: "probability",
    title: "Probability",
    introduction: "Study conditional probability, multiplication theorem, independent events, Bayes' theorem and random variables.",
    notes: [
      {
        id: "conditional-probability",
        title: "Conditional Probability",
        content: "Conditional probability of A given B is P(A|B) = P(A∩B)/P(B), provided P(B) > 0. It represents the probability of A when B is known to have occurred.",
        keyPoints: ["P(A|B) = P(A∩B)/P(B).", "P(B) must be positive.", "P(A∩B) = P(B)P(A|B).", "Conditional probability can change event probabilities."]
      },
      {
        id: "independent-events",
        title: "Independent Events",
        content: "Events A and B are independent if the occurrence of one does not affect the probability of the other. For independent events, P(A∩B) = P(A)P(B).",
        keyPoints: ["P(A∩B) = P(A)P(B).", "Independence is different from mutually exclusive events.", "For independent events, P(A|B) = P(A), if P(B) > 0."]
      },
      {
        id: "bayes",
        title: "Bayes' Theorem and Random Variables",
        content: "Bayes' theorem reverses conditional probabilities: P(Aᵢ|B) = [P(Aᵢ)P(B|Aᵢ)]/[ΣP(Aⱼ)P(B|Aⱼ)]. A random variable assigns numerical values to outcomes. Its expectation is E(X) = Σxᵢpᵢ.",
        keyPoints: ["Bayes' theorem updates probabilities using evidence.", "Total probability is used in the denominator.", "E(X) = Σxᵢpᵢ.", "Variance = E(X²) − [E(X)]²."]
      }
    ],
    questions: [
      { id: "m25", question: "Define conditional probability.", answer: "P(A|B) = P(A∩B)/P(B), provided P(B) > 0.", marks: 2, type: "Short Answer" },
      { id: "m26", question: "State the condition for two events to be independent.", answer: "Events A and B are independent if P(A∩B) = P(A)P(B).", marks: 2, type: "Short Answer" }
    ]
  }
];

export default mathematicsChapters;
