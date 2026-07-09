COURSE.modules.push({
  id: "m15",
  num: 15,
  title: "Communication Systems",
  source: "ECE-UY 3404 — Fundamentals of Communication Theory (restricted elective)",
  summary:
    "Communication systems move information across space and time reliably. This module covers modulation (putting information onto carriers), digital communication and the limits set by noise, and the channel capacity theorem that bounds every communication link. It synthesizes signals (Module 10), probability/noise (Module 4), and electromagnetics (Module 12).",
  lessons: [
    {
      id: "m15l1",
      title: "Modulation: Carrying Information on a Carrier",
      minutes: 16,
      concept:
        "<p>To transmit a low-frequency <strong>message</strong> (voice, data) over a channel, we impress it onto a high-frequency <strong>carrier</strong> — <strong>modulation</strong>. This enables practical antennas (sized to the carrier's wavelength, Module 12) and lets many signals share a medium at different frequencies (<strong>frequency-division multiplexing</strong>).</p>" +
        "<p>Analog schemes vary a property of the carrier \\( A\\cos(2\\pi f_c t + \\phi) \\):</p>" +
        "<ul>" +
        "<li><strong>AM</strong> (amplitude modulation): vary amplitude \\(A\\) — simple, but noise-prone.</li>" +
        "<li><strong>FM</strong> (frequency modulation): vary frequency — more noise-immune (why FM radio sounds cleaner), at the cost of bandwidth.</li>" +
        "<li><strong>PM</strong>: vary phase.</li>" +
        "</ul>" +
        "<p>Digital schemes map bits to carrier states: <strong>ASK, FSK, PSK</strong>, and <strong>QAM</strong> (combining amplitude and phase to pack many bits per symbol — the basis of Wi-Fi, cable, and LTE). A <strong>constellation diagram</strong> plots these symbol states. Modulation is fundamentally a frequency-domain operation: it shifts the message spectrum (Module 10) up to the carrier band. Understanding modulation is understanding how every wireless and wired link physically carries your data.</p>",
      terms: [
        { term: "modulation", def: "Impressing a message onto a carrier (amplitude, frequency, or phase)." },
        { term: "AM / FM / PM", def: "Vary the carrier's amplitude / frequency / phase; FM is more noise-immune than AM." },
        { term: "QAM", def: "Quadrature amplitude modulation: combine amplitude+phase to pack many bits/symbol." },
        { term: "FDM", def: "Frequency-division multiplexing: many signals share a medium in different bands." },
      ],
      scenario: {
        title: "Why FM radio sounds cleaner than AM",
        body:
          "<p>Tune between AM and FM stations and FM is noticeably crisper. The reason is how each handles <strong>noise</strong> (Module 4): AM encodes the message in the carrier's <em>amplitude</em>, exactly the property that atmospheric and electrical noise corrupts. FM encodes it in the carrier's <em>frequency</em>, which noise affects far less — so FM trades extra bandwidth for noise immunity. This is a direct, audible consequence of a modulation choice.</p>" +
          "<p>The same principle scales to digital systems: modern links use <strong>QAM</strong> to pack many bits into each symbol's amplitude-and-phase, maximizing data rate — but higher-order QAM is more vulnerable to noise, so systems adapt the modulation to channel quality (your Wi-Fi drops to a simpler scheme when the signal weakens). Modulation is the bridge between the abstract bits you want to send and the physical waves that carry them (Module 12), and the choice always balances data rate against noise robustness.</p>",
      },
      takeaways: [
        "Modulation impresses a message onto a high-frequency carrier, enabling antennas and multiplexing.",
        "AM/FM/PM vary amplitude/frequency/phase; FM trades bandwidth for noise immunity.",
        "Digital modulation (ASK/FSK/PSK/QAM) maps bits to carrier states; QAM packs many bits per symbol.",
        "Modulation shifts the message spectrum up to the carrier band — a frequency-domain operation (Module 10).",
      ],
      exercises: [
        {
          id: "m15l1q1",
          type: "mc",
          q: "The primary purpose of modulation is to:",
          choices: [
            "Encrypt data",
            "Impress a message onto a carrier so it can be transmitted (and multiplexed) efficiently",
            "Store data",
            "Reduce bit count",
          ],
          answer: 1,
          explain: "Modulation puts the message on a carrier, enabling practical antennas and frequency sharing.",
        },
        {
          id: "m15l1q2",
          type: "mc",
          q: "FM sounds cleaner than AM in the presence of noise because:",
          choices: [
            "FM uses less bandwidth",
            "Noise mainly corrupts amplitude, which AM uses; FM encodes information in frequency (more noise-immune)",
            "AM is digital",
            "FM has no carrier",
          ],
          answer: 1,
          explain: "Encoding in frequency rather than amplitude makes FM more robust to amplitude noise.",
        },
        {
          id: "m15l1q3",
          type: "mc",
          q: "QAM achieves high data rates by:",
          choices: [
            "Using only amplitude",
            "Combining amplitude and phase to carry many bits per symbol",
            "Avoiding carriers",
            "Lowering the frequency",
          ],
          answer: 1,
          explain: "QAM packs multiple bits into each symbol via amplitude+phase — but is more noise-sensitive at high orders.",
        },
      ],
    },
    {
      id: "m15l2",
      title: "Digital Communication & Noise",
      minutes: 16,
      concept:
        "<p>Modern communication is digital: information is bits, transmitted as <strong>symbols</strong>. The enemy is <strong>noise</strong> (Module 4's AWGN). At the receiver, noise blurs each symbol, and the receiver must <strong>decide</strong> which symbol was sent — a detection problem (Module 4). When it guesses wrong, a <strong>bit error</strong> occurs.</p>" +
        "<p>The key performance metric is the <strong>bit error rate (BER)</strong> as a function of <strong>signal-to-noise ratio (SNR)</strong>, often expressed as \\( E_b/N_0 \\) (energy per bit over noise density). Higher SNR → fewer errors. Higher-order modulations (more bits/symbol) achieve higher data rates but need higher SNR for the same BER — a fundamental rate-vs-reliability trade-off.</p>" +
        "<p>To approach error-free communication, systems add <strong>error-correcting codes</strong> (ECC) — redundancy that lets the receiver detect and fix errors (Hamming codes, convolutional/turbo/LDPC codes). This costs bandwidth but dramatically improves reliability, enabling the deep-space links and noisy mobile channels we rely on. Digital communication is applied probability meeting signal processing: model the noise, design the modulation and coding, and predict (and minimize) the error rate.</p>",
      terms: [
        { term: "symbol / bit error rate", def: "Bits sent as symbols; BER is the fraction received incorrectly." },
        { term: "SNR / Eb/N0", def: "Signal-to-noise ratio (energy per bit / noise density); governs BER." },
        { term: "rate vs reliability", def: "More bits/symbol = higher rate but needs higher SNR for the same BER." },
        { term: "error-correcting codes", def: "Redundancy (Hamming, LDPC, turbo) that detects/corrects errors at a bandwidth cost." },
      ],
      scenario: {
        title: "How a spacecraft sends pictures from billions of miles away",
        body:
          "<p>A probe near the edge of the solar system transmits with a few watts across billions of miles; by the time the signal reaches Earth it's astronomically weak, buried far below the noise (terrible SNR). Naively, the <strong>bit error rate</strong> would be hopeless. Yet we receive crisp images — thanks to powerful <strong>error-correcting codes</strong> that add redundancy so the receiver can reconstruct the original bits despite many errors, combined with robust low-order modulation and huge antennas.</p>" +
          "<p>This triumph rests on the digital-communication principles here: model the noise (Module 4), choose modulation and coding to hit a target BER at the available SNR, and trade data rate for reliability. The same ideas let your phone work in a weak-signal basement and let storage systems survive bit flips. Communication engineering is the art of pushing reliable information through a noisy, hostile channel — quantified precisely by SNR, BER, and coding theory.</p>",
      },
      takeaways: [
        "Digital comms send bits as symbols; noise causes the receiver to misdetect them (bit errors).",
        "BER vs SNR (Eb/N0) is the core metric — higher SNR yields fewer errors.",
        "Higher data rate (more bits/symbol) requires higher SNR for the same reliability.",
        "Error-correcting codes add redundancy to detect/fix errors, enabling reliable links over noisy channels.",
      ],
      exercises: [
        {
          id: "m15l2q1",
          type: "mc",
          q: "The bit error rate (BER) of a digital link primarily depends on:",
          choices: ["The cable color", "The signal-to-noise ratio (SNR)", "The number of antennas only", "The carrier color"],
          answer: 1,
          explain: "Higher SNR separates symbols from noise, lowering the probability of detection errors (BER).",
        },
        {
          id: "m15l2q2",
          type: "mc",
          q: "Error-correcting codes improve reliability by:",
          choices: [
            "Removing the noise physically",
            "Adding redundancy so the receiver can detect and correct errors (at a bandwidth cost)",
            "Increasing the carrier frequency",
            "Eliminating modulation",
          ],
          answer: 1,
          explain: "ECC adds structured redundancy enabling error correction — crucial for noisy/weak channels.",
        },
        {
          id: "m15l2q3",
          type: "mc",
          q: "Choosing a higher-order modulation (more bits per symbol) generally:",
          choices: [
            "Lowers the data rate",
            "Raises the data rate but requires higher SNR for the same BER",
            "Has no trade-off",
            "Eliminates errors",
          ],
          answer: 1,
          explain: "Packing more bits per symbol increases rate but demands more SNR to keep errors low — rate vs reliability.",
        },
        {
          id: "m15l2q4",
          type: "mc",
          q: "Detecting which symbol was sent from a noisy received value is fundamentally a:",
          choices: ["Sorting problem", "Probabilistic detection/decision problem (Module 4)", "Power conversion", "Routing problem"],
          answer: 1,
          explain: "The receiver makes a statistical decision among possible symbols given the noisy observation.",
        },
      ],
    },
    {
      id: "m15l3",
      title: "Channel Capacity & Information Theory",
      minutes: 14,
      concept:
        "<p>Is there a fundamental limit to how fast we can communicate reliably? <strong>Claude Shannon</strong> answered yes, founding <strong>information theory</strong>. Information is measured in <strong>bits</strong>, and the uncertainty of a source is its <strong>entropy</strong> \\( H = -\\sum p_i \\log_2 p_i \\) — the minimum average bits needed to represent it (the basis of data <strong>compression</strong>).</p>" +
        "<p>The crown jewel is the <strong>Shannon–Hartley channel capacity</strong> theorem: a channel of bandwidth \\(B\\) with signal-to-noise ratio \\( \\text{SNR} \\) has a maximum error-free data rate</p>" +
        "<p>\\[ C = B\\log_2(1+\\text{SNR}) \\quad \\text{bits/second} \\]</p>" +
        "<p>Below \\(C\\), arbitrarily reliable communication is possible (with good coding); above \\(C\\), it is not — a hard physical limit. This single equation governs every link: it says you gain capacity by widening bandwidth or improving SNR, and it explains why more spectrum and better antennas/power increase data rates. Information theory underpins all of modern communications, compression (MP3, JPEG, ZIP), and even machine learning. Shannon's capacity is to communications what the speed of light is to physics — an inviolable boundary that shapes every design.</p>",
      terms: [
        { term: "entropy H", def: "−Σ pᵢ log₂ pᵢ: information content / minimum bits to represent a source (compression limit)." },
        { term: "channel capacity", def: "C = B·log₂(1+SNR): max error-free bits/second over a channel." },
        { term: "Shannon limit", def: "Reliable communication is possible below C and impossible above it." },
        { term: "information theory", def: "Shannon's framework quantifying information, compression, and communication limits." },
      ],
      scenario: {
        title: "Why your data rate caps out — and how to raise it",
        body:
          "<p>Your home internet or cellular speed isn't arbitrary; it's bounded by Shannon's \\( C = B\\log_2(1+\\text{SNR}) \\). To go faster, a provider has exactly two physical levers: more <strong>bandwidth</strong> \\(B\\) (why carriers bid billions for spectrum and why 5G uses wide mmWave bands, Module 12) or higher <strong>SNR</strong> (more power, better antennas, closer cells, less interference). No amount of clever engineering beats this limit — it's a law, not a guideline.</p>" +
          "<p>This is the profound payoff of information theory: it tells you the maximum achievable rate and what it depends on, turning 'how fast can this link go?' into a precise calculation. The same entropy concept sets how much a file can be compressed (you can't losslessly compress below its entropy). Shannon unified communication and computation under the bit, and his capacity formula is the ceiling every communications engineer designs against — synthesizing bandwidth (Module 10) and noise/SNR (Module 4) into one elegant bound.</p>",
      },
      takeaways: [
        "Information is measured in bits; entropy H is the minimum bits to represent a source (compression limit).",
        "Shannon capacity C = B·log₂(1+SNR) is the max error-free data rate of a channel.",
        "Reliable communication is possible below C and impossible above it — a hard physical limit.",
        "To raise capacity, increase bandwidth or SNR; information theory underpins all comms and compression.",
      ],
      exercises: [
        {
          id: "m15l3q1",
          type: "mc",
          q: "The Shannon–Hartley channel capacity is given by:",
          choices: [
            "\\( C = B\\,\\text{SNR} \\)",
            "\\( C = B\\log_2(1+\\text{SNR}) \\)",
            "\\( C = \\text{SNR}/B \\)",
            "\\( C = B^2 \\)",
          ],
          answer: 1,
          explain: "C = B·log₂(1+SNR) bits/second — the maximum error-free rate.",
        },
        {
          id: "m15l3q2",
          type: "mc",
          q: "To increase a channel's capacity, you can:",
          choices: [
            "Only change the cable color",
            "Increase bandwidth B and/or improve the SNR",
            "Reduce the bandwidth",
            "Lower the SNR",
          ],
          answer: 1,
          explain: "Capacity rises with more bandwidth or higher SNR — the only two physical levers.",
        },
        {
          id: "m15l3q3",
          type: "mc",
          q: "Entropy H of a source represents:",
          choices: [
            "Its transmission power",
            "The minimum average number of bits needed to represent it (the compression limit)",
            "The carrier frequency",
            "The antenna size",
          ],
          answer: 1,
          explain: "Entropy quantifies information content; you can't losslessly compress below it.",
        },
        {
          id: "m15l3q4",
          type: "mc",
          q: "Shannon's capacity theorem says that above the capacity C, reliable communication is:",
          choices: ["Easy", "Impossible (a hard limit)", "Faster", "Cheaper"],
          answer: 1,
          explain: "Below C arbitrarily reliable communication is achievable; above C it is impossible.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m15quiz1",
      type: "mc",
      q: "Modulation is fundamentally an operation that:",
      choices: ["Stores bits", "Shifts the message spectrum up onto a carrier frequency", "Computes entropy", "Routes packets"],
      answer: 1,
      explain: "It moves the message to the carrier band (a frequency-domain shift), enabling antennas and multiplexing.",
    },
    {
      id: "m15quiz2",
      type: "mc",
      q: "FM is more noise-immune than AM because it encodes information in the carrier's:",
      choices: ["Amplitude", "Frequency", "Color", "Polarization"],
      answer: 1,
      explain: "Noise mainly corrupts amplitude; encoding in frequency (FM) resists it better.",
    },
    {
      id: "m15quiz3",
      type: "mc",
      q: "The bit error rate of a link is primarily governed by the:",
      choices: ["Number of bits", "Signal-to-noise ratio (SNR)", "Cable length only", "Carrier color"],
      answer: 1,
      explain: "Higher SNR → fewer detection errors → lower BER.",
    },
    {
      id: "m15quiz4",
      type: "mc",
      q: "Error-correcting codes trade ___ for ___.",
      choices: ["reliability; bandwidth", "bandwidth; reliability", "power; color", "frequency; time"],
      answer: 1,
      explain: "ECC adds redundancy (bandwidth cost) to gain reliability — correcting errors.",
    },
    {
      id: "m15quiz5",
      type: "mc",
      q: "Shannon capacity C = B·log₂(1+SNR) represents:",
      choices: ["The minimum data rate", "The maximum error-free data rate of a channel", "The antenna gain", "The entropy"],
      answer: 1,
      explain: "It's the hard upper limit on reliable communication rate.",
    },
    {
      id: "m15quiz6",
      type: "mc",
      q: "Communication systems synthesize which earlier modules?",
      choices: [
        "Only power systems",
        "Signals/Fourier (M10), probability/noise (M4), and electromagnetics/antennas (M12)",
        "Only digital logic",
        "None",
      ],
      answer: 1,
      explain: "Comms combine frequency-domain signals, noise modeling, and wave propagation/antennas.",
    },
  ],
});
