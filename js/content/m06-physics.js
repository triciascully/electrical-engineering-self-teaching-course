COURSE.modules.push({
  id: "m6",
  num: 6,
  title: "Physics: Mechanics & Electromagnetism",
  source: "PH-UY 1013 Mechanics + PH-UY 2023 Electricity, Magnetism & Fluids (+ Lab)",
  summary:
    "Physics is the bedrock under all electrical engineering. This module covers the mechanics that build physical intuition (forces, energy, oscillation) and the electricity and magnetism that are the literal subject of EE — charge, fields, Gauss's and Faraday's laws — leading directly into circuits and electromagnetics.",
  lessons: [
    {
      id: "m6l1",
      title: "Mechanics: Forces, Energy & Oscillation",
      minutes: 14,
      concept:
        "<p>Mechanics develops the physical reasoning every engineer needs. Newton's second law \\( \\mathbf{F} = m\\mathbf{a} \\) relates force to acceleration; <strong>work</strong> \\( W=\\int \\mathbf{F}\\cdot d\\mathbf{x} \\) and <strong>energy</strong> connect force to motion, with conservation of energy a recurring tool.</p>" +
        "<p>The most directly relevant topic for EE is the <strong>harmonic oscillator</strong>: a mass on a spring obeys \\( m\\ddot{x} + b\\dot{x} + kx = 0 \\), giving the same second-order dynamics — natural frequency \\( \\omega_n=\\sqrt{k/m} \\), damping, resonance — as an RLC circuit (Module 2). This mechanical–electrical analogy is exact: mass ↔ inductance, spring ↔ inverse capacitance, friction ↔ resistance.</p>" +
        "<p>Mechanics also grounds <strong>units and dimensional analysis</strong> (the SI system, checking that equations are dimensionally consistent), a habit that catches errors throughout engineering. And the lab component builds the experimental skills — measurement, uncertainty, instrumentation — that carry into every later course. Mechanics isn't a detour; it's where physical intuition and the universal language of oscillation and energy begin.</p>",
      terms: [
        { term: "F = ma", def: "Newton's second law relating net force to acceleration." },
        { term: "work / energy", def: "W = ∫F·dx; energy conservation is a recurring problem-solving tool." },
        { term: "harmonic oscillator", def: "mẍ+bẋ+kx=0; same second-order dynamics as an RLC circuit." },
        { term: "dimensional analysis", def: "Checking unit consistency to catch errors." },
      ],
      scenario: {
        title: "The spring and the RLC circuit are the same equation",
        body:
          "<p>A mechanical engineer studies a damped mass-spring system, \\( m\\ddot{x}+b\\dot{x}+kx=0 \\); an electrical engineer studies a series RLC circuit, \\( L\\ddot{q}+R\\dot{q}+\\frac{1}{C}q=0 \\). These are the <em>identical</em> differential equation with relabeled symbols: mass↔inductance \\(L\\), damping↔resistance \\(R\\), spring constant↔\\(1/C\\). Both have a natural frequency, both can ring or settle, both resonate.</p>" +
          "<p>This electromechanical analogy means the physical intuition you build pushing a swing (timing pushes at resonance makes it grow) transfers exactly to why an RLC circuit responds hugely at its resonant frequency — the principle behind radio tuning (Module 7). Recognizing that mechanics and circuits share one mathematics (Module 2) is a profound unifier, and it's why a physics foundation makes the rest of EE click.</p>",
      },
      takeaways: [
        "Mechanics builds force/energy intuition and the conservation laws used throughout engineering.",
        "The damped harmonic oscillator shares its exact second-order dynamics with the RLC circuit.",
        "Electromechanical analogy: mass↔L, friction↔R, spring↔1/C — same equation, same resonance.",
        "Dimensional analysis and lab measurement skills carry into every later course.",
      ],
      exercises: [
        {
          id: "m6l1q1",
          type: "mc",
          q: "The damped mass-spring equation \\( m\\ddot{x}+b\\dot{x}+kx=0 \\) is mathematically analogous to which electrical system?",
          choices: ["A single resistor", "A series RLC circuit", "A logic gate", "A DC battery"],
          answer: 1,
          explain: "It maps exactly onto the RLC equation Lq̈+Rq̇+q/C=0 — same second-order dynamics and resonance.",
        },
        {
          id: "m6l1q2",
          type: "mc",
          q: "In the electromechanical analogy, mechanical damping (friction) corresponds to:",
          choices: ["Inductance", "Resistance", "Capacitance", "Voltage"],
          answer: 1,
          explain: "Friction/damping dissipates energy, analogous to electrical resistance.",
        },
        {
          id: "m6l1q3",
          type: "mc",
          q: "Why is dimensional analysis a valuable engineering habit?",
          choices: [
            "It speeds up computers",
            "Checking unit consistency catches errors in derived equations",
            "It increases voltage",
            "It is required by Newton's law",
          ],
          answer: 1,
          explain: "If units don't match, the equation is wrong — a quick, powerful error check.",
        },
      ],
    },
    {
      id: "m6l2",
      title: "Electrostatics: Charge, Fields & Gauss's Law",
      minutes: 16,
      concept:
        "<p>Electricity begins with <strong>charge</strong>. <strong>Coulomb's law</strong> gives the force between charges \\( F=\\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2} \\). Rather than track forces directly, we use the <strong>electric field</strong> \\( \\mathbf{E} \\) — force per unit charge — which fills space around charges. Field lines point from positive to negative; field strength sets the force a test charge feels.</p>" +
        "<p><strong>Electric potential</strong> (voltage) \\(V\\) is potential energy per charge; the field is its negative gradient, \\( \\mathbf{E}=-\\nabla V \\) (Module 1's gradient). Voltage differences are what drive current in circuits — the bridge from physics to Module 7.</p>" +
        "<p><strong>Gauss's law</strong>, \\( \\oint \\mathbf{E}\\cdot d\\mathbf{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0} \\) (equivalently \\( \\nabla\\cdot\\mathbf{E}=\\rho/\\varepsilon_0 \\)), relates flux through a closed surface to enclosed charge — the divergence concept from Module 1, made physical. It elegantly computes fields of symmetric charge distributions and explains <strong>capacitance</strong>: two conductors storing charge, \\( Q=CV \\), the basis of the capacitor you'll use constantly. Electrostatics is the physical foundation of voltage, capacitance, and the fields that everything electrical rests on.</p>",
      terms: [
        { term: "electric field E", def: "Force per unit charge filling space around charges; E = −∇V." },
        { term: "potential / voltage V", def: "Potential energy per charge; differences drive current." },
        { term: "Gauss's law", def: "Flux through a closed surface = enclosed charge / ε₀ (∇·E = ρ/ε₀)." },
        { term: "capacitance Q=CV", def: "Charge stored per volt between conductors — the capacitor." },
      ],
      scenario: {
        title: "Why a capacitor stores energy in a field",
        body:
          "<p>A capacitor is just two conductors separated by an insulator. Apply a voltage and charge accumulates, \\( Q=CV \\), creating an electric field in the gap that stores energy \\( \\tfrac{1}{2}CV^2 \\). Gauss's law relates the field to the stored charge, and the geometry sets the capacitance. This isn't abstract: it's why capacitors smooth power supplies, set timing in RC circuits (Module 2), tune radios, and store energy in countless designs.</p>" +
          "<p>Understanding that voltage is potential energy per charge and that capacitance is charge-per-volt makes the circuit element <code>C</code> physically meaningful rather than a mystery symbol. Electrostatics turns the components you'll wire up in Module 7 into objects with clear physical behavior — fields, energy, and charge — which is exactly the intuition that separates rote circuit-solving from real understanding.</p>",
      },
      takeaways: [
        "Charges exert forces (Coulomb); the electric field E is force per unit charge.",
        "Voltage is potential energy per charge, and E = −∇V; voltage differences drive current.",
        "Gauss's law links field flux to enclosed charge (the divergence idea made physical).",
        "Capacitance (Q = CV) and stored field energy underlie the capacitor used throughout circuits.",
      ],
      exercises: [
        {
          id: "m6l2q1",
          type: "mc",
          q: "The electric field is related to electric potential by:",
          choices: ["\\( \\mathbf{E}=\\nabla V \\)", "\\( \\mathbf{E}=-\\nabla V \\)", "\\( \\mathbf{E}=V^2 \\)", "\\( \\mathbf{E}=\\int V\\,dt \\)"],
          answer: 1,
          explain: "The field is the negative gradient of potential, E = −∇V — using Module 1's gradient.",
        },
        {
          id: "m6l2q2",
          type: "mc",
          q: "Gauss's law relates the electric flux through a closed surface to:",
          choices: ["The surface area", "The total enclosed charge", "The current", "The voltage only"],
          answer: 1,
          explain: "∮E·dA = Q_enc/ε₀ — flux equals enclosed charge divided by permittivity.",
        },
        {
          id: "m6l2q3",
          type: "mc",
          q: "Capacitance is defined by the relationship:",
          choices: ["\\( V=IR \\)", "\\( Q=CV \\)", "\\( P=VI \\)", "\\( F=ma \\)"],
          answer: 1,
          explain: "Q = CV: capacitance is the charge stored per unit voltage between conductors.",
        },
      ],
    },
    {
      id: "m6l3",
      title: "Magnetism & Electromagnetic Induction",
      minutes: 16,
      concept:
        "<p>Moving charges (currents) create <strong>magnetic fields</strong> \\( \\mathbf{B} \\). The <strong>Lorentz force</strong> \\( \\mathbf{F}=q\\mathbf{v}\\times\\mathbf{B} \\) makes charges curve in fields — the basis of motors. <strong>Ampère's law</strong> relates circulating magnetic field to the current producing it (the curl idea, Module 1).</p>" +
        "<p>The crown jewel is <strong>Faraday's law of induction</strong>: a <em>changing</em> magnetic flux induces a voltage, \\( \\varepsilon = -\\frac{d\\Phi_B}{dt} \\). This single law underlies generators (move a magnet, get electricity), transformers (changing current in one coil induces voltage in another), and <strong>inductors</strong> (\\( v_L=L\\,di/dt \\), Module 1).</p>" +
        "<p>Together, electricity and magnetism are unified by <strong>Maxwell's equations</strong> — Gauss's law (electric and magnetic), Faraday's law, and Ampère's law (with Maxwell's correction). These four equations predict <strong>electromagnetic waves</strong> traveling at the speed of light, the foundation of all of optics, antennas, and wireless (Modules 12, 15, 19). This module gives you the physical meaning behind the math of electromagnetics that the rest of the curriculum builds on.</p>",
      terms: [
        { term: "magnetic field B / Lorentz force", def: "Currents create B; F = qv×B deflects charges (basis of motors)." },
        { term: "Faraday's law", def: "Changing magnetic flux induces a voltage: ε = −dΦ/dt." },
        { term: "inductor", def: "Stores energy in a magnetic field; v = L·di/dt (from Faraday's law)." },
        { term: "Maxwell's equations", def: "Four equations unifying E&M; predict electromagnetic waves at light speed." },
      ],
      scenario: {
        title: "From a spinning magnet to the entire power grid",
        body:
          "<p>Nearly all the world's electricity comes from Faraday's law: spin a magnet near a coil (driven by steam, water, or wind) and the changing magnetic flux induces a voltage — a <strong>generator</strong>. Transformers then use the same law to step voltage up for efficient long-distance transmission and back down for your home (Module 16). Inductors and motors are Faraday's and Lorentz's laws at work.</p>" +
          "<p>And the deepest payoff: Maxwell unified these laws and discovered they predict self-propagating <strong>electromagnetic waves</strong> moving at the speed of light — radio, Wi-Fi, light itself. So the physics in this lesson is the literal origin of power systems, every motor and transformer, and all wireless communication. The abstract \\( \\varepsilon=-d\\Phi/dt \\) is, quite directly, why modern electrified civilization works.</p>",
      },
      takeaways: [
        "Currents create magnetic fields; the Lorentz force F = qv×B drives motors.",
        "Faraday's law: a changing magnetic flux induces a voltage (ε = −dΦ/dt) — generators, transformers, inductors.",
        "Maxwell's four equations unify electricity and magnetism.",
        "They predict electromagnetic waves at light speed — the basis of all wireless and optics.",
      ],
      exercises: [
        {
          id: "m6l3q1",
          type: "mc",
          q: "Faraday's law of induction states that an induced voltage arises from:",
          choices: [
            "A constant magnetic field",
            "A changing magnetic flux (ε = −dΦ/dt)",
            "A static charge",
            "A resistor",
          ],
          answer: 1,
          explain: "Only a time-varying flux induces a voltage — the basis of generators and transformers.",
        },
        {
          id: "m6l3q2",
          type: "mc",
          q: "An electrical generator fundamentally works by:",
          choices: [
            "Storing charge in a capacitor",
            "Using a changing magnetic flux to induce a voltage (Faraday's law)",
            "Heating a resistor",
            "Switching logic gates",
          ],
          answer: 1,
          explain: "Moving a magnet relative to a coil changes flux and induces voltage — Faraday's law.",
        },
        {
          id: "m6l3q3",
          type: "mc",
          q: "Maxwell's equations are historically momentous because they predict:",
          choices: [
            "Faster computers",
            "Self-propagating electromagnetic waves traveling at the speed of light",
            "The two's-complement system",
            "Quantum tunneling",
          ],
          answer: 1,
          explain: "Maxwell showed E&M support EM waves at light speed — the foundation of all wireless and optics.",
        },
        {
          id: "m6l3q4",
          type: "mc",
          q: "The inductor relationship \\( v_L=L\\,di/dt \\) is a direct consequence of:",
          choices: ["Ohm's law", "Faraday's law of induction", "Gauss's law", "Newton's law"],
          answer: 1,
          explain: "A changing current changes flux, inducing a voltage — Faraday's law gives v = L·di/dt.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m6quiz1",
      type: "mc",
      q: "The damped harmonic oscillator is the mechanical analog of which circuit?",
      choices: ["A logic gate", "The series RLC circuit", "A diode", "A battery"],
      answer: 1,
      explain: "mẍ+bẋ+kx=0 maps exactly onto the RLC equation — same second-order dynamics.",
    },
    {
      id: "m6quiz2",
      type: "mc",
      q: "The electric field equals the negative gradient of:",
      choices: ["Current", "Potential (voltage)", "Resistance", "Magnetic flux"],
      answer: 1,
      explain: "E = −∇V; voltage differences create fields that drive current.",
    },
    {
      id: "m6quiz3",
      type: "mc",
      q: "Gauss's law relates electric flux through a closed surface to the:",
      choices: ["Enclosed charge", "Surface area", "Magnetic field", "Time"],
      answer: 0,
      explain: "∮E·dA = Q_enc/ε₀ — flux is set by enclosed charge.",
    },
    {
      id: "m6quiz4",
      type: "mc",
      q: "Capacitance is defined by:",
      choices: ["V = IR", "Q = CV", "ε = −dΦ/dt", "F = qv×B"],
      answer: 1,
      explain: "Q = CV — charge stored per volt.",
    },
    {
      id: "m6quiz5",
      type: "mc",
      q: "Generators and transformers both rely on:",
      choices: ["Ohm's law", "Faraday's law of induction", "Coulomb's law", "Two's complement"],
      answer: 1,
      explain: "Both exploit a changing magnetic flux inducing voltage (Faraday's law).",
    },
    {
      id: "m6quiz6",
      type: "mc",
      q: "Maxwell's equations unify electricity and magnetism and predict:",
      choices: ["Logic minimization", "Electromagnetic waves at the speed of light", "Sorting algorithms", "RMS values"],
      answer: 1,
      explain: "They predict self-propagating EM waves — the basis of wireless and optics.",
    },
  ],
});
