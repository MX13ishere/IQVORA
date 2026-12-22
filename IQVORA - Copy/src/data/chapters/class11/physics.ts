
import type { ChapterContent } from "../../types";

export const physicsChapters: ChapterContent[] = [
  {
    id: "units-and-measurements",
    title: "Units and Measurements",
    introduction:
      "Physics describes natural phenomena using measurable physical quantities. This chapter introduces SI units, measurement techniques, accuracy, precision, errors and dimensional analysis.",
    notes: [
      {
        id: "physical-quantities",
        title: "Physical Quantities and SI Units",
        content:
          "A physical quantity is a measurable property expressed as a numerical value multiplied by a unit. The seven SI base quantities are length (metre, m), mass (kilogram, kg), time (second, s), electric current (ampere, A), thermodynamic temperature (kelvin, K), amount of substance (mole, mol) and luminous intensity (candela, cd). Derived quantities are formed from base quantities. Examples include velocity (m/s), force (kg m/s²) and energy (kg m²/s²).",
        keyPoints: [
          "Every measurement requires a number and a unit.",
          "SI is the internationally accepted system of units.",
          "Derived units are combinations of base units.",
          "Prefixes represent powers of ten, such as kilo = 10³ and milli = 10⁻³."
        ]
      },
      {
        id: "measurement-errors",
        title: "Accuracy, Precision and Errors",
        content:
          "Accuracy indicates closeness to the true value, while precision indicates consistency among repeated measurements. Errors may be systematic, random or due to limitations of instruments. Absolute error is the magnitude of the difference between a measured value and the mean value. Mean absolute error is the average of absolute errors. Relative error is mean absolute error divided by the mean value. Percentage error is relative error multiplied by 100.",
        keyPoints: [
          "Mean value: (sum of measurements) / number of measurements.",
          "Relative error = mean absolute error / mean value.",
          "Percentage error = relative error × 100.",
          "Repeated measurements help estimate random errors."
        ]
      },
      {
        id: "significant-figures",
        title: "Significant Figures and Dimensions",
        content:
          "Significant figures indicate the meaningful digits in a measured quantity. Non-zero digits are significant; zeros between non-zero digits are significant; leading zeros are not significant. Dimensional analysis expresses quantities in terms of fundamental dimensions such as [M], [L] and [T]. It can check dimensional consistency and help derive relations, but it cannot determine dimensionless constants.",
        keyPoints: [
          "Leading zeros are not significant.",
          "The dimensions of velocity are [LT⁻¹].",
          "The dimensions of force are [MLT⁻²].",
          "Both sides of a physically valid equation must have the same dimensions."
        ]
      }
    ],
    questions: [
      {
        id: "u1",
        question: "What are the seven SI base quantities?",
        answer:
          "Length, mass, time, electric current, thermodynamic temperature, amount of substance and luminous intensity.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "u2",
        question: "Differentiate between accuracy and precision.",
        answer:
          "Accuracy is the closeness of a measurement to the true value. Precision is the closeness of repeated measurements to one another.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "u3",
        question: "Find the dimensions of force using Newton's second law.",
        answer:
          "From F = ma, dimensions of mass are [M] and acceleration are [LT⁻²]. Therefore, force has dimensions [MLT⁻²].",
        explanation: "Use the dimensional formula of acceleration and multiply by mass.",
        marks: 3,
        type: "Short Answer"
      },
      {
        id: "u4",
        question: "Explain the principle of homogeneity of dimensions and give one application.",
        answer:
          "The principle states that every term in a physically meaningful equation must have the same dimensions. It is used to check the dimensional consistency of equations and to derive possible relationships between physical quantities.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "motion-in-a-straight-line",
    title: "Motion in a Straight Line",
    introduction:
      "This chapter studies one-dimensional motion using position, displacement, velocity and acceleration, together with graphical methods and equations of uniformly accelerated motion.",
    notes: [
      {
        id: "kinematics-basics",
        title: "Position, Displacement and Velocity",
        content:
          "Position describes the location of an object relative to an origin. Displacement is the change in position and is a vector. Distance is the total path length and is a scalar. Average velocity is total displacement divided by total time. Average speed is total distance divided by total time. Instantaneous velocity is the rate of change of position with time.",
        keyPoints: [
          "Displacement can be positive, negative or zero.",
          "Distance is always non-negative.",
          "Average velocity = total displacement / total time.",
          "Instantaneous velocity is the slope of the position-time graph."
        ]
      },
      {
        id: "acceleration",
        title: "Acceleration and Motion Graphs",
        content:
          "Acceleration is the rate of change of velocity with time. Average acceleration is change in velocity divided by the time interval. The slope of a velocity-time graph gives acceleration, while the area under a velocity-time graph gives displacement. For constant acceleration, the velocity-time graph is a straight line.",
        keyPoints: [
          "Acceleration = (final velocity - initial velocity) / time.",
          "The slope of an x-t graph gives velocity.",
          "The slope of a v-t graph gives acceleration.",
          "The signed area under a v-t graph gives displacement."
        ]
      },
      {
        id: "equations-motion",
        title: "Equations of Uniformly Accelerated Motion",
        content:
          "For constant acceleration, the equations are v = u + at, s = ut + ½at² and v² = u² + 2as. Here u is initial velocity, v is final velocity, a is acceleration, t is time and s is displacement. These equations are not generally valid when acceleration changes with time.",
        keyPoints: [
          "v = u + at",
          "s = ut + ½at²",
          "v² = u² + 2as",
          "Choose a sign convention before substituting values."
        ]
      }
    ],
    questions: [
      {
        id: "m1",
        question: "Differentiate between distance and displacement.",
        answer:
          "Distance is the total path length and is a scalar. Displacement is the shortest directed change from initial to final position and is a vector.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "m2",
        question: "A car starts from rest and accelerates uniformly at 2 m/s² for 5 s. Find its final velocity.",
        answer: "Using v = u + at: v = 0 + 2 × 5 = 10 m/s.",
        explanation: "Initial velocity u = 0, acceleration a = 2 m/s² and time t = 5 s.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "m3",
        question: "What does the area under a velocity-time graph represent?",
        answer:
          "The signed area under a velocity-time graph represents the displacement of the object during the corresponding time interval.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "m4",
        question: "Derive the three equations of uniformly accelerated motion.",
        answer:
          "For constant acceleration, a = (v-u)/t, giving v = u + at. Average velocity is (u+v)/2, so s = [(u+v)/2]t. Substituting v = u+at gives s = ut + ½at². Eliminating t between the first two relations gives v² = u² + 2as.",
        marks: 5,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "motion-in-a-plane",
    title: "Motion in a Plane",
    introduction:
      "Motion in two dimensions is described using vectors. This chapter covers vector addition, resolution, projectile motion and uniform circular motion.",
    notes: [
      {
        id: "vectors",
        title: "Scalars and Vectors",
        content:
          "A scalar has magnitude only, such as mass, time and temperature. A vector has both magnitude and direction, such as displacement, velocity and force. A vector can be resolved into perpendicular components. For a vector A making angle θ with the positive x-axis, Ax = A cos θ and Ay = A sin θ.",
        keyPoints: [
          "Vector addition follows the triangle or parallelogram law.",
          "A = Ax i + Ay j.",
          "Magnitude A = √(Ax² + Ay²).",
          "Direction can be found using tan θ = Ay/Ax, with the correct quadrant."
        ]
      },
      {
        id: "projectile-motion",
        title: "Projectile Motion",
        content:
          "Projectile motion is two-dimensional motion under gravity alone, neglecting air resistance. Horizontal acceleration is zero and vertical acceleration is -g if upward is positive. For initial speed u at angle θ: horizontal velocity is u cos θ and vertical velocity is u sin θ. Time of flight T = 2u sin θ/g, maximum height H = u² sin² θ/(2g), and horizontal range R = u² sin 2θ/g for launch and landing at the same level.",
        keyPoints: [
          "Horizontal and vertical motions can be treated independently.",
          "The trajectory is parabolic when air resistance is neglected.",
          "Maximum range on level ground occurs at 45°.",
          "Complementary launch angles give the same range on level ground."
        ]
      },
      {
        id: "circular-motion",
        title: "Uniform Circular Motion",
        content:
          "In uniform circular motion, speed remains constant but velocity changes direction continuously. The acceleration is directed towards the centre and is called centripetal acceleration. Its magnitude is ac = v²/r = ω²r. The relation between linear speed and angular speed is v = ωr.",
        keyPoints: [
          "Centripetal acceleration points towards the centre.",
          "Angular speed ω = 2π/T.",
          "Linear speed v = ωr.",
          "A changing direction means changing velocity even at constant speed."
        ]
      }
    ],
    questions: [
      {
        id: "p1",
        question: "What is the difference between a scalar and a vector?",
        answer:
          "A scalar has magnitude only, whereas a vector has both magnitude and direction.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "p2",
        question: "Resolve a vector of magnitude 10 units making 30° with the positive x-axis.",
        answer:
          "Ax = 10 cos 30° = 5√3 units. Ay = 10 sin 30° = 5 units.",
        marks: 3,
        type: "Short Answer"
      },
      {
        id: "p3",
        question: "Write the expressions for time of flight, maximum height and range of a projectile.",
        answer:
          "For launch and landing at the same level: T = 2u sin θ/g, H = u² sin² θ/(2g), and R = u² sin 2θ/g.",
        marks: 3,
        type: "Short Answer"
      },
      {
        id: "p4",
        question: "Explain why a body moving with constant speed in a circular path is accelerated.",
        answer:
          "Velocity is a vector. Although speed remains constant, the direction of velocity changes continuously. Therefore, velocity changes and the body has centripetal acceleration directed towards the centre.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "laws-of-motion",
    title: "Laws of Motion",
    introduction:
      "Newton's laws explain the relationship between forces and motion. The chapter also introduces inertia, momentum, impulse, friction and free-body diagrams.",
    notes: [
      {
        id: "newton-laws",
        title: "Newton's Three Laws",
        content:
          "The first law states that an object remains at rest or in uniform straight-line motion unless acted upon by a net external force. The second law states that net force equals the rate of change of momentum; for constant mass, F = ma. The third law states that every action has an equal and opposite reaction. Action and reaction act on different bodies.",
        keyPoints: [
          "The first law introduces inertia.",
          "The second law gives the quantitative definition of force.",
          "Action and reaction are equal and opposite.",
          "Action and reaction act on different objects."
        ]
      },
      {
        id: "momentum-impulse",
        title: "Momentum and Impulse",
        content:
          "Linear momentum is p = mv. It is a vector quantity. Impulse is the product of force and the time interval for which it acts when force is constant: J = FΔt. Impulse equals change in momentum. If the net external force on a system is zero, total momentum remains conserved.",
        keyPoints: [
          "Momentum = mass × velocity.",
          "Impulse = change in momentum.",
          "Momentum is conserved in an isolated system.",
          "The SI unit of momentum is kg m/s."
        ]
      },
      {
        id: "friction",
        title: "Friction and Free-Body Diagrams",
        content:
          "Friction opposes relative motion or the tendency of relative motion between surfaces. Static friction adjusts up to a limiting value fs,max = μsN. Kinetic friction is approximately fk = μkN. A free-body diagram shows all external forces acting on one selected object. Resolve forces into suitable components before applying Newton's laws.",
        keyPoints: [
          "Normal reaction acts perpendicular to the contact surface.",
          "Static friction is self-adjusting up to its limiting value.",
          "Kinetic friction acts during sliding.",
          "Friction depends on the nature of surfaces and normal reaction in the basic model."
        ]
      }
    ],
    questions: [
      {
        id: "l1",
        question: "State Newton's three laws of motion.",
        answer:
          "First: a body maintains rest or uniform straight-line motion unless acted upon by a net external force. Second: net force is the rate of change of momentum. Third: every action has an equal and opposite reaction acting on another body.",
        marks: 3,
        type: "Long Answer"
      },
      {
        id: "l2",
        question: "Define inertia.",
        answer:
          "Inertia is the tendency of a body to resist any change in its state of rest or uniform straight-line motion. Mass is a measure of inertia.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "l3",
        question: "A force of 20 N acts on a body of mass 5 kg. Find its acceleration.",
        answer: "From F = ma, a = F/m = 20/5 = 4 m/s².",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "l4",
        question: "Explain conservation of linear momentum.",
        answer:
          "If the net external force on a system is zero, its total linear momentum remains constant. Internal forces occur in equal and opposite pairs and cannot change the total momentum of the isolated system.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "work-energy-and-power",
    title: "Work, Energy and Power",
    introduction:
      "This chapter explores work done by forces, kinetic and potential energy, the work-energy theorem, conservation of mechanical energy and power.",
    notes: [
      {
        id: "work",
        title: "Work Done by a Force",
        content:
          "For a constant force, work done is W = F s cos θ, where θ is the angle between force and displacement. Work is positive when force has a component along displacement, negative when opposite, and zero when perpendicular. For a variable force, work is the area under the force-displacement graph.",
        keyPoints: [
          "Work is a scalar quantity.",
          "SI unit of work is joule (J).",
          "Perpendicular force does zero work.",
          "Work can be positive, negative or zero."
        ]
      },
      {
        id: "energy",
        title: "Kinetic and Potential Energy",
        content:
          "Kinetic energy due to motion is K = ½mv². Gravitational potential energy near Earth's surface is U = mgh, measured relative to a chosen reference level. The work-energy theorem states that net work done on a body equals its change in kinetic energy: Wnet = Kf - Ki.",
        keyPoints: [
          "Kinetic energy depends on speed squared.",
          "Potential energy depends on the reference level.",
          "Work-energy theorem: Wnet = ΔK.",
          "Energy is measured in joules."
        ]
      },
      {
        id: "power-conservation",
        title: "Power and Conservation of Energy",
        content:
          "Power is the rate of doing work: P = W/t. Instantaneous power is P = F·v. For conservative forces, mechanical energy K + U remains constant when only those forces do work. Non-conservative forces such as friction can transform mechanical energy into other forms.",
        keyPoints: [
          "SI unit of power is watt.",
          "1 W = 1 J/s.",
          "Mechanical energy = kinetic energy + potential energy.",
          "Energy is conserved overall, although mechanical energy may change form."
        ]
      }
    ],
    questions: [
      {
        id: "we1",
        question: "Define work and write its SI unit.",
        answer:
          "Work done by a constant force is the product of displacement and the component of force along displacement: W = Fs cos θ. Its SI unit is joule.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "we2",
        question: "A 2 kg object moves at 4 m/s. Calculate its kinetic energy.",
        answer: "K = ½mv² = ½ × 2 × 4² = 16 J.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "we3",
        question: "State and explain the work-energy theorem.",
        answer:
          "The net work done on an object equals the change in its kinetic energy. Wnet = Kf - Ki. Positive net work increases kinetic energy, while negative net work decreases it.",
        marks: 3,
        type: "Long Answer"
      },
      {
        id: "we4",
        question: "Differentiate between conservative and non-conservative forces.",
        answer:
          "Work done by a conservative force between two points is independent of the path and is zero over a closed path. Work done by a non-conservative force depends on the path; friction is a common example.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "system-of-particles-and-rotational-motion",
    title: "System of Particles and Rotational Motion",
    introduction:
      "This chapter studies centre of mass, torque, angular momentum, moment of inertia, rotational kinetic energy and equilibrium of rigid bodies.",
    notes: [
      {
        id: "centre-of-mass",
        title: "Centre of Mass",
        content:
          "The centre of mass is the point that represents the average position of mass in a system for describing its translational motion. For particles on a line, xcm = (Σmixi)/(Σmi). For a system of particles, total momentum equals total mass multiplied by the velocity of the centre of mass.",
        keyPoints: [
          "Centre of mass depends on mass distribution.",
          "For a uniform symmetric body, it lies at the geometric centre.",
          "The centre of mass may lie outside the material of a body.",
          "External force determines the acceleration of the centre of mass."
        ]
      },
      {
        id: "torque-angular-momentum",
        title: "Torque and Angular Momentum",
        content:
          "Torque measures the turning effect of a force: τ = r × F, with magnitude rF sin θ. Angular momentum of a particle is L = r × p. For a rigid body rotating about a fixed axis, L = Iω. Net external torque equals the rate of change of angular momentum. If external torque is zero, angular momentum is conserved.",
        keyPoints: [
          "Torque is a vector quantity.",
          "SI unit of torque is N m.",
          "Angular momentum is conserved when net external torque is zero.",
          "Torque depends on force and perpendicular lever arm."
        ]
      },
      {
        id: "moment-of-inertia",
        title: "Moment of Inertia and Rotational Energy",
        content:
          "Moment of inertia is the rotational analogue of mass and measures resistance to angular acceleration. For discrete particles, I = Σmirᵢ². Rotational kinetic energy is K = ½Iω². The parallel-axis theorem is I = Icm + Md². The perpendicular-axis theorem for a plane lamina is Iz = Ix + Iy.",
        keyPoints: [
          "Moment of inertia depends on the axis of rotation.",
          "SI unit is kg m².",
          "Rotational kinetic energy = ½Iω².",
          "Torque about a fixed axis: τ = Iα."
        ]
      }
    ],
    questions: [
      {
        id: "r1",
        question: "Define centre of mass.",
        answer:
          "The centre of mass is the point at which the entire mass of a system may be considered concentrated for describing its translational motion.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "r2",
        question: "Define torque and write its vector expression.",
        answer:
          "Torque is the turning effect of a force about a point or axis. Its vector expression is τ = r × F.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "r3",
        question: "State the parallel-axis theorem.",
        answer:
          "The moment of inertia about any axis parallel to an axis through the centre of mass is I = Icm + Md², where M is total mass and d is the perpendicular distance between the axes.",
        marks: 3,
        type: "Short Answer"
      },
      {
        id: "r4",
        question: "Explain the conservation of angular momentum with an example.",
        answer:
          "When net external torque is zero, angular momentum remains constant. Since L = Iω, a change in moment of inertia is accompanied by a change in angular speed. A spinning person rotating faster after bringing their arms closer illustrates this principle.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "gravitation",
    title: "Gravitation",
    introduction:
      "This chapter explains Newton's universal law of gravitation, acceleration due to gravity, gravitational potential energy, satellites and escape speed.",
    notes: [
      {
        id: "universal-gravitation",
        title: "Newton's Law of Gravitation",
        content:
          "Every particle attracts every other particle with a force proportional to the product of their masses and inversely proportional to the square of the distance between them. F = Gm₁m₂/r², where G is the universal gravitational constant. The force acts along the line joining the centres of the two masses.",
        keyPoints: [
          "Gravitational force is always attractive.",
          "It follows the inverse-square law.",
          "G is approximately 6.67 × 10⁻¹¹ N m²/kg².",
          "The force between two bodies is equal and opposite."
        ]
      },
      {
        id: "acceleration-gravity",
        title: "Acceleration Due to Gravity",
        content:
          "For a spherical Earth of mass M and radius R, acceleration due to gravity at the surface is g = GM/R². At height h, gₕ = GM/(R+h)². At depth d below the surface, assuming uniform density, g decreases approximately as gd = g(1-d/R).",
        keyPoints: [
          "g depends on the mass and radius of the planet.",
          "g decreases with height.",
          "Under the uniform-density approximation, g decreases with depth.",
          "Mass remains constant when location changes; weight depends on g."
        ]
      },
      {
        id: "satellites-escape",
        title: "Satellites and Escape Speed",
        content:
          "For a circular orbit of radius r, orbital speed is vorb = √(GM/r). Near Earth's surface, escape speed is ve = √(2GM/R) = √(2gR). Escape speed is the minimum speed required to escape a body's gravitational field without further propulsion, neglecting air resistance and other bodies.",
        keyPoints: [
          "Orbital speed decreases as orbital radius increases.",
          "Escape speed is independent of the mass of the escaping object.",
          "For the same radius, escape speed is √2 times circular orbital speed.",
          "A geostationary satellite has an orbital period equal to Earth's rotation period."
        ]
      }
    ],
    questions: [
      {
        id: "g1",
        question: "State Newton's universal law of gravitation.",
        answer:
          "Every two masses attract each other with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between their centres: F = Gm₁m₂/r².",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "g2",
        question: "Why is the weight of a body different on different planets?",
        answer:
          "Weight is W = mg. Since acceleration due to gravity varies from planet to planet, the weight of the same body also varies.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "g3",
        question: "Write the expression for escape speed from the surface of a planet.",
        answer:
          "ve = √(2GM/R) = √(2gR), where M and R are the planet's mass and radius.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "g4",
        question: "Obtain the expression for orbital speed of a satellite in a circular orbit.",
        answer:
          "For a satellite of mass m at radius r, gravitational force supplies centripetal force: GMm/r² = mv²/r. Cancelling m and rearranging gives v = √(GM/r).",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "mechanical-properties-of-solids",
    title: "Mechanical Properties of Solids",
    introduction:
      "This chapter examines how solid materials respond to external forces, including stress, strain, elastic moduli and elastic energy.",
    notes: [
      {
        id: "stress-strain",
        title: "Stress and Strain",
        content:
          "Stress is restoring force per unit area. Longitudinal stress is F/A. Strain is the fractional change in dimension and has no unit. Longitudinal strain is change in length divided by original length. Within the elastic limit, stress is proportional to strain for many materials.",
        keyPoints: [
          "Stress has SI unit pascal (Pa).",
          "Strain is dimensionless.",
          "Elastic deformation is reversible within the elastic limit.",
          "Plastic deformation is not fully reversible."
        ]
      },
      {
        id: "elastic-moduli",
        title: "Elastic Moduli",
        content:
          "Young's modulus Y = longitudinal stress / longitudinal strain. Bulk modulus B = volume stress / volume strain, with a negative sign often used to indicate decreasing volume under increasing pressure. Shear modulus is shear stress divided by shear strain. A larger modulus indicates greater resistance to the corresponding deformation.",
        keyPoints: [
          "Young's modulus describes resistance to change in length.",
          "Bulk modulus describes resistance to change in volume.",
          "Shear modulus describes resistance to change in shape.",
          "Moduli have the dimensions of pressure."
        ]
      },
      {
        id: "elastic-energy",
        title: "Elastic Potential Energy",
        content:
          "When a wire is stretched within its elastic limit, work is stored as elastic potential energy. For a wire obeying Hooke's law, energy stored is U = ½FΔL. The area under the force-extension graph represents the work done in stretching the wire.",
        keyPoints: [
          "Hooke's law applies within the proportional limit.",
          "Elastic energy is measured in joules.",
          "The force-extension graph is linear in the Hookean region.",
          "The slope of a force-extension graph gives the effective stiffness."
        ]
      }
    ],
    questions: [
      {
        id: "s1",
        question: "Define stress and strain.",
        answer:
          "Stress is restoring force per unit area. Strain is the ratio of change in dimension to the original dimension.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "s2",
        question: "State Hooke's law.",
        answer:
          "Within the elastic limit, stress is directly proportional to strain.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "s3",
        question: "Define Young's modulus and write its expression.",
        answer:
          "Young's modulus is the ratio of longitudinal stress to longitudinal strain: Y = (F/A)/(ΔL/L).",
        marks: 3,
        type: "Short Answer"
      },
      {
        id: "s4",
        question: "Differentiate between elastic and plastic behaviour.",
        answer:
          "In elastic behaviour, a body returns to its original shape and size after removal of the deforming force, provided its elastic limit is not exceeded. In plastic behaviour, the deformation remains partly or wholly after the force is removed.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "mechanical-properties-of-fluids",
    title: "Mechanical Properties of Fluids",
    introduction:
      "This chapter studies pressure in fluids, Pascal's law, buoyancy, fluid flow, Bernoulli's principle, viscosity and surface tension.",
    notes: [
      {
        id: "pressure-buoyancy",
        title: "Pressure and Buoyancy",
        content:
          "Pressure is normal force per unit area: P = F/A. Pressure in a fluid at rest increases with depth: P = P₀ + ρgh. Pascal's law states that an external pressure applied to an enclosed fluid is transmitted undiminished throughout the fluid. Archimedes' principle states that the buoyant force equals the weight of displaced fluid.",
        keyPoints: [
          "SI unit of pressure is pascal.",
          "Pressure at the same depth in a connected static fluid is equal.",
          "Buoyant force acts upwards.",
          "Apparent weight in a fluid is reduced by buoyant force."
        ]
      },
      {
        id: "fluid-flow",
        title: "Fluid Flow and Bernoulli's Principle",
        content:
          "For steady incompressible flow, the equation of continuity is A₁v₁ = A₂v₂. Bernoulli's equation along a streamline is P + ½ρv² + ρgh = constant. It expresses conservation of mechanical energy per unit volume for ideal fluid flow under the stated assumptions.",
        keyPoints: [
          "Continuity equation follows conservation of mass.",
          "A smaller cross-section generally means greater flow speed for incompressible steady flow.",
          "Bernoulli's equation applies to idealised steady flow along a streamline.",
          "Pressure, kinetic and gravitational potential energy terms are included."
        ]
      },
      {
        id: "viscosity-surface-tension",
        title: "Viscosity and Surface Tension",
        content:
          "Viscosity is internal resistance to relative motion between fluid layers. For laminar flow, viscous force depends on the velocity gradient. Surface tension is force per unit length acting along a liquid surface. Surface tension explains phenomena such as spherical droplets and capillary rise. Stokes' law gives viscous drag on a small sphere moving slowly through a viscous fluid: F = 6πηrv.",
        keyPoints: [
          "Viscosity has SI unit Pa s.",
          "Surface tension has SI unit N/m.",
          "Laminar flow is smooth and orderly.",
          "Turbulent flow involves irregular fluid motion."
        ]
      }
    ],
    questions: [
      {
        id: "f1",
        question: "State Pascal's law.",
        answer:
          "Pressure applied to an enclosed fluid is transmitted undiminished to every part of the fluid and the walls of its container.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "f2",
        question: "State Archimedes' principle.",
        answer:
          "A body partially or completely immersed in a fluid experiences an upward buoyant force equal to the weight of the fluid displaced by it.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "f3",
        question: "Write the equation of continuity for an incompressible fluid.",
        answer:
          "A₁v₁ = A₂v₂, where A is the cross-sectional area and v is the flow speed.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "f4",
        question: "State Bernoulli's principle and mention its assumptions.",
        answer:
          "For ideal steady flow along a streamline, P + ½ρv² + ρgh remains constant. The standard form assumes incompressible, non-viscous flow and steady motion.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "thermal-properties-of-matter",
    title: "Thermal Properties of Matter",
    introduction:
      "This chapter covers temperature, heat, thermal expansion, calorimetry, change of state and the mechanisms of heat transfer.",
    notes: [
      {
        id: "temperature-heat",
        title: "Temperature and Heat",
        content:
          "Temperature indicates the thermal state of a body and determines the direction of spontaneous heat flow. Heat is energy transferred because of a temperature difference. The SI unit of temperature is kelvin and the SI unit of heat is joule. Celsius and Kelvin scales are related by T(K) = t(°C) + 273.15.",
        keyPoints: [
          "Heat is energy in transit due to temperature difference.",
          "Temperature is measured in kelvin in SI.",
          "Thermal equilibrium is described by the zeroth law of thermodynamics.",
          "Heat naturally flows from higher to lower temperature."
        ]
      },
      {
        id: "thermal-expansion",
        title: "Thermal Expansion and Calorimetry",
        content:
          "Most materials expand on heating. Linear expansion is ΔL = αL₀ΔT. Area expansion is ΔA = βA₀ΔT and volume expansion is ΔV = γV₀ΔT. For isotropic solids, β is approximately 2α and γ approximately 3α. Heat gained or lost without change of state is Q = mcΔT. During a change of state, Q = mL.",
        keyPoints: [
          "α is the coefficient of linear expansion.",
          "Specific heat capacity is energy required to raise unit mass by one kelvin.",
          "Latent heat is involved in change of state.",
          "In an isolated calorimetry setup, heat lost equals heat gained."
        ]
      },
      {
        id: "heat-transfer",
        title: "Transfer of Heat",
        content:
          "Heat is transferred by conduction, convection and radiation. Conduction transfers energy through a material without bulk motion. Convection involves bulk movement of fluids. Radiation transfers energy through electromagnetic waves and does not require a material medium. Newton's law of cooling describes approximate cooling under suitable conditions.",
        keyPoints: [
          "Metals are generally good thermal conductors.",
          "Convection occurs in fluids.",
          "Radiation can travel through a vacuum.",
          "Black surfaces are generally good absorbers and emitters of thermal radiation."
        ]
      }
    ],
    questions: [
      {
        id: "t1",
        question: "Differentiate between heat and temperature.",
        answer:
          "Heat is energy transferred due to a temperature difference. Temperature is a physical quantity that indicates thermal state and determines the direction of heat flow.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "t2",
        question: "Convert 27°C into kelvin.",
        answer: "T = 27 + 273.15 = 300.15 K.",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "t3",
        question: "Write the expression for heat required to change the temperature of a substance.",
        answer:
          "Q = mcΔT, where m is mass, c is specific heat capacity and ΔT is the temperature change.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "t4",
        question: "Explain the three modes of heat transfer.",
        answer:
          "Conduction transfers heat through a material without bulk movement. Convection transfers heat through the bulk motion of a fluid. Radiation transfers heat through electromagnetic waves and can occur through vacuum.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "thermodynamics",
    title: "Thermodynamics",
    introduction:
      "Thermodynamics studies heat, work, internal energy and the laws governing energy transfer and conversion in macroscopic systems.",
    notes: [
      {
        id: "thermodynamic-basics",
        title: "Thermodynamic System and State Variables",
        content:
          "A thermodynamic system is the part of the universe selected for study. Its surroundings are everything outside it. A system may be open, closed or isolated. State variables include pressure, volume, temperature and internal energy. Heat and work are modes of energy transfer, not state variables.",
        keyPoints: [
          "Open systems exchange matter and energy.",
          "Closed systems exchange energy but not matter.",
          "Isolated systems exchange neither matter nor energy.",
          "Internal energy is a state function."
        ]
      },
      {
        id: "first-law",
        title: "First Law of Thermodynamics",
        content:
          "The first law expresses conservation of energy. Using the convention that W is work done by the system, ΔQ = ΔU + W, or ΔU = Q - W. For an ideal gas in an isothermal process, internal energy change is zero. In an adiabatic process, heat exchange is zero.",
        keyPoints: [
          "ΔU = Q - W when W is work done by the system.",
          "In an isochoric process, volume is constant and work is zero.",
          "In an isothermal ideal-gas process, temperature and internal energy remain constant.",
          "In an adiabatic process, Q = 0."
        ]
      },
      {
        id: "second-law",
        title: "Second Law and Thermodynamic Processes",
        content:
          "The second law determines the direction of natural processes and limits the conversion of heat into work. Heat does not spontaneously flow from a colder body to a hotter body. A cyclic heat engine absorbs heat from a hot source, performs work and rejects some heat to a cold sink. Its efficiency is η = W/QH = 1 - QC/QH.",
        keyPoints: [
          "A heat engine cannot convert all absorbed heat into work in a cycle.",
          "Efficiency is less than 100 percent.",
          "A reversible process is an ideal limiting case.",
          "The second law introduces the concept of entropy."
        ]
      }
    ],
    questions: [
      {
        id: "th1",
        question: "State the first law of thermodynamics.",
        answer:
          "The heat supplied to a system is used to increase its internal energy and to perform work by the system: Q = ΔU + W.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "th2",
        question: "What is an adiabatic process?",
        answer:
          "An adiabatic process is a thermodynamic process in which there is no heat exchange between the system and its surroundings, so Q = 0.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "th3",
        question: "Why can a heat engine not have 100% efficiency?",
        answer:
          "The second law of thermodynamics requires a heat engine operating in a cycle to reject some heat to a colder reservoir. Therefore, not all absorbed heat can be converted into work.",
        marks: 3,
        type: "Long Answer"
      },
      {
        id: "th4",
        question: "Differentiate between isothermal and adiabatic processes.",
        answer:
          "In an isothermal process, temperature remains constant. In an adiabatic process, no heat is exchanged with the surroundings. For an ideal gas, internal energy remains constant in an isothermal process, whereas it can change in an adiabatic process.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "kinetic-theory",
    title: "Kinetic Theory",
    introduction:
      "Kinetic theory connects the microscopic motion of gas molecules with macroscopic properties such as pressure, temperature and internal energy.",
    notes: [
      {
        id: "kinetic-model",
        title: "Molecular Model of an Ideal Gas",
        content:
          "An ideal gas is modelled as a large number of molecules in continuous random motion. The molecules are treated as point particles with negligible individual volume, and intermolecular forces are neglected except during collisions. Collisions are perfectly elastic. Gas pressure results from molecular collisions with container walls.",
        keyPoints: [
          "Molecules move randomly in all directions.",
          "Collisions are assumed to be elastic.",
          "Molecular size is neglected in the ideal-gas model.",
          "The ideal-gas equation is PV = nRT."
        ]
      },
      {
        id: "pressure-temperature",
        title: "Pressure and Temperature",
        content:
          "Kinetic theory gives P = ⅓ρc²rms, where ρ is gas density and crms is root-mean-square speed. The average translational kinetic energy per molecule is 3kBT/2. Thus, absolute temperature is proportional to the average translational kinetic energy of ideal-gas molecules.",
        keyPoints: [
          "crms = √(3kBT/m) for molecular mass m.",
          "Average translational kinetic energy = 3kBT/2.",
          "Temperature must be in kelvin.",
          "Higher temperature means greater average molecular kinetic energy."
        ]
      },
      {
        id: "degrees-freedom",
        title: "Degrees of Freedom and Specific Heat",
        content:
          "Degrees of freedom are independent ways in which a molecule can possess energy. Under the equipartition theorem, each active quadratic degree of freedom contributes ½kBT per molecule. For an ideal gas with f degrees of freedom, internal energy U = (f/2)nRT and molar heat capacities satisfy Cv = (f/2)R and Cp - Cv = R under the standard ideal-gas model.",
        keyPoints: [
          "A monoatomic ideal gas has three translational degrees of freedom.",
          "Equipartition assigns ½kBT per active quadratic degree of freedom.",
          "For an ideal gas, Cp - Cv = R.",
          "Specific heats depend on molecular degrees of freedom."
        ]
      }
    ],
    questions: [
      {
        id: "k1",
        question: "Write the assumptions of the kinetic theory of an ideal gas.",
        answer:
          "Gas molecules are in random motion, their individual volume is negligible, intermolecular forces are neglected except during collisions, and collisions are perfectly elastic.",
        marks: 3,
        type: "Long Answer"
      },
      {
        id: "k2",
        question: "Write the relation between pressure and rms speed of gas molecules.",
        answer: "P = ⅓ρc²rms.",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "k3",
        question: "What is the average translational kinetic energy of an ideal-gas molecule?",
        answer: "The average translational kinetic energy is 3kBT/2.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "k4",
        question: "Explain the significance of absolute temperature in kinetic theory.",
        answer:
          "The average translational kinetic energy of an ideal-gas molecule is directly proportional to its absolute temperature. Therefore, temperature measures the average translational kinetic energy of the molecules.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "oscillations",
    title: "Oscillations",
    introduction:
      "This chapter studies periodic motion, simple harmonic motion, its mathematical description, energy changes and oscillations of springs and pendulums.",
    notes: [
      {
        id: "periodic-shm",
        title: "Periodic Motion and Simple Harmonic Motion",
        content:
          "Periodic motion repeats after equal intervals of time. Simple harmonic motion is periodic motion in which acceleration is directly proportional to displacement from the mean position and directed towards it: a = -ω²x. Displacement can be written as x = A cos(ωt + φ), where A is amplitude, ω is angular frequency and φ is phase constant.",
        keyPoints: [
          "Amplitude is maximum displacement from the mean position.",
          "Time period T = 2π/ω.",
          "Frequency f = 1/T.",
          "Acceleration in SHM is directed towards the mean position."
        ]
      },
      {
        id: "shm-velocity-energy",
        title: "Velocity and Energy in SHM",
        content:
          "For SHM, v = ±ω√(A²-x²). Speed is maximum at the mean position and zero at extreme positions. Acceleration is zero at the mean position and maximum in magnitude at the extremes. Total energy is E = ½mω²A² and remains constant in ideal undamped SHM.",
        keyPoints: [
          "Maximum speed = ωA.",
          "Maximum acceleration = ω²A.",
          "Kinetic energy is maximum at the mean position.",
          "Potential energy is maximum at extreme positions."
        ]
      },
      {
        id: "spring-pendulum",
        title: "Spring and Simple Pendulum",
        content:
          "For a mass-spring system, angular frequency ω = √(k/m) and time period T = 2π√(m/k). For a simple pendulum undergoing small oscillations, T = 2π√(l/g). The pendulum formula assumes a small angular displacement and a light, inextensible string with a point-like bob.",
        keyPoints: [
          "A larger spring constant gives a shorter period.",
          "A larger attached mass gives a longer spring period.",
          "A simple pendulum's small-oscillation period depends on length and g.",
          "The ideal simple pendulum period is independent of bob mass."
        ]
      }
    ],
    questions: [
      {
        id: "o1",
        question: "Define simple harmonic motion.",
        answer:
          "Simple harmonic motion is periodic motion in which acceleration is directly proportional to displacement from the mean position and directed towards it: a = -ω²x.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "o2",
        question: "Write the expression for the time period of a simple pendulum.",
        answer: "For small oscillations, T = 2π√(l/g).",
        marks: 1,
        type: "Short Answer"
      },
      {
        id: "o3",
        question: "Where are kinetic energy and potential energy maximum in SHM?",
        answer:
          "Kinetic energy is maximum at the mean position, where speed is maximum. Potential energy is maximum at the extreme positions, where displacement is maximum.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "o4",
        question: "Explain the energy transformation during one complete oscillation in ideal SHM.",
        answer:
          "At an extreme position, the oscillator has maximum potential energy and zero kinetic energy. As it moves towards the mean position, potential energy converts into kinetic energy. At the mean position, kinetic energy is maximum. Moving towards the opposite extreme, kinetic energy converts back into potential energy. Total mechanical energy remains constant.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  },
  {
    id: "waves",
    title: "Waves",
    introduction:
      "This chapter introduces wave motion, transverse and longitudinal waves, the wave equation, superposition, standing waves, beats and sound.",
    notes: [
      {
        id: "wave-basics",
        title: "Wave Motion and Wave Equation",
        content:
          "A wave transfers energy and disturbance from one region to another without net transport of matter over a complete cycle. In a transverse wave, particles oscillate perpendicular to the direction of propagation. In a longitudinal wave, particles oscillate parallel to it. Wave speed is v = fλ, where f is frequency and λ is wavelength.",
        keyPoints: [
          "Amplitude is maximum displacement of a particle.",
          "Wavelength is the distance between consecutive points in the same phase.",
          "Frequency is the number of oscillations per second.",
          "Wave speed = frequency × wavelength."
        ]
      },
      {
        id: "superposition-standing-waves",
        title: "Superposition and Standing Waves",
        content:
          "The principle of superposition states that the resultant displacement due to multiple waves is the algebraic sum of individual displacements. Two identical waves travelling in opposite directions can form a standing wave. Nodes have zero displacement and antinodes have maximum displacement. For a string fixed at both ends, allowed frequencies are fn = nv/(2L), where n = 1, 2, 3, ...",
        keyPoints: [
          "Nodes remain at rest in an ideal standing wave.",
          "Antinodes have maximum amplitude.",
          "Adjacent nodes are separated by λ/2.",
          "Standing waves do not transfer energy along the medium in the same way as travelling waves."
        ]
      },
      {
        id: "sound-beats",
        title: "Sound Waves and Beats",
        content:
          "Sound is a mechanical longitudinal wave in air. Its speed depends on the properties of the medium and its temperature. The apparent change in frequency due to relative motion between source and observer is called the Doppler effect. Beats occur when two waves of slightly different frequencies superpose, producing periodic variation in loudness. Beat frequency is |f₁-f₂|.",
        keyPoints: [
          "Sound requires a material medium.",
          "Sound cannot travel through vacuum.",
          "Beat frequency = absolute difference of the two frequencies.",
          "Doppler effect involves a change in observed frequency due to relative motion."
        ]
      }
    ],
    questions: [
      {
        id: "w1",
        question: "Differentiate between transverse and longitudinal waves.",
        answer:
          "In transverse waves, particles of the medium oscillate perpendicular to the direction of propagation. In longitudinal waves, particles oscillate parallel to the direction of propagation.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "w2",
        question: "A wave has frequency 50 Hz and wavelength 2 m. Calculate its speed.",
        answer: "v = fλ = 50 × 2 = 100 m/s.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "w3",
        question: "What are nodes and antinodes?",
        answer:
          "Nodes are points of zero displacement in a standing wave. Antinodes are points where the displacement amplitude is maximum.",
        marks: 2,
        type: "Short Answer"
      },
      {
        id: "w4",
        question: "Explain the formation of beats.",
        answer:
          "When two sound waves of slightly different frequencies and comparable amplitudes travel together, their superposition produces alternating constructive and destructive interference. This causes periodic increases and decreases in loudness. The beat frequency is |f₁-f₂|.",
        marks: 3,
        type: "Long Answer"
      }
    ]
  }
];

export default physicsChapters;
