/* Cumulative checkpoints. Each draws a weighted sample from all questions in
   modules up to `after` (prioritizing previously-missed items), plus the
   explicit synthesis questions defined here. */
COURSE.checkpoints.push({
  id: "c1",
  title: "Checkpoint 1 — Math & Computing Foundations",
  desc: "Cumulative review of Modules 1–5: calculus, linear algebra & ODEs, discrete math, probability/random processes, and programming.",
  after: "m5",
  count: 12,
  questions: [
    {
      id: "c1syn1",
      type: "mc",
      q: "Synthesis: Current is \\( i=dq/dt \\), energy is \\( W=\\int vi\\,dt \\), and circuit nodal analysis gives \\( G\\mathbf{v}=\\mathbf{i} \\). These show EE relies on:",
      choices: [
        "Only programming",
        "Calculus (derivatives/integrals) and linear algebra working together",
        "Only probability",
        "Discrete math alone",
      ],
      answer: 1,
      explain: "Derivatives/integrals (Module 1) and linear systems (Module 2) are the bedrock of circuit and signal analysis.",
    },
    {
      id: "c1syn2",
      type: "mc",
      q: "Synthesis: Eigenvalues of a system matrix determine stability, and the characteristic equation of an RLC circuit gives its damping. Both reflect:",
      choices: [
        "The same eigenvalue/characteristic-root idea governing system dynamics",
        "Two's complement",
        "Cache locality",
        "Power factor",
      ],
      answer: 0,
      explain: "Characteristic roots = eigenvalues = poles; this single idea (Modules 2) recurs across circuits and control.",
    },
  ],
});

COURSE.checkpoints.push({
  id: "c2",
  title: "Checkpoint 2 — Physics, Circuits & Digital",
  desc: "Cumulative review of Modules 1–8, emphasizing physics, electric circuits, and digital logic/state machines.",
  after: "m8",
  count: 14,
  questions: [
    {
      id: "c2syn1",
      type: "mc",
      q: "Synthesis: A capacitor's \\( i=C\\,dv/dt \\), an RC time constant \\( \\tau=RC \\), and AC impedance \\( Z_C=1/(j\\omega C) \\) all describe the same component using:",
      choices: [
        "Calculus and complex/phasor analysis (Modules 1, 7)",
        "Boolean algebra",
        "Graph theory",
        "Probability",
      ],
      answer: 0,
      explain: "Time-domain calculus and frequency-domain phasors are two views of the same capacitor behavior.",
    },
    {
      id: "c2syn2",
      type: "mc",
      q: "Synthesis: Boolean algebra (Module 3) becomes logic gates (Module 8), which combine into adders and an FSM control unit. This shows:",
      choices: [
        "Math abstractions becoming physical digital hardware",
        "That logic is unrelated to circuits",
        "Analog dominates digital",
        "Power factor matters most",
      ],
      answer: 0,
      explain: "Discrete-math logic → gates → arithmetic/FSMs: abstraction realized as hardware (Modules 3, 8).",
    },
    {
      id: "c2syn3",
      type: "mc",
      q: "Synthesis: A microcontroller's maximum clock speed and an op-amp's bandwidth both ultimately involve:",
      choices: [
        "Timing/delay limits (critical path; RC and gain-bandwidth) rooted in circuit physics",
        "Random processes",
        "Two's complement",
        "Shannon capacity",
      ],
      answer: 0,
      explain: "Both are bounded by delays/bandwidth arising from circuit physics (RC charging, gate delay).",
    },
  ],
});

COURSE.checkpoints.push({
  id: "c3",
  title: "Checkpoint 3 — Core Electrical & Computer Engineering",
  desc: "Cumulative review of Modules 1–13, emphasizing electronics, signals & systems, computer architecture, electromagnetics, and embedded systems.",
  after: "m13",
  count: 16,
  questions: [
    {
      id: "c3syn1",
      type: "mc",
      q: "Synthesis: Convolution \\( y=x*h \\), the Fourier transform, and the Laplace transform's poles all come from which course, and underpin filters and stability?",
      choices: ["Power systems", "Signals & Systems (Module 10)", "Discrete math", "Probability"],
      answer: 1,
      explain: "Module 10's LTI/convolution/Fourier/Laplace framework is the core tying signals, filtering, and stability together.",
    },
    {
      id: "c3syn2",
      type: "mc",
      q: "Synthesis: A transistor (Module 9) acts as a switch in logic gates (Module 8) and as an amplifier in analog circuits. This dual role makes it:",
      choices: [
        "Useless",
        "The single device underlying both the digital and analog worlds",
        "Only relevant to power",
        "An antenna",
      ],
      answer: 1,
      explain: "Switching builds digital systems; amplifying builds analog — one device, both domains.",
    },
    {
      id: "c3syn3",
      type: "mc",
      q: "Synthesis: An embedded system reading a sensor uses a voltage divider (7), ADC sampling with Nyquist (13/17), bus protocols as FSMs (8), and register-level code (5/11). This demonstrates:",
      choices: [
        "That modules are isolated",
        "Embedded design integrates circuits, logic, architecture, and programming into a real device",
        "Only software matters",
        "Only electromagnetics",
      ],
      answer: 1,
      explain: "Embedded systems weave together nearly the whole core into working hardware.",
    },
  ],
});

