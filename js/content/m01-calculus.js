COURSE.modules.push({
  id: "m1",
  num: 1,
  title: "Calculus I–III for Engineers",
  source: "MA-UY 1024 / 1124 / 2114 — Calculus I, II & Multi-Dimensional Calculus",
  summary:
    "Calculus is the mathematical language of change, and electrical engineering is built on it: currents are derivatives of charge, energy is an integral of power, and fields live in multiple dimensions. This module covers derivatives, integration, and multivariable/vector calculus — the tools you'll use in every circuits, signals, and electromagnetics course that follows.",
  lessons: [
    {
      id: "m1l1",
      title: "Limits & Derivatives: The Rate of Change",
      minutes: 16,
      concept:
        "<p>The <strong>derivative</strong> measures instantaneous rate of change — the slope of a function at a point. Formally it's a limit:</p>" +
        "<p>\\[ f'(x) = \\frac{df}{dx} = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h} \\]</p>" +
        "<p>You'll rely on the standard rules: power rule \\( \\frac{d}{dx}x^n = nx^{n-1} \\); the derivatives \\( \\frac{d}{dx}e^{x}=e^{x} \\), \\( \\frac{d}{dx}\\sin x = \\cos x \\); the <strong>product</strong>, <strong>quotient</strong>, and especially the <strong>chain rule</strong> \\( \\frac{d}{dx}f(g(x)) = f'(g(x))\\,g'(x) \\).</p>" +
        "<p>In electrical engineering the derivative is everywhere and physical. Current is the rate of change of charge, \\( i(t) = \\frac{dq}{dt} \\). The voltage across an inductor is \\( v_L = L\\frac{di}{dt} \\), and the current through a capacitor is \\( i_C = C\\frac{dv}{dt} \\). A derivative set to zero locates maxima/minima — used to find peak power, optimal operating points, and resonance. Mastering differentiation is non-negotiable for circuits (Module 7) and beyond.</p>",
      terms: [
        { term: "derivative f'(x)", def: "Instantaneous rate of change / slope, defined as a limit." },
        { term: "chain rule", def: "Differentiates compositions: d/dx f(g(x)) = f'(g(x))·g'(x)." },
        { term: "i = dq/dt", def: "Current is the time-derivative of charge — a core EE definition." },
        { term: "critical point", def: "Where f'(x)=0; locates maxima/minima (peak power, optimal points)." },
      ],
      code: [
        {
          caption: "Numerically estimate a derivative and compare to the exact value",
          code:
            "import numpy as np\n\n" +
            "f = lambda x: np.sin(x)        # exact derivative is cos(x)\n" +
            "x0 = 1.0\n" +
            "for h in [0.1, 0.01, 1e-4, 1e-6]:\n" +
            "    approx = (f(x0+h) - f(x0)) / h\n" +
            "    print(f'h={h:<8} slope~{approx:.6f}  error={abs(approx-np.cos(x0)):.2e}')\n" +
            "print('exact cos(1.0) =', np.cos(1.0))",
        },
      ],
      scenario: {
        title: "Why an inductor 'fights' sudden current changes",
        body:
          "<p>An inductor obeys \\( v_L = L\\frac{di}{dt} \\). If you try to change the current through it instantaneously, \\( \\frac{di}{dt} \\) becomes enormous, so the induced voltage spikes to oppose the change. This is exactly why flipping a switch on an inductive load (a motor, a relay) can produce a damaging voltage spike — and why engineers add flyback diodes to protect circuits.</p>" +
          "<p>The behavior isn't intuition; it's the derivative made physical. Reading \\( v = L\\,di/dt \\), you immediately know inductors resist <em>changes</em> in current, just as \\( i = C\\,dv/dt \\) tells you capacitors resist changes in voltage. Every reactive component's behavior — and all of AC circuit analysis — flows from understanding what a derivative means. This is the payoff of calculus for an electrical engineer.</p>",
      },
      takeaways: [
        "The derivative is the instantaneous rate of change (a limit of slopes).",
        "Master the power, product, quotient, and chain rules and the basic derivatives.",
        "In EE, current i = dq/dt, inductor v = L·di/dt, capacitor i = C·dv/dt.",
        "Setting f'(x)=0 finds maxima/minima — peak power, optimal operating points.",
      ],
      exercises: [
        {
          id: "m1l1q1",
          type: "mc",
          q: "The voltage across an inductor is \\( v_L = L\\,\\frac{di}{dt} \\). What does this imply physically?",
          choices: [
            "Inductors resist changes in current (a fast di/dt causes a large voltage)",
            "Inductors store charge",
            "Voltage equals current times L",
            "Inductors only work with DC",
          ],
          answer: 0,
          explain: "Because voltage is proportional to the rate of change of current, sudden current changes create large voltages — inductors oppose di/dt.",
        },
        {
          id: "m1l1q2",
          type: "mc",
          q: "Using the chain rule, \\( \\frac{d}{dt}\\sin(\\omega t) \\) equals:",
          choices: ["\\( \\cos(\\omega t) \\)", "\\( \\omega\\cos(\\omega t) \\)", "\\( -\\sin(\\omega t) \\)", "\\( \\omega t\\cos(\\omega t) \\)"],
          answer: 1,
          explain: "The chain rule brings down the inner derivative ω: d/dt sin(ωt) = ω·cos(ωt) — ubiquitous in AC analysis.",
        },
        {
          id: "m1l1q3",
          type: "mc",
          q: "Current is defined in terms of charge as:",
          choices: ["\\( i = q\\,t \\)", "\\( i = \\frac{dq}{dt} \\)", "\\( i = \\int q\\,dt \\)", "\\( i = \\frac{dt}{dq} \\)"],
          answer: 1,
          explain: "Current is the time-rate of change of charge, i = dq/dt.",
        },
      ],
    },
    {
      id: "m1l2",
      title: "Integration: Accumulation & Energy",
      minutes: 16,
      concept:
        "<p><strong>Integration</strong> is the inverse of differentiation and represents accumulation — the area under a curve. The <strong>Fundamental Theorem of Calculus</strong> links the two: \\( \\int_a^b f'(x)\\,dx = f(b)-f(a) \\).</p>" +
        "<p>Key tools: the power rule for integrals \\( \\int x^n dx = \\frac{x^{n+1}}{n+1}+C \\), <strong>integration by parts</strong> \\( \\int u\\,dv = uv - \\int v\\,du \\), and <strong>substitution</strong>. Definite integrals give totals over an interval.</p>" +
        "<p>In EE, integration accumulates quantities over time. Charge is the integral of current, \\( q(t)=\\int i\\,dt \\). The energy delivered by a source is the integral of power, \\( W = \\int p\\,dt = \\int vi\\,dt \\). The <strong>average</strong> and <strong>RMS (root-mean-square)</strong> values of a signal — essential for AC power — are integrals: \\( V_{\\text{rms}} = \\sqrt{\\frac{1}{T}\\int_0^T v(t)^2\\,dt} \\). For a sinusoid of amplitude \\(V_m\\), this famously gives \\( V_{\\text{rms}} = V_m/\\sqrt{2} \\). Integration is how instantaneous quantities become the totals and effective values engineers actually measure and bill for.</p>",
      terms: [
        { term: "integral", def: "Accumulation / area under a curve; the inverse of the derivative." },
        { term: "Fundamental Theorem", def: "∫ₐᵇ f'(x)dx = f(b) − f(a): links derivatives and integrals." },
        { term: "energy W = ∫p dt", def: "Energy is the time-integral of power (p = vi)." },
        { term: "RMS value", def: "√(mean of the square); for a sinusoid, V_rms = V_m/√2." },
      ],
      code: [
        {
          caption: "Compute the RMS value of a sinusoid numerically (should be amplitude/√2)",
          code:
            "import numpy as np\n\n" +
            "Vm = 170.0                      # peak (US wall outlet ~120 V rms)\n" +
            "t = np.linspace(0, 1/60, 100000)   # one 60 Hz period\n" +
            "v = Vm * np.sin(2*np.pi*60*t)\n\n" +
            "Vrms = np.sqrt(np.mean(v**2))   # discrete form of sqrt((1/T)∫v^2 dt)\n" +
            "print('numerical V_rms =', round(Vrms, 2))\n" +
            "print('formula  Vm/sqrt(2) =', round(Vm/np.sqrt(2), 2))",
        },
      ],
      scenario: {
        title: "Why your wall outlet is '120 V' when the peak is 170 V",
        body:
          "<p>US household voltage is quoted as 120 V, yet an oscilloscope shows it peaking at about ±170 V. The quoted value is the <strong>RMS</strong>, \\( V_{\\text{rms}} = V_m/\\sqrt{2} = 170/\\sqrt{2} \\approx 120 \\). RMS is defined by an integral — the square root of the average of the squared signal — because it's the equivalent DC voltage that would deliver the same average power to a resistor.</p>" +
          "<p>This isn't a convention pulled from thin air; it falls directly out of integrating \\(v(t)^2\\) over a period. Average power, energy bills, and equipment ratings all use RMS precisely because integration turns a wiggling waveform into the single effective number that matters for power. Calculus is literally what your utility company bills you with — and the run-it-yourself lab confirms the √2 factor.</p>",
      },
      takeaways: [
        "Integration is accumulation (area); the Fundamental Theorem ties it to differentiation.",
        "Know the power rule, integration by parts, and substitution.",
        "In EE: charge q = ∫i dt, energy W = ∫p dt = ∫vi dt.",
        "RMS = √(mean of square); for a sinusoid V_rms = V_m/√2 — the basis of AC power.",
      ],
      exercises: [
        {
          id: "m1l2q1",
          type: "mc",
          q: "The energy delivered by an electrical source over time is:",
          choices: [
            "\\( W = vi \\)",
            "\\( W = \\int p\\,dt = \\int vi\\,dt \\)",
            "\\( W = \\frac{dp}{dt} \\)",
            "\\( W = p/t \\)",
          ],
          answer: 1,
          explain: "Power is the rate of energy transfer, so energy is the time-integral of power, W = ∫vi dt.",
        },
        {
          id: "m1l2q2",
          type: "mc",
          q: "For a sinusoid of amplitude \\(V_m\\), the RMS value is:",
          choices: ["\\( V_m \\)", "\\( V_m/2 \\)", "\\( V_m/\\sqrt{2} \\)", "\\( 2V_m \\)"],
          answer: 2,
          explain: "Integrating v² over a period and taking the root gives V_rms = V_m/√2 ≈ 0.707 V_m.",
        },
        {
          id: "m1l2q3",
          type: "mc",
          q: "The Fundamental Theorem of Calculus states that \\( \\int_a^b f'(x)\\,dx \\) equals:",
          choices: ["\\( f'(b)-f'(a) \\)", "\\( f(b)-f(a) \\)", "\\( f(b)+f(a) \\)", "0 always"],
          answer: 1,
          explain: "The net change of f equals the integral of its derivative: f(b) − f(a).",
        },
        {
          id: "m1l2q4",
          type: "mc",
          q: "Why is RMS (not the simple average) used for AC voltage/current?",
          choices: [
            "The simple average of a sinusoid is zero, while RMS gives the equivalent DC value delivering the same power",
            "RMS is easier to compute",
            "They are identical",
            "RMS ignores the waveform",
          ],
          answer: 0,
          explain: "A sinusoid averages to zero; RMS captures the effective heating/power-equivalent value.",
        },
      ],
    },
    {
      id: "m1l3",
      title: "Multivariable & Vector Calculus",
      minutes: 17,
      concept:
        "<p>Real engineering quantities vary in space and time, so we need calculus of several variables. The <strong>partial derivative</strong> \\( \\frac{\\partial f}{\\partial x} \\) measures change in one variable holding others fixed. The <strong>gradient</strong> \\( \\nabla f = \\left(\\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}, \\frac{\\partial f}{\\partial z}\\right) \\) points in the direction of steepest increase.</p>" +
        "<p><strong>Multiple integrals</strong> (\\( \\iint, \\iiint \\)) accumulate over areas and volumes. For vector fields \\( \\mathbf{F} \\), three operations are central — and they are <em>exactly</em> the language of electromagnetics (Module 12):</p>" +
        "<ul>" +
        "<li><strong>Divergence</strong> \\( \\nabla\\cdot\\mathbf{F} \\): net outflow from a point (sources/sinks). Gauss's law: \\( \\nabla\\cdot\\mathbf{E} = \\rho/\\varepsilon_0 \\).</li>" +
        "<li><strong>Curl</strong> \\( \\nabla\\times\\mathbf{F} \\): local rotation/circulation. Faraday's law: \\( \\nabla\\times\\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t} \\).</li>" +
        "<li><strong>Line &amp; surface integrals</strong>: \\( \\oint \\mathbf{F}\\cdot d\\mathbf{l} \\) and \\( \\iint \\mathbf{F}\\cdot d\\mathbf{A} \\), used to state circulation and flux.</li>" +
        "</ul>" +
        "<p>The great integral theorems (Gauss's divergence theorem, Stokes' theorem) connect these. You don't need to master all of EM now — but recognizing gradient, divergence, and curl as rates of change in space is what makes Maxwell's equations readable later.</p>",
      terms: [
        { term: "partial derivative", def: "∂f/∂x: rate of change in one variable, holding others fixed." },
        { term: "gradient ∇f", def: "Vector of partials; points toward steepest increase." },
        { term: "divergence ∇·F", def: "Net outflow at a point (sources/sinks); appears in Gauss's law." },
        { term: "curl ∇×F", def: "Local rotation/circulation of a field; appears in Faraday's/Ampère's laws." },
      ],
      scenario: {
        title: "Reading Maxwell's equations as calculus",
        body:
          "<p>Maxwell's four equations — the foundation of all electromagnetics, antennas, and wireless — are written entirely in vector calculus. \\( \\nabla\\cdot\\mathbf{E} = \\rho/\\varepsilon_0 \\) says electric field <em>diverges</em> from charge (charges are sources). \\( \\nabla\\times\\mathbf{E} = -\\partial\\mathbf{B}/\\partial t \\) says a changing magnetic field <em>curls</em> up an electric field (the principle behind every generator and transformer).</p>" +
          "<p>To an engineer who understands divergence and curl as 'spreading out from a point' and 'circulating around a point,' these equations tell a physical story rather than being abstract symbols. That's why this lesson matters: the vector calculus you learn here is the literal grammar of Module 12 and graduate electromagnetics (Module 19). Investing in gradient, divergence, and curl now pays off across the entire EE curriculum.</p>",
      },
      takeaways: [
        "Partial derivatives handle functions of several variables; the gradient points uphill steepest.",
        "Multiple integrals accumulate over areas and volumes.",
        "Divergence = net outflow (sources); curl = local rotation (circulation).",
        "These operations are the exact language of Maxwell's equations and electromagnetics.",
      ],
      exercises: [
        {
          id: "m1l3q1",
          type: "mc",
          q: "The gradient \\( \\nabla f \\) of a scalar field points in the direction of:",
          choices: ["Steepest decrease", "Steepest increase", "Zero change", "Constant value"],
          answer: 1,
          explain: "∇f points toward the steepest increase of f; its magnitude is the rate of that increase.",
        },
        {
          id: "m1l3q2",
          type: "mc",
          q: "In electromagnetics, divergence \\( \\nabla\\cdot\\mathbf{E} \\) physically represents:",
          choices: [
            "The rotation of the field",
            "The net outflow from a point — i.e., the presence of sources (charge)",
            "The field's magnitude",
            "The time derivative",
          ],
          answer: 1,
          explain: "Divergence measures net outflow; Gauss's law ties ∇·E to charge density (sources).",
        },
        {
          id: "m1l3q3",
          type: "mc",
          q: "Faraday's law \\( \\nabla\\times\\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t} \\) uses the curl to express that:",
          choices: [
            "A static charge creates a field",
            "A changing magnetic field induces a circulating electric field",
            "Current is conserved",
            "Energy is stored",
          ],
          answer: 1,
          explain: "Curl captures circulation; Faraday's law says a time-varying B field curls up an E field — the basis of generators.",
        },
        {
          id: "m1l3q4",
          type: "mc",
          q: "A partial derivative \\( \\frac{\\partial f}{\\partial x} \\) measures the change in \\(f\\):",
          choices: [
            "With respect to x while holding other variables fixed",
            "With respect to all variables at once",
            "Only at the origin",
            "Over a closed loop",
          ],
          answer: 0,
          explain: "Partial derivatives vary one variable at a time, treating the others as constant.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m1quiz1",
      type: "mc",
      q: "Which EE relationship correctly uses a derivative?",
      choices: [
        "Capacitor: \\( i_C = C\\,\\frac{dv}{dt} \\)",
        "Capacitor: \\( i_C = C v \\)",
        "Inductor: \\( v_L = L\\,i \\)",
        "Current: \\( i = \\int q\\,dt \\)",
      ],
      answer: 0,
      explain: "A capacitor's current is proportional to the rate of change of voltage: i = C·dv/dt.",
    },
    {
      id: "m1quiz2",
      type: "mc",
      q: "Energy delivered over time is the integral of:",
      choices: ["Voltage", "Current", "Power (p = vi)", "Resistance"],
      answer: 2,
      explain: "W = ∫p dt = ∫vi dt — energy is accumulated power.",
    },
    {
      id: "m1quiz3",
      type: "mc",
      q: "The RMS value of a sinusoid with peak \\(V_m\\) is:",
      choices: ["\\(V_m\\)", "\\(V_m/\\sqrt{2}\\)", "\\(V_m\\sqrt{2}\\)", "0"],
      answer: 1,
      explain: "V_rms = V_m/√2, derived by integrating v² over a period.",
    },
    {
      id: "m1quiz4",
      type: "mc",
      q: "Divergence and curl are operations on:",
      choices: ["Scalars only", "Vector fields", "Matrices", "Complex numbers"],
      answer: 1,
      explain: "Divergence (∇·F) and curl (∇×F) act on vector fields — central to electromagnetics.",
    },
    {
      id: "m1quiz5",
      type: "mc",
      q: "The chain rule gives \\( \\frac{d}{dt}e^{-t/\\tau} \\) equal to:",
      choices: ["\\( e^{-t/\\tau} \\)", "\\( -\\frac{1}{\\tau}e^{-t/\\tau} \\)", "\\( \\tau e^{-t/\\tau} \\)", "\\( -t\\,e^{-t/\\tau} \\)"],
      answer: 1,
      explain: "The inner derivative −1/τ multiplies: d/dt e^(−t/τ) = −(1/τ)e^(−t/τ) — the form of RC/RL transients.",
    },
    {
      id: "m1quiz6",
      type: "multi",
      q: "Which appear directly in later EE courses as applications of this module? (Select all that apply.)",
      choices: [
        "Derivatives in capacitor/inductor laws",
        "Integrals for energy and RMS",
        "Divergence/curl in Maxwell's equations",
        "None of these",
      ],
      answer: [0, 1, 2],
      explain: "Differentiation (reactive components), integration (energy/RMS), and vector calculus (EM) all recur throughout EE.",
    },
  ],
});
