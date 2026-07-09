COURSE.modules.push({
  id: "m12",
  num: 12,
  title: "Electromagnetic Waves & Fields",
  source: "ECE-UY 3604 — Electromagnetic Waves",
  summary:
    "Electromagnetics governs how energy and information travel through space and along conductors. This module builds on the vector calculus of Module 1 and the physics of Module 6: Maxwell's equations and the wave they produce, electromagnetic wave propagation, and the transmission lines and antennas that carry and radiate signals.",
  lessons: [
    {
      id: "m12l1",
      title: "Maxwell's Equations & the Wave Equation",
      minutes: 16,
      concept:
        "<p>Four equations describe all classical electromagnetism — <strong>Maxwell's equations</strong> (Module 6, now in working form):</p>" +
        "<ul>" +
        "<li>Gauss (electric): \\( \\nabla\\cdot\\mathbf{E} = \\rho/\\varepsilon_0 \\) — charges are field sources.</li>" +
        "<li>Gauss (magnetic): \\( \\nabla\\cdot\\mathbf{B} = 0 \\) — no magnetic monopoles.</li>" +
        "<li>Faraday: \\( \\nabla\\times\\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t} \\) — a changing B makes E circulate.</li>" +
        "<li>Ampère–Maxwell: \\( \\nabla\\times\\mathbf{B} = \\mu_0\\mathbf{J} + \\mu_0\\varepsilon_0\\frac{\\partial \\mathbf{E}}{\\partial t} \\) — currents and changing E make B circulate.</li>" +
        "</ul>" +
        "<p>Maxwell's crucial insight: a changing electric field creates a magnetic field, and a changing magnetic field creates an electric field. In empty space, combining Faraday and Ampère–Maxwell yields the <strong>wave equation</strong>: self-sustaining <strong>electromagnetic waves</strong> that propagate at speed \\( c = 1/\\sqrt{\\mu_0\\varepsilon_0} \\approx 3\\times10^8 \\) m/s — the speed of light. Light, radio, microwaves, and X-rays are all EM waves differing only in frequency. These equations, written in the vector calculus of Module 1, are the foundation of all wireless, optics, and high-frequency engineering.</p>",
      terms: [
        { term: "Maxwell's equations", def: "The four laws governing E and B fields and their interplay." },
        { term: "displacement current", def: "Maxwell's term μ₀ε₀ ∂E/∂t letting changing E fields source B — key to waves." },
        { term: "wave equation", def: "Maxwell's equations in free space yield self-propagating EM waves." },
        { term: "speed of light c", def: "c = 1/√(μ₀ε₀) ≈ 3×10⁸ m/s; all EM waves travel at c in vacuum." },
      ],
      scenario: {
        title: "Maxwell predicted radio before anyone built one",
        body:
          "<p>In the 1860s, Maxwell unified electricity and magnetism into four equations and noticed they implied something astonishing: self-sustaining waves of electric and magnetic fields traveling at exactly the measured speed of light. He concluded light itself is an electromagnetic wave — and that other frequencies should exist. Decades later Hertz generated and detected radio waves, confirming the prediction, and Marconi turned it into wireless telegraphy.</p>" +
          "<p>This is one of the great triumphs of physics-as-engineering-foundation: a mathematical insight (a changing E field sources B, and vice versa, via the displacement-current term) predicted an entire technology. Every wireless device, from Wi-Fi to 5G to radar (Module 15), is engineered radio waves — Maxwell's equations made physical. The vector calculus of Module 1 is the literal language of this prediction, which is why it pervades the EE curriculum.</p>",
      },
      takeaways: [
        "Maxwell's four equations govern E and B fields and their mutual generation.",
        "The displacement-current term lets changing E fields source B — completing the picture.",
        "In free space they yield a wave equation: self-propagating EM waves at speed c = 1/√(μ₀ε₀).",
        "Light, radio, microwaves, X-rays are all EM waves differing only in frequency.",
      ],
      exercises: [
        {
          id: "m12l1q1",
          type: "mc",
          q: "Maxwell's equations predict electromagnetic waves because:",
          choices: [
            "Charges are always static",
            "A changing E field creates a B field and a changing B field creates an E field — self-sustaining",
            "Resistors dissipate energy",
            "Light has no speed",
          ],
          answer: 1,
          explain: "The mutual generation of E and B (via Faraday and the displacement current) yields self-propagating waves.",
        },
        {
          id: "m12l1q2",
          type: "mc",
          q: "The speed of electromagnetic waves in vacuum is:",
          choices: ["Different for each frequency", "\\( c = 1/\\sqrt{\\mu_0\\varepsilon_0} \\approx 3\\times10^8 \\) m/s for all of them", "Infinite", "Equal to the sound speed"],
          answer: 1,
          explain: "All EM waves travel at c in vacuum, set by the permeability and permittivity of free space.",
        },
        {
          id: "m12l1q3",
          type: "mc",
          q: "Radio waves, light, and X-rays differ fundamentally in their:",
          choices: ["Speed in vacuum", "Frequency (and wavelength)", "Need for a medium", "Direction only"],
          answer: 1,
          explain: "They are all EM waves at the same speed c, differing in frequency/wavelength.",
        },
      ],
    },
    {
      id: "m12l2",
      title: "Wave Propagation & Properties",
      minutes: 15,
      concept:
        "<p>An EM <strong>plane wave</strong> has electric and magnetic fields perpendicular to each other and to the direction of travel (a transverse wave). Key relations: wavelength and frequency satisfy \\( c = f\\lambda \\) (in vacuum); the wave carries energy with <strong>power density</strong> given by the <strong>Poynting vector</strong> \\( \\mathbf{S} = \\mathbf{E}\\times\\mathbf{H} \\).</p>" +
        "<p>Properties that matter for engineering:</p>" +
        "<ul>" +
        "<li><strong>Polarization</strong>: the orientation of the E field (linear, circular) — critical for antennas and reducing interference.</li>" +
        "<li><strong>Intrinsic impedance</strong> of free space \\( \\eta_0 \\approx 377\\,\\Omega \\): the ratio of E to H in a wave.</li>" +
        "<li>In materials, waves slow down, refract, reflect, and <strong>attenuate</strong>; higher frequencies generally penetrate less.</li>" +
        "<li><strong>Reflection, refraction, diffraction</strong> determine how signals bounce off buildings, bend around obstacles, and fade — the basis of wireless coverage and multipath.</li>" +
        "</ul>" +
        "<p>These propagation properties explain why your Wi-Fi weakens through walls, why 5G millimeter waves need many small cells, and why antenna polarization must match. Wave behavior is the bridge from Maxwell's abstract equations to the practical realities of wireless link design (Module 15).</p>",
      terms: [
        { term: "plane wave", def: "Transverse EM wave with E ⊥ B ⊥ direction of travel; c = fλ." },
        { term: "Poynting vector", def: "S = E×H: the direction and power density of energy flow." },
        { term: "polarization", def: "Orientation of the E field; must be matched by antennas." },
        { term: "reflection/refraction/attenuation", def: "How waves bounce, bend, and weaken in the environment." },
      ],
      scenario: {
        title: "Why 5G millimeter waves need a cell on every block",
        body:
          "<p>Low-frequency signals (like FM radio) travel far and bend around obstacles; high-frequency <strong>millimeter waves</strong> (used in 5G) carry far more data but are easily blocked — they attenuate strongly in air, can't penetrate walls well, and are even absorbed by rain and foliage. This is wave propagation physics: higher frequency means shorter wavelength, less diffraction around obstacles, and more attenuation.</p>" +
          "<p>The engineering consequence is concrete: 5G mmWave needs many small cell sites packed closely (often line-of-sight), while lower bands give broad coverage at lower data rates. Antenna <strong>polarization</strong> must match between transmitter and receiver, and engineers exploit (or fight) reflection and <strong>multipath</strong>. Understanding propagation turns 'the signal is weak here' into a predictable, designable phenomenon — the link between Maxwell's equations and real communication systems (Module 15).</p>",
      },
      takeaways: [
        "EM plane waves are transverse (E ⊥ B ⊥ travel), with c = fλ and energy flow given by the Poynting vector.",
        "Polarization (E-field orientation) must be matched by antennas; free space has impedance ≈377 Ω.",
        "Waves reflect, refract, diffract, and attenuate in materials; higher frequencies penetrate less.",
        "These properties explain Wi-Fi through walls, 5G mmWave cell density, and multipath — feeding Module 15.",
      ],
      exercises: [
        {
          id: "m12l2q1",
          type: "mc",
          q: "In an electromagnetic plane wave, the E and B fields are:",
          choices: [
            "Parallel to each other",
            "Perpendicular to each other and to the direction of propagation (transverse)",
            "Aligned with the travel direction",
            "Static",
          ],
          answer: 1,
          explain: "EM waves are transverse: E ⊥ B ⊥ direction of travel.",
        },
        {
          id: "m12l2q2",
          type: "mc",
          q: "Why do 5G millimeter-wave signals require many closely-spaced small cells?",
          choices: [
            "They travel infinitely far",
            "High-frequency waves attenuate strongly and don't penetrate/diffract well, limiting range",
            "They are illegal indoors",
            "They need no antennas",
          ],
          answer: 1,
          explain: "Higher frequency → more attenuation and less diffraction, so short-range line-of-sight cells are needed.",
        },
        {
          id: "m12l2q3",
          type: "mc",
          q: "The relationship between wave speed, frequency, and wavelength (in vacuum) is:",
          choices: ["\\( c = f/\\lambda \\)", "\\( c = f\\lambda \\)", "\\( c = \\lambda/f \\)", "\\( c = f+\\lambda \\)"],
          answer: 1,
          explain: "c = fλ: higher frequency means shorter wavelength at fixed speed.",
        },
      ],
    },
    {
      id: "m12l3",
      title: "Transmission Lines & Antennas",
      minutes: 16,
      concept:
        "<p>At high frequencies, wires aren't simple connections — they're <strong>transmission lines</strong> where voltage and current travel as waves. A line has a <strong>characteristic impedance</strong> \\(Z_0\\) (e.g., 50 Ω for coax, 75 Ω for cable TV). When a line isn't terminated in its \\(Z_0\\), signals <strong>reflect</strong>, causing standing waves measured by the <strong>VSWR</strong> (voltage standing-wave ratio) and the reflection coefficient \\( \\Gamma = \\frac{Z_L-Z_0}{Z_L+Z_0} \\).</p>" +
        "<p><strong>Impedance matching</strong> (making the load equal \\(Z_0\\)) maximizes power transfer and eliminates reflections — essential in RF design (Module 19), using tools like the Smith chart.</p>" +
        "<p>An <strong>antenna</strong> converts guided waves on a line into radiated EM waves in space (and vice versa). Key properties: <strong>resonant length</strong> (often ~λ/2 or λ/4), <strong>radiation pattern</strong> (directionality), <strong>gain</strong>, and <strong>impedance</strong> (which must match the feed line). The same physics governs why an antenna must be sized to the wavelength and why matching matters. Transmission lines and antennas are where electromagnetic theory becomes the hardware of wireless and high-speed digital systems — the bridge from fields to communications (Module 15) and RF circuits (Module 19).</p>",
      terms: [
        { term: "transmission line / Z₀", def: "At high frequency, wires carry waves; characteristic impedance (e.g., 50 Ω)." },
        { term: "reflection coefficient Γ", def: "Γ = (Z_L−Z₀)/(Z_L+Z₀); nonzero when load ≠ Z₀, causing reflections." },
        { term: "impedance matching", def: "Setting load = Z₀ to maximize power transfer and eliminate reflections." },
        { term: "antenna", def: "Converts guided waves to radiated EM waves; sized to ~λ/2 or λ/4, must match the feed." },
      ],
      code: [
        {
          caption: "Transmission-line reflection coefficient and matched vs. mismatched loads",
          code:
            "Z0 = 50.0\n" +
            "for ZL in [50, 75, 100, 25, 0, 1e9]:\n" +
            "    gamma = (ZL - Z0) / (ZL + Z0)\n" +
            "    vswr = (1 + abs(gamma)) / (1 - abs(gamma)) if abs(gamma) < 1 else float('inf')\n" +
            "    print(f'ZL={ZL:>10}: reflection |Gamma|={abs(gamma):.3f}  VSWR={vswr:.2f}')\n" +
            "print('ZL = Z0 = 50 ohm -> Gamma=0: perfectly matched, no reflection.')",
        },
      ],
      scenario: {
        title: "Why an antenna must be the right size — and matched",
        body:
          "<p>A Wi-Fi antenna at 2.4 GHz has a wavelength \\( \\lambda = c/f \\approx 12.5 \\) cm, so a quarter-wave antenna is about 3 cm — which is why device antennas are small, while a long-wavelength AM radio (around 300 m wavelength) needs a huge antenna or clever tricks. An antenna sized to the wavelength radiates efficiently; the wrong size doesn't. Equally important, the antenna's impedance must <strong>match</strong> the 50 Ω feed line, or power reflects back (high VSWR) instead of radiating.</p>" +
          "<p>This ties the whole module together: Maxwell's waves (Lesson 1) propagate (Lesson 2) and are launched by antennas fed through transmission lines whose impedance must match. Mismatch wastes power and can damage transmitters. These are the daily concerns of RF and wireless engineers (Modules 15, 19), and they flow directly from the electromagnetic theory built here — fields made into functioning hardware.</p>",
      },
      takeaways: [
        "At high frequency, wires are transmission lines with a characteristic impedance Z₀ (e.g., 50 Ω).",
        "Mismatch (Z_L ≠ Z₀) causes reflections (nonzero Γ, high VSWR); matching maximizes power transfer.",
        "Antennas convert guided waves to radiated waves; they're sized to the wavelength (~λ/2, λ/4) and must match the feed.",
        "Transmission lines and antennas turn EM theory into wireless/high-speed hardware (Modules 15, 19).",
      ],
      exercises: [
        {
          id: "m12l3q1",
          type: "mc",
          q: "When a transmission line's load equals its characteristic impedance \\(Z_0\\):",
          choices: [
            "Maximum reflection occurs",
            "There is no reflection (Γ = 0) — the line is matched and power transfers fully",
            "The signal stops",
            "VSWR is infinite",
          ],
          answer: 1,
          explain: "Matched load (Z_L = Z₀) gives Γ = 0: no reflection, maximum power transfer.",
        },
        {
          id: "m12l3q2",
          type: "mc",
          q: "An antenna's physical size must be related to the:",
          choices: ["Supply voltage", "Wavelength of the signal (e.g., ~λ/2 or λ/4)", "Number of transistors", "Cache size"],
          answer: 1,
          explain: "Efficient radiation requires the antenna be sized to the wavelength (resonant length).",
        },
        {
          id: "m12l3q3",
          type: "mc",
          q: "Impedance matching in RF systems is important because it:",
          choices: [
            "Increases resistance",
            "Maximizes power transfer and eliminates reflections (low VSWR)",
            "Slows the signal",
            "Removes the antenna",
          ],
          answer: 1,
          explain: "Matching prevents reflected power, transferring maximum power to the load/antenna.",
        },
        {
          id: "m12l3q4",
          type: "mc",
          q: "At high frequencies, a wire must be treated as a transmission line because:",
          choices: [
            "It melts",
            "Voltage and current propagate as waves, and reflections/impedance matter",
            "It becomes a capacitor only",
            "It stops conducting",
          ],
          answer: 1,
          explain: "When dimensions are comparable to a wavelength, wave behavior (reflections, Z₀) dominates.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m12quiz1",
      type: "mc",
      q: "Maxwell's equations predict EM waves because a changing E field creates a B field and vice versa, producing waves at:",
      choices: ["The speed of sound", "The speed of light c", "Infinite speed", "Zero speed"],
      answer: 1,
      explain: "The mutual generation yields self-propagating waves at c = 1/√(μ₀ε₀).",
    },
    {
      id: "m12quiz2",
      type: "mc",
      q: "EM plane waves are transverse, meaning E and B are:",
      choices: ["Parallel to travel", "Perpendicular to each other and to the propagation direction", "Static", "Random"],
      answer: 1,
      explain: "E ⊥ B ⊥ direction of propagation.",
    },
    {
      id: "m12quiz3",
      type: "mc",
      q: "Higher-frequency signals (e.g., 5G mmWave) generally:",
      choices: ["Travel farther and penetrate better", "Attenuate more and penetrate/diffract less, needing dense small cells", "Have no antenna requirement", "Move faster than c"],
      answer: 1,
      explain: "Higher frequency → more attenuation, less diffraction → shorter range, denser cells.",
    },
    {
      id: "m12quiz4",
      type: "mc",
      q: "A transmission line terminated in its characteristic impedance has:",
      choices: ["Maximum reflection", "Zero reflection (matched)", "Infinite VSWR", "No power transfer"],
      answer: 1,
      explain: "Matched termination (Z_L = Z₀) gives Γ = 0 — no reflection.",
    },
    {
      id: "m12quiz5",
      type: "mc",
      q: "An antenna's resonant length is determined by the signal's:",
      choices: ["Voltage", "Wavelength", "Current", "Temperature"],
      answer: 1,
      explain: "Antennas are sized to the wavelength (e.g., λ/2, λ/4) for efficient radiation.",
    },
    {
      id: "m12quiz6",
      type: "mc",
      q: "Electromagnetics directly uses which math from Module 1?",
      choices: ["Sorting", "Vector calculus (divergence, curl, gradient)", "Big-O", "Two's complement"],
      answer: 1,
      explain: "Maxwell's equations are written in divergence and curl — the vector calculus of Module 1.",
    },
  ],
});
