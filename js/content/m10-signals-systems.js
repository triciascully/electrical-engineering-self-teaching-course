COURSE.modules.push({
  id: "m10",
  num: 10,
  title: "Signals & Systems",
  source: "ECE-UY 3054 — Signals and Systems",
  summary:
    "Signals & Systems is the conceptual core of electrical engineering — the framework tying together circuits, communications, control, and DSP. This module covers LTI systems and convolution, the Fourier analysis that reveals a signal's frequency content, and the Laplace transform and transfer functions that determine stability and response.",
  lessons: [
    {
      id: "m10l1",
      title: "Signals, LTI Systems & Convolution",
      minutes: 17,
      concept:
        "<p>A <strong>signal</strong> is a function carrying information (a voltage over time, an image over space). Signals can be <strong>continuous-time</strong> \\(x(t)\\) or <strong>discrete-time</strong> \\(x[n]\\) (sampled). Building-block signals include the impulse \\(\\delta\\), the step \\(u\\), and the complex exponential \\(e^{j\\omega t}\\).</p>" +
        "<p>A <strong>system</strong> transforms an input signal into an output. The most important class is <strong>linear time-invariant (LTI)</strong>: linear (scaling/adding inputs scales/adds outputs) and time-invariant (delaying the input just delays the output). Circuits, ideal amplifiers, and filters are LTI.</p>" +
        "<p>The remarkable fact: an LTI system is <em>completely characterized</em> by its <strong>impulse response</strong> \\(h(t)\\) — its output to a unit impulse. The output for <em>any</em> input is the <strong>convolution</strong> \\( y(t) = x(t)*h(t) = \\int x(\\tau)h(t-\\tau)\\,d\\tau \\) (a sum for discrete signals). Convolution — flip, shift, multiply, integrate — is how LTI systems process signals, and it's the operation behind filtering, echo, blurring, and the layers of convolutional neural networks. Understanding LTI + convolution unlocks the entire signals toolkit.</p>",
      terms: [
        { term: "signal", def: "A function carrying information; continuous x(t) or discrete x[n]." },
        { term: "LTI system", def: "Linear and time-invariant; fully described by its impulse response." },
        { term: "impulse response h", def: "System output to a unit impulse; characterizes an LTI system completely." },
        { term: "convolution", def: "y = x*h: how an LTI system maps any input to its output." },
      ],
      code: [
        {
          caption: "Convolution: a moving-average filter smooths a noisy signal",
          code:
            "import numpy as np\n\n" +
            "rng = np.random.default_rng(0)\n" +
            "x = np.sin(np.linspace(0, 6*np.pi, 60)) + rng.normal(0, 0.4, 60)  # noisy sine\n" +
            "h = np.ones(5)/5         # impulse response of a 5-point moving average\n" +
            "y = np.convolve(x, h, mode='same')   # output = x convolved with h\n\n" +
            "print('input noise std :', round(np.std(np.diff(x)), 3))\n" +
            "print('output noise std:', round(np.std(np.diff(y)), 3), '(smoother)')\n" +
            "print('The filter h is an LTI system; convolution produces its output.')",
        },
      ],
      scenario: {
        title: "Every filter is a convolution",
        body:
          "<p>When you apply a noise-reduction filter to audio, smooth a sensor reading, or blur an image, you are performing <strong>convolution</strong> of the signal with the filter's <strong>impulse response</strong>. A reverb effect convolves your voice with the impulse response of a concert hall; a camera's blur convolves the image with a lens kernel. Because these are LTI systems, the single function \\(h\\) tells you everything about what they do to <em>any</em> input.</p>" +
          "<p>This is the unifying power of the LTI framework: a vast range of physical and engineered systems — circuits, acoustics, optics, communication channels — are LTI, so they're all described by an impulse response and processed by convolution. Even the 'convolutional' layers of deep networks (Module 10 of the stats track) borrow this exact operation. Master convolution and you hold the key to filtering and system response across all of EE.</p>",
      },
      takeaways: [
        "Signals carry information; systems transform them. LTI systems are linear and time-invariant.",
        "An LTI system is fully characterized by its impulse response h.",
        "Output = input convolved with h: y = x * h (integral for CT, sum for DT).",
        "Filtering, echo, blurring, and CNN layers are all convolution with an impulse response.",
      ],
      exercises: [
        {
          id: "m10l1q1",
          type: "mc",
          q: "An LTI system is completely characterized by its:",
          choices: ["Maximum output", "Impulse response", "Power supply", "Input signal"],
          answer: 1,
          explain: "Knowing h(t) (the impulse response) lets you compute the output for any input via convolution.",
        },
        {
          id: "m10l1q2",
          type: "mc",
          q: "The output of an LTI system for an arbitrary input is computed by:",
          choices: [
            "Multiplying input by output",
            "Convolving the input with the impulse response (y = x * h)",
            "Differentiating the input",
            "Taking the maximum",
          ],
          answer: 1,
          explain: "Convolution y = x*h maps any input through the LTI system.",
        },
        {
          id: "m10l1q3",
          type: "mc",
          q: "'Time-invariant' means that delaying the input:",
          choices: [
            "Changes the system's behavior",
            "Simply delays the output by the same amount (otherwise unchanged)",
            "Doubles the output",
            "Removes the signal",
          ],
          answer: 1,
          explain: "Time invariance: a time-shifted input produces an identically time-shifted output.",
        },
        {
          id: "m10l1q4",
          type: "mc",
          q: "Audio reverb, image blur, and a moving-average filter are all examples of:",
          choices: ["Rectification", "Convolution with an impulse response", "Two's complement", "Resonance"],
          answer: 1,
          explain: "Each convolves the signal with a characteristic impulse response (room, lens, averaging kernel).",
        },
      ],
    },
    {
      id: "m10l2",
      title: "Fourier Analysis: The Frequency Domain",
      minutes: 18,
      concept:
        "<p>The single most powerful idea in signals: any signal can be decomposed into a sum of sinusoids of different frequencies. The <strong>Fourier series</strong> represents a periodic signal as a sum of harmonics; the <strong>Fourier transform</strong> generalizes this to any signal, mapping it from the <strong>time domain</strong> to the <strong>frequency domain</strong>:</p>" +
        "<p>\\[ X(\\omega) = \\int_{-\\infty}^{\\infty} x(t)\\,e^{-j\\omega t}\\,dt \\]</p>" +
        "<p>\\(X(\\omega)\\) is the <strong>spectrum</strong>: how much of each frequency the signal contains. This reveals structure invisible in time — a noisy waveform might be a clean tone plus interference at a specific frequency.</p>" +
        "<p>The killer property: <strong>convolution in time becomes multiplication in frequency</strong>, \\( y=x*h \\Leftrightarrow Y(\\omega)=X(\\omega)H(\\omega) \\). So an LTI system simply <em>multiplies</em> the input spectrum by its <strong>frequency response</strong> \\(H(\\omega)\\) — making filtering intuitive (a low-pass filter just zeros out high frequencies). The <strong>FFT</strong> (Fast Fourier Transform) computes this efficiently and is one of the most important algorithms ever, powering audio, image, and communications processing. Thinking in the frequency domain is a defining skill of an electrical engineer.</p>",
      terms: [
        { term: "Fourier transform", def: "Maps a signal to its spectrum X(ω): its frequency content." },
        { term: "spectrum", def: "How much of each frequency a signal contains." },
        { term: "convolution ↔ multiplication", def: "Time-domain convolution = frequency-domain multiplication." },
        { term: "FFT", def: "Fast algorithm to compute the (discrete) Fourier transform efficiently." },
      ],
      code: [
        {
          caption: "FFT reveals hidden tones in a noisy signal",
          code:
            "import numpy as np\n\n" +
            "fs = 1000                      # sampling rate (Hz)\n" +
            "t = np.arange(0, 1, 1/fs)\n" +
            "rng = np.random.default_rng(0)\n" +
            "# two tones (50 Hz and 120 Hz) buried in noise\n" +
            "x = np.sin(2*np.pi*50*t) + 0.7*np.sin(2*np.pi*120*t) + rng.normal(0,1,len(t))\n\n" +
            "X = np.fft.rfft(x)\n" +
            "freqs = np.fft.rfftfreq(len(t), 1/fs)\n" +
            "peaks = freqs[np.argsort(np.abs(X))[-2:]]\n" +
            "print('dominant frequencies detected (Hz):', sorted(np.round(peaks)))\n" +
            "print('The FFT exposes the 50 and 120 Hz tones hidden in time-domain noise.')",
        },
      ],
      scenario: {
        title: "Finding a 60 Hz hum you can't see",
        body:
          "<p>An audio recording sounds slightly off, but the time-domain waveform looks like noise. Take its <strong>Fourier transform</strong> and a sharp spike appears at 60 Hz — the signature of power-line interference (Module 16). Now the fix is obvious: a notch filter that zeros out 60 Hz. In the frequency domain, the problem and solution are visible; in the time domain they were hidden.</p>" +
          "<p>This frequency-domain perspective is transformative. Because an LTI system multiplies the spectrum by \\(H(\\omega)\\), designing a filter becomes 'decide which frequencies to keep.' The FFT makes this computationally cheap, underpinning MP3 compression, image JPEGs, OFDM in Wi-Fi/5G (Module 15), and spectral analysis everywhere. Learning to think 'what frequencies are in this signal, and what does my system do to each?' is the mental shift that makes a signals expert.</p>",
      },
      takeaways: [
        "Any signal decomposes into sinusoids; the Fourier transform gives its spectrum X(ω).",
        "The frequency domain reveals structure (tones, interference) hidden in time.",
        "Convolution in time = multiplication in frequency; an LTI system multiplies by its frequency response H(ω).",
        "The FFT computes this efficiently and powers audio, image, and communications processing.",
      ],
      exercises: [
        {
          id: "m10l2q1",
          type: "mc",
          q: "The Fourier transform maps a signal from the time domain to the:",
          choices: ["Spatial domain", "Frequency domain (its spectrum)", "Probability domain", "Logic domain"],
          answer: 1,
          explain: "It expresses the signal as its frequency content X(ω) — the spectrum.",
        },
        {
          id: "m10l2q2",
          type: "mc",
          q: "Convolution in the time domain corresponds to what in the frequency domain?",
          choices: ["Convolution again", "Multiplication", "Addition", "Differentiation"],
          answer: 1,
          explain: "y = x*h ⇔ Y(ω) = X(ω)H(ω): convolution becomes multiplication — filtering made simple.",
        },
        {
          id: "m10l2q3",
          type: "mc",
          q: "An LTI filter acts on a signal's spectrum by:",
          choices: [
            "Adding a constant",
            "Multiplying it by the filter's frequency response H(ω)",
            "Randomizing it",
            "Reversing time",
          ],
          answer: 1,
          explain: "The output spectrum is X(ω)H(ω); a low-pass filter, e.g., attenuates high-frequency components.",
        },
        {
          id: "m10l2q4",
          type: "mc",
          q: "The FFT is important because it:",
          choices: [
            "Stores data",
            "Computes the Fourier transform efficiently, enabling practical spectral analysis and compression",
            "Amplifies signals",
            "Rectifies AC",
          ],
          answer: 1,
          explain: "The Fast Fourier Transform makes frequency analysis cheap — the basis of audio/image/comm processing.",
        },
      ],
    },
    {
      id: "m10l3",
      title: "Laplace Transform, Transfer Functions & Stability",
      minutes: 16,
      concept:
        "<p>The <strong>Laplace transform</strong> generalizes the Fourier transform using a complex frequency \\( s=\\sigma+j\\omega \\): \\( X(s)=\\int_0^\\infty x(t)e^{-st}\\,dt \\). Its superpower is turning calculus into algebra: differentiation becomes multiplication by \\(s\\), so differential equations (Module 2) become algebraic equations — and initial conditions are built in.</p>" +
        "<p>An LTI system's <strong>transfer function</strong> \\( H(s)=Y(s)/X(s) \\) is a ratio of polynomials. Its <strong>zeros</strong> (roots of the numerator) and especially its <strong>poles</strong> (roots of the denominator) determine behavior. The poles are exactly the characteristic-equation roots / eigenvalues from Module 2.</p>" +
        "<p>The key result: <strong>a system is stable if and only if all its poles lie in the left half of the s-plane</strong> (negative real parts — decaying modes). Poles on the imaginary axis oscillate; right-half-plane poles blow up. Engineers read pole locations to predict speed, overshoot, and stability, and use <strong>Bode plots</strong> (gain/phase vs. frequency) to design systems. This transfer-function view is the direct foundation of control systems (Module 14) and filter design — the language in which feedback and dynamics are engineered.</p>",
      terms: [
        { term: "Laplace transform", def: "Uses complex s = σ+jω; turns differential equations into algebra." },
        { term: "transfer function H(s)", def: "Y(s)/X(s), a ratio of polynomials describing an LTI system." },
        { term: "poles / zeros", def: "Roots of denominator/numerator; poles govern stability and dynamics." },
        { term: "stability criterion", def: "Stable iff all poles have negative real parts (left half-plane)." },
      ],
      scenario: {
        title: "Reading a system's fate from its poles",
        body:
          "<p>An engineer derives a system's transfer function \\(H(s)\\) and plots its <strong>poles</strong> in the complex s-plane. All poles in the left half (negative real parts)? The system is <strong>stable</strong> — disturbances decay. A pole creeps into the right half? The system is <strong>unstable</strong> — outputs grow without bound (think of a microphone howling into its own speaker). Complex pole pairs near the imaginary axis mean lightly-damped ringing; poles far left mean fast settling.</p>" +
          "<p>This single picture — pole locations — predicts an entire system's dynamic destiny, connecting the Laplace transform to the eigenvalues and damping of Module 2. It's the working language of control engineers (Module 14), who literally <em>move</em> poles (via feedback) to make unstable systems stable and sluggish systems responsive. Transfer functions and pole-zero analysis turn the differential equations of dynamics into an intuitive, designable map.</p>",
      },
      takeaways: [
        "The Laplace transform (complex s) turns differential equations into algebra; d/dt → ×s.",
        "An LTI system's transfer function H(s)=Y(s)/X(s) is a polynomial ratio with poles and zeros.",
        "Poles are the characteristic roots/eigenvalues; they govern dynamics and stability.",
        "Stability ⇔ all poles in the left half-plane (negative real parts); the basis of control and filter design.",
      ],
      exercises: [
        {
          id: "m10l3q1",
          type: "mc",
          q: "The main computational advantage of the Laplace transform is that it:",
          choices: [
            "Makes signals louder",
            "Turns differential equations into algebraic equations (d/dt → ×s)",
            "Removes all poles",
            "Only works for digital signals",
          ],
          answer: 1,
          explain: "Laplace converts calculus to algebra, vastly simplifying LTI system analysis.",
        },
        {
          id: "m10l3q2",
          type: "mc",
          q: "An LTI system is stable if and only if all its poles lie:",
          choices: [
            "In the right half of the s-plane",
            "In the left half of the s-plane (negative real parts)",
            "On the real axis",
            "At the origin",
          ],
          answer: 1,
          explain: "Left-half-plane poles mean decaying modes — stability; right-half poles grow without bound.",
        },
        {
          id: "m10l3q3",
          type: "mc",
          q: "The poles of a transfer function H(s) are the same as which earlier concept?",
          choices: [
            "RMS values",
            "The characteristic-equation roots / eigenvalues (Module 2)",
            "Fourier coefficients",
            "Resistor values",
          ],
          answer: 1,
          explain: "Poles = characteristic roots = system eigenvalues — they set the natural dynamics.",
        },
        {
          id: "m10l3q4",
          type: "mc",
          q: "A transfer function H(s) is defined as:",
          choices: ["Input times output", "The ratio Y(s)/X(s) of output to input transforms", "The impulse only", "The pole sum"],
          answer: 1,
          explain: "H(s) = Y(s)/X(s) characterizes the LTI system in the Laplace domain.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m10quiz1",
      type: "mc",
      q: "An LTI system is fully described by its impulse response, and its output is found by:",
      choices: ["Addition", "Convolution of input with impulse response", "Division", "Sorting"],
      answer: 1,
      explain: "y = x*h — convolution maps any input through the LTI system.",
    },
    {
      id: "m10quiz2",
      type: "mc",
      q: "The Fourier transform expresses a signal in terms of its:",
      choices: ["Poles", "Frequency content (spectrum)", "Resistance", "Probability"],
      answer: 1,
      explain: "It decomposes the signal into sinusoids — the spectrum X(ω).",
    },
    {
      id: "m10quiz3",
      type: "mc",
      q: "Convolution in time corresponds to ___ in frequency.",
      choices: ["convolution", "multiplication", "subtraction", "integration"],
      answer: 1,
      explain: "Y(ω)=X(ω)H(ω): convolution becomes multiplication, which makes filtering intuitive.",
    },
    {
      id: "m10quiz4",
      type: "mc",
      q: "The Laplace transform converts differential equations into:",
      choices: ["Larger differential equations", "Algebraic equations (d/dt → ×s)", "Truth tables", "Random processes"],
      answer: 1,
      explain: "Using complex s, differentiation becomes multiplication by s — algebra replaces calculus.",
    },
    {
      id: "m10quiz5",
      type: "mc",
      q: "A system is stable if all transfer-function poles are in the:",
      choices: ["Right half-plane", "Left half-plane (negative real parts)", "Upper half only", "First quadrant"],
      answer: 1,
      explain: "Left-half-plane poles give decaying modes — the stability criterion.",
    },
    {
      id: "m10quiz6",
      type: "mc",
      q: "Why is Signals & Systems called the 'core' of EE?",
      choices: [
        "It's the easiest course",
        "Its LTI/convolution/Fourier/Laplace framework underlies circuits, control, communications, and DSP",
        "It only applies to power",
        "It replaces math",
      ],
      answer: 1,
      explain: "The same framework recurs across nearly every EE specialization — it's the unifying language.",
    },
  ],
});
