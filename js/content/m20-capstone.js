COURSE.modules.push({
  id: "m20",
  num: 20,
  title: "Graduate Concentrations & Capstone System Design",
  source: "ECE-UY Design Project + ECE-GY electives & concentrations (incl. Robotics)",
  summary:
    "Mastery is integration. This capstone surveys the graduate concentration areas (so you can chart a specialization), covers the engineering design process and professional practice, and walks an end-to-end system design — an autonomous robot — that weaves together nearly every module into one working whole.",
  lessons: [
    {
      id: "m20l1",
      title: "Graduate Concentrations & Specialization",
      minutes: 14,
      concept:
        "<p>The MS in EE lets you specialize. The major <strong>concentration areas</strong> map to clusters of this course's modules:</p>" +
        "<ul>" +
        "<li><strong>Communications, Networking &amp; Signal Processing</strong> — DSP (17), Communications (15), random processes (4): wireless, 5G/6G, audio/video, radar.</li>" +
        "<li><strong>Computer Engineering &amp; VLSI</strong> — architecture (11), digital logic (8), VLSI (19): chip design, processors, accelerators, embedded.</li>" +
        "<li><strong>Energy Systems &amp; Power Electronics</strong> — power (16), electronics (9): the grid, renewables, EVs, motor drives.</li>" +
        "<li><strong>Electromagnetics &amp; Analog/RF/Biomedical Circuits</strong> — EM (12), electronics (9), RF (19): antennas, RF front-ends, sensors, medical devices.</li>" +
        "<li><strong>Systems, Control &amp; Robotics</strong> — control (14), linear systems/state-space (18), estimation (18): autonomous systems, aerospace, robotics.</li>" +
        "</ul>" +
        "<p>NYU's program even lets <strong>robotics</strong> courses (foundations, localization/navigation, reinforcement learning &amp; optimal control, networked/cooperative control, medical robotics) count toward the degree — a fast-growing, deeply interdisciplinary area combining control, estimation, signal processing, and embedded systems. Specialization doesn't discard the foundations; it builds depth on the broad base you've constructed. Knowing how the areas connect helps you choose a path and recognize that an expert is 'T-shaped': broad fundamentals plus deep specialty.</p>",
      terms: [
        { term: "concentration area", def: "A specialization cluster (comms/SP, computer eng/VLSI, power, EM/RF, systems/control/robotics)." },
        { term: "T-shaped expertise", def: "Broad fundamentals across EE plus deep mastery in one specialty." },
        { term: "robotics electives", def: "Localization, RL/optimal control, cooperative control, medical robotics — interdisciplinary." },
        { term: "interdisciplinary depth", def: "Modern specialties (e.g., robotics) combine control, estimation, SP, and embedded systems." },
      ],
      scenario: {
        title: "How one foundation branches into five careers",
        body:
          "<p>Five graduates share the same ECE foundation but specialize differently. One designs 5G modems (Communications/SP: Modules 4, 10, 15, 17). One designs AI accelerator chips (Computer Eng/VLSI: Modules 8, 11, 19). One builds EV powertrains (Energy/Power: Modules 6, 9, 16). One designs phased-array radar (EM/RF: Modules 12, 19). One builds autonomous drones (Systems/Control/Robotics: Modules 14, 18, plus RL). Each went deep in a concentration, yet all rely on the shared base of math, circuits, signals, and systems.</p>" +
          "<p>This illustrates the structure of engineering expertise: the broad fundamentals you've built are not wasted when you specialize — they're what make specialization possible and let you collaborate across fields (the drone engineer talks to the RF and chip engineers). Choosing a concentration is choosing where to go deep, and the modern, most exciting areas (like robotics) are precisely those that <em>combine</em> multiple foundations. Mastery is broad <em>and</em> deep.</p>",
      },
      takeaways: [
        "MS concentrations map to module clusters: comms/SP, computer eng/VLSI, power, EM/RF, systems/control/robotics.",
        "Robotics electives (localization, RL/optimal control, cooperative control) are interdisciplinary and growing.",
        "Specialization builds depth on the broad foundation — it doesn't replace it.",
        "Expert engineers are 'T-shaped': broad fundamentals plus deep specialty.",
      ],
      exercises: [
        {
          id: "m20l1q1",
          type: "mc",
          q: "Designing AI accelerator chips falls under which concentration?",
          choices: [
            "Communications & Signal Processing",
            "Computer Engineering & VLSI (Modules 8, 11, 19)",
            "Power Systems",
            "Electromagnetics",
          ],
          answer: 1,
          explain: "Chip/processor/accelerator design is the Computer Engineering & VLSI area.",
        },
        {
          id: "m20l1q2",
          type: "mc",
          q: "Robotics is described as interdisciplinary because it combines:",
          choices: [
            "Only mechanical engineering",
            "Control, estimation, signal processing, and embedded systems",
            "Only programming",
            "Only power electronics",
          ],
          answer: 1,
          explain: "Robotics fuses control (14), estimation/state-space (18), SP, and embedded systems — multiple foundations.",
        },
        {
          id: "m20l1q3",
          type: "mc",
          q: "'T-shaped' expertise means:",
          choices: [
            "Knowing only one narrow topic",
            "Broad fundamentals across the field plus deep mastery in one specialty",
            "Avoiding specialization",
            "Memorizing formulas",
          ],
          answer: 1,
          explain: "The horizontal bar is broad fundamentals; the vertical stem is deep specialty — the expert profile.",
        },
      ],
    },
    {
      id: "m20l2",
      title: "The Engineering Design Process & Professional Practice",
      minutes: 14,
      concept:
        "<p>The senior <strong>design project</strong> (and graduate work) is where knowledge becomes a real, working system. Engineering design is a disciplined process:</p>" +
        "<ol>" +
        "<li><strong>Requirements</strong>: define what the system must do, its constraints (cost, power, size, safety, regulations), and measurable specifications. Vague requirements doom projects.</li>" +
        "<li><strong>Architecture &amp; decomposition</strong>: break the system into subsystems with clear interfaces (the modular thinking of Module 5 and digital design).</li>" +
        "<li><strong>Design &amp; trade-offs</strong>: choose components and approaches, balancing competing goals (performance vs. cost vs. power — recall PPA, Module 19).</li>" +
        "<li><strong>Prototype, test &amp; iterate</strong>: build, measure, debug, and refine — real systems never work the first time.</li>" +
        "<li><strong>Verification &amp; validation</strong>: prove it meets requirements (verification) and solves the real need (validation).</li>" +
        "</ol>" +
        "<p>Professional practice adds the human and ethical dimensions: <strong>teamwork</strong> and communication (design reviews, documentation, presentations — the ECE professional-development courses), <strong>standards and regulations</strong> (safety, EMC, spectrum), and <strong>engineering ethics</strong> — the duty to public safety above all, honesty about limitations, and responsible innovation. A great engineer isn't just technically skilled; they scope problems well, make sound trade-offs, communicate clearly, work in teams, and act ethically. This is the bridge from coursework to professional impact.</p>",
      terms: [
        { term: "requirements", def: "Measurable specifications and constraints the system must meet; the foundation of design." },
        { term: "decomposition", def: "Breaking a system into subsystems with clear interfaces (modular design)." },
        { term: "verification vs validation", def: "Built it right (meets specs) vs. built the right thing (solves the need)." },
        { term: "engineering ethics", def: "Public safety first, honesty about limitations, and responsible innovation." },
      ],
      scenario: {
        title: "Why projects fail at the requirements stage, not the soldering iron",
        body:
          "<p>A student team dives into building a slick gadget, only to discover months in that it draws too much power for its battery, exceeds the budget, and doesn't actually meet the client's real need. The failure wasn't technical skill — it was skipping disciplined <strong>requirements</strong> and <strong>trade-off analysis</strong> at the start. A seasoned team would have defined measurable specs (battery life, cost ceiling, size), decomposed the system, and weighed trade-offs (Module 19's PPA-style thinking) before building.</p>" +
          "<p>This is why the design <em>process</em>, professional communication, and ethics are taught alongside technical content. Real engineering is constrained, collaborative, and consequential: a missed requirement wastes months, a poor trade-off cripples performance, and an ethical lapse can endanger people. The design project — and your future career — rewards those who pair technical mastery with disciplined process, clear communication, teamwork, and an unwavering commitment to public safety. That combination is what 'professional engineer' really means.</p>",
      },
      takeaways: [
        "Design is a process: requirements → architecture/decomposition → design & trade-offs → prototype/test/iterate → verify & validate.",
        "Clear, measurable requirements and sound trade-off analysis prevent most project failures.",
        "Verification (met specs) and validation (solved the real need) are both required.",
        "Professional practice adds teamwork, communication, standards, and engineering ethics — public safety first.",
      ],
      exercises: [
        {
          id: "m20l2q1",
          type: "mc",
          q: "The most common root cause of engineering project failure described here is:",
          choices: [
            "Poor soldering",
            "Skipping disciplined requirements and trade-off analysis at the start",
            "Too much testing",
            "Using version control",
          ],
          answer: 1,
          explain: "Vague requirements and unconsidered trade-offs doom projects regardless of technical skill.",
        },
        {
          id: "m20l2q2",
          type: "mc",
          q: "The difference between verification and validation is:",
          choices: [
            "They are identical",
            "Verification = built it right (meets specs); validation = built the right thing (solves the need)",
            "Verification is about ethics",
            "Validation means soldering",
          ],
          answer: 1,
          explain: "Verification checks specs are met; validation checks the system actually solves the intended problem.",
        },
        {
          id: "m20l2q3",
          type: "mc",
          q: "The foremost principle of engineering ethics is:",
          choices: [
            "Maximize profit",
            "Hold the safety and welfare of the public paramount",
            "Finish fastest",
            "Avoid documentation",
          ],
          answer: 1,
          explain: "Engineering codes of ethics place public safety and welfare above all other considerations.",
        },
        {
          id: "m20l2q4",
          type: "mc",
          q: "Decomposing a system into subsystems with clear interfaces reflects which recurring idea?",
          choices: [
            "Aliasing",
            "Modularity (as in OOP/Module 5 and digital design) — manage complexity via clean interfaces",
            "Resonance",
            "Power factor",
          ],
          answer: 1,
          explain: "Modular decomposition with clean interfaces tames complexity — a theme from software to hardware.",
        },
      ],
    },
    {
      id: "m20l3",
      title: "Capstone: Designing an Autonomous Robot",
      minutes: 16,
      concept:
        "<p>To see the whole curriculum work as one, design an <strong>autonomous line-following delivery robot</strong> — and watch nearly every module appear:</p>" +
        "<ul>" +
        "<li><strong>Power</strong>: a battery feeds DC-DC converters (Module 16) regulating voltages for motors and electronics; motors convert electrical→mechanical energy (Module 6).</li>" +
        "<li><strong>Sensing</strong>: cameras/optical sensors and an IMU feed an <strong>ADC</strong> (Module 13); signals are filtered with <strong>DSP</strong> (Module 17) and noise is modeled probabilistically (Module 4).</li>" +
        "<li><strong>Computing</strong>: a microcontroller/processor (Modules 11, 13) runs the software (Module 5), with digital logic (Module 8) underneath, on chips born of VLSI (Module 19).</li>" +
        "<li><strong>Estimation &amp; control</strong>: a <strong>Kalman filter</strong> fuses noisy sensors to estimate position (Module 18); <strong>PID/state-feedback</strong> controllers steer the motors (Modules 14, 18).</li>" +
        "<li><strong>Communication</strong>: a wireless link (Modules 12, 15, 19) reports status and receives commands.</li>" +
        "<li><strong>Math everywhere</strong>: linear algebra, calculus, differential equations, and probability (Modules 1–4) underpin all of it.</li>" +
        "</ul>" +
        "<p>No single module builds the robot; the <em>integration</em> does. That is the essence of electrical & computer engineering — and of mastery: combining deep, broad fundamentals into systems that sense, compute, communicate, and act in the real world. You've now traversed the entire arc from a derivative to an autonomous machine. Take the Final Comprehensive Review to prove your cumulative command of it.</p>",
      terms: [
        { term: "system integration", def: "Combining subsystems (power, sensing, compute, control, comms) into a working whole." },
        { term: "sensor fusion", def: "Combining multiple noisy sensors (e.g., via a Kalman filter) for a better estimate." },
        { term: "embedded control loop", def: "Sense (ADC/DSP) → estimate (Kalman) → control (PID/state-feedback) → actuate (motors)." },
        { term: "mastery", def: "Integrating broad, deep fundamentals into systems that sense, compute, communicate, and act." },
      ],
      scenario: {
        title: "The whole curriculum, rolling across the floor",
        body:
          "<p>Watch the robot follow its line: optical sensors detect the line, their analog signals are digitized (ADC, Module 13) and cleaned by digital filters (DSP, Module 17). A Kalman filter (Module 18) fuses these with motion data to estimate where the robot is, despite noise (Module 4). A control loop (PID/state-feedback, Modules 14, 18) computes motor commands, delivered as PWM (Module 13) through power electronics (Module 16) to motors (Module 6). All of this runs on a processor (Module 11) executing code (Module 5) built from logic (Module 8) on a VLSI chip (Module 19), while a wireless link (Modules 12, 15) reports home — every layer resting on the mathematics of Modules 1–4.</p>" +
          "<p>This single machine exercises essentially the entire combined BS+MS curriculum, and crucially, it only works because the pieces <em>integrate</em>. That integrative capability — seeing how power, signals, computing, control, and communication interlock, grounded in rigorous math and physics — is what defines a master electrical & computer engineer. From the derivative that defines current to the autonomous system that delivers a package, you've built the complete picture. The field's power lies in this synthesis, and so does yours.</p>",
      },
      takeaways: [
        "A real system (autonomous robot) integrates power, sensing, DSP, computing, estimation, control, and communication.",
        "The embedded loop senses (ADC/DSP) → estimates (Kalman) → controls (PID/state-feedback) → actuates (motors).",
        "No single module builds the system — integration does; everything rests on Modules 1–4 math.",
        "Mastery is combining broad, deep fundamentals into systems that sense, compute, communicate, and act.",
      ],
      exercises: [
        {
          id: "m20l3q1",
          type: "mc",
          q: "In the autonomous robot, fusing noisy sensor readings to estimate position uses which tool?",
          choices: ["A rectifier", "A Kalman filter (Module 18)", "A transformer", "A logic gate"],
          answer: 1,
          explain: "The Kalman filter optimally fuses noisy sensors into a position estimate — sensor fusion (Module 18).",
        },
        {
          id: "m20l3q2",
          type: "mc",
          q: "The robot's embedded control loop follows which sequence?",
          choices: [
            "Actuate → communicate → ignore",
            "Sense (ADC/DSP) → estimate (Kalman) → control (PID/state-feedback) → actuate (motors)",
            "Compile → link → run only",
            "Modulate → rectify → store",
          ],
          answer: 1,
          explain: "Embedded systems sense, estimate state, compute control, and actuate — the core real-time loop.",
        },
        {
          id: "m20l3q3",
          type: "mc",
          q: "The central lesson of the capstone is that a working system depends on:",
          choices: [
            "A single brilliant component",
            "Integration — combining power, signals, computing, control, and communication on a math/physics foundation",
            "Avoiding fundamentals",
            "Only the most advanced module",
          ],
          answer: 1,
          explain: "Real engineering is integrative; mastery is synthesizing broad, deep fundamentals into working systems.",
        },
        {
          id: "m20l3q4",
          type: "mc",
          q: "Regulating the various voltages for the robot's motors and electronics from one battery uses:",
          choices: ["Antennas", "Power electronics / DC-DC converters (Module 16)", "Fourier transforms", "Truth tables"],
          answer: 1,
          explain: "DC-DC converters (power electronics, Module 16) efficiently produce the needed voltage rails.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m20quiz1",
      type: "mc",
      q: "Which concentration best matches designing 5G wireless modems?",
      choices: ["Power Systems", "Communications, Networking & Signal Processing", "VLSI only", "Biomedical only"],
      answer: 1,
      explain: "5G modems draw on communications, signal processing, and random processes (Modules 4, 10, 15, 17).",
    },
    {
      id: "m20quiz2",
      type: "mc",
      q: "The foundation of a successful design project is:",
      choices: ["Buying parts first", "Clear, measurable requirements and trade-off analysis", "Skipping testing", "Avoiding teamwork"],
      answer: 1,
      explain: "Well-defined requirements and sound trade-offs prevent most project failures.",
    },
    {
      id: "m20quiz3",
      type: "mc",
      q: "Validation (vs verification) checks that you:",
      choices: ["Met the written specs", "Built the right thing (it solves the real need)", "Soldered correctly", "Used the cheapest parts"],
      answer: 1,
      explain: "Validation confirms the system addresses the actual need; verification confirms it meets specs.",
    },
    {
      id: "m20quiz4",
      type: "mc",
      q: "The paramount principle of engineering ethics is:",
      choices: ["Speed", "Public safety and welfare above all", "Profit", "Secrecy"],
      answer: 1,
      explain: "Codes of ethics hold the safety and welfare of the public paramount.",
    },
    {
      id: "m20quiz5",
      type: "mc",
      q: "The autonomous-robot capstone demonstrates that ECE mastery is fundamentally about:",
      choices: [
        "One advanced subject",
        "Integrating power, signals, computing, control, and communication on rigorous math/physics",
        "Memorizing equations",
        "Avoiding specialization",
      ],
      answer: 1,
      explain: "Real systems work through integration of broad, deep fundamentals — the essence of mastery.",
    },
    {
      id: "m20quiz6",
      type: "multi",
      q: "Which modules does the autonomous robot integrate? (Select all that apply.)",
      choices: [
        "Power electronics & motors (16, 6)",
        "DSP, estimation & control (17, 18, 14)",
        "Computing, logic & embedded (11, 8, 13)",
        "None of these",
      ],
      answer: [0, 1, 2],
      explain: "The robot weaves together power, signals/control, and computing/embedded — nearly the whole curriculum.",
    },
  ],
});
