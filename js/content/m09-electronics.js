COURSE.modules.push({
  id: "m9",
  num: 9,
  title: "Electronics I: Devices & Amplifiers",
  source: "ECE-UY 3114 — Fundamentals of Electronics I",
  summary:
    "Electronics is about active devices that amplify and switch. This module covers semiconductor physics and the diode, the transistors (BJT and MOSFET) that are the workhorses of all modern electronics, and amplifier and op-amp design — the analog building blocks beneath every signal-processing and computing system.",
  lessons: [
    {
      id: "m9l1",
      title: "Semiconductors & the Diode",
      minutes: 15,
      concept:
        "<p>Electronics rests on <strong>semiconductors</strong> (silicon), whose conductivity sits between conductors and insulators and can be controlled. <strong>Doping</strong> adds impurities to create <strong>n-type</strong> (excess electrons) or <strong>p-type</strong> (excess 'holes') material. Joining them forms a <strong>pn junction</strong> — the <strong>diode</strong>.</p>" +
        "<p>A diode conducts in one direction (forward bias, above ~0.7 V for silicon) and blocks the other (reverse bias) — a one-way valve for current. Its current–voltage relation is exponential (the Shockley equation \\( I = I_S(e^{V/V_T}-1) \\)), making it nonlinear, unlike a resistor.</p>" +
        "<p>Diodes enable essential functions: <strong>rectification</strong> (converting AC to DC in power supplies), voltage clamping and protection, and — as <strong>LEDs</strong> — light emission. Special diodes (<strong>Zener</strong>) regulate voltage. Understanding the junction is the gateway to transistors, because a transistor is essentially a controllable arrangement of junctions. Semiconductor behavior is where physics (Module 6) becomes the active devices that make amplification and digital logic possible.</p>",
      terms: [
        { term: "doping (n/p-type)", def: "Adding impurities to give excess electrons (n) or holes (p)." },
        { term: "pn junction / diode", def: "A one-way current valve: conducts forward (~0.7V Si), blocks reverse." },
        { term: "rectification", def: "Using diodes to convert AC to DC (power supplies)." },
        { term: "Zener / LED", def: "Diodes for voltage regulation / light emission." },
      ],
      scenario: {
        title: "How your phone charger makes DC from AC",
        body:
          "<p>Wall power is AC (Module 1's sinusoid), but your phone needs DC. A charger uses <strong>diodes</strong> arranged as a <strong>bridge rectifier</strong> to flip the negative half-cycles positive, then a capacitor (Module 7) smooths the result toward steady DC. The diode's one-way conduction — a direct consequence of the pn junction physics — is what makes this rectification possible.</p>" +
          "<p>This single application (in every power adapter on Earth) shows why the diode matters, but its deeper importance is as the conceptual stepping stone to transistors. Once you understand how a junction conducts asymmetrically and how doping controls carriers, the transistor — a device that uses one voltage or current to control another — becomes comprehensible. Semiconductors turn the static physics of fields and charge into <em>active</em>, controllable electronics.</p>",
      },
      takeaways: [
        "Semiconductors' controllable conductivity, set by doping into n/p-type, is the basis of all electronics.",
        "A pn junction (diode) conducts one way (forward ~0.7V Si) and blocks the other; its I–V is exponential.",
        "Diodes enable rectification (AC→DC), protection, regulation (Zener), and light (LED).",
        "The junction is the conceptual gateway to transistors.",
      ],
      exercises: [
        {
          id: "m9l1q1",
          type: "mc",
          q: "A diode (pn junction) primarily acts as:",
          choices: [
            "A linear resistor",
            "A one-way valve that conducts current in only one direction",
            "A capacitor",
            "An amplifier",
          ],
          answer: 1,
          explain: "A diode conducts under forward bias and blocks reverse bias — a one-way current valve.",
        },
        {
          id: "m9l1q2",
          type: "mc",
          q: "Converting AC to DC using diodes is called:",
          choices: ["Amplification", "Rectification", "Modulation", "Filtering"],
          answer: 1,
          explain: "Rectifiers (diode arrangements) convert AC to DC — the front end of power supplies.",
        },
        {
          id: "m9l1q3",
          type: "mc",
          q: "Doping a semiconductor:",
          choices: [
            "Makes it a perfect insulator",
            "Adds impurities to control conductivity, creating n-type or p-type material",
            "Removes all electrons",
            "Turns it into a metal",
          ],
          answer: 1,
          explain: "Doping introduces carriers (electrons or holes), enabling controllable conductivity.",
        },
      ],
    },
    {
      id: "m9l2",
      title: "Transistors: BJT & MOSFET",
      minutes: 17,
      concept:
        "<p>The <strong>transistor</strong> is the most important invention of modern electronics: a device where one terminal controls the current between two others, enabling both <strong>amplification</strong> and <strong>switching</strong>. Two families dominate:</p>" +
        "<ul>" +
        "<li><strong>BJT</strong> (Bipolar Junction Transistor): a small <em>base current</em> controls a large <em>collector current</em> (\\( I_C=\\beta I_B \\)). Good for analog amplification.</li>" +
        "<li><strong>MOSFET</strong> (Metal-Oxide-Semiconductor FET): a <em>gate voltage</em> controls current between drain and source, with essentially no gate current (voltage-controlled). MOSFETs dominate digital ICs because they're tiny, low-power, and easy to integrate by the billions.</li>" +
        "</ul>" +
        "<p>A transistor operates in regions: <strong>cutoff</strong> (off), <strong>saturation/active</strong> (amplifying), and (for MOSFETs) <strong>triode</strong> and <strong>saturation</strong>. As a <strong>switch</strong> (cutoff vs. fully on), it's the basis of every digital gate — <strong>CMOS</strong> logic pairs complementary MOSFETs for near-zero static power. As an <strong>amplifier</strong> (biased in the active region), small signal variations produce large output swings. The transistor is the single device underlying both the analog and digital worlds; understanding it bridges Electronics, digital logic (Module 8), and VLSI (Module 19).</p>",
      terms: [
        { term: "transistor", def: "A device where one terminal controls current between two others — amplify or switch." },
        { term: "BJT", def: "Current-controlled: small base current controls large collector current (I_C=βI_B)." },
        { term: "MOSFET", def: "Voltage-controlled (gate); dominates digital ICs — tiny, low-power, integrable." },
        { term: "CMOS / switch regions", def: "Complementary MOSFET logic; cutoff (off) vs. on (switch); active region amplifies." },
      ],
      scenario: {
        title: "One device, the entire digital and analog world",
        body:
          "<p>A modern processor contains tens of billions of <strong>MOSFETs</strong>, each acting as a switch in <strong>CMOS</strong> logic gates (Module 8). The same transistor, biased differently, becomes an <strong>amplifier</strong> in your headphone jack, radio, or sensor front-end. This dual nature — switch and amplifier — is why the transistor is arguably the most consequential invention of the 20th century: it is the atom of both computing and analog electronics.</p>" +
          "<p>The relentless shrinking of MOSFETs (Moore's law) is what made computers exponentially more powerful. Understanding how a gate voltage controls current — the core MOSFET behavior — lets you reason about digital speed and power (Module 11), analog amplification (next lesson), and the chip design of Module 19. Master the transistor, and the inner workings of nearly all electronics become accessible.</p>",
      },
      takeaways: [
        "A transistor lets one terminal control current between two others — enabling amplification and switching.",
        "BJTs are current-controlled (I_C=βI_B); MOSFETs are voltage-controlled and dominate digital ICs.",
        "As a switch (cutoff vs on), the transistor builds all digital logic; CMOS pairs complementary MOSFETs for low power.",
        "As an amplifier (active region), it turns small signals into large ones — bridging analog and digital.",
      ],
      exercises: [
        {
          id: "m9l2q1",
          type: "mc",
          q: "The fundamental capability of a transistor is that one terminal:",
          choices: [
            "Stores charge permanently",
            "Controls the current flowing between the other two (enabling amplification and switching)",
            "Emits light",
            "Converts AC to DC",
          ],
          answer: 1,
          explain: "A control terminal modulates current between the other two — the basis of amplifiers and switches.",
        },
        {
          id: "m9l2q2",
          type: "mc",
          q: "A MOSFET is controlled by its:",
          choices: ["Gate voltage (with ~no gate current)", "Base current", "Temperature", "Color"],
          answer: 0,
          explain: "MOSFETs are voltage-controlled at the gate; BJTs are controlled by base current.",
        },
        {
          id: "m9l2q3",
          type: "mc",
          q: "Why do MOSFETs dominate digital integrated circuits?",
          choices: [
            "They are the largest devices",
            "They are tiny, low-power, and easily integrated by the billions (CMOS)",
            "They only work in analog",
            "They require no fabrication",
          ],
          answer: 1,
          explain: "MOSFET scalability and low static power (CMOS) make them ideal for dense digital logic.",
        },
        {
          id: "m9l2q4",
          type: "mc",
          q: "Operated as a switch (cutoff vs. fully on), the transistor is the basis of:",
          choices: ["Rectifiers", "Digital logic gates", "Transformers", "Antennas"],
          answer: 1,
          explain: "Transistor switches implement the logic gates of Module 8 — the heart of digital systems.",
        },
      ],
    },
    {
      id: "m9l3",
      title: "Amplifiers & the Operational Amplifier",
      minutes: 16,
      concept:
        "<p>An <strong>amplifier</strong> increases a signal's amplitude; its key spec is <strong>gain</strong> \\( A=V_{out}/V_{in} \\), often in decibels \\( 20\\log_{10}|A| \\). Single-transistor amplifiers (common-emitter, common-source) are analyzed by separating the <strong>DC bias</strong> (operating point) from the <strong>small-signal</strong> behavior (a linearization around that point) — a key analysis technique.</p>" +
        "<p>The most useful building block is the <strong>operational amplifier (op-amp)</strong>: a high-gain differential amplifier used with <strong>negative feedback</strong>. The 'golden rules' for an ideal op-amp with feedback: (1) no current flows into the inputs, and (2) the feedback drives the two inputs to the same voltage (a 'virtual short'). From these, classic circuits follow:</p>" +
        "<ul>" +
        "<li><strong>Inverting amplifier</strong>: gain \\( -R_f/R_{in} \\).</li>" +
        "<li><strong>Non-inverting amplifier</strong>: gain \\( 1+R_f/R_{in} \\).</li>" +
        "<li>Summers, integrators, differentiators, buffers, and active filters.</li>" +
        "</ul>" +
        "<p>The magic of feedback is that the gain depends on <em>resistor ratios</em>, not the op-amp's (variable) internal gain — giving precise, stable, predictable behavior. Op-amps are the analog engineer's Swiss Army knife and a perfect bridge to control systems (Module 14), where negative feedback is the central idea.</p>",
      terms: [
        { term: "gain", def: "A = V_out/V_in; often expressed in dB as 20·log₁₀|A|." },
        { term: "bias / small-signal", def: "Set a DC operating point, then linearize for the signal around it." },
        { term: "op-amp", def: "High-gain differential amplifier used with negative feedback." },
        { term: "virtual short", def: "Feedback forces the op-amp's two inputs to equal voltage; no input current." },
      ],
      code: [
        {
          caption: "Op-amp amplifier gains and decibels",
          code:
            "import numpy as np\n\n" +
            "Rin, Rf = 1000.0, 47000.0\n" +
            "inv_gain = -Rf/Rin            # inverting amplifier\n" +
            "noninv_gain = 1 + Rf/Rin      # non-inverting amplifier\n" +
            "print('inverting gain:', inv_gain)\n" +
            "print('non-inverting gain:', noninv_gain)\n" +
            "print('inverting gain in dB:', round(20*np.log10(abs(inv_gain)), 2), 'dB')\n" +
            "print('Note: gains depend only on the resistor RATIO, not the op-amp internals.')",
        },
      ],
      scenario: {
        title: "Why feedback makes amplifiers trustworthy",
        body:
          "<p>An op-amp's raw open-loop gain is enormous (100,000+) but wildly variable with temperature and from chip to chip — useless for a precise amplifier on its own. Wrap it in <strong>negative feedback</strong> with two resistors, and the closed-loop gain becomes simply \\( -R_f/R_{in} \\): a precise, stable number set entirely by components you choose. The op-amp's huge, sloppy gain is 'traded' via feedback for accuracy and stability.</p>" +
          "<p>This is one of the most beautiful ideas in engineering, and it generalizes far beyond amplifiers: negative feedback stabilizes and linearizes systems, the very principle of control systems (Module 14). The op-amp circuits here — inverting/non-inverting amps, integrators, active filters — are everywhere in sensor interfaces, audio, and instrumentation. Understanding bias, small-signal analysis, and feedback turns the transistor's raw capability into reliable, designable analog functions.</p>",
      },
      takeaways: [
        "Amplifier gain A = V_out/V_in (often in dB); analyze via DC bias + small-signal linearization.",
        "Op-amps are high-gain differential amplifiers used with negative feedback.",
        "Ideal-op-amp rules (no input current, virtual short) give inverting gain −R_f/R_in, non-inverting 1+R_f/R_in.",
        "Feedback makes gain depend on resistor ratios — precise and stable — foreshadowing control (Module 14).",
      ],
      exercises: [
        {
          id: "m9l3q1",
          type: "mc",
          q: "An ideal op-amp with negative feedback is analyzed using which 'golden rules'?",
          choices: [
            "Inputs draw large current; outputs float",
            "No current flows into the inputs, and feedback forces the two inputs to equal voltage (virtual short)",
            "The gain is exactly 1 always",
            "It only works at DC",
          ],
          answer: 1,
          explain: "Ideal op-amp: zero input current and a virtual short between inputs — the basis of all op-amp circuits.",
        },
        {
          id: "m9l3q2",
          type: "mc",
          q: "An inverting op-amp amplifier with \\(R_f=47\\text{k}\\), \\(R_{in}=1\\text{k}\\) has gain:",
          choices: ["+47", "−47", "+48", "−1"],
          answer: 1,
          explain: "Inverting gain = −R_f/R_in = −47.",
        },
        {
          id: "m9l3q3",
          type: "mc",
          q: "Why is negative feedback used around an op-amp?",
          choices: [
            "To make gain depend on stable resistor ratios rather than the variable internal gain",
            "To increase noise",
            "To slow the circuit down",
            "To remove the inputs",
          ],
          answer: 0,
          explain: "Feedback trades excess open-loop gain for precise, stable, predictable closed-loop behavior.",
        },
        {
          id: "m9l3q4",
          type: "mc",
          q: "Separating DC bias from small-signal behavior is a technique to:",
          choices: [
            "Avoid using transistors",
            "Linearize a nonlinear amplifier around its operating point for tractable analysis",
            "Convert AC to DC",
            "Increase gate count",
          ],
          answer: 1,
          explain: "Bias sets the operating point; small-signal analysis linearizes around it to find gain, etc.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m9quiz1",
      type: "mc",
      q: "A diode's defining behavior is that it:",
      choices: ["Amplifies signals", "Conducts current in one direction only", "Stores energy in a field", "Has constant resistance"],
      answer: 1,
      explain: "The pn junction conducts forward and blocks reverse — a one-way valve.",
    },
    {
      id: "m9quiz2",
      type: "mc",
      q: "A MOSFET is a ___-controlled device, while a BJT is ___-controlled.",
      choices: ["current; voltage", "voltage; current", "light; heat", "neither is controlled", ],
      answer: 1,
      explain: "MOSFET = voltage-controlled (gate); BJT = current-controlled (base).",
    },
    {
      id: "m9quiz3",
      type: "mc",
      q: "Modern digital ICs use mostly MOSFETs (CMOS) because they are:",
      choices: ["Large and power-hungry", "Tiny, low static power, and highly integrable", "Analog only", "Mechanical"],
      answer: 1,
      explain: "MOSFET scalability and CMOS's low static power enable billions of gates per chip.",
    },
    {
      id: "m9quiz4",
      type: "mc",
      q: "An inverting op-amp's gain is:",
      choices: ["\\( 1+R_f/R_{in} \\)", "\\( -R_f/R_{in} \\)", "\\( R_f R_{in} \\)", "Always 1"],
      answer: 1,
      explain: "Inverting configuration: gain = −R_f/R_in (non-inverting is 1+R_f/R_in).",
    },
    {
      id: "m9quiz5",
      type: "mc",
      q: "Negative feedback around an op-amp makes the closed-loop gain depend on:",
      choices: ["The op-amp's internal gain", "External resistor ratios (precise and stable)", "Temperature", "Random noise"],
      answer: 1,
      explain: "Feedback sets gain by component ratios, giving precision and stability.",
    },
    {
      id: "m9quiz6",
      type: "mc",
      q: "The transistor is uniquely important because the same device can act as both:",
      choices: ["A resistor and a capacitor", "A switch (digital) and an amplifier (analog)", "A diode and an antenna", "A battery and a motor"],
      answer: 1,
      explain: "Switching builds digital logic; amplifying builds analog circuits — one device, both worlds.",
    },
  ],
});
