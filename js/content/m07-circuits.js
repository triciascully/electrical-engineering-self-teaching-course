COURSE.modules.push({
  id: "m7",
  num: 7,
  title: "Electric Circuits",
  source: "ECE-UY 2004 — Fundamentals of Electric Circuits",
  summary:
    "Circuits are where electrical engineering becomes tangible. This module covers the fundamental laws (Ohm's, Kirchhoff's) and systematic analysis of resistive circuits, the energy-storing capacitors and inductors that create transients, and AC analysis with phasors and impedance — the toolkit for every analog system you'll design.",
  lessons: [
    {
      id: "m7l1",
      title: "Ohm's Law, Kirchhoff's Laws & Circuit Analysis",
      minutes: 17,
      concept:
        "<p>Three laws analyze any resistive circuit. <strong>Ohm's law</strong>: \\( V=IR \\) (voltage = current × resistance). <strong>Kirchhoff's Current Law (KCL)</strong>: currents into a node sum to zero (charge is conserved). <strong>Kirchhoff's Voltage Law (KVL)</strong>: voltages around any loop sum to zero (energy is conserved).</p>" +
        "<p>From these come the everyday tools: resistors in <strong>series</strong> add (\\( R_{eq}=R_1+R_2 \\)); in <strong>parallel</strong> add reciprocals (\\( \\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2} \\)); the <strong>voltage divider</strong> \\( V_{out}=V_{in}\\frac{R_2}{R_1+R_2} \\); and the current divider. For complex circuits, <strong>nodal analysis</strong> (KCL at each node) and <strong>mesh analysis</strong> (KVL around each loop) produce the linear systems of Module 2.</p>" +
        "<p>Powerful simplifications include <strong>Thévenin/Norton equivalents</strong> (any linear two-terminal network reduces to a single source plus resistance) and the <strong>maximum power transfer</strong> theorem (load gets maximum power when its resistance matches the source's). <strong>Power</strong> dissipated is \\( P=VI=I^2R=V^2/R \\). These fundamentals are used in literally every circuit you'll ever analyze.</p>",
      terms: [
        { term: "Ohm's law", def: "V = IR: voltage across a resistor equals current times resistance." },
        { term: "KCL / KVL", def: "Currents into a node sum to zero / voltages around a loop sum to zero." },
        { term: "voltage divider", def: "V_out = V_in·R₂/(R₁+R₂); the most-used circuit relationship." },
        { term: "Thévenin/Norton", def: "Any linear two-terminal network = one source + one resistance." },
      ],
      code: [
        {
          caption: "Solve a circuit with nodal analysis (KCL) as a linear system",
          code:
            "import numpy as np\n\n" +
            "# Two-node circuit: node voltages v1, v2 with resistors (conductances in S)\n" +
            "# KCL gives G v = i\n" +
            "G = np.array([[ 1/100 + 1/200, -1/200],\n" +
            "              [-1/200,         1/200 + 1/300]])\n" +
            "i = np.array([0.05, 0.0])      # 50 mA injected at node 1\n" +
            "v = np.linalg.solve(G, i)\n" +
            "print('node voltages:', np.round(v, 3), 'V')\n\n" +
            "# voltage divider sanity check\n" +
            "Vin, R1, R2 = 12.0, 1000.0, 2000.0\n" +
            "print('divider V_out =', round(Vin*R2/(R1+R2), 3), 'V')",
        },
      ],
      scenario: {
        title: "The voltage divider behind every sensor reading",
        body:
          "<p>A microcontroller needs to read a light sensor whose resistance changes with brightness. The classic solution is a <strong>voltage divider</strong>: put the sensor and a fixed resistor in series across the supply, and measure the midpoint voltage \\( V_{out}=V_{in}\\frac{R_2}{R_1+R_2} \\). As the sensor's resistance changes, \\(V_{out}\\) changes, and the microcontroller's ADC (Module 13) reads it. This one relationship appears in nearly every sensor interface ever built.</p>" +
          "<p>It follows directly from Ohm's and Kirchhoff's laws, and choosing the fixed resistor to maximize sensitivity is a small optimization. From this humble divider up to nodal analysis of complex networks, the three fundamental laws let you predict exactly what every node and branch will do. Master them and you can analyze any analog circuit; everything later — electronics, filters, power — builds on this foundation.</p>",
      },
      takeaways: [
        "Ohm's law (V=IR) plus KCL (node currents sum to 0) and KVL (loop voltages sum to 0) analyze any circuit.",
        "Series resistors add; parallel add reciprocals; the voltage divider is ubiquitous.",
        "Nodal/mesh analysis yields the linear systems of Module 2; Thévenin/Norton simplify networks.",
        "Power P = VI = I²R = V²/R; maximum power transfers when load matches source resistance.",
      ],
      exercises: [
        {
          id: "m7l1q1",
          type: "mc",
          q: "Kirchhoff's Current Law (KCL) is a statement of:",
          choices: [
            "Energy conservation around a loop",
            "Charge conservation: currents into a node sum to zero",
            "Ohm's law",
            "Maximum power transfer",
          ],
          answer: 1,
          explain: "KCL: the algebraic sum of currents entering a node is zero (charge conservation).",
        },
        {
          id: "m7l1q2",
          type: "mc",
          q: "A voltage divider with \\(R_1=1\\text{k}\\Omega\\), \\(R_2=2\\text{k}\\Omega\\), \\(V_{in}=12\\)V gives \\(V_{out}\\) =",
          choices: ["4 V", "6 V", "8 V", "12 V"],
          answer: 2,
          explain: "V_out = 12·R₂/(R₁+R₂) = 12·2k/3k = 8 V.",
        },
        {
          id: "m7l1q3",
          type: "mc",
          q: "Two resistors in parallel have equivalent resistance given by:",
          choices: [
            "\\( R_1+R_2 \\)",
            "\\( \\frac{1}{R_{eq}}=\\frac{1}{R_1}+\\frac{1}{R_2} \\)",
            "\\( R_1 R_2 \\)",
            "\\( R_1-R_2 \\)",
          ],
          answer: 1,
          explain: "Parallel resistances add as reciprocals (series resistances simply add).",
        },
        {
          id: "m7l1q4",
          type: "mc",
          q: "A Thévenin equivalent reduces any linear two-terminal network to:",
          choices: [
            "A single capacitor",
            "One voltage source in series with one resistance",
            "An infinite ladder",
            "A logic gate",
          ],
          answer: 1,
          explain: "Thévenin's theorem: a single source plus series resistance models the network at its terminals.",
        },
      ],
    },
    {
      id: "m7l2",
      title: "Capacitors, Inductors & Transients",
      minutes: 16,
      concept:
        "<p>Resistors dissipate energy; <strong>capacitors</strong> and <strong>inductors</strong> store it. Their defining relations involve calculus (Module 1): capacitor \\( i_C=C\\frac{dv}{dt} \\) (stores energy \\( \\tfrac12 CV^2 \\) in an electric field); inductor \\( v_L=L\\frac{di}{dt} \\) (stores energy \\( \\tfrac12 LI^2 \\) in a magnetic field).</p>" +
        "<p>Key behaviors: a capacitor's voltage cannot change instantaneously (it would require infinite current); an inductor's current cannot change instantaneously. This creates <strong>transients</strong> when switches flip. A first-order <strong>RC</strong> or <strong>RL</strong> circuit charges/discharges exponentially with <strong>time constant</strong> \\( \\tau=RC \\) or \\( L/R \\) (Module 2): \\( v(t)=V_\\infty + (V_0-V_\\infty)e^{-t/\\tau} \\).</p>" +
        "<p>At DC steady state, capacitors act as open circuits (no current) and inductors as short circuits — a handy shortcut. Transient analysis governs everything from the timing of a 555 timer to the rise time of digital signals and the response of power supplies. The exponential charging curve you compute here is one of the most frequently encountered behaviors in all of electronics.</p>",
      terms: [
        { term: "capacitor i=C dv/dt", def: "Stores energy ½CV² in an electric field; voltage can't jump instantly." },
        { term: "inductor v=L di/dt", def: "Stores energy ½LI² in a magnetic field; current can't jump instantly." },
        { term: "time constant τ", def: "RC or L/R; exponential transients settle in ~5τ." },
        { term: "DC steady state", def: "Capacitor → open circuit, inductor → short circuit." },
      ],
      code: [
        {
          caption: "RC charging curve and the time to reach 99% of final voltage",
          code:
            "import numpy as np\n\n" +
            "R, C, Vs = 10_000.0, 4.7e-6, 5.0   # 10k, 4.7uF, 5V supply\n" +
            "tau = R*C\n" +
            "print('time constant tau =', round(tau, 4), 's')\n" +
            "for t in [tau, 2*tau, 3*tau, 5*tau]:\n" +
            "    v = Vs*(1 - np.exp(-t/tau))    # charging from 0 toward Vs\n" +
            "    print(f't={t:.3f}s: v={v:.3f} V ({100*v/Vs:.1f}%)')\n" +
            "# time to reach 99%: t = -tau*ln(1-0.99)\n" +
            "print('time to 99%:', round(-tau*np.log(0.01), 3), 's (~4.6 tau)')",
        },
      ],
      scenario: {
        title: "Why a digital signal isn't a perfect square",
        body:
          "<p>On an oscilloscope, a 'square' digital signal actually has rounded edges — it rises and falls along exponential curves, not vertical lines. The reason is unavoidable capacitance: every wire, trace, and gate input has some, forming an <strong>RC</strong> circuit with the driving resistance. The signal charges toward its target with time constant \\( \\tau=RC \\), so the <strong>rise time</strong> is roughly \\( 2.2\\tau \\).</p>" +
          "<p>This matters enormously: if \\(\\tau\\) is too large (high resistance or capacitance), the signal can't reach a valid logic level before the next clock edge, and the system fails at high speed. So digital designers fight capacitance, and this RC transient — the same exponential you computed — sets the ultimate speed limit of circuits. Capacitors and inductors aren't just analog components; their transient behavior shapes digital and power systems alike.</p>",
      },
      takeaways: [
        "Capacitors (i=C dv/dt) and inductors (v=L di/dt) store energy in electric/magnetic fields.",
        "Capacitor voltage and inductor current cannot change instantaneously — hence transients.",
        "First-order RC/RL circuits charge/discharge exponentially with τ = RC or L/R (≈5τ to settle).",
        "At DC steady state, caps are open circuits and inductors are shorts; RC sets digital rise times.",
      ],
      exercises: [
        {
          id: "m7l2q1",
          type: "mc",
          q: "Which quantity cannot change instantaneously?",
          choices: [
            "Voltage across a capacitor",
            "Current through a resistor",
            "Power in a wire",
            "Resistance of a resistor",
          ],
          answer: 0,
          explain: "A capacitor's voltage (and an inductor's current) cannot change instantly — it would require infinite current/voltage.",
        },
        {
          id: "m7l2q2",
          type: "mc",
          q: "At DC steady state, an ideal inductor behaves as:",
          choices: ["An open circuit", "A short circuit", "A resistor of value L", "A voltage source"],
          answer: 1,
          explain: "With constant current, di/dt = 0 so v_L = 0 — the inductor is a short. (Capacitors become opens.)",
        },
        {
          id: "m7l2q3",
          type: "mc",
          q: "An RC circuit charges with time constant \\( \\tau=RC \\). Roughly how long to reach ~99% of final value?",
          choices: ["1τ", "About 5τ", "100τ", "0.5τ"],
          answer: 1,
          explain: "After ~5τ (precisely ~4.6τ for 99%) the exponential is essentially complete.",
        },
        {
          id: "m7l2q4",
          type: "mc",
          q: "Why do real digital signals have rounded (not perfectly vertical) edges?",
          choices: [
            "Software smoothing",
            "Unavoidable RC charging from wire/gate capacitance limits the rise/fall time",
            "Noise only",
            "They don't — scopes are wrong",
          ],
          answer: 1,
          explain: "Parasitic capacitance forms an RC circuit; the signal charges exponentially, setting the rise time (~2.2τ).",
        },
      ],
    },
    {
      id: "m7l3",
      title: "AC Analysis: Phasors, Impedance & Resonance",
      minutes: 17,
      concept:
        "<p>For sinusoidal (AC) circuits, solving differential equations every time is painful. <strong>Phasors</strong> elegantly convert them to algebra: represent a sinusoid \\( V_m\\cos(\\omega t+\\phi) \\) by the complex number \\( V_m e^{j\\phi} \\). Then derivatives become multiplication by \\( j\\omega \\).</p>" +
        "<p>Each element gets an <strong>impedance</strong> \\(Z\\) (complex resistance): resistor \\( Z_R=R \\); capacitor \\( Z_C=\\frac{1}{j\\omega C} \\); inductor \\( Z_L=j\\omega L \\). Now Ohm's law generalizes to \\( \\mathbf{V}=\\mathbf{I}Z \\) and all the DC analysis tools (series/parallel, dividers, nodal) work directly with complex impedances. The ratio \\( H(\\omega)=V_{out}/V_{in} \\) is the <strong>frequency response</strong>, the basis of <strong>filters</strong> (low-pass, high-pass, band-pass).</p>" +
        "<p>At <strong>resonance</strong> in an RLC circuit (\\( \\omega_0=1/\\sqrt{LC} \\)), inductive and capacitive impedances cancel, producing a sharp peak — how a radio selects one station. AC <strong>power</strong> involves real, reactive, and apparent components and the <strong>power factor</strong> \\( \\cos\\phi \\) (Module 16). Phasors and impedance are the universal language of analog, RF, and power engineering.</p>",
      terms: [
        { term: "phasor", def: "Complex representation of a sinusoid; turns calculus into algebra." },
        { term: "impedance Z", def: "Complex resistance: Z_R=R, Z_C=1/(jωC), Z_L=jωL; V = IZ." },
        { term: "frequency response H(ω)", def: "V_out/V_in vs frequency; the basis of filters." },
        { term: "resonance", def: "ω₀=1/√(LC); reactances cancel, giving a sharp peak (radio tuning)." },
      ],
      code: [
        {
          caption: "RC low-pass filter frequency response and its cutoff frequency",
          code:
            "import numpy as np\n\n" +
            "R, C = 1000.0, 1e-7        # 1k, 0.1uF\n" +
            "fc = 1/(2*np.pi*R*C)       # cutoff frequency\n" +
            "print('cutoff frequency fc =', round(fc, 1), 'Hz')\n\n" +
            "for f in [10, fc, 10*fc, 100*fc]:\n" +
            "    w = 2*np.pi*f\n" +
            "    Zc = 1/(1j*w*C)\n" +
            "    H = Zc/(R + Zc)        # voltage divider with complex impedance\n" +
            "    print(f'f={f:>8.1f} Hz: |H|={abs(H):.3f}  ({20*np.log10(abs(H)):+.1f} dB)')",
        },
      ],
      scenario: {
        title: "How a radio tunes to one station",
        body:
          "<p>The airwaves carry hundreds of stations at once. A radio selects one using <strong>resonance</strong>: an RLC circuit tuned so its resonant frequency \\( \\omega_0=1/\\sqrt{LC} \\) matches the desired station. At resonance the circuit responds strongly while rejecting other frequencies; turning the tuning knob changes \\(C\\) (or \\(L\\)), sliding the resonant peak to a different station. Phasor/impedance analysis predicts exactly how sharp that peak is (the quality factor \\(Q\\)).</p>" +
          "<p>This is the power of AC analysis: by treating sinusoids as phasors and components as complex impedances, the messy differential equations become simple algebra, and frequency-selective behavior — filtering, tuning, resonance — becomes designable. The frequency response \\( H(\\omega) \\) you compute is the foundation of filters everywhere, from audio equalizers to the front end of every wireless device (Modules 15, 17, 19). Phasors are the single most useful tool for analog and RF work.</p>",
      },
      takeaways: [
        "Phasors turn AC differential equations into algebra; derivatives become ×jω.",
        "Impedance generalizes resistance (Z_C=1/jωC, Z_L=jωL), so all DC tools work with complex Z.",
        "The frequency response H(ω)=V_out/V_in defines filters (low/high/band-pass).",
        "Resonance (ω₀=1/√LC) gives a sharp peak — the basis of radio tuning and selectivity.",
      ],
      exercises: [
        {
          id: "m7l3q1",
          type: "mc",
          q: "The impedance of a capacitor is:",
          choices: ["\\( j\\omega C \\)", "\\( \\frac{1}{j\\omega C} \\)", "\\( R \\)", "\\( j\\omega L \\)"],
          answer: 1,
          explain: "Z_C = 1/(jωC): impedance falls as frequency rises (capacitors pass high frequencies).",
        },
        {
          id: "m7l3q2",
          type: "mc",
          q: "The main advantage of phasor analysis is that it:",
          choices: [
            "Eliminates resistors",
            "Converts AC differential equations into algebraic equations using complex numbers",
            "Works only at DC",
            "Removes the need for impedance",
          ],
          answer: 1,
          explain: "Phasors represent sinusoids as complex numbers, turning calculus into algebra (d/dt → jω).",
        },
        {
          id: "m7l3q3",
          type: "mc",
          q: "An RLC circuit's resonant frequency is:",
          choices: ["\\( \\omega_0=RC \\)", "\\( \\omega_0=1/\\sqrt{LC} \\)", "\\( \\omega_0=L/R \\)", "\\( \\omega_0=R/L \\)"],
          answer: 1,
          explain: "At ω₀ = 1/√(LC), inductive and capacitive reactances cancel — resonance.",
        },
        {
          id: "m7l3q4",
          type: "mc",
          q: "A radio selecting one station among many primarily uses:",
          choices: ["A voltage divider only", "Resonance of a tuned RLC circuit", "Two's complement", "A DC steady state"],
          answer: 1,
          explain: "Tuning the resonant frequency to the station's frequency selects it while rejecting others.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m7quiz1",
      type: "mc",
      q: "Kirchhoff's Voltage Law (KVL) states that around any loop:",
      choices: ["Currents sum to zero", "Voltages sum to zero", "Power is maximized", "Resistance is constant"],
      answer: 1,
      explain: "KVL: the algebraic sum of voltages around a closed loop is zero (energy conservation).",
    },
    {
      id: "m7quiz2",
      type: "mc",
      q: "Resistors in series combine as:",
      choices: ["Reciprocal sum", "Simple sum R₁+R₂", "Product", "Difference"],
      answer: 1,
      explain: "Series resistances add directly; parallel add as reciprocals.",
    },
    {
      id: "m7quiz3",
      type: "mc",
      q: "At DC steady state, an ideal capacitor acts as:",
      choices: ["A short circuit", "An open circuit", "A resistor", "A battery"],
      answer: 1,
      explain: "With constant voltage, i = C·dv/dt = 0, so the capacitor passes no current — an open circuit.",
    },
    {
      id: "m7quiz4",
      type: "mc",
      q: "An RC circuit's transient settles in approximately:",
      choices: ["1 time constant", "5 time constants", "100 time constants", "instantly"],
      answer: 1,
      explain: "About 5τ for the exponential to essentially complete.",
    },
    {
      id: "m7quiz5",
      type: "mc",
      q: "Phasor analysis represents the impedance of an inductor as:",
      choices: ["\\( R \\)", "\\( j\\omega L \\)", "\\( 1/(j\\omega L) \\)", "\\( 1/(j\\omega C) \\)"],
      answer: 1,
      explain: "Z_L = jωL: inductive impedance rises with frequency.",
    },
    {
      id: "m7quiz6",
      type: "mc",
      q: "The frequency response H(ω) of a circuit is the basis for designing:",
      choices: ["Logic gates", "Filters (low/high/band-pass)", "Two's complement", "Memory leaks"],
      answer: 1,
      explain: "H(ω) = V_out/V_in vs frequency defines filtering behavior.",
    },
    {
      id: "m7quiz7",
      type: "multi",
      q: "Which tools/relationships come directly from this module? (Select all that apply.)",
      choices: ["Voltage divider", "Nodal analysis as a linear system", "Impedance Z for AC", "Backpropagation"],
      answer: [0, 1, 2],
      explain: "Dividers, nodal analysis, and impedance are core circuit tools; backpropagation belongs to ML.",
    },
  ],
});
