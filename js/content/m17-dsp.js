COURSE.modules.push({
  id: "m17",
  num: 17,
  title: "Digital Signal Processing (Graduate)",
  source: "ECE-GY 6113 — Digital Signal Processing I (MS core)",
  summary:
    "DSP processes signals as numbers, enabling the audio, image, radar, and communications systems of the modern world. This graduate module covers sampling and the discrete-time domain, the z-transform and digital filter design, and the DFT/FFT for spectral analysis — extending Signals & Systems (Module 10) into the digital realm.",
  lessons: [
    {
      id: "m17l1",
      title: "Sampling, Aliasing & the Nyquist Theorem",
      minutes: 16,
      concept:
        "<p>DSP begins by converting continuous signals to sequences of numbers — <strong>sampling</strong> at rate \\(f_s\\) (Module 13's ADC). The foundational result is the <strong>Nyquist–Shannon sampling theorem</strong>: a signal can be perfectly reconstructed from its samples only if \\( f_s > 2 f_{max} \\), twice the highest frequency present. That threshold \\( f_s/2 \\) is the <strong>Nyquist frequency</strong>.</p>" +
        "<p>Sample too slowly and frequencies above Nyquist <strong>alias</strong> — they masquerade as lower frequencies, irreversibly corrupting the signal. The classic visual is a spinning wheel appearing to rotate backwards in film (the frame rate under-samples the motion). To prevent it, an <strong>anti-aliasing filter</strong> (analog low-pass) removes frequencies above Nyquist <em>before</em> sampling.</p>" +
        "<p>This is why CD audio samples at 44.1 kHz (above twice the ~20 kHz limit of hearing) and why every digitization system specifies a sampling rate. Aliasing is one of the most important — and most commonly violated — principles in all of engineering. Understanding sampling is the gateway from the continuous world (Modules 7, 10) to the discrete-time signals that DSP, communications, and computing all manipulate.</p>",
      terms: [
        { term: "sampling rate fs", def: "How often a continuous signal is measured to form a discrete sequence." },
        { term: "Nyquist theorem", def: "Perfect reconstruction requires fs > 2·f_max (Nyquist frequency = fs/2)." },
        { term: "aliasing", def: "Under-sampling makes high frequencies masquerade as lower ones — irreversible corruption." },
        { term: "anti-aliasing filter", def: "Analog low-pass removing content above Nyquist before sampling." },
      ],
      code: [
        {
          caption: "Aliasing demo: a 900 Hz tone sampled at 1000 Hz looks like 100 Hz",
          code:
            "import numpy as np\n\n" +
            "fs = 1000.0                    # sampling rate\n" +
            "f_true = 900.0                 # tone above Nyquist (fs/2 = 500 Hz)\n" +
            "n = np.arange(20)\n" +
            "samples = np.sin(2*np.pi*f_true*n/fs)\n\n" +
            "# the alias frequency is |f_true - fs| = 100 Hz\n" +
            "alias = np.sin(2*np.pi*100*n/fs)\n" +
            "print('max difference between 900Hz samples and a 100Hz tone:',\n" +
            "      round(np.max(np.abs(samples - alias)), 6))\n" +
            "print('They are identical sampled -> 900 Hz ALIASED to 100 Hz (fs too low).')",
        },
      ],
      scenario: {
        title: "The wagon-wheel effect and why CDs sample at 44.1 kHz",
        body:
          "<p>In old films, spinning wagon wheels sometimes appear to turn backward or stand still. The camera samples (frames) the rotation too slowly, so the fast motion <strong>aliases</strong> to a slower apparent one — a perfect illustration of violating Nyquist. The same thing happens to any under-sampled signal, and once it occurs, the true frequency is unrecoverable.</p>" +
          "<p>This is why audio CDs sample at 44.1 kHz: human hearing tops out around 20 kHz, and \\(44.1 > 2\\times20\\), safely above Nyquist, with an anti-aliasing filter removing anything higher before sampling. Every digital camera, software-defined radio, and sensor system must respect this limit. Sampling theory is the bedrock of DSP — get the sampling rate wrong and no amount of clever processing can fix the resulting aliasing. It's the first and most fundamental decision in any digital signal system.</p>",
      },
      takeaways: [
        "Sampling converts continuous signals to discrete sequences at rate fs.",
        "Nyquist: perfect reconstruction needs fs > 2·f_max; fs/2 is the Nyquist frequency.",
        "Under-sampling causes aliasing — high frequencies irreversibly masquerade as lower ones.",
        "An anti-aliasing low-pass filter before sampling prevents it (e.g., CD audio at 44.1 kHz).",
      ],
      exercises: [
        {
          id: "m17l1q1",
          type: "mc",
          q: "The Nyquist sampling theorem requires the sampling rate to be:",
          choices: [
            "Equal to the highest frequency",
            "Greater than twice the highest frequency present in the signal",
            "Less than the signal frequency",
            "Any value",
          ],
          answer: 1,
          explain: "fs > 2·f_max ensures perfect reconstruction; below it, aliasing occurs.",
        },
        {
          id: "m17l1q2",
          type: "mc",
          q: "Aliasing is:",
          choices: [
            "A reversible scaling",
            "High frequencies (above Nyquist) masquerading as lower ones, irreversibly corrupting the signal",
            "A type of filter",
            "Always harmless",
          ],
          answer: 1,
          explain: "Under-sampling folds high frequencies down to false low ones — uncorrectable after the fact.",
        },
        {
          id: "m17l1q3",
          type: "mc",
          q: "An anti-aliasing filter is applied:",
          choices: [
            "After sampling, digitally",
            "Before sampling (analog low-pass), to remove content above the Nyquist frequency",
            "Never",
            "Only to images",
          ],
          answer: 1,
          explain: "It must remove above-Nyquist content before sampling, since aliasing can't be undone afterward.",
        },
        {
          id: "m17l1q4",
          type: "mc",
          q: "The wagon-wheel effect (wheels appearing to spin backward in film) is an example of:",
          choices: ["Resonance", "Aliasing from under-sampling the motion", "Impedance mismatch", "Power factor"],
          answer: 1,
          explain: "The frame rate under-samples the rotation, aliasing it to a slower/backward apparent motion.",
        },
      ],
    },
    {
      id: "m17l2",
      title: "Discrete-Time Systems, the z-Transform & Digital Filters",
      minutes: 17,
      concept:
        "<p>Discrete-time signals \\(x[n]\\) pass through discrete LTI systems, characterized (like Module 10) by an impulse response \\(h[n]\\); the output is the <strong>discrete convolution</strong> \\( y[n]=\\sum_k x[k]h[n-k] \\). The <strong>z-transform</strong> \\( X(z)=\\sum_n x[n]z^{-n} \\) is the discrete analog of the Laplace transform — it turns difference equations into algebra and defines a discrete <strong>transfer function</strong> \\(H(z)\\) with poles and zeros.</p>" +
        "<p>For discrete systems, <strong>stability</strong> requires all poles inside the <strong>unit circle</strong> \\(|z|<1\\) (the discrete counterpart of the left half-plane). Digital <strong>filters</strong> come in two types:</p>" +
        "<ul>" +
        "<li><strong>FIR</strong> (finite impulse response): output is a weighted sum of recent inputs; always stable, can have exactly linear phase, but needs more taps.</li>" +
        "<li><strong>IIR</strong> (infinite impulse response): uses feedback (past outputs); efficient (fewer coefficients) but can be unstable and has nonlinear phase.</li>" +
        "</ul>" +
        "<p>Filters are designed to meet frequency-response specs (passband, stopband, transition). DSP filters do in software what analog RLC filters (Module 7) do in hardware — but with perfect repeatability, easy reconfiguration, and capabilities (like exact linear phase) impossible in analog. This is the core of audio processing, communications, and instrumentation.</p>",
      terms: [
        { term: "discrete convolution", def: "y[n]=Σ x[k]h[n−k]: output of a discrete LTI system." },
        { term: "z-transform", def: "Discrete analog of Laplace; gives transfer function H(z) with poles/zeros." },
        { term: "unit-circle stability", def: "A discrete system is stable iff all poles lie inside |z|<1." },
        { term: "FIR vs IIR", def: "Feed-forward (always stable, linear phase) vs. feedback (efficient, can be unstable)." },
      ],
      code: [
        {
          caption: "A simple FIR low-pass filter (moving average) and its smoothing effect",
          code:
            "import numpy as np\n\n" +
            "rng = np.random.default_rng(0)\n" +
            "x = np.cumsum(rng.normal(0,1,200))*0.1 + rng.normal(0,1,200)  # signal+noise\n" +
            "h = np.ones(8)/8        # 8-tap FIR low-pass (moving average), always stable\n" +
            "y = np.convolve(x, h, mode='same')\n\n" +
            "print('input  high-freq energy (var of diff):', round(np.var(np.diff(x)),3))\n" +
            "print('output high-freq energy (var of diff):', round(np.var(np.diff(y)),3))\n" +
            "print('The FIR filter attenuates high-frequency noise (a digital low-pass).')",
        },
      ],
      scenario: {
        title: "Replacing a rack of analog filters with code",
        body:
          "<p>A 1970s audio studio needed physical analog filters — racks of inductors, capacitors, and op-amps (Modules 7, 9), each fixed and drifting with temperature. A modern <strong>DSP</strong> system replaces all of it with <strong>digital filters</strong>: the same low-pass, high-pass, or equalizer is now coefficients in software, applied by convolution. Want a different response? Change the numbers — no rewiring. Need perfectly <strong>linear phase</strong> (no frequency-dependent delay)? An FIR filter delivers it, something analog filters fundamentally cannot.</p>" +
          "<p>This is the power of DSP: signal processing becomes computation, gaining perfect repeatability, instant reconfigurability, and capabilities beyond analog. The z-transform and pole-zero analysis (the discrete cousins of Module 10's Laplace and poles) let engineers design these filters precisely and guarantee stability via the unit circle. From noise-canceling headphones to 5G basebands, DSP filters are everywhere — analog theory reborn as flexible, powerful software.</p>",
      },
      takeaways: [
        "Discrete LTI systems use discrete convolution and the z-transform (discrete analog of Laplace).",
        "Discrete-system stability requires all poles inside the unit circle |z|<1.",
        "FIR filters are always stable with possible linear phase; IIR filters are efficient but can be unstable.",
        "Digital filters do in software what analog filters do in hardware — with repeatability and new capabilities.",
      ],
      exercises: [
        {
          id: "m17l2q1",
          type: "mc",
          q: "A discrete-time system is stable if all its poles lie:",
          choices: [
            "In the left half-plane",
            "Inside the unit circle (|z| < 1)",
            "On the real axis",
            "Outside the unit circle",
          ],
          answer: 1,
          explain: "For z-domain (discrete) systems, stability means poles inside the unit circle.",
        },
        {
          id: "m17l2q2",
          type: "mc",
          q: "The z-transform is the discrete-time analog of which continuous-time tool?",
          choices: ["The Fourier series", "The Laplace transform", "The gradient", "The determinant"],
          answer: 1,
          explain: "The z-transform plays the role for discrete systems that Laplace plays for continuous ones.",
        },
        {
          id: "m17l2q3",
          type: "mc",
          q: "An FIR filter is always stable because it:",
          choices: [
            "Uses feedback",
            "Has no feedback — its output is a finite weighted sum of inputs",
            "Has infinite memory",
            "Ignores the input",
          ],
          answer: 1,
          explain: "With no feedback (poles only at the origin), FIR filters are inherently stable and can be linear-phase.",
        },
        {
          id: "m17l2q4",
          type: "mc",
          q: "A key advantage of digital filters over analog ones is:",
          choices: [
            "They need no computation",
            "Perfect repeatability, easy reconfiguration, and capabilities like exact linear phase",
            "They are always cheaper in every case",
            "They require no sampling",
          ],
          answer: 1,
          explain: "DSP filters are reprogrammable, drift-free, and can achieve responses analog filters cannot.",
        },
      ],
    },
    {
      id: "m17l3",
      title: "The DFT & FFT: Digital Spectral Analysis",
      minutes: 15,
      concept:
        "<p>To analyze a sampled signal's frequency content, we use the <strong>Discrete Fourier Transform (DFT)</strong>: \\( X[k] = \\sum_{n=0}^{N-1} x[n]\\,e^{-j2\\pi kn/N} \\), which converts \\(N\\) time samples into \\(N\\) frequency <strong>bins</strong>. It's the computable, finite version of the Fourier transform (Module 10).</p>" +
        "<p>Computing the DFT directly costs \\(O(N^2)\\) operations. The <strong>Fast Fourier Transform (FFT)</strong> reduces this to \\(O(N\\log N)\\) — a staggering speedup (for a million points, roughly 50,000× fewer operations). The FFT is widely regarded as one of the most important algorithms ever devised; it made real-time spectral analysis practical and powers a huge fraction of modern signal processing.</p>" +
        "<p>Practical considerations: <strong>frequency resolution</strong> is \\(f_s/N\\) (more samples → finer bins); <strong>windowing</strong> reduces spectral leakage from finite-length signals; and the spectrum spans up to the Nyquist frequency (Lesson 1). The FFT underlies audio spectrum analyzers, MP3/JPEG compression, OFDM in Wi-Fi/5G (Module 15), radar, MRI, and vibration monitoring. Mastering the DFT/FFT means you can move fluidly between the time and frequency domains in software — the defining capability of a DSP engineer.</p>",
      terms: [
        { term: "DFT", def: "Discrete Fourier Transform: N time samples → N frequency bins (computable Fourier transform)." },
        { term: "FFT", def: "Fast algorithm computing the DFT in O(N log N) instead of O(N²)." },
        { term: "frequency resolution", def: "fs/N: finer with more samples; spectrum spans up to Nyquist." },
        { term: "windowing", def: "Tapering a finite signal to reduce spectral leakage in the DFT." },
      ],
      code: [
        {
          caption: "FFT-based spectrum: detect tones and note the O(N log N) advantage",
          code:
            "import numpy as np\n\n" +
            "fs, N = 8000, 4096\n" +
            "t = np.arange(N)/fs\n" +
            "x = np.sin(2*np.pi*440*t) + 0.5*np.sin(2*np.pi*1000*t)   # 440 + 1000 Hz\n" +
            "X = np.abs(np.fft.rfft(x))\n" +
            "freqs = np.fft.rfftfreq(N, 1/fs)\n" +
            "peaks = freqs[np.argsort(X)[-2:]]\n" +
            "print('frequency resolution fs/N =', round(fs/N,2), 'Hz/bin')\n" +
            "print('detected tones (Hz):', sorted(np.round(peaks).astype(int)))\n" +
            "print('Direct DFT: O(N^2) ~', N*N, 'ops; FFT: O(N logN) ~', int(N*np.log2(N)))",
        },
      ],
      scenario: {
        title: "The algorithm inside every spectrum you've ever seen",
        body:
          "<p>The bouncing bars on a music visualizer, the waterfall display on a radio scanner, the frequency analysis in your noise-canceling headphones, the engine-vibration monitor in a jet — all are the <strong>FFT</strong> running in real time. Before the FFT (popularized by Cooley and Tukey in 1965), computing a large DFT was so expensive that real-time spectral analysis was impractical. The \\(O(N\\log N)\\) algorithm changed that overnight, and it's hard to overstate its impact: it's embedded in MP3/JPEG compression, all modern wireless (OFDM, Module 15), medical imaging, and scientific computing.</p>" +
          "<p>The FFT is the computational engine that lets engineers live in the frequency domain in real time. Combined with sampling theory (Lesson 1) and digital filters (Lesson 2), it completes the DSP toolkit: sample correctly, transform efficiently, filter precisely. This trio — extending the continuous Signals & Systems of Module 10 into the digital world — is the foundation of communications, audio, radar, and imaging across the entire industry.</p>",
      },
      takeaways: [
        "The DFT converts N time samples to N frequency bins — the computable Fourier transform.",
        "The FFT computes it in O(N log N) instead of O(N²) — one of the most important algorithms ever.",
        "Frequency resolution is fs/N; windowing reduces spectral leakage; spectrum spans to Nyquist.",
        "The FFT powers audio/image compression, OFDM wireless, radar, and medical imaging.",
      ],
      exercises: [
        {
          id: "m17l3q1",
          type: "mc",
          q: "The FFT's key contribution is computing the DFT in:",
          choices: ["O(N²) time", "O(N log N) time instead of O(N²)", "O(1) time", "O(2ⁿ) time"],
          answer: 1,
          explain: "The FFT reduces the DFT's cost from O(N²) to O(N log N) — enabling real-time spectral analysis.",
        },
        {
          id: "m17l3q2",
          type: "mc",
          q: "The DFT converts a length-N signal into:",
          choices: ["A single number", "N frequency-domain bins (its discrete spectrum)", "An analog waveform", "A transfer function"],
          answer: 1,
          explain: "The DFT maps N time samples to N frequency bins — the computable spectrum.",
        },
        {
          id: "m17l3q3",
          type: "mc",
          q: "Frequency resolution of a DFT improves (finer bins) when you:",
          choices: ["Use fewer samples", "Use more samples N (resolution = fs/N)", "Lower fs only", "Add noise"],
          answer: 1,
          explain: "Resolution = fs/N, so more samples give finer frequency bins.",
        },
        {
          id: "m17l3q4",
          type: "mc",
          q: "OFDM (used in Wi-Fi/5G), MP3, and JPEG all rely on:",
          choices: ["The transformer", "The FFT/DFT", "Two's complement", "PID control"],
          answer: 1,
          explain: "These technologies use the FFT/DFT to work in the frequency domain efficiently.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m17quiz1",
      type: "mc",
      q: "To avoid aliasing, the sampling rate must be:",
      choices: ["Below the signal frequency", "Greater than twice the highest frequency (Nyquist)", "Exactly the signal frequency", "Irrelevant"],
      answer: 1,
      explain: "fs > 2·f_max; otherwise high frequencies alias to false low ones.",
    },
    {
      id: "m17quiz2",
      type: "mc",
      q: "A discrete-time system is stable when its poles lie:",
      choices: ["In the left half-plane", "Inside the unit circle |z|<1", "On the imaginary axis", "Anywhere"],
      answer: 1,
      explain: "Discrete stability requires poles inside the unit circle (the z-domain analog of the LHP).",
    },
    {
      id: "m17quiz3",
      type: "mc",
      q: "FIR filters are notable for being:",
      choices: ["Always unstable", "Always stable and capable of exactly linear phase", "Analog only", "Feedback-based"],
      answer: 1,
      explain: "No feedback makes FIR filters inherently stable and able to achieve linear phase.",
    },
    {
      id: "m17quiz4",
      type: "mc",
      q: "The FFT computes the DFT in:",
      choices: ["O(N²)", "O(N log N)", "O(N!)", "O(1)"],
      answer: 1,
      explain: "The FFT's O(N log N) cost made real-time frequency analysis practical.",
    },
    {
      id: "m17quiz5",
      type: "mc",
      q: "DSP extends which undergraduate module into the digital domain?",
      choices: ["Power systems", "Signals & Systems (Module 10)", "Electromagnetics", "Discrete math only"],
      answer: 1,
      explain: "DSP is the discrete-time counterpart of continuous Signals & Systems (convolution, transforms, filters).",
    },
    {
      id: "m17quiz6",
      type: "mc",
      q: "Once aliasing has occurred during sampling, it:",
      choices: ["Can be removed digitally later", "Cannot be undone — the information is irreversibly corrupted", "Improves resolution", "Only affects phase"],
      answer: 1,
      explain: "Aliasing irreversibly folds frequencies together; prevention (anti-alias filtering) is the only remedy.",
    },
  ],
});
