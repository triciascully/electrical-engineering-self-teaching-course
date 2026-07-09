COURSE.modules.push({
  id: "m19",
  num: 19,
  title: "Analog/RF IC Design & VLSI (Graduate)",
  source: "ECE-GY 6403 — Fundamentals of Analog IC Design + VLSI/RF concentration",
  summary:
    "This graduate module covers how chips are actually designed: digital VLSI (turning logic into billions of transistors), analog integrated circuits (the precision building blocks), and RF/microwave design (the high-frequency front-ends of wireless). It builds on transistors (Module 9), digital logic (Module 8), and electromagnetics (Module 12).",
  lessons: [
    {
      id: "m19l1",
      title: "Digital VLSI & CMOS Design",
      minutes: 16,
      concept:
        "<p><strong>VLSI</strong> (Very-Large-Scale Integration) is the design of chips with billions of transistors. Modern digital ICs use <strong>CMOS</strong>: each logic gate (Module 8) is built from complementary pairs of NMOS and PMOS transistors (Module 9), arranged so that in steady state almost no current flows — giving very low static power.</p>" +
        "<p>Key design concerns at scale:</p>" +
        "<ul>" +
        "<li><strong>Power</strong>: dynamic power \\( P \\approx \\alpha C V^2 f \\) (switching) plus growing leakage. This is why lowering supply voltage \\(V\\) and clock-gating save energy, and why power — not speed — now limits chips ('the power wall').</li>" +
        "<li><strong>Delay &amp; the critical path</strong> (Module 8) set the clock; designers balance speed, power, and area (the <strong>PPA</strong> trade-off).</li>" +
        "<li><strong>Scaling (Moore's law)</strong>: shrinking transistors packed more, faster, cheaper logic for decades — now slowing as physical limits (leakage, heat, atoms) bite.</li>" +
        "<li>Design flows use <strong>hardware description languages</strong> (Verilog/VHDL) synthesized to gates, then placed and routed automatically.</li>" +
        "</ul>" +
        "<p>VLSI is where digital logic becomes physical silicon at massive scale — the discipline behind every processor, memory, and ASIC, and a core 'Computer Engineering & VLSI' concentration.</p>",
      terms: [
        { term: "VLSI / CMOS", def: "Billion-transistor chip design using complementary NMOS/PMOS for low static power." },
        { term: "dynamic power", def: "P ≈ αCV²f from switching; lowering V and f saves energy (the 'power wall')." },
        { term: "PPA", def: "Power, Performance, Area — the central trade-off in chip design." },
        { term: "HDL (Verilog/VHDL)", def: "Languages describing hardware, synthesized to gates and laid out automatically." },
      ],
      scenario: {
        title: "Why chips stopped getting faster but kept getting better",
        body:
          "<p>Until the mid-2000s, processors got faster mainly by raising clock speed. Then they hit the <strong>power wall</strong>: dynamic power \\( P\\approx\\alpha CV^2 f \\) and rising leakage meant cranking up frequency produced unmanageable heat. The industry pivoted — instead of faster single cores, they added <em>more</em> cores (Module 11 parallelism), lowered voltage, and gated unused blocks. Performance kept improving, but through architecture and efficiency, not raw clock speed.</p>" +
          "<p>This shift is pure VLSI physics: the \\(V^2\\) dependence makes voltage reduction hugely effective, while transistor scaling (Moore's law) faces atomic limits. Chip designers now obsess over the <strong>PPA</strong> trade-off, designing in Verilog and optimizing power per operation. Understanding CMOS power and scaling explains the entire trajectory of modern computing — from the megahertz race to today's many-core, power-conscious, specialized accelerators (like the GPUs and AI chips of the stats track).</p>",
      },
      takeaways: [
        "VLSI designs billion-transistor chips; CMOS gates (complementary NMOS/PMOS) give low static power.",
        "Dynamic power P ≈ αCV²f makes voltage reduction key; power (the 'power wall'), not speed, now dominates.",
        "Designers balance Power, Performance, Area (PPA); Moore's-law scaling is slowing at physical limits.",
        "Chips are designed in HDLs (Verilog/VHDL), synthesized to gates, then placed and routed.",
      ],
      exercises: [
        {
          id: "m19l1q1",
          type: "mc",
          q: "CMOS logic achieves low static power because:",
          choices: [
            "It uses huge currents",
            "Complementary NMOS/PMOS pairs conduct almost no current in steady state",
            "It has no transistors",
            "It runs on AC",
          ],
          answer: 1,
          explain: "In a static CMOS gate, one of the complementary networks is always off, so negligible static current flows.",
        },
        {
          id: "m19l1q2",
          type: "mc",
          q: "Dynamic power in a chip scales as \\( P \\approx \\alpha C V^2 f \\). This is why:",
          choices: [
            "Raising voltage saves power",
            "Lowering the supply voltage V is especially effective (quadratic) at reducing power",
            "Frequency doesn't matter",
            "Power is constant",
          ],
          answer: 1,
          explain: "The V² dependence means voltage scaling has an outsized effect on power — central to energy efficiency.",
        },
        {
          id: "m19l1q3",
          type: "mc",
          q: "The 'power wall' refers to the fact that:",
          choices: [
            "Chips can't get smaller",
            "Power/heat (not raw speed) became the dominant limit, driving multicore and efficiency instead of higher clocks",
            "Transistors are free",
            "Voltage must increase",
          ],
          answer: 1,
          explain: "Heat from rising power capped clock scaling, pushing the industry toward parallelism and low-power design.",
        },
        {
          id: "m19l1q4",
          type: "mc",
          q: "Modern chips are described for synthesis using:",
          choices: ["Spreadsheets", "Hardware description languages (Verilog/VHDL)", "Only schematics drawn by hand", "Assembly language"],
          answer: 1,
          explain: "HDLs like Verilog/VHDL describe hardware, which tools synthesize to gates and place/route automatically.",
        },
      ],
    },
    {
      id: "m19l2",
      title: "Analog Integrated Circuit Design",
      minutes: 16,
      concept:
        "<p>The world is analog, so even the most digital chip needs analog interfaces. <strong>Analog IC design</strong> builds precision circuits from transistors (Module 9) on silicon — and it's famously difficult because performance depends on subtle device physics, matching, and noise.</p>" +
        "<p>Core building blocks:</p>" +
        "<ul>" +
        "<li><strong>Current mirrors</strong>: copy a reference current accurately — the bias backbone of analog circuits.</li>" +
        "<li><strong>Differential pairs</strong>: amplify the difference of two inputs while rejecting common-mode noise — the input stage of every op-amp (Module 9).</li>" +
        "<li><strong>Multi-stage op-amps</strong>: built from these, with attention to gain, bandwidth, and <strong>stability</strong> (compensation to keep feedback loops stable — Module 14).</li>" +
        "<li><strong>Data converters</strong> (ADC/DAC, Module 13) at the transistor level, where resolution and speed trade off.</li>" +
        "</ul>" +
        "<p>Key challenges: <strong>noise</strong> (thermal/flicker, Module 4) sets the smallest detectable signal; <strong>matching</strong> (identical-by-design transistors differ slightly) limits precision; and <strong>process/voltage/temperature (PVT) variation</strong> must be tolerated. Analog design is a craft blending device physics, feedback theory, and noise analysis — the 'Analog/RF/Biomedical circuits' concentration, and the part of chip design that resists full automation.</p>",
      terms: [
        { term: "current mirror", def: "Copies a reference current accurately; the biasing backbone of analog ICs." },
        { term: "differential pair", def: "Amplifies input difference, rejects common-mode noise; the op-amp input stage." },
        { term: "matching", def: "Identical-by-design devices differ slightly, limiting analog precision." },
        { term: "noise / PVT", def: "Thermal/flicker noise sets the signal floor; process/voltage/temperature variation must be tolerated." },
      ],
      scenario: {
        title: "Why analog designers are rare and valued",
        body:
          "<p>A digital designer can lean on automated tools to synthesize and place millions of gates. An <strong>analog IC designer</strong> building, say, a high-resolution ADC must hand-craft circuits where a few microvolts of <strong>noise</strong>, a 0.1% transistor <strong>mismatch</strong>, or a temperature shift can ruin performance. They reason simultaneously about device physics, feedback <strong>stability</strong> (Module 14), and noise (Module 4), often laying out devices carefully to match. This resists automation, which is why skilled analog designers are scarce and highly valued.</p>" +
          "<p>Yet analog is indispensable: every sensor interface, data converter, power management, RF front-end, and bandgap reference is analog. The op-amp you analyzed ideally in Module 9 is, inside the chip, a multi-stage circuit of differential pairs and current mirrors with carefully managed gain, bandwidth, and stability. Analog IC design is where the transistor's full subtlety (Module 9) meets feedback and noise theory — a deep, enduring craft at the heart of mixed-signal systems.</p>",
      },
      takeaways: [
        "Analog ICs build precision circuits from transistors: current mirrors (bias), differential pairs (op-amp inputs), op-amps, data converters.",
        "Performance is limited by noise (the signal floor), device matching, and PVT variation.",
        "Feedback stability/compensation (Module 14) is essential for usable analog amplifiers.",
        "Analog design blends device physics, feedback, and noise analysis — a craft resisting automation.",
      ],
      exercises: [
        {
          id: "m19l2q1",
          type: "mc",
          q: "A differential pair is valued because it:",
          choices: [
            "Maximizes power consumption",
            "Amplifies the difference of two inputs while rejecting common-mode noise (the op-amp input stage)",
            "Stores charge",
            "Converts AC to DC",
          ],
          answer: 1,
          explain: "Differential pairs amplify input differences and reject common-mode interference — the heart of op-amp inputs.",
        },
        {
          id: "m19l2q2",
          type: "mc",
          q: "Why is analog IC design considered especially difficult?",
          choices: [
            "It uses no transistors",
            "Performance depends on subtle noise, device matching, and PVT variation, resisting full automation",
            "It is purely digital",
            "It has no feedback",
          ],
          answer: 1,
          explain: "Tiny noise, mismatch, and process/temperature effects critically affect analog performance — demanding craftsmanship.",
        },
        {
          id: "m19l2q3",
          type: "mc",
          q: "A current mirror's job is to:",
          choices: [
            "Amplify voltage 1000×",
            "Accurately copy a reference current to bias other circuits",
            "Convert digital to analog",
            "Filter high frequencies",
          ],
          answer: 1,
          explain: "Current mirrors replicate a reference current — the biasing backbone of analog ICs.",
        },
        {
          id: "m19l2q4",
          type: "mc",
          q: "Noise in an analog IC fundamentally sets:",
          choices: [
            "The maximum voltage",
            "The smallest signal that can be reliably detected (the signal floor)",
            "The clock frequency",
            "The number of gates",
          ],
          answer: 1,
          explain: "Thermal/flicker noise (Module 4) determines the minimum detectable signal — the noise floor.",
        },
      ],
    },
    {
      id: "m19l3",
      title: "RF & Microwave Design",
      minutes: 15,
      concept:
        "<p>At <strong>radio frequencies</strong> (RF) and microwave, circuits behave differently: wavelengths approach circuit dimensions, so wires are <strong>transmission lines</strong> (Module 12), parasitic capacitance/inductance dominate, and <strong>impedance matching</strong> (to 50 Ω, using Smith charts) is critical to avoid reflections and maximize power transfer.</p>" +
        "<p>The RF front-end of any wireless device (Module 15) is a chain of specialized blocks:</p>" +
        "<ul>" +
        "<li><strong>Low-noise amplifier (LNA)</strong>: amplifies the tiny received signal while adding minimal noise (its <strong>noise figure</strong> sets receiver sensitivity).</li>" +
        "<li><strong>Mixer</strong>: shifts frequency (up for transmit, down for receive) by multiplying signals — the heart of modulation/demodulation.</li>" +
        "<li><strong>Oscillator / PLL</strong>: generates precise carrier frequencies; the <strong>phase-locked loop</strong> (a feedback system, Module 14) locks frequency.</li>" +
        "<li><strong>Power amplifier (PA)</strong>: boosts the transmit signal efficiently (a major battery drain).</li>" +
        "</ul>" +
        "<p>RF design uniquely fuses circuit theory, electromagnetics (Module 12), and communications (Module 15), with relentless attention to noise, linearity, and matching. It's the 'Electromagnetics and analog/RF' concentration — the hardware that makes every phone, Wi-Fi router, radar, and satellite link physically work, turning Maxwell's waves into received bits.</p>",
      terms: [
        { term: "RF impedance matching", def: "Matching to 50 Ω (Smith charts) to avoid reflections and maximize power (Module 12)." },
        { term: "LNA / noise figure", def: "Low-noise amplifier; its noise figure sets receiver sensitivity." },
        { term: "mixer", def: "Multiplies signals to shift frequency (up/down conversion) — modulation/demodulation." },
        { term: "PLL / oscillator", def: "Generates/locks precise carrier frequencies using feedback (Module 14)." },
      ],
      scenario: {
        title: "The RF chain that catches a whisper from a satellite",
        body:
          "<p>A GPS receiver detects a signal from a satellite ~20,000 km away — fantastically weak, far below the noise. The <strong>RF front-end</strong> makes reception possible: a <strong>low-noise amplifier</strong> boosts the faint signal while adding almost no noise (a low <strong>noise figure</strong> is everything here, per Module 4/15), a <strong>mixer</strong> driven by a precise <strong>PLL</strong>-locked oscillator down-converts it to a manageable frequency, and filtering selects the desired band — all on a chip with careful 50 Ω <strong>impedance matching</strong> (Module 12).</p>" +
          "<p>This front-end is where electromagnetics, analog circuit design, and communications theory converge in hardware. The LNA's noise figure sets how weak a signal you can receive; the mixer and oscillator implement the frequency translation that modulation (Module 15) requires; matching ensures the precious signal power isn't reflected away. RF/microwave design is among the most demanding and impactful specialties — it's the physical reason wireless works, transforming Maxwell's propagating waves (Module 12) into usable received data.</p>",
      },
      takeaways: [
        "At RF, wires are transmission lines and impedance matching (50 Ω) is critical to avoid reflections.",
        "The RF front-end chains an LNA (low noise figure sets sensitivity), mixer (frequency shift), oscillator/PLL, and power amplifier.",
        "A PLL is a feedback system (Module 14) generating/locking precise carrier frequencies.",
        "RF design fuses circuits, electromagnetics (Module 12), and communications (Module 15) — the hardware of wireless.",
      ],
      exercises: [
        {
          id: "m19l3q1",
          type: "mc",
          q: "A low-noise amplifier (LNA) is the first receiver block because:",
          choices: [
            "It transmits the signal",
            "It must boost the tiny received signal while adding minimal noise (its noise figure sets sensitivity)",
            "It converts DC to AC",
            "It stores energy",
          ],
          answer: 1,
          explain: "The LNA sets the receiver's noise floor; low noise figure means weaker signals can be recovered.",
        },
        {
          id: "m19l3q2",
          type: "mc",
          q: "A mixer in an RF system is used to:",
          choices: [
            "Add two voltages",
            "Shift a signal's frequency (up/down conversion) by multiplying signals",
            "Rectify AC",
            "Store bits",
          ],
          answer: 1,
          explain: "Mixers translate frequency by multiplication — essential for modulation/demodulation (Module 15).",
        },
        {
          id: "m19l3q3",
          type: "mc",
          q: "At RF/microwave frequencies, impedance matching to 50 Ω is critical because:",
          choices: [
            "It increases noise",
            "Mismatch causes reflections (lost power); matching maximizes power transfer (Module 12)",
            "It lowers the frequency",
            "It removes the antenna",
          ],
          answer: 1,
          explain: "At high frequency, unmatched lines reflect power; matching transfers maximum power to the load.",
        },
        {
          id: "m19l3q4",
          type: "mc",
          q: "A phase-locked loop (PLL) generating a stable carrier frequency is fundamentally an example of:",
          choices: ["A rectifier", "A feedback control system (Module 14)", "A logic gate", "A transformer"],
          answer: 1,
          explain: "A PLL uses negative feedback to lock an oscillator's frequency/phase — feedback control applied to RF.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m19quiz1",
      type: "mc",
      q: "CMOS is used for digital VLSI primarily because it:",
      choices: ["Maximizes current", "Has very low static power (complementary transistors)", "Is analog", "Needs no transistors"],
      answer: 1,
      explain: "Complementary NMOS/PMOS conduct negligible static current, enabling dense low-power logic.",
    },
    {
      id: "m19quiz2",
      type: "mc",
      q: "Dynamic power P ≈ αCV²f shows that the most effective lever for power reduction is:",
      choices: ["Raising V", "Lowering V (quadratic effect)", "Adding gates", "Increasing f"],
      answer: 1,
      explain: "The V² dependence makes supply-voltage reduction especially powerful for saving energy.",
    },
    {
      id: "m19quiz3",
      type: "mc",
      q: "Analog IC performance is fundamentally limited by:",
      choices: ["Clock speed", "Noise, device matching, and PVT variation", "The number of cores", "Cache size"],
      answer: 1,
      explain: "Noise (signal floor), mismatch, and process/temperature variation constrain analog precision.",
    },
    {
      id: "m19quiz4",
      type: "mc",
      q: "An RF mixer performs:",
      choices: ["Rectification", "Frequency translation (up/down conversion)", "Logic minimization", "Power factor correction"],
      answer: 1,
      explain: "Mixers shift frequency by multiplying signals — central to modulation/demodulation.",
    },
    {
      id: "m19quiz5",
      type: "mc",
      q: "A low-noise amplifier's noise figure matters because it sets the:",
      choices: ["Transmit power", "Receiver's sensitivity (weakest detectable signal)", "Clock frequency", "Chip area"],
      answer: 1,
      explain: "The LNA's noise figure determines how weak a received signal can be recovered.",
    },
    {
      id: "m19quiz6",
      type: "mc",
      q: "RF/microwave design uniquely fuses which areas?",
      choices: [
        "Only digital logic",
        "Circuits, electromagnetics (Module 12), and communications (Module 15)",
        "Only power systems",
        "Only programming",
      ],
      answer: 1,
      explain: "RF combines analog circuits, wave propagation/matching, and communication theory in hardware.",
    },
  ],
});
