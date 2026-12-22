
import type { ChapterContent } from "../../types";

export const physicsChapters: ChapterContent[] = [
  {
    id: "electric-charges-and-fields",
    title: "Electric Charges and Fields",
    introduction: "Study electric charge, Coulomb's law, electric fields, electric flux and Gauss's law.",
    notes: [
      {
        id: "electric-charge",
        title: "Electric Charge and Coulomb's Law",
        content: "Electric charge is a fundamental property of matter. Like charges repel and unlike charges attract. Charge is conserved and quantised. Coulomb's law gives the electrostatic force between two stationary point charges: F = (1/4πε₀)|q₁q₂|/r².",
        keyPoints: ["SI unit of charge: coulomb (C).", "Charge is conserved.", "Charge is quantised: q = ne.", "Coulomb force follows the inverse-square law."]
      },
      {
        id: "electric-field",
        title: "Electric Field and Field Lines",
        content: "Electric field at a point is the force experienced by a unit positive test charge. For a point charge, E = (1/4πε₀)q/r². Electric field lines start from positive charges and end on negative charges or at infinity. They never intersect.",
        keyPoints: ["E = F/q₀.", "SI unit: N C⁻¹ or V m⁻¹.", "Field lines indicate field direction.", "Field lines never intersect."]
      },
      {
        id: "gauss-law",
        title: "Electric Flux and Gauss's Law",
        content: "Electric flux measures the electric field passing through a surface. For a uniform field through a flat surface, Φ = EA cosθ. Gauss's law states that total electric flux through a closed surface equals enclosed charge divided by ε₀.",
        keyPoints: ["Φ = EA cosθ.", "Gauss's law: ∮E·dA = Qenclosed/ε₀.", "Useful for symmetric charge distributions.", "Only enclosed net charge determines total flux."]
      }
    ],
    questions: [
      { id: "p1", question: "State Coulomb's law.", answer: "The electrostatic force between two stationary point charges is directly proportional to the product of their magnitudes and inversely proportional to the square of the distance between them. F = (1/4πε₀)|q₁q₂|/r².", marks: 3, type: "Long Answer" },
      { id: "p2", question: "What is electric flux?", answer: "Electric flux is the surface integral of the electric field over a surface. For a uniform field through a flat surface, Φ = EA cosθ.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "electrostatic-potential-and-capacitance",
    title: "Electrostatic Potential and Capacitance",
    introduction: "Understand electric potential, potential energy, equipotential surfaces and capacitors.",
    notes: [
      {
        id: "electric-potential",
        title: "Electric Potential",
        content: "Electric potential at a point is the work done per unit positive test charge in bringing it from infinity to that point without acceleration. For a point charge, V = (1/4πε₀)q/r. Potential is a scalar quantity.",
        keyPoints: ["V = W/q.", "SI unit: volt (V).", "Potential due to a point charge is proportional to q/r.", "Potential difference determines work per unit charge."]
      },
      {
        id: "potential-energy",
        title: "Potential Energy and Equipotential Surfaces",
        content: "The electrostatic potential energy of two point charges is U = (1/4πε₀)q₁q₂/r. An equipotential surface has the same potential at every point. No work is done in moving a charge along an equipotential surface.",
        keyPoints: ["U = qV.", "Equipotential surfaces are perpendicular to electric field lines.", "Work along an equipotential surface is zero.", "Electric field points towards decreasing potential."]
      },
      {
        id: "capacitance",
        title: "Capacitance and Capacitors",
        content: "Capacitance is the ratio of charge stored to potential difference: C = Q/V. A parallel-plate capacitor has capacitance C = ε₀A/d in vacuum. Dielectric materials increase capacitance. Capacitors in parallel add directly, while reciprocal capacitances add in series.",
        keyPoints: ["C = Q/V.", "Parallel: Ceq = C₁ + C₂ + ...", "Series: 1/Ceq = 1/C₁ + 1/C₂ + ...", "Energy stored: U = ½CV² = Q²/2C."]
      }
    ],
    questions: [
      { id: "p3", question: "Define capacitance and give its SI unit.", answer: "Capacitance is the ratio of charge stored on a conductor to its potential: C = Q/V. Its SI unit is the farad (F).", marks: 2, type: "Short Answer" },
      { id: "p4", question: "Why is no work done in moving a charge along an equipotential surface?", answer: "The potential difference between any two points on an equipotential surface is zero. Since W = qΔV, the work done is zero.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "current-electricity",
    title: "Current Electricity",
    introduction: "Learn electric current, drift velocity, resistance, resistivity, circuits and Kirchhoff's laws.",
    notes: [
      {
        id: "current-and-drift",
        title: "Current and Drift Velocity",
        content: "Electric current is the rate of flow of charge: I = dQ/dt. In a conductor, an electric field causes free electrons to acquire a small average drift velocity. The magnitude of current is I = neAvd, where n is charge-carrier density, e is elementary charge and A is cross-sectional area.",
        keyPoints: ["SI unit of current: ampere (A).", "I = Q/t for steady current.", "I = neAvd.", "Conventional current is opposite to electron drift."]
      },
      {
        id: "ohms-law",
        title: "Ohm's Law and Resistance",
        content: "Ohm's law states that current through an ohmic conductor is directly proportional to potential difference at constant physical conditions: V = IR. Resistance depends on material, length, area and temperature. R = ρL/A.",
        keyPoints: ["V = IR.", "Resistance unit: ohm (Ω).", "R = ρL/A.", "Resistivity is a material property."]
      },
      {
        id: "circuit-laws",
        title: "Kirchhoff's Laws and Electrical Power",
        content: "Kirchhoff's junction rule follows conservation of charge: total current entering a junction equals total current leaving it. The loop rule follows conservation of energy: the algebraic sum of potential changes around a closed loop is zero. Electrical power is P = VI = I²R = V²/R.",
        keyPoints: ["Junction rule: ΣI = 0.", "Loop rule: ΣΔV = 0.", "Series resistors: Req = R₁ + R₂ + ...", "Parallel resistors: 1/Req = 1/R₁ + 1/R₂ + ...", "P = VI."]
      }
    ],
    questions: [
      { id: "p5", question: "State Ohm's law.", answer: "At constant temperature and other physical conditions, the current through a conductor is directly proportional to the potential difference across it: V = IR.", marks: 2, type: "Short Answer" },
      { id: "p6", question: "What is drift velocity?", answer: "Drift velocity is the average velocity acquired by charge carriers in a conductor due to an applied electric field.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "moving-charges-and-magnetism",
    title: "Moving Charges and Magnetism",
    introduction: "Study magnetic forces on moving charges, motion in magnetic fields and magnetic fields produced by currents.",
    notes: [
      {
        id: "magnetic-force",
        title: "Magnetic Force",
        content: "A moving charge in a magnetic field experiences force F = q(v × B). Its magnitude is F = |q|vB sinθ. The magnetic force is perpendicular to velocity and magnetic field and therefore does no work on the particle.",
        keyPoints: ["F = q(v × B).", "Magnitude: |F| = |q|vB sinθ.", "Force is zero for motion parallel to B.", "Magnetic force does no work."]
      },
      {
        id: "charged-particle-motion",
        title: "Motion of Charged Particles",
        content: "A charged particle entering a uniform magnetic field perpendicular to its velocity follows circular motion. The radius is r = mv/|q|B and the time period is T = 2πm/|q|B. A velocity component parallel to the field produces helical motion.",
        keyPoints: ["Circular radius: r = mv/|q|B.", "Time period: T = 2πm/|q|B.", "Parallel velocity component remains unchanged.", "Helical motion occurs when velocity has parallel and perpendicular components."]
      },
      {
        id: "magnetic-field-current",
        title: "Magnetic Field Due to Current",
        content: "A current-carrying conductor produces a magnetic field. The Biot-Savart law describes the contribution from a current element. Ampere's circuital law relates the magnetic field around a closed path to the current enclosed. A current-carrying conductor experiences force in an external magnetic field.",
        keyPoints: ["Biot-Savart law gives dB from a current element.", "Ampere's law: ∮B·dl = μ₀Ienclosed.", "Parallel currents in the same direction attract.", "Parallel currents in opposite directions repel."]
      }
    ],
    questions: [
      { id: "p7", question: "Why does a magnetic force do no work on a moving charge?", answer: "Magnetic force is perpendicular to the instantaneous velocity, so the displacement is perpendicular to the force and the work done is zero.", marks: 2, type: "Short Answer" },
      { id: "p8", question: "Write the radius of the circular path of a charged particle moving perpendicular to a uniform magnetic field.", answer: "r = mv/|q|B, where m is mass, v is speed, q is charge and B is magnetic field.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "magnetism-and-matter",
    title: "Magnetism and Matter",
    introduction: "Explore bar magnets, magnetic field lines, Earth's magnetism and magnetic properties of materials.",
    notes: [
      {
        id: "bar-magnet",
        title: "Bar Magnets and Magnetic Fields",
        content: "A bar magnet has north and south poles. Magnetic field lines form closed continuous curves and do not intersect. Outside a bar magnet, field lines go from north to south. Magnetic dipole moment measures the strength and orientation of a magnetic dipole.",
        keyPoints: ["Magnetic poles always occur in pairs.", "Field lines form closed loops.", "Field lines never intersect.", "Magnetic dipole moment is a vector."]
      },
      {
        id: "earth-magnetism",
        title: "Earth's Magnetism",
        content: "Earth behaves approximately like a giant magnetic dipole. Important elements of Earth's magnetic field include declination, inclination or dip, and horizontal component. A compass aligns approximately with the horizontal component of Earth's magnetic field.",
        keyPoints: ["Declination is the angle between geographic and magnetic meridians.", "Dip is the angle made by Earth's field with the horizontal.", "Magnetic field has horizontal and vertical components."]
      },
      {
        id: "magnetic-materials",
        title: "Magnetic Properties of Materials",
        content: "Diamagnetic substances are weakly repelled by magnetic fields. Paramagnetic substances are weakly attracted. Ferromagnetic substances show strong attraction and can retain magnetisation. Magnetic susceptibility describes the response of a material to an applied magnetic field.",
        keyPoints: ["Diamagnetic: weakly repelled.", "Paramagnetic: weakly attracted.", "Ferromagnetic: strongly attracted.", "Temperature can affect magnetic behaviour."]
      }
    ],
    questions: [
      { id: "p9", question: "What is magnetic dipole moment?", answer: "Magnetic dipole moment is a vector quantity that measures the strength and orientation of a magnetic dipole. For a bar magnet, its magnitude is the product of pole strength and magnetic length.", marks: 2, type: "Short Answer" },
      { id: "p10", question: "Differentiate between diamagnetic and paramagnetic materials.", answer: "Diamagnetic materials are weakly repelled by an external magnetic field, whereas paramagnetic materials are weakly attracted.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "electromagnetic-induction",
    title: "Electromagnetic Induction",
    introduction: "Understand magnetic flux, Faraday's laws, Lenz's law and induced emf.",
    notes: [
      {
        id: "magnetic-flux",
        title: "Magnetic Flux and Faraday's Law",
        content: "Magnetic flux through a flat surface is ΦB = BA cosθ for a uniform field. Faraday's law states that the induced emf equals the negative rate of change of magnetic flux linked with a circuit: ε = −dΦB/dt.",
        keyPoints: ["ΦB = BA cosθ.", "SI unit of magnetic flux: weber (Wb).", "ε = −dΦB/dt.", "Changing flux induces emf."]
      },
      {
        id: "lenz-law",
        title: "Lenz's Law",
        content: "Lenz's law states that induced current flows in a direction that opposes the change in magnetic flux producing it. The negative sign in Faraday's law represents this opposition and is consistent with conservation of energy.",
        keyPoints: ["Induced current opposes the change in flux.", "The negative sign represents Lenz's law.", "Direction can be found using the right-hand rule.", "Energy is conserved."]
      },
      {
        id: "motional-emf",
        title: "Motional EMF and Inductance",
        content: "A conductor moving through a magnetic field can develop motional emf. For a straight rod of length l moving perpendicular to a uniform field at speed v, ε = Blv. Self-induction occurs when changing current in a coil induces emf in the same coil.",
        keyPoints: ["Motional emf: ε = Blv in the perpendicular case.", "Self-inductance opposes change in current.", "Inductance unit: henry (H).", "Energy in an inductor: U = ½LI²."]
      }
    ],
    questions: [
      { id: "p11", question: "State Faraday's law of electromagnetic induction.", answer: "The induced emf in a circuit is equal to the negative rate of change of magnetic flux linked with it: ε = −dΦB/dt.", marks: 2, type: "Short Answer" },
      { id: "p12", question: "What does the negative sign in Faraday's law represent?", answer: "It represents Lenz's law: the induced emf or current opposes the change in magnetic flux that produces it.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "alternating-current",
    title: "Alternating Current",
    introduction: "Study alternating voltage and current, reactance, impedance, resonance and transformers.",
    notes: [
      {
        id: "ac-basics",
        title: "AC Voltage and Current",
        content: "An alternating current changes magnitude and direction periodically. A sinusoidal voltage can be written as V = V₀ sinωt. The rms value of a sinusoidal voltage is V₀/√2, and the rms current is I₀/√2.",
        keyPoints: ["V = V₀ sinωt.", "ω = 2πf.", "Vrms = V₀/√2.", "Irms = I₀/√2."]
      },
      {
        id: "ac-circuits",
        title: "Reactance and Impedance",
        content: "Inductive reactance is XL = ωL and capacitive reactance is XC = 1/ωC. In a series LCR circuit, impedance is Z = √[R² + (XL − XC)²]. At resonance, XL = XC and impedance is minimum.",
        keyPoints: ["XL = ωL.", "XC = 1/ωC.", "Z = √[R² + (XL − XC)²].", "Resonance frequency: f₀ = 1/(2π√LC)."]
      },
      {
        id: "transformer",
        title: "Power and Transformers",
        content: "The average power in an AC circuit is P = Vrms Irms cosφ. The power factor is cosφ. A transformer uses mutual induction to change AC voltage. For an ideal transformer, Vs/Vp = Ns/Np.",
        keyPoints: ["Power factor = cosφ.", "Average power = Vrms Irms cosφ.", "Step-up transformer increases voltage.", "Step-down transformer decreases voltage.", "Ideal transformer approximately conserves power."]
      }
    ],
    questions: [
      { id: "p13", question: "Define RMS value of alternating current.", answer: "The RMS value is the value of steady direct current that produces the same heating effect in a resistor as the alternating current over one complete cycle.", marks: 2, type: "Short Answer" },
      { id: "p14", question: "What is the condition for resonance in a series LCR circuit?", answer: "Resonance occurs when XL = XC, giving ω₀ = 1/√LC and f₀ = 1/(2π√LC).", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "electromagnetic-waves",
    title: "Electromagnetic Waves",
    introduction: "Learn the properties, production and electromagnetic spectrum of electromagnetic waves.",
    notes: [
      {
        id: "em-wave-properties",
        title: "Nature of Electromagnetic Waves",
        content: "Electromagnetic waves consist of mutually perpendicular oscillating electric and magnetic fields, both perpendicular to the direction of propagation. They can travel through vacuum at the speed of light and do not require a material medium.",
        keyPoints: ["They are transverse waves.", "They do not need a medium.", "Electric and magnetic fields are perpendicular.", "In vacuum, c = 1/√(μ₀ε₀)."]
      },
      {
        id: "em-spectrum",
        title: "Electromagnetic Spectrum",
        content: "The electromagnetic spectrum includes radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays. Their wavelengths decrease and frequencies increase across this sequence.",
        keyPoints: ["Radio waves: communication.", "Microwaves: radar and communication.", "Infrared: thermal applications.", "Visible light: human vision.", "Ultraviolet: fluorescence and sterilisation.", "X-rays: medical imaging.", "Gamma rays: high-energy nuclear processes."]
      }
    ],
    questions: [
      { id: "p15", question: "Why can electromagnetic waves travel through vacuum?", answer: "Electromagnetic waves consist of changing electric and magnetic fields and do not require a material medium for propagation.", marks: 2, type: "Short Answer" },
      { id: "p16", question: "Arrange the electromagnetic spectrum in increasing frequency.", answer: "Radio waves → Microwaves → Infrared → Visible light → Ultraviolet → X-rays → Gamma rays.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "ray-optics-and-optical-instruments",
    title: "Ray Optics and Optical Instruments",
    introduction: "Study reflection, refraction, total internal reflection, mirrors, lenses and optical instruments.",
    notes: [
      {
        id: "reflection-refraction",
        title: "Reflection and Refraction",
        content: "Reflection follows the laws of reflection. Refraction occurs when light changes direction as it passes between media due to a change in speed. Snell's law is n₁ sin i = n₂ sin r. The refractive index is related to light speed by n = c/v.",
        keyPoints: ["Angle of incidence equals angle of reflection.", "Snell's law: n₁ sin i = n₂ sin r.", "n = c/v.", "Light bends towards the normal when entering an optically denser medium at an angle."]
      },
      {
        id: "mirrors-lenses",
        title: "Spherical Mirrors and Lenses",
        content: "For spherical mirrors, the mirror formula is 1/f = 1/v + 1/u. For thin lenses, 1/f = 1/v − 1/u using the Cartesian sign convention. Magnification for a lens is m = v/u. Lens power is P = 1/f when f is measured in metres.",
        keyPoints: ["Mirror formula: 1/f = 1/v + 1/u.", "Lens formula: 1/f = 1/v − 1/u.", "Power unit: dioptre (D).", "P = 1/f in metres."]
      },
      {
        id: "optical-instruments",
        title: "Total Internal Reflection and Optical Instruments",
        content: "Total internal reflection occurs when light travels from an optically denser to a rarer medium and the angle of incidence exceeds the critical angle. Optical instruments such as microscopes and telescopes use lenses to produce magnified images.",
        keyPoints: ["TIR requires denser-to-rarer travel.", "Angle of incidence must exceed critical angle.", "Optical fibres use total internal reflection.", "Microscopes view small nearby objects.", "Telescopes view distant objects."]
      }
    ],
    questions: [
      { id: "p17", question: "State the conditions for total internal reflection.", answer: "Light must travel from an optically denser medium to a rarer medium, and the angle of incidence in the denser medium must exceed the critical angle.", marks: 2, type: "Short Answer" },
      { id: "p18", question: "Define power of a lens.", answer: "Power is the reciprocal of focal length in metres: P = 1/f. Its SI-compatible practical unit is the dioptre.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "wave-optics",
    title: "Wave Optics",
    introduction: "Understand Huygens' principle, interference, Young's double-slit experiment and diffraction.",
    notes: [
      {
        id: "huygens",
        title: "Huygens' Principle",
        content: "Huygens' principle states that every point on a wavefront acts as a source of secondary wavelets. The new wavefront is the forward envelope of these wavelets. It can explain reflection and refraction.",
        keyPoints: ["Every point on a wavefront produces secondary wavelets.", "The envelope forms the new wavefront.", "Wavefronts may be plane, spherical or cylindrical."]
      },
      {
        id: "interference",
        title: "Interference and Young's Experiment",
        content: "Interference occurs when coherent waves superpose. Constructive interference occurs when path difference is nλ, while destructive interference occurs when path difference is (n + ½)λ. In Young's double-slit experiment, fringe width is β = λD/d.",
        keyPoints: ["Constructive: path difference nλ.", "Destructive: path difference (n + ½)λ.", "Fringe width: β = λD/d.", "Coherent sources have a constant phase difference."]
      },
      {
        id: "diffraction",
        title: "Diffraction and Polarisation",
        content: "Diffraction is the bending or spreading of waves around obstacles or through narrow openings. It becomes significant when the opening or obstacle size is comparable to wavelength. Polarisation demonstrates the transverse nature of light.",
        keyPoints: ["Diffraction is a wave phenomenon.", "Single-slit diffraction produces a broad central maximum.", "Polarisation restricts vibrations to a particular direction.", "Only transverse waves can be polarised."]
      }
    ],
    questions: [
      { id: "p19", question: "What are coherent sources?", answer: "Coherent sources are sources that emit waves of the same frequency and maintain a constant phase difference.", marks: 2, type: "Short Answer" },
      { id: "p20", question: "Write the expression for fringe width in Young's double-slit experiment.", answer: "β = λD/d, where λ is wavelength, D is distance to the screen and d is separation between the slits.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "dual-nature-of-radiation-and-matter",
    title: "Dual Nature of Radiation and Matter",
    introduction: "Explore the particle and wave nature of light and matter, photoelectric effect and de Broglie wavelength.",
    notes: [
      {
        id: "photoelectric-effect",
        title: "Photoelectric Effect",
        content: "The photoelectric effect is the emission of electrons from a material surface when suitable light falls on it. Einstein's photoelectric equation is hν = φ + Kmax, where φ is work function. The maximum kinetic energy depends on frequency, while intensity affects photoelectric current under suitable conditions.",
        keyPoints: ["Photon energy: E = hν.", "Work function: φ = hν₀.", "Kmax = hν − φ.", "Threshold frequency is the minimum frequency required."]
      },
      {
        id: "matter-waves",
        title: "de Broglie Waves",
        content: "de Broglie proposed that moving particles have wave nature. The associated wavelength is λ = h/p = h/mv for a non-relativistic particle. This wave nature is important at microscopic scales.",
        keyPoints: ["λ = h/p.", "For non-relativistic motion: λ = h/mv.", "Matter waves are associated with moving particles.", "Electron diffraction supports wave nature of matter."]
      }
    ],
    questions: [
      { id: "p21", question: "State Einstein's photoelectric equation.", answer: "hν = φ + Kmax, where hν is photon energy, φ is the work function and Kmax is the maximum kinetic energy of the emitted electron.", marks: 2, type: "Short Answer" },
      { id: "p22", question: "Write the de Broglie wavelength formula.", answer: "λ = h/p, where h is Planck's constant and p is the momentum of the particle.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "atoms",
    title: "Atoms",
    introduction: "Study Rutherford's atomic model, Bohr's theory, hydrogen spectrum and energy levels.",
    notes: [
      {
        id: "bohr-model",
        title: "Bohr's Model of Hydrogen",
        content: "Bohr proposed that electrons occupy certain permitted stationary orbits. The angular momentum is quantised: mvr = nh/2π. For hydrogen-like atoms, the energy of the nth level is En = −13.6Z²/n² eV.",
        keyPoints: ["Angular momentum: mvr = nh/2π.", "Energy levels are quantised.", "For hydrogen, Eₙ = −13.6/n² eV.", "The ground state corresponds to n = 1."]
      },
      {
        id: "hydrogen-spectrum",
        title: "Hydrogen Spectrum",
        content: "An electron emits or absorbs a photon when it transitions between energy levels. The photon energy is hν = |Ef − Ei|. Spectral series are named Lyman, Balmer, Paschen, Brackett and Pfund for transitions ending at different lower levels.",
        keyPoints: ["Lyman series ends at n = 1.", "Balmer series ends at n = 2.", "Paschen series ends at n = 3.", "Emission occurs during transition to a lower energy level."]
      }
    ],
    questions: [
      { id: "p23", question: "Write the expression for the energy of the nth orbit of a hydrogen atom.", answer: "En = −13.6/n² eV for hydrogen, where n is the principal quantum number.", marks: 2, type: "Short Answer" },
      { id: "p24", question: "What happens when an electron moves from a higher to a lower energy level?", answer: "The electron emits a photon whose energy equals the difference between the two energy levels.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "nuclei",
    title: "Nuclei",
    introduction: "Understand nuclear composition, mass defect, binding energy, radioactivity, fission and fusion.",
    notes: [
      {
        id: "nuclear-properties",
        title: "Nuclear Composition and Binding Energy",
        content: "A nucleus contains protons and neutrons, collectively called nucleons. Mass defect is the difference between the sum of the individual nucleon masses and the actual nuclear mass. Binding energy is E = Δmc² and represents the energy required to separate a nucleus into its nucleons.",
        keyPoints: ["Atomic number Z = number of protons.", "Mass number A = protons + neutrons.", "Neutron number N = A − Z.", "Binding energy = Δmc².", "Binding energy per nucleon indicates nuclear stability."]
      },
      {
        id: "radioactivity",
        title: "Radioactivity and Nuclear Reactions",
        content: "Radioactive decay is spontaneous nuclear transformation. Alpha decay emits a helium nucleus, beta decay involves beta particles, and gamma decay emits high-energy photons. Nuclear fission splits a heavy nucleus, while fusion combines light nuclei.",
        keyPoints: ["Alpha particle: ⁴₂He nucleus.", "Beta decay changes nuclear composition.", "Gamma rays are electromagnetic radiation.", "Fission splits heavy nuclei.", "Fusion combines light nuclei."]
      }
    ],
    questions: [
      { id: "p25", question: "Define mass defect.", answer: "Mass defect is the difference between the sum of the masses of free constituent nucleons and the actual mass of the nucleus.", marks: 2, type: "Short Answer" },
      { id: "p26", question: "Differentiate between nuclear fission and fusion.", answer: "Fission is the splitting of a heavy nucleus into lighter nuclei. Fusion is the joining of light nuclei to form a heavier nucleus.", marks: 2, type: "Short Answer" }
    ]
  },
  {
    id: "semiconductor-electronics",
    title: "Semiconductor Electronics: Materials, Devices and Simple Circuits",
    introduction: "Learn semiconductor materials, energy bands, p-n junctions, diodes and basic electronic applications.",
    notes: [
      {
        id: "semiconductor-basics",
        title: "Semiconductor Materials",
        content: "Semiconductors have electrical conductivity between conductors and insulators. In intrinsic semiconductors, charge carriers arise from thermal excitation. Doping introduces impurities to produce extrinsic semiconductors: n-type materials have electrons as majority carriers, while p-type materials have holes as majority carriers.",
        keyPoints: ["Silicon and germanium are common semiconductors.", "Intrinsic semiconductors are pure.", "n-type: electrons are majority carriers.", "p-type: holes are majority carriers."]
      },
      {
        id: "pn-junction",
        title: "p-n Junction Diode",
        content: "A p-n junction forms when p-type and n-type semiconductor regions are joined. A depletion region and potential barrier develop near the junction. Forward bias reduces the barrier and allows substantial current, while reverse bias increases the barrier and permits only a small leakage current.",
        keyPoints: ["Forward bias reduces the barrier.", "Reverse bias increases the barrier.", "A diode conducts mainly in one direction.", "The depletion region is near the junction."]
      },
      {
        id: "diode-applications",
        title: "Diode Applications",
        content: "A semiconductor diode can be used as a rectifier to convert alternating current into pulsating direct current. LEDs emit light when forward biased. Photodiodes detect light, and solar cells convert light energy into electrical energy.",
        keyPoints: ["Rectifier converts AC into pulsating DC.", "LED emits light under forward bias.", "Photodiode detects light.", "Solar cell converts light into electrical energy."]
      }
    ],
    questions: [
      { id: "p27", question: "Differentiate between n-type and p-type semiconductors.", answer: "In n-type semiconductors, electrons are the majority charge carriers. In p-type semiconductors, holes are the majority charge carriers.", marks: 2, type: "Short Answer" },
      { id: "p28", question: "What is the function of a rectifier?", answer: "A rectifier converts alternating current into unidirectional pulsating direct current.", marks: 2, type: "Short Answer" }
    ]
  }
];

export default physicsChapters;
