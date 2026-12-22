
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

export const mathematicsChapters: ChapterContent[] = [
  chapter(
    "real-numbers",
    "Real Numbers",
    "Study the Fundamental Theorem of Arithmetic, prime factorisation, irrational numbers and decimal expansions.",
    [
      note("rn-1", "Euclid's Division Lemma",
        "For any two positive integers a and b, there exist unique non-negative integers q and r such that a = bq + r, where 0 ≤ r < b. This result is used to find the HCF of two positive integers through repeated division.",
        ["Dividend = Divisor × Quotient + Remainder", "0 ≤ r < b", "The last non-zero remainder is the HCF."]
      ),
      note("rn-2", "Fundamental Theorem of Arithmetic",
        "Every composite number can be expressed as a product of primes, and this factorisation is unique apart from the order of the factors. For two positive integers, HCF is the product of common prime factors with the smallest powers, while LCM uses all prime factors with the greatest powers.",
        ["HCF uses minimum powers.", "LCM uses maximum powers.", "For two positive integers: HCF × LCM = Product of the numbers."]
      ),
      note("rn-3", "Irrational Numbers and Decimal Expansion",
        "A rational number has a terminating decimal expansion or a non-terminating recurring decimal expansion. In lowest terms, p/q has a terminating decimal expansion if the prime factorisation of q contains only 2 and/or 5. Otherwise, its decimal expansion is non-terminating recurring.",
        ["Rational number: p/q, q ≠ 0.", "Irrational decimals are non-terminating and non-recurring.", "First reduce the fraction to lowest terms."]
      )
    ],
    [
      question("rn-q1", "Find the HCF and LCM of 96 and 404 using prime factorisation.",
        "96 = 2⁵ × 3 and 404 = 2² × 101. HCF = 2² = 4. LCM = 2⁵ × 3 × 101 = 9696.",
        3, "Short Answer"),
      question("rn-q2", "Prove that √5 is irrational.",
        "Assume √5 = a/b, where a and b are coprime integers and b ≠ 0. Squaring gives a² = 5b², so 5 divides a² and hence a. Let a = 5k. Then 25k² = 5b², giving b² = 5k², so 5 also divides b. This contradicts that a and b are coprime. Therefore √5 is irrational.",
        3, "Long Answer")
    ]
  ),

  chapter(
    "polynomials",
    "Polynomials",
    "Understand zeroes of polynomials, their geometrical meaning and the relationship between zeroes and coefficients.",
    [
      note("poly-1", "Polynomials and Their Zeroes",
        "A polynomial in one variable x is an expression of the form aₙxⁿ + ... + a₁x + a₀, where the coefficients are real numbers and n is a non-negative integer. A value α is a zero of p(x) if p(α) = 0. The zeroes of a polynomial are the x-coordinates where its graph intersects or touches the x-axis.",
        ["Degree is the highest power with a non-zero coefficient.", "A non-zero constant polynomial has no zeroes.", "A polynomial of degree n has at most n zeroes."]
      ),
      note("poly-2", "Relationship Between Zeroes and Coefficients",
        "For a quadratic polynomial ax² + bx + c with zeroes α and β: α + β = -b/a and αβ = c/a. A quadratic polynomial with given zeroes α and β can be formed as k(x - α)(x - β), where k is any non-zero constant.",
        ["Sum of zeroes = -b/a.", "Product of zeroes = c/a.", "For a cubic polynomial, sum of zeroes = -b/a and product = -d/a for ax³ + bx² + cx + d."]
      ),
      note("poly-3", "Division Algorithm",
        "For polynomials p(x) and g(x), where g(x) is not zero, there exist unique polynomials q(x) and r(x) such that p(x) = g(x)q(x) + r(x), where r(x) = 0 or degree of r(x) is less than degree of g(x).",
        ["Dividend = Divisor × Quotient + Remainder.", "Remainder must have smaller degree than the divisor.", "Use polynomial long division when required."]
      )
    ],
    [
      question("poly-q1", "Find the zeroes of x² - 5x + 6 and verify the relationship between zeroes and coefficients.",
        "x² - 5x + 6 = (x - 2)(x - 3). Zeroes are 2 and 3. Sum = 5 = -(-5)/1. Product = 6 = 6/1.",
        3, "Short Answer"),
      question("poly-q2", "Find a quadratic polynomial whose zeroes are 4 and -3.",
        "A required polynomial is (x - 4)(x + 3) = x² - x - 12. Any non-zero multiple of this polynomial also has the same zeroes.",
        2, "Short Answer")
    ]
  ),

  chapter(
    "pair-of-linear-equations",
    "Pair of Linear Equations in Two Variables",
    "Learn graphical and algebraic methods for solving two simultaneous linear equations.",
    [
      note("linear-1", "General Form and Graphical Meaning",
        "A pair of linear equations in two variables is written as a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0. Each equation represents a straight line. The solution is the point of intersection of the two lines.",
        ["Intersecting lines: one unique solution.", "Parallel lines: no solution.", "Coincident lines: infinitely many solutions."]
      ),
      note("linear-2", "Conditions for Number of Solutions",
        "For a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0: if a₁/a₂ ≠ b₁/b₂, there is a unique solution. If a₁/a₂ = b₁/b₂ ≠ c₁/c₂, there is no solution. If a₁/a₂ = b₁/b₂ = c₁/c₂, there are infinitely many solutions.",
        ["Unique solution: intersecting lines.", "No solution: distinct parallel lines.", "Infinite solutions: same line."]
      ),
      note("linear-3", "Algebraic Methods",
        "Substitution: express one variable in terms of the other and substitute. Elimination: multiply equations if necessary, then add or subtract to eliminate a variable. Cross-multiplication can also be used when the equations are in standard form.",
        ["Keep signs consistent.", "Check the obtained values in both equations.", "Choose the method that makes calculation simpler."]
      )
    ],
    [
      question("linear-q1", "Solve: 2x + 3y = 13 and 3x + 2y = 12.",
        "Multiplying the first equation by 3 and the second by 2 gives 6x + 9y = 39 and 6x + 4y = 24. Subtracting gives 5y = 15, so y = 3. Substituting gives x = 2.",
        3, "Short Answer"),
      question("linear-q2", "The sum of two numbers is 50 and their difference is 10. Find the numbers.",
        "Let the numbers be x and y. x + y = 50 and x - y = 10. Adding gives 2x = 60, so x = 30. Therefore y = 20.",
        3, "Case Based")
    ]
  ),

  chapter(
    "quadratic-equations",
    "Quadratic Equations",
    "Learn to solve quadratic equations by factorisation and the quadratic formula, and analyse their roots.",
    [
      note("quad-1", "Standard Form and Solutions",
        "A quadratic equation is an equation of the form ax² + bx + c = 0, where a ≠ 0. Its solutions are called roots. The equation can be solved by factorisation, completing the square or using the quadratic formula.",
        ["The coefficient of x² must not be zero.", "A quadratic equation has at most two real roots.", "Substitute roots back to verify."]
      ),
      note("quad-2", "Quadratic Formula and Discriminant",
        "The roots are x = [-b ± √(b² - 4ac)]/(2a). The expression D = b² - 4ac is called the discriminant. If D > 0, there are two distinct real roots. If D = 0, there are two equal real roots. If D < 0, there are no real roots.",
        ["D = b² - 4ac.", "D > 0: distinct real roots.", "D = 0: equal real roots.", "D < 0: no real roots."]
      ),
      note("quad-3", "Nature of Roots and Applications",
        "Word problems involving areas, numbers, speed or dimensions can often be converted into quadratic equations. Define the unknown clearly, form an equation, simplify it to standard form and solve. Reject values that do not make sense in the original situation.",
        ["Check whether the roots are valid in context.", "A length or time cannot be negative.", "Read the question carefully before forming the equation."]
      )
    ],
    [
      question("quad-q1", "Solve x² - 7x + 12 = 0 by factorisation.",
        "x² - 7x + 12 = (x - 3)(x - 4) = 0. Therefore x = 3 or x = 4.",
        2, "Short Answer"),
      question("quad-q2", "Find the nature of roots of 2x² - 4x + 5 = 0.",
        "Here a = 2, b = -4 and c = 5. D = b² - 4ac = 16 - 40 = -24. Since D < 0, the equation has no real roots.",
        2, "Short Answer")
    ]
  ),

  chapter(
    "arithmetic-progressions",
    "Arithmetic Progressions",
    "Explore sequences with a constant difference and calculate their terms and sums.",
    [
      note("ap-1", "Arithmetic Progression",
        "An arithmetic progression (AP) is a sequence in which the difference between consecutive terms is constant. This constant is called the common difference d. If the first term is a, the AP is a, a + d, a + 2d, ...",
        ["Common difference: d = a₂ - a₁.", "d may be positive, negative or zero.", "Each term after the first is obtained by adding d."]
      ),
      note("ap-2", "nth Term of an AP",
        "The nth term of an AP is aₙ = a + (n - 1)d, where a is the first term and d is the common difference. To find the position of a particular term, substitute its value for aₙ and solve for n.",
        ["aₙ = a + (n - 1)d.", "Identify a, d and n before substituting.", "The nth term is not the sum of the first n terms."]
      ),
      note("ap-3", "Sum of First n Terms",
        "The sum of the first n terms is Sₙ = n/2[2a + (n - 1)d]. If the last term l is known, use Sₙ = n/2(a + l). These formulae are useful in questions involving totals, arrangements and repeated increases or decreases.",
        ["Sₙ = n/2[2a + (n - 1)d].", "Sₙ = n(a + l)/2.", "Use the second formula when the last term is known."]
      )
    ],
    [
      question("ap-q1", "Find the 20th term of the AP 3, 7, 11, 15, ...",
        "a = 3, d = 4, n = 20. a₂₀ = 3 + 19 × 4 = 79.",
        2, "Short Answer"),
      question("ap-q2", "Find the sum of the first 25 terms of the AP 2, 5, 8, 11, ...",
        "a = 2, d = 3, n = 25. S₂₅ = 25/2[2(2) + 24(3)] = 25/2 × 76 = 950.",
        3, "Short Answer")
    ]
  ),

  chapter(
    "triangles",
    "Triangles",
    "Study similarity, proportionality and the important relationships between sides of triangles.",
    [
      note("tri-1", "Similar Triangles",
        "Two triangles are similar if their corresponding angles are equal and their corresponding sides are proportional. Similar triangles have the same shape but may have different sizes.",
        ["AAA similarity criterion.", "SAS similarity criterion.", "SSS similarity criterion.", "Corresponding sides must be compared in the correct order."]
      ),
      note("tri-2", "Basic Proportionality Theorem",
        "If a line is drawn parallel to one side of a triangle to intersect the other two sides, it divides those sides in the same ratio. Conversely, if a line divides two sides of a triangle in the same ratio, it is parallel to the third side.",
        ["DE ∥ BC implies AD/DB = AE/EC.", "Use corresponding segments carefully.", "State the parallel-line condition."]
      ),
      note("tri-3", "Areas and Pythagoras Theorem",
        "The ratio of the areas of two similar triangles equals the square of the ratio of their corresponding sides. In a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the other two sides: c² = a² + b².",
        ["Area ratio = square of corresponding side ratio.", "Pythagoras applies to right-angled triangles.", "Converse: if c² = a² + b², the triangle is right-angled."]
      )
    ],
    [
      question("tri-q1", "In triangle ABC, DE is parallel to BC. If AD = 3 cm, DB = 2 cm and AE = 4.5 cm, find EC.",
        "By the Basic Proportionality Theorem, AD/DB = AE/EC. Therefore 3/2 = 4.5/EC. EC = 3 cm.",
        3, "Short Answer"),
      question("tri-q2", "The sides of two similar triangles are in the ratio 3:5. Find the ratio of their areas.",
        "The ratio of areas of similar triangles is the square of the ratio of corresponding sides. Therefore the area ratio is 3²:5² = 9:25.",
        2, "Short Answer")
    ]
  ),

  chapter(
    "coordinate-geometry",
    "Coordinate Geometry",
    "Use coordinates to calculate distances, section ratios and areas of triangles.",
    [
      note("coord-1", "Distance Formula",
        "The distance between points A(x₁, y₁) and B(x₂, y₂) is AB = √[(x₂ - x₁)² + (y₂ - y₁)²]. It is derived using the Pythagoras theorem.",
        ["Substitute coordinates in the correct order.", "Squaring removes negative signs.", "Distance is always non-negative."]
      ),
      note("coord-2", "Section Formula",
        "If P divides the line segment joining A(x₁, y₁) and B(x₂, y₂) internally in the ratio m:n, then P has coordinates ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n)). The midpoint formula is obtained by taking m = n = 1.",
        ["Use the ratio in the same order as the points.", "Midpoint = ((x₁+x₂)/2, (y₁+y₂)/2).", "Check whether the division is internal."]
      ),
      note("coord-3", "Area of a Triangle",
        "The area of a triangle with vertices (x₁,y₁), (x₂,y₂), and (x₃,y₃) is 1/2 × |x₁(y₂-y₃) + x₂(y₃-y₁) + x₃(y₁-y₂)|. If the calculated area is zero, the three points are collinear.",
        ["Take the absolute value.", "Area is expressed in square units.", "Zero area indicates collinear points."]
      )
    ],
    [
      question("coord-q1", "Find the distance between A(2, 3) and B(6, 6).",
        "AB = √[(6-2)² + (6-3)²] = √(16 + 9) = √25 = 5 units.",
        2, "Short Answer"),
      question("coord-q2", "Find the midpoint of the line segment joining (-2, 4) and (6, 8).",
        "Midpoint = ((-2+6)/2, (4+8)/2) = (2, 6).",
        2, "Short Answer")
    ]
  ),

  chapter(
    "introduction-to-trigonometry",
    "Introduction to Trigonometry",
    "Understand trigonometric ratios, standard values and identities in right-angled triangles.",
    [
      note("trig-1", "Trigonometric Ratios",
        "For an acute angle θ in a right-angled triangle: sin θ = perpendicular/hypotenuse, cos θ = base/hypotenuse and tan θ = perpendicular/base. Their reciprocals are cosec θ, sec θ and cot θ respectively.",
        ["sin θ = P/H.", "cos θ = B/H.", "tan θ = P/B.", "cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ."]
      ),
      note("trig-2", "Standard Trigonometric Values",
        "Learn the values of trigonometric ratios for 0°, 30°, 45°, 60° and 90°. These values are frequently used in simplification and identity-based questions.",
        ["sin 0° = 0; sin 30° = 1/2; sin 45° = 1/√2; sin 60° = √3/2; sin 90° = 1.", "cos 0° = 1; cos 30° = √3/2; cos 45° = 1/√2; cos 60° = 1/2; cos 90° = 0.", "tan 0° = 0; tan 30° = 1/√3; tan 45° = 1; tan 60° = √3."]
      ),
      note("trig-3", "Trigonometric Identities",
        "The fundamental identities are sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ and 1 + cot²θ = cosec²θ. These identities can be used to simplify expressions and prove equations.",
        ["Use sin²θ + cos²θ = 1.", "tan θ = sin θ/cos θ.", "Do not divide by zero when transforming expressions."]
      )
    ],
    [
      question("trig-q1", "If sin θ = 3/5 for an acute angle θ, find cos θ and tan θ.",
        "Using sin²θ + cos²θ = 1, cos²θ = 1 - 9/25 = 16/25. Since θ is acute, cos θ = 4/5. tan θ = (3/5)/(4/5) = 3/4.",
        3, "Short Answer"),
      question("trig-q2", "Evaluate 2sin 30° + 3cos 60° - tan 45°.",
        "2(1/2) + 3(1/2) - 1 = 1 + 1.5 - 1 = 3/2.",
        2, "Short Answer")
    ]
  ),

  chapter(
    "applications-of-trigonometry",
    "Some Applications of Trigonometry",
    "Apply trigonometric ratios to calculate heights and distances using angles of elevation and depression.",
    [
      note("apptrig-1", "Angle of Elevation and Depression",
        "The angle of elevation is the angle between the horizontal line and the line of sight when an object is above the observer. The angle of depression is formed when the object is below the observer. In suitable parallel-horizontal-line situations, the angle of elevation equals the corresponding angle of depression.",
        ["Draw a labelled diagram first.", "Identify the horizontal and vertical sides.", "Mark the angle at the observer's position."]
      ),
      note("apptrig-2", "Solving Height and Distance Problems",
        "For a right triangle, tan θ = height/distance. Thus, height = distance × tan θ and distance = height/tan θ. Use the appropriate trigonometric ratio based on the known and unknown sides.",
        ["Choose tan when perpendicular and base are involved.", "Use sin or cos when the hypotenuse is involved.", "Include the observer's height when necessary."]
      )
    ],
    [
      question("apptrig-q1", "A tower casts a shadow 20 m long when the angle of elevation of the sun is 45°. Find the height of the tower.",
        "tan 45° = height/20. Therefore 1 = height/20, so the height is 20 m.",
        2, "Short Answer"),
      question("apptrig-q2", "From a point 30 m away from the foot of a tower, the angle of elevation of its top is 60°. Find the tower's height.",
        "tan 60° = h/30. Therefore √3 = h/30, so h = 30√3 m.",
        2, "Short Answer")
    ]
  ),

  chapter(
    "circles",
    "Circles",
    "Explore tangents to circles and the relationship between tangent lines and radii.",
    [
      note("circle-1", "Tangent to a Circle",
        "A tangent is a line that touches a circle at exactly one point. The point where the tangent touches the circle is called the point of contact. A tangent is perpendicular to the radius drawn to the point of contact.",
        ["Radius ⟂ tangent at point of contact.", "A tangent touches the circle at one point.", "A secant intersects the circle at two points."]
      ),
      note("circle-2", "Number of Tangents and Tangent Lengths",
        "From a point inside a circle, no tangent can be drawn. From a point on the circle, exactly one tangent can be drawn. From a point outside the circle, exactly two tangents can be drawn, and their lengths are equal.",
        ["External point: two equal tangents.", "If PA and PB are tangents from P, then PA = PB.", "The two tangent segments are equal in length."]
      )
    ],
    [
      question("circle-q1", "A tangent PA is drawn from an external point P to a circle with centre O. If OP = 13 cm and the radius is 5 cm, find PA.",
        "OA ⟂ PA. In right triangle OAP, PA² = OP² - OA² = 169 - 25 = 144. Therefore PA = 12 cm.",
        3, "Short Answer"),
      question("circle-q2", "How many tangents can be drawn to a circle from a point outside it?",
        "Exactly two tangents can be drawn from a point outside a circle. Their lengths are equal.",
        1, "MCQ")
    ]
  ),

  chapter(
    "areas-related-to-circles",
    "Areas Related to Circles",
    "Calculate areas and perimeters of circles, sectors, segments and combined plane figures.",
    [
      note("area-1", "Circumference and Area",
        "For a circle of radius r, circumference C = 2πr and area A = πr². Diameter d = 2r. Use π = 22/7 or 3.14 as instructed in the question.",
        ["Circumference = 2πr.", "Area = πr².", "Diameter = 2r.", "Keep units consistent."]
      ),
      note("area-2", "Sector and Arc Length",
        "For a sector with central angle θ degrees, area = (θ/360°) × πr² and arc length = (θ/360°) × 2πr. A semicircle is a sector of 180° and a quadrant is a sector of 90°.",
        ["Sector area is a fraction of the circle's area.", "Arc length is a fraction of circumference.", "Use degrees consistently."]
      ),
      note("area-3", "Areas of Combined Figures",
        "For a segment, area = area of sector - area of the corresponding triangle. For combined figures, divide the shape into familiar parts such as circles, semicircles, sectors and triangles. Add or subtract their areas as required.",
        ["Draw and label the figure.", "Subtract cut-out regions.", "Perimeter may include curved and straight boundaries."]
      )
    ],
    [
      question("area-q1", "Find the area and circumference of a circle of radius 7 cm. Use π = 22/7.",
        "Area = (22/7) × 7² = 154 cm². Circumference = 2 × (22/7) × 7 = 44 cm.",
        2, "Short Answer"),
      question("area-q2", "Find the area of a sector of radius 14 cm and angle 90°. Use π = 22/7.",
        "Area = (90/360) × (22/7) × 14² = 1/4 × 616 = 154 cm².",
        2, "Short Answer")
    ]
  ),

  chapter(
    "surface-areas-and-volumes",
    "Surface Areas and Volumes",
    "Calculate surface areas and volumes of solids and combinations of solids.",
    [
      note("solid-1", "Cuboid, Cube and Cylinder",
        "Cuboid: volume = lbh, total surface area = 2(lb + bh + hl). Cube: volume = a³, total surface area = 6a². Cylinder: volume = πr²h, curved surface area = 2πrh and total surface area = 2πr(h + r).",
        ["Volume is measured in cubic units.", "Surface area is measured in square units.", "Check whether curved or total surface area is required."]
      ),
      note("solid-2", "Cone and Sphere",
        "Cone: slant height l = √(r² + h²), curved surface area = πrl, total surface area = πr(l + r), and volume = (1/3)πr²h. Sphere: surface area = 4πr² and volume = (4/3)πr³. Hemisphere: curved surface area = 2πr², total surface area = 3πr² and volume = (2/3)πr³.",
        ["Cone slant height is not its vertical height.", "A hemisphere has one circular base.", "Use the correct radius and height."]
      ),
      note("solid-3", "Combination and Conversion of Solids",
        "For combined solids, calculate the surface area or volume of each required part and combine the results. When one solid is melted and recast into another, volume is conserved, provided no material is lost.",
        ["Volume before melting = volume after recasting.", "Do not include hidden surfaces in exposed surface area.", "Convert all measurements to the same unit."]
      )
    ],
    [
      question("solid-q1", "Find the volume of a cylinder with radius 7 cm and height 10 cm. Use π = 22/7.",
        "V = πr²h = (22/7) × 7 × 7 × 10 = 1540 cm³.",
        2, "Short Answer"),
      question("solid-q2", "A cone has radius 3 cm and height 4 cm. Find its slant height and volume.",
        "Slant height = √(3² + 4²) = 5 cm. Volume = (1/3)π × 3² × 4 = 12π cm³.",
        3, "Short Answer")
    ]
  ),

  chapter(
    "statistics",
    "Statistics",
    "Organise grouped data and calculate mean, median and mode.",
    [
      note("stats-1", "Mean of Grouped Data",
        "The mean of grouped data can be calculated using the direct method: mean = Σfᵢxᵢ/Σfᵢ, where xᵢ is the class mark and fᵢ is the frequency. Class mark xᵢ = (upper limit + lower limit)/2.",
        ["Calculate class marks first.", "Multiply each class mark by its frequency.", "Divide Σfᵢxᵢ by Σfᵢ."]
      ),
      note("stats-2", "Assumed Mean and Step-Deviation Methods",
        "Assumed mean method: mean = a + Σfᵢdᵢ/Σfᵢ, where dᵢ = xᵢ - a. Step-deviation method: mean = a + h(Σfᵢuᵢ/Σfᵢ), where uᵢ = (xᵢ - a)/h. These methods simplify calculations.",
        ["Choose a convenient assumed mean a.", "h is the common class width when using step-deviation.", "Use a clear calculation table."]
      ),
      note("stats-3", "Median and Mode",
        "For grouped data, median = l + [(N/2 - cf)/f] × h, where l is the lower boundary of the median class, N is total frequency, cf is cumulative frequency before the median class, f is the median-class frequency and h is class width. Mode = l + [(f₁ - f₀)/(2f₁ - f₀ - f₂)] × h, where f₁ is modal-class frequency, f₀ is the preceding frequency and f₂ is the succeeding frequency.",
        ["Median class contains the N/2th observation.", "Modal class has the highest frequency.", "Use class boundaries consistently."]
      )
    ],
    [
      question("stats-q1", "Find the mean of the observations 2, 4, 6, 8 and 10.",
        "Mean = (2 + 4 + 6 + 8 + 10)/5 = 30/5 = 6.",
        2, "Short Answer"),
      question("stats-q2", "The frequencies of values 10, 20 and 30 are 2, 3 and 5 respectively. Find the mean.",
        "Mean = Σfx/Σf = (10×2 + 20×3 + 30×5)/(2+3+5) = 230/10 = 23.",
        2, "Short Answer")
    ]
  ),

  chapter(
    "probability",
    "Probability",
    "Understand experimental and theoretical probability and solve questions involving equally likely outcomes.",
    [
      note("prob-1", "Theoretical Probability",
        "For an experiment with equally likely outcomes, P(E) = Number of favourable outcomes/Total number of possible outcomes. Probability measures the chance of an event occurring.",
        ["0 ≤ P(E) ≤ 1.", "Probability of an impossible event = 0.", "Probability of a certain event = 1."]
      ),
      note("prob-2", "Complementary Events",
        "The complement of event E is the event that E does not occur. Its probability is P(not E) = 1 - P(E). The sum of the probabilities of an event and its complement is always 1.",
        ["P(E) + P(not E) = 1.", "Use the complement when it is easier to count outcomes that do not satisfy the event.", "All possible outcomes together have probability 1."]
      ),
      note("prob-3", "Coins, Dice and Cards",
        "A fair coin has two equally likely outcomes. A fair die has six equally likely outcomes. A standard deck has 52 cards: 4 suits with 13 cards each, including 12 face cards (J, Q and K). Count favourable outcomes carefully and divide by the total number of equally likely outcomes.",
        ["Two coins have 4 equally likely outcomes.", "A die has 6 outcomes.", "A standard deck has 52 cards and 4 suits."]
      )
    ],
    [
      question("prob-q1", "A die is thrown once. Find the probability of getting a prime number.",
        "Prime outcomes are 2, 3 and 5. Favourable outcomes = 3 and total outcomes = 6. Probability = 3/6 = 1/2.",
        2, "Short Answer"),
      question("prob-q2", "A card is drawn from a standard deck of 52 cards. Find the probability of drawing a king.",
        "There are 4 kings in 52 cards. Probability = 4/52 = 1/13.",
        2, "Short Answer")
    ]
  )
];

export default mathematicsChapters;
