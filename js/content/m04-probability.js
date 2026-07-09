COURSE.modules.push({
  id: "m4",
  num: 4,
  title: "Probability, Statistics & Random Processes",
  source: "ECE-UY 2233 / MA-UY 2224 (BS) + ECE-GY 6303 Probability & Stochastic Processes (MS)",
  summary:
    "Real signals carry noise, components vary, and communication channels are random. This module covers probability and Bayes' rule, random variables and key distributions, and — bridging to the graduate level — random processes: the autocorrelation and power spectral density that describe noise and signals in communications and DSP.",
  lessons: [
    {
      id: "m4l1",
      title: "Probability & Bayes' Rule",
      minutes: 15,
      concept:
        "<p>Probability quantifies uncertainty. A <strong>sample space</strong> \\(\\Omega\\) holds all outcomes; an <strong>event</strong> is a subset; \\(P\\) obeys \\(P(A)\\ge0\\), \\(P(\\Omega)=1\\), and additivity over disjoint events.</p>" +
        "<p><strong>Conditional probability</strong> \\( P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)} \\) updates belief given information; events are <strong>independent</strong> when \\(P(A\\cap B)=P(A)P(B)\\). <strong>Bayes' rule</strong> inverts conditioning:</p>" +
        "<p>\\[ P(H\\mid E)=\\frac{P(E\\mid H)\\,P(H)}{P(E)} \\]</p>" +
        "<p>In engineering this is everywhere: a digital receiver decides which bit was sent given a noisy voltage (a Bayesian decision); a radar declares 'target present' weighing prior probability against measurement. The same framework governs detection theory, error rates, and reliability. Probability is the language for any system where outcomes aren't certain — which, with noise and manufacturing tolerances, is every real system.</p>",
      terms: [
        { term: "conditional probability", def: "P(A|B)=P(A∩B)/P(B): probability of A given B." },
        { term: "independence", def: "P(A∩B)=P(A)P(B); B carries no information about A." },
        { term: "Bayes' rule", def: "Posterior ∝ likelihood × prior; the basis of detection/decision." },
        { term: "detection", def: "Deciding among hypotheses (e.g., which bit was sent) from noisy data." },
      ],
      scenario: {
        title: "How a receiver decides 0 or 1 in noise",
        body:
          "<p>A digital receiver measures a noisy voltage and must decide whether a 0 or a 1 was transmitted. Because noise (Lesson 3) blurs the levels, the decision is probabilistic: given the measured voltage \\(E\\), the receiver effectively compares \\( P(\\text{sent }1\\mid E) \\) versus \\( P(\\text{sent }0\\mid E) \\) — a direct application of Bayes' rule, weighing the likelihood of the measurement under each hypothesis against their priors.</p>" +
          "<p>This Bayesian decision rule minimizes the <strong>bit error rate</strong>, the key performance metric of any communication link (Module 15). The optimal threshold and the resulting error probability both fall out of probability theory. Far from abstract, probability is the mathematics that lets engineers design receivers, set detection thresholds, and predict how often a system will make mistakes.</p>",
      },
      takeaways: [
        "Probability axioms and conditional probability quantify and update uncertainty.",
        "Independence means the joint factorizes: P(A∩B)=P(A)P(B).",
        "Bayes' rule (posterior ∝ likelihood × prior) underlies detection and decision.",
        "Receivers, radar, and reliability all rest on probabilistic decision-making.",
      ],
      exercises: [
        {
          id: "m4l1q1",
          type: "mc",
          q: "Bayes' rule expresses the posterior \\( P(H\\mid E) \\) as proportional to:",
          choices: ["\\( P(E\\mid H) - P(H) \\)", "\\( P(E\\mid H)\\,P(H) \\)", "\\( P(H)/P(E) \\)", "\\( P(E) \\) only"],
          answer: 1,
          explain: "Posterior ∝ likelihood × prior: P(H|E) ∝ P(E|H)P(H).",
        },
        {
          id: "m4l1q2",
          type: "mc",
          q: "A receiver deciding which bit was sent from a noisy voltage is performing:",
          choices: ["Integration", "A (Bayesian) detection/decision", "Matrix inversion", "Fourier analysis"],
          answer: 1,
          explain: "It weighs hypotheses given the measurement — a detection problem solved with probability/Bayes.",
        },
        {
          id: "m4l1q3",
          type: "mc",
          q: "Two events are independent if and only if:",
          choices: ["P(A|B)=0", "P(A∩B)=P(A)P(B)", "P(A)=P(B)", "P(A∪B)=1"],
          answer: 1,
          explain: "Independence means the joint probability factorizes into the product of marginals.",
        },
      ],
    },
    {
      id: "m4l2",
      title: "Random Variables, Distributions & the Gaussian",
      minutes: 16,
      concept:
        "<p>A <strong>random variable</strong> assigns numbers to outcomes. Discrete RVs have a pmf \\(p(x)\\); continuous RVs a pdf \\(f(x)\\) with \\( P(a\\le X\\le b)=\\int_a^b f\\,dx \\). Summaries: <strong>expectation</strong> \\( \\mathbb{E}[X] \\) (mean), <strong>variance</strong> \\( \\operatorname{Var}(X)=\\mathbb{E}[X^2]-\\mathbb{E}[X]^2 \\), and standard deviation \\(\\sigma\\).</p>" +
        "<p>Distributions every engineer should know: <strong>Bernoulli/Binomial</strong> (bit errors), <strong>Poisson</strong> (photon/packet arrivals), <strong>Exponential</strong> (time between events, component lifetime), <strong>Uniform</strong> (quantization error), and above all the <strong>Gaussian (Normal)</strong> \\( \\mathcal{N}(\\mu,\\sigma^2) \\).</p>" +
        "<p>The Gaussian dominates because of the <strong>Central Limit Theorem</strong>: sums of many small independent effects tend to Normal. Thermal noise in resistors, accumulated interference, and measurement error are all well-modeled as Gaussian — which is why the standard channel model is <strong>Additive White Gaussian Noise (AWGN)</strong>. The Gaussian's bell shape and its \\( \\sigma \\) set the spread of noise around a signal, directly determining how often a receiver errs.</p>",
      terms: [
        { term: "expectation / variance", def: "Mean E[X] and spread Var(X)=E[X²]−E[X]²; σ is the std dev." },
        { term: "Gaussian N(μ,σ²)", def: "The bell curve arising from sums of many small effects (CLT)." },
        { term: "AWGN", def: "Additive White Gaussian Noise — the standard communication channel noise model." },
        { term: "quantization error", def: "Rounding error in ADCs, often modeled as Uniform (Module 17)." },
      ],
      code: [
        {
          caption: "Gaussian noise on a signal: how often does it cross a threshold?",
          code:
            "import numpy as np\n\n" +
            "rng = np.random.default_rng(0)\n" +
            "signal = 1.0                       # transmit level for bit '1'\n" +
            "sigma = 0.4                        # noise standard deviation\n" +
            "samples = signal + rng.normal(0, sigma, size=200000)\n\n" +
            "threshold = 0.5                    # decision boundary\n" +
            "errors = np.mean(samples < threshold)   # '1' mistaken as '0'\n" +
            "print('empirical error probability:', round(errors, 4))\n" +
            "# theory: P(N < threshold-signal) for Gaussian noise\n" +
            "from math import erf, sqrt\n" +
            "z = (threshold - signal)/sigma\n" +
            "print('theoretical (Q-function):', round(0.5*(1+erf(z/sqrt(2))), 4))",
        },
      ],
      scenario: {
        title: "Thermal noise sets the floor on every receiver",
        body:
          "<p>Every resistor at room temperature generates random <strong>thermal noise</strong> — the chaotic motion of electrons — well-modeled as Gaussian. This noise sets a fundamental floor: no matter how good your amplifier, you can't recover a signal buried far below the noise. The Gaussian's standard deviation \\(\\sigma\\) quantifies the spread, and the <strong>signal-to-noise ratio (SNR)</strong> determines the achievable bit error rate.</p>" +
          "<p>Because the CLT makes so many noise sources Gaussian, the AWGN model is the bedrock of communication theory (Module 15) and signal processing (Module 17). Understanding random variables — especially the Gaussian and its variance — lets an engineer predict error rates, set detection thresholds, and know the physical limits of a design. Probability turns 'there's noise' into precise, designable numbers.</p>",
      },
      takeaways: [
        "RVs are summarized by expectation (mean) and variance/σ (spread).",
        "Know Bernoulli/Binomial, Poisson, Exponential, Uniform, and especially the Gaussian.",
        "The CLT makes noise Gaussian → the AWGN channel model.",
        "Noise σ and SNR set a receiver's bit error rate and the physical limits of a design.",
      ],
      exercises: [
        {
          id: "m4l2q1",
          type: "mc",
          q: "Why is the Gaussian distribution the standard model for electronic noise?",
          choices: [
            "It is the simplest to type",
            "By the Central Limit Theorem, sums of many small independent effects (like thermal motion) tend to Gaussian",
            "Noise is always exactly Gaussian by law",
            "It has no variance",
          ],
          answer: 1,
          explain: "Aggregated microscopic effects yield approximately Gaussian noise — hence the AWGN model.",
        },
        {
          id: "m4l2q2",
          type: "mc",
          q: "Variance of a random variable equals:",
          choices: ["\\( \\mathbb{E}[X] \\)", "\\( \\mathbb{E}[X^2]-\\mathbb{E}[X]^2 \\)", "\\( \\sqrt{\\mathbb{E}[X]} \\)", "0 always"],
          answer: 1,
          explain: "Var(X)=E[X²]−(E[X])²; its square root is the standard deviation σ.",
        },
        {
          id: "m4l2q3",
          type: "mc",
          q: "'AWGN' in communications stands for:",
          choices: [
            "Average Weighted Gain Network",
            "Additive White Gaussian Noise — the standard channel noise model",
            "Analog Wave Generation Node",
            "Adaptive Wireless Gateway Node",
          ],
          answer: 1,
          explain: "AWGN = Additive White Gaussian Noise, the baseline channel model for analysis.",
        },
        {
          id: "m4l2q4",
          type: "mc",
          q: "Increasing a signal's level relative to noise σ (raising SNR) generally:",
          choices: ["Increases the bit error rate", "Decreases the bit error rate", "Has no effect", "Removes the signal"],
          answer: 1,
          explain: "Higher SNR separates the signal from noise, lowering the probability of detection errors.",
        },
      ],
    },
    {
      id: "m4l3",
      title: "Random Processes: Autocorrelation & Power Spectral Density",
      minutes: 17,
      concept:
        "<p>A <strong>random process</strong> \\(X(t)\\) is a signal that is random at each instant — noise, a received waveform, a stock of bits. Where a random variable is one random number, a random process is a whole random function of time.</p>" +
        "<p>We characterize it statistically. The <strong>mean</strong> \\( \\mu_X(t)=\\mathbb{E}[X(t)] \\) and the <strong>autocorrelation</strong> \\( R_X(\\tau)=\\mathbb{E}[X(t)X(t+\\tau)] \\) describe how the signal relates to a time-shifted copy of itself. A process is <strong>wide-sense stationary (WSS)</strong> if its mean is constant and \\(R_X\\) depends only on the lag \\(\\tau\\).</p>" +
        "<p>The cornerstone result (<strong>Wiener–Khinchin theorem</strong>): the <strong>power spectral density (PSD)</strong> — how a signal's power is distributed across frequency — is the Fourier transform of the autocorrelation, \\( S_X(f)=\\mathcal{F}\\{R_X(\\tau)\\} \\). 'White' noise has a flat PSD (equal power at all frequencies), hence the 'W' in AWGN. PSD is how engineers quantify noise, design filters to reject it, and analyze signals in the frequency domain — directly feeding communications (Module 15) and DSP (Module 17).</p>",
      terms: [
        { term: "random process X(t)", def: "A signal that is random at every instant — a random function of time." },
        { term: "autocorrelation R_X(τ)", def: "E[X(t)X(t+τ)]: similarity of the signal to a τ-shifted copy of itself." },
        { term: "WSS", def: "Wide-sense stationary: constant mean and autocorrelation depending only on lag τ." },
        { term: "power spectral density", def: "Power vs. frequency; the Fourier transform of autocorrelation (Wiener–Khinchin)." },
      ],
      scenario: {
        title: "Seeing noise in the frequency domain to filter it out",
        body:
          "<p>An engineer receives a weak signal corrupted by noise and interference. By estimating the <strong>power spectral density</strong>, they see exactly where power lives across frequency: the desired signal occupies one band, while a strong interferer sits in another and white noise spreads flat across all frequencies. This frequency-domain picture immediately suggests the fix — a bandpass filter that passes the signal band and rejects the rest, improving SNR.</p>" +
          "<p>The PSD comes from the autocorrelation via the Wiener–Khinchin theorem, tying this graduate-level random-process theory to the practical filtering of Modules 10, 15, and 17. Treating noise and signals as random processes — characterized by autocorrelation and PSD — is what lets engineers reason quantitatively about what's recoverable and how to design systems that extract signal from noise.</p>",
      },
      takeaways: [
        "A random process is a random function of time (noise, received signals).",
        "It's characterized by its mean and autocorrelation R_X(τ); WSS means these are time-invariant.",
        "Wiener–Khinchin: power spectral density = Fourier transform of autocorrelation.",
        "White noise has a flat PSD; PSD guides filtering and frequency-domain design (Modules 15, 17).",
      ],
      exercises: [
        {
          id: "m4l3q1",
          type: "mc",
          q: "The autocorrelation \\( R_X(\\tau)=\\mathbb{E}[X(t)X(t+\\tau)] \\) measures:",
          choices: [
            "The signal's mean",
            "How similar the signal is to a version of itself shifted by τ",
            "The total energy",
            "The bit error rate",
          ],
          answer: 1,
          explain: "Autocorrelation compares the process to a τ-shifted copy, revealing temporal structure.",
        },
        {
          id: "m4l3q2",
          type: "mc",
          q: "The Wiener–Khinchin theorem states that the power spectral density is:",
          choices: [
            "The derivative of the mean",
            "The Fourier transform of the autocorrelation function",
            "Always flat",
            "The variance times time",
          ],
          answer: 1,
          explain: "PSD = Fourier transform of autocorrelation — the link between time correlation and frequency content.",
        },
        {
          id: "m4l3q3",
          type: "mc",
          q: "'White' noise is so called because its power spectral density is:",
          choices: ["Concentrated at one frequency", "Flat (equal power across all frequencies)", "Zero", "Negative"],
          answer: 1,
          explain: "Like white light containing all colors, white noise has a flat PSD across frequency.",
        },
        {
          id: "m4l3q4",
          type: "mc",
          q: "A process is wide-sense stationary (WSS) if:",
          choices: [
            "Its mean is constant and autocorrelation depends only on the lag τ",
            "It is deterministic",
            "It has zero variance",
            "Its PSD is negative",
          ],
          answer: 0,
          explain: "WSS requires a constant mean and an autocorrelation that depends only on τ, not absolute time.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m4quiz1",
      type: "mc",
      q: "Bayes' rule gives the posterior as proportional to:",
      choices: ["likelihood × prior", "prior − likelihood", "1/likelihood", "the variance"],
      answer: 0,
      explain: "P(H|E) ∝ P(E|H)P(H) — the basis of detection and decision.",
    },
    {
      id: "m4quiz2",
      type: "mc",
      q: "Electronic/thermal noise is standardly modeled as which distribution, and why?",
      choices: [
        "Uniform, because it's simple",
        "Gaussian, because the CLT makes sums of many small effects Normal",
        "Poisson, because it counts events",
        "Bernoulli, because it's binary",
      ],
      answer: 1,
      explain: "Aggregated microscopic effects yield Gaussian noise (AWGN model).",
    },
    {
      id: "m4quiz3",
      type: "mc",
      q: "A random process differs from a random variable in that it is:",
      choices: ["A single number", "A random function of time (random at every instant)", "Always deterministic", "Always Gaussian"],
      answer: 1,
      explain: "A random process is an entire random signal over time, not one random value.",
    },
    {
      id: "m4quiz4",
      type: "mc",
      q: "Power spectral density is the Fourier transform of:",
      choices: ["The mean", "The autocorrelation function (Wiener–Khinchin)", "The variance", "The pdf"],
      answer: 1,
      explain: "Wiener–Khinchin: PSD = FT of autocorrelation.",
    },
    {
      id: "m4quiz5",
      type: "mc",
      q: "Raising the signal-to-noise ratio (SNR) at a receiver:",
      choices: ["Increases bit errors", "Decreases bit errors", "Has no effect on errors", "Removes the signal"],
      answer: 1,
      explain: "Higher SNR separates signal from noise, lowering the bit error rate.",
    },
    {
      id: "m4quiz6",
      type: "mc",
      q: "'White' noise has a power spectral density that is:",
      choices: ["A single spike", "Flat across all frequencies", "Exponentially decaying", "Zero"],
      answer: 1,
      explain: "Flat PSD = equal power at all frequencies — the 'white' in AWGN.",
    },
  ],
});
