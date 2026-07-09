COURSE.modules.push({
  id: "m16",
  num: 16,
  title: "Power Systems & Energy Conversion",
  source: "ECE-UY 3824 — Electric Energy Conversion Systems (restricted elective)",
  summary:
    "Power engineering delivers and converts electrical energy — the grid, motors, and the power electronics in every device. This module covers AC power and power factor, transformers and the electric grid, and power electronics and motors that convert energy between forms. It applies phasors (Module 7) and electromagnetic induction (Module 6) at scale.",
  lessons: [
    {
      id: "m16l1",
      title: "AC Power: Real, Reactive & Power Factor",
      minutes: 16,
      concept:
        "<p>In AC systems, power is subtler than \\(P=VI\\) because voltage and current can be out of phase (Module 7). Three quantities matter:</p>" +
        "<ul>" +
        "<li><strong>Real power</strong> \\(P = VI\\cos\\phi\\) (watts): actual work done / energy consumed.</li>" +
        "<li><strong>Reactive power</strong> \\(Q = VI\\sin\\phi\\) (VAR): power that sloshes back and forth in inductors/capacitors, doing no net work but loading the system.</li>" +
        "<li><strong>Apparent power</strong> \\(S = VI\\) (VA): the magnitude the equipment must handle, with \\( S^2 = P^2 + Q^2 \\).</li>" +
        "</ul>" +
        "<p>The <strong>power factor</strong> \\( \\cos\\phi = P/S \\) measures efficiency of power use. A low power factor (large phase angle, common with inductive loads like motors) means lots of current for little real power — wasting capacity and incurring utility penalties. <strong>Power-factor correction</strong> (adding capacitors to cancel inductive reactive power) is a standard fix.</p>" +
        "<p>Large systems use <strong>three-phase</strong> power: three voltages 120° apart, which delivers constant total power, uses conductors efficiently, and runs motors smoothly. AC power analysis — built on the phasors and impedance of Module 7 — is the foundation of every electrical grid and industrial installation.</p>",
      terms: [
        { term: "real/reactive/apparent power", def: "P=VIcosφ (work), Q=VIsinφ (sloshing), S=VI (handled); S²=P²+Q²." },
        { term: "power factor", def: "cosφ = P/S; low PF wastes capacity (common with inductive loads)." },
        { term: "power-factor correction", def: "Adding capacitors to cancel inductive reactive power." },
        { term: "three-phase", def: "Three voltages 120° apart; constant power, efficient, smooth for motors." },
      ],
      code: [
        {
          caption: "Compute real/reactive/apparent power and power factor from phase angle",
          code:
            "import numpy as np\n\n" +
            "V, I = 240.0, 10.0\n" +
            "for phi_deg in [0, 30, 60]:\n" +
            "    phi = np.radians(phi_deg)\n" +
            "    P = V*I*np.cos(phi)      # real power (W)\n" +
            "    Q = V*I*np.sin(phi)      # reactive power (VAR)\n" +
            "    S = V*I                  # apparent power (VA)\n" +
            "    print(f'phi={phi_deg:2d}deg: P={P:6.1f} W  Q={Q:6.1f} VAR  S={S:.0f} VA  PF={P/S:.3f}')\n" +
            "print('Larger phase angle -> lower power factor -> more current for the same real power.')",
        },
      ],
      scenario: {
        title: "Why factories get charged for a low power factor",
        body:
          "<p>A factory full of motors (inductive loads) draws current that lags the voltage, giving a low <strong>power factor</strong> — say 0.7. To deliver the real power it actually uses, the utility must supply much more current (and the wires, transformers, and generators must carry it) than the useful work requires. Utilities therefore penalize low power factor, and factories install <strong>capacitor banks</strong> for <strong>power-factor correction</strong>, canceling the motors' reactive power and bringing PF near 1.0 — cutting current, losses, and bills.</p>" +
          "<p>This is AC power theory paying off directly in dollars and efficiency, all stemming from the phase relationship between voltage and current (Module 7). The distinction between real power (what does work) and reactive power (what merely circulates) is central to running any large electrical installation or grid. Phasors and impedance, applied at megawatt scale, become the economics and engineering of power delivery.</p>",
      },
      takeaways: [
        "AC power splits into real (P, work), reactive (Q, sloshing), and apparent (S, handled); S²=P²+Q².",
        "Power factor cosφ = P/S; low PF (inductive loads) wastes capacity and incurs penalties.",
        "Power-factor correction adds capacitors to cancel inductive reactive power.",
        "Three-phase power delivers constant power efficiently and runs motors smoothly.",
      ],
      exercises: [
        {
          id: "m16l1q1",
          type: "mc",
          q: "Real power (the power that does actual work) is given by:",
          choices: ["\\( VI \\)", "\\( VI\\cos\\phi \\)", "\\( VI\\sin\\phi \\)", "\\( V/I \\)"],
          answer: 1,
          explain: "P = VIcosφ (watts); the cosφ factor is the power factor.",
        },
        {
          id: "m16l1q2",
          type: "mc",
          q: "A low power factor is undesirable because it:",
          choices: [
            "Reduces voltage permanently",
            "Requires more current (and infrastructure) to deliver the same real power, wasting capacity",
            "Increases real power for free",
            "Eliminates reactive power",
          ],
          answer: 1,
          explain: "Low PF means high current for little real power — wasting capacity and incurring utility penalties.",
        },
        {
          id: "m16l1q3",
          type: "mc",
          q: "Power-factor correction for inductive loads typically uses:",
          choices: ["Added resistors", "Added capacitors to cancel inductive reactive power", "More motors", "Higher frequency"],
          answer: 1,
          explain: "Capacitors supply leading reactive power that cancels the lagging reactive power of inductive loads.",
        },
        {
          id: "m16l1q4",
          type: "mc",
          q: "Three-phase power is widely used because it:",
          choices: [
            "Uses only one wire",
            "Delivers nearly constant total power, uses conductors efficiently, and runs motors smoothly",
            "Has no reactive power",
            "Is DC",
          ],
          answer: 1,
          explain: "Three 120°-offset phases give constant power and efficient, smooth operation — ideal for the grid and motors.",
        },
      ],
    },
    {
      id: "m16l2",
      title: "Transformers & the Electric Grid",
      minutes: 15,
      concept:
        "<p>The <strong>transformer</strong> — a direct application of Faraday's law (Module 6) — changes AC voltage levels via two magnetically-coupled coils. The voltage ratio equals the turns ratio: \\( \\frac{V_1}{V_2} = \\frac{N_1}{N_2} \\), and (ideally) power is conserved, so current scales inversely.</p>" +
        "<p>Transformers are why the <strong>grid</strong> uses AC. Transmission loss in a wire is \\( P_{loss}=I^2R \\), so to send power efficiently over long distances you want <em>low current</em> — hence <em>high voltage</em> (hundreds of kV). Transformers step voltage way up for transmission and back down for safe distribution and use. This 'war of currents' is why Tesla/Westinghouse's AC beat Edison's DC for the grid: only AC could be easily transformed to high voltage.</p>" +
        "<p>The modern grid is a vast interconnected system: generation → step-up transformer → high-voltage transmission → substations → step-down → distribution → your home. Engineers manage <strong>load balancing</strong>, frequency regulation (keeping 60 Hz), stability, and increasingly the integration of renewable and DC sources (via power electronics, Lesson 3). The transformer, born from electromagnetic induction, is the device that made large-scale electrification possible.</p>",
      terms: [
        { term: "transformer", def: "Changes AC voltage via coupled coils; V₁/V₂ = N₁/N₂ (turns ratio)." },
        { term: "I²R loss", def: "Transmission loss; minimized by sending power at high voltage / low current." },
        { term: "step-up/step-down", def: "Raise voltage for transmission, lower it for safe use." },
        { term: "the grid", def: "Generation → transmission (high voltage) → distribution → load, kept at constant frequency." },
      ],
      scenario: {
        title: "Why power lines run at hundreds of thousands of volts",
        body:
          "<p>To send 100 MW across a state, you could use moderate voltage and enormous current — but transmission loss \\(I^2R\\) would waste a huge fraction as heat in the wires. Instead, a <strong>step-up transformer</strong> raises the voltage to, say, 345 kV, which (at the same power) slashes the current by the same factor, cutting \\(I^2R\\) losses by that factor <em>squared</em>. Near cities, <strong>step-down transformers</strong> bring it back to safe levels for distribution.</p>" +
          "<p>This is the entire reason the grid is AC: transformers (Faraday's law, Module 6) make voltage conversion trivial for AC, enabling efficient long-distance transmission — something Edison's DC couldn't do in the 1890s. Every time you use electricity, it has passed through several transformers. The humble device that steps voltage up and down, rooted in electromagnetic induction, is what made it possible to generate power far away and deliver it to millions — the backbone of modern civilization.</p>",
      },
      takeaways: [
        "A transformer changes AC voltage by the turns ratio (V₁/V₂ = N₁/N₂), conserving power.",
        "Transmission loss is I²R, so high-voltage/low-current transmission is far more efficient.",
        "Transformers step voltage up for transmission and down for use — the reason the grid is AC.",
        "The grid is an interconnected generation→transmission→distribution system kept at constant frequency.",
      ],
      exercises: [
        {
          id: "m16l2q1",
          type: "mc",
          q: "A transformer's voltage ratio equals its:",
          choices: ["Power ratio", "Turns ratio (N₁/N₂)", "Resistance ratio", "Frequency ratio"],
          answer: 1,
          explain: "V₁/V₂ = N₁/N₂; power is (ideally) conserved, so current scales inversely.",
        },
        {
          id: "m16l2q2",
          type: "mc",
          q: "Power is transmitted at high voltage to:",
          choices: [
            "Make wires thicker",
            "Reduce current and thus minimize I²R transmission losses",
            "Increase reactive power",
            "Avoid using transformers",
          ],
          answer: 1,
          explain: "High voltage means low current for the same power, drastically cutting I²R losses.",
        },
        {
          id: "m16l2q3",
          type: "mc",
          q: "The transformer is fundamentally an application of:",
          choices: ["Ohm's law", "Faraday's law of electromagnetic induction", "Gauss's law", "Two's complement"],
          answer: 1,
          explain: "Coupled coils transfer energy via a changing magnetic flux — Faraday's law (Module 6).",
        },
        {
          id: "m16l2q4",
          type: "mc",
          q: "The grid uses AC primarily because:",
          choices: [
            "AC is safer at all voltages",
            "Transformers easily change AC voltage levels, enabling efficient long-distance transmission",
            "DC cannot carry power",
            "AC needs no generators",
          ],
          answer: 1,
          explain: "Easy AC voltage transformation (impossible for simple DC then) enabled efficient high-voltage transmission.",
        },
      ],
    },
    {
      id: "m16l3",
      title: "Power Electronics & Motors",
      minutes: 15,
      concept:
        "<p><strong>Power electronics</strong> uses switching semiconductor devices (power MOSFETs, IGBTs — Module 9) to convert electrical energy between forms efficiently. The core converters:</p>" +
        "<ul>" +
        "<li><strong>Rectifier</strong> (AC→DC): diodes/controlled switches, as in power supplies (Module 9).</li>" +
        "<li><strong>Inverter</strong> (DC→AC): synthesizes AC from DC — essential for solar panels feeding the grid, motor drives, and UPS.</li>" +
        "<li><strong>DC-DC converter</strong> (buck/boost): steps DC voltage up or down efficiently using switching + inductors/capacitors and <strong>PWM</strong> (Module 13) — in every phone charger and laptop.</li>" +
        "</ul>" +
        "<p>Switching converters achieve high efficiency (>90%) by switching devices fully on/off rather than dissipating energy as a linear regulator would. <strong>Motors</strong> convert electrical to mechanical energy via the Lorentz force and induction (Module 6): DC motors, AC induction motors, and brushless motors driven by inverters. <strong>Generators</strong> do the reverse (Faraday's law). Power electronics is the fast-growing heart of electric vehicles, renewable energy, and efficient devices — where the semiconductor switching of Module 9 meets the energy conversion of Module 6 to control the flow of power itself.</p>",
      terms: [
        { term: "rectifier / inverter", def: "AC→DC / DC→AC conversion (inverters enable solar, motor drives, UPS)." },
        { term: "DC-DC converter", def: "Buck/boost steps DC voltage down/up efficiently via switching + PWM." },
        { term: "switching efficiency", def: "Switching devices fully on/off wastes little power (>90%) vs. linear regulators." },
        { term: "motor / generator", def: "Convert electrical↔mechanical energy via Lorentz force and induction (Module 6)." },
      ],
      scenario: {
        title: "The power electronics inside an electric vehicle",
        body:
          "<p>An electric vehicle is a showcase of power electronics. A <strong>rectifier</strong> (or onboard charger) converts AC from the wall to DC to charge the battery. A <strong>DC-DC converter</strong> steps the battery voltage to levels needed by various systems. An <strong>inverter</strong> converts the battery's DC into precisely-controlled AC to drive the traction <strong>motor</strong> (whose speed/torque is regulated by varying the inverter's output — feedback control, Module 14). During braking, the motor acts as a <strong>generator</strong>, recovering energy back into the battery (regenerative braking).</p>" +
          "<p>Every conversion is done by fast-switching semiconductor devices (Module 9) controlled by PWM (Module 13) for high efficiency — wasting little energy as heat. This is where the whole curriculum converges on a world-changing application: semiconductors, electromagnetic energy conversion, control, and embedded systems together enable EVs, solar inverters, and efficient power everywhere. Power electronics is one of the most impactful and fastest-growing areas of electrical engineering.</p>",
      },
      takeaways: [
        "Power electronics converts energy (rectifier AC→DC, inverter DC→AC, DC-DC buck/boost) via fast switching.",
        "Switching (fully on/off) plus PWM achieves high efficiency, unlike dissipative linear regulators.",
        "Motors convert electrical→mechanical (Lorentz/induction); generators do the reverse (Faraday).",
        "Power electronics powers EVs, renewables, and efficient devices — uniting Modules 6, 9, 13, 14.",
      ],
      exercises: [
        {
          id: "m16l3q1",
          type: "mc",
          q: "An inverter converts:",
          choices: ["AC to DC", "DC to AC", "DC to higher DC only", "AC to light"],
          answer: 1,
          explain: "Inverters synthesize AC from DC — essential for solar-to-grid, motor drives, and UPS.",
        },
        {
          id: "m16l3q2",
          type: "mc",
          q: "Switching power converters achieve high efficiency because they:",
          choices: [
            "Dissipate energy as heat continuously",
            "Switch devices fully on/off (little power lost), unlike linear regulators",
            "Use no semiconductors",
            "Run at DC only",
          ],
          answer: 1,
          explain: "Fully-on/fully-off switching wastes minimal power, reaching >90% efficiency.",
        },
        {
          id: "m16l3q3",
          type: "mc",
          q: "A DC-DC buck/boost converter is found in:",
          choices: ["Every phone charger/laptop, to step DC voltage efficiently", "Only power plants", "Antennas", "Hash tables"],
          answer: 0,
          explain: "Buck/boost converters efficiently step DC voltages in countless devices via switching + PWM.",
        },
        {
          id: "m16l3q4",
          type: "mc",
          q: "An electric motor converts electrical energy to mechanical energy using:",
          choices: ["Rectification", "The Lorentz force / electromagnetic induction (Module 6)", "Two's complement", "Caching"],
          answer: 1,
          explain: "Motors exploit forces on current-carrying conductors in magnetic fields (Module 6 physics).",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m16quiz1",
      type: "mc",
      q: "The power factor is defined as:",
      choices: ["S/P", "cosφ = P/S (real over apparent power)", "Q/P", "VI"],
      answer: 1,
      explain: "Power factor cosφ = P/S; low PF means inefficient use of supplied capacity.",
    },
    {
      id: "m16quiz2",
      type: "mc",
      q: "Reactive power (Q):",
      choices: [
        "Does the actual work",
        "Sloshes back and forth in inductors/capacitors, doing no net work but loading the system",
        "Equals apparent power",
        "Is always zero",
      ],
      answer: 1,
      explain: "Reactive power circulates without net work, yet the infrastructure must carry it.",
    },
    {
      id: "m16quiz3",
      type: "mc",
      q: "Power is transmitted at high voltage to:",
      choices: ["Increase current", "Reduce current and minimize I²R losses", "Avoid transformers", "Increase reactive power"],
      answer: 1,
      explain: "High voltage → low current → much lower I²R transmission loss.",
    },
    {
      id: "m16quiz4",
      type: "mc",
      q: "A transformer works by which principle?",
      choices: ["Ohm's law", "Faraday's law of induction (coupled coils)", "Gauss's law", "Shannon capacity"],
      answer: 1,
      explain: "Magnetically coupled coils transfer energy via changing flux — Faraday's law.",
    },
    {
      id: "m16quiz5",
      type: "mc",
      q: "An inverter is essential in solar power systems because it:",
      choices: ["Stores energy", "Converts the panels' DC into grid-compatible AC", "Increases sunlight", "Rectifies AC"],
      answer: 1,
      explain: "Solar panels produce DC; an inverter converts it to AC for the grid/home.",
    },
    {
      id: "m16quiz6",
      type: "mc",
      q: "Power electronics in an EV unites which areas?",
      choices: [
        "Only embedded systems",
        "Semiconductors (M9), energy conversion (M6), control (M14), and embedded/PWM (M13)",
        "Only communications",
        "None",
      ],
      answer: 1,
      explain: "EV power systems combine switching devices, electromagnetic conversion, control, and embedded PWM.",
    },
  ],
});