COURSE.checkpoints.push({
  id: "c4",
  title: "Checkpoint 4 — Specialization Breadth",
  desc: "Cumulative review of Modules 1–16, adding feedback control, communication systems, and power systems.",
  after: "m16",
  count: 16,
  questions: [
    {
      id: "c4syn1",
      type: "mc",
      q: "Synthesis: Op-amp negative feedback (9), PID/feedback control (14), and a PLL locking a frequency (19) all rely on:",
      choices: [
        "The same negative-feedback principle stabilizing and shaping behavior",
        "Two's complement",
        "Aliasing",
        "Power factor",
      ],
      answer: 0,
      explain: "Negative feedback is a unifying idea across electronics, control, and RF.",
    },
    {
      id: "c4syn2",
      type: "mc",
      q: "Synthesis: A communication link's performance involves Fourier spectra (10), Gaussian noise (4), antennas/propagation (12), and Shannon capacity (15). This shows comms is:",
      choices: [
        "Purely digital logic",
        "A synthesis of signals, probability, and electromagnetics",
        "Unrelated to math",
        "Only about power",
      ],
      answer: 1,
      explain: "Communication systems integrate frequency-domain signals, noise modeling, and wave propagation.",
    },
    {
      id: "c4syn3",
      type: "mc",
      q: "Synthesis: Transformers (16) and inductors (7) and generators (6) all operate by:",
      choices: ["Ohm's law", "Faraday's law of electromagnetic induction", "Boolean algebra", "Shannon capacity"],
      answer: 1,
      explain: "Changing magnetic flux inducing voltage (Faraday's law, Module 6) underlies all three.",
    },
  ],
});

COURSE.checkpoints.push({
  id: "cf",
  title: "Final Comprehensive Review",
  desc: "The full exam: a weighted cumulative sample across all 20 modules, prioritizing anything you've missed. Pass this confidently and you've demonstrated end-to-end command of the combined BS ECE + MS EE curriculum.",
  after: "m20",
  count: 28,
  questions: [
    {
      id: "cfsyn1",
      type: "mc",
      q: "Capstone synthesis: An autonomous robot integrates power electronics, DSP, a Kalman filter, control loops, computing, and wireless. The core lesson is that ECE mastery is about:",
      choices: [
        "One advanced subject",
        "Integration — combining broad, deep fundamentals into systems that sense, compute, communicate, and act",
        "Memorizing formulas",
        "Avoiding fundamentals",
      ],
      answer: 1,
      explain: "Real systems work through integration; mastery is synthesizing the whole curriculum (Module 20).",
    },
    {
      id: "cfsyn2",
      type: "mc",
      q: "Capstone synthesis: Which chain correctly orders foundational dependence in EE?",
      choices: [
        "Robots → calculus → physics",
        "Math (calculus/linear algebra/probability) → physics → circuits/electronics → signals & systems → specialized systems",
        "Communications → discrete math → motors",
        "VLSI → ODEs → Fourier",
      ],
      answer: 1,
      explain: "Math (1–4) → physics (6) → circuits/electronics (7,9) → signals (10) underpin all specialized modules.",
    },
    {
      id: "cfsyn3",
      type: "mc",
      q: "Capstone synthesis: The concepts of poles/eigenvalues appear in RLC circuits (2), transfer-function stability (10), control (14), and state-space (18). This recurring idea governs:",
      choices: [
        "Power factor",
        "A system's stability and natural dynamic behavior",
        "Cache hit rate",
        "Bit error rate",
      ],
      answer: 1,
      explain: "Characteristic roots = eigenvalues = poles determine stability and dynamics throughout EE.",
    },
    {
      id: "cfsyn4",
      type: "multi",
      q: "Capstone synthesis: Which unifying principles recur across the whole curriculum? (Select all that apply.)",
      choices: [
        "Frequency-domain thinking (Fourier/impedance/filters)",
        "Negative feedback (op-amps, control, PLLs)",
        "Pole/eigenvalue stability analysis",
        "That every problem needs the most complex tool",
      ],
      answer: [0, 1, 2],
      explain: "Frequency-domain analysis, feedback, and pole/eigenvalue stability recur everywhere; complexity-for-its-own-sake does not.",
    },
  ],
});
