COURSE.modules.push({
  id: "m2",
  num: 2,
  title: "Linear Algebra & Differential Equations",
  source: "MA-UY 1044 / 4204 (or MA-UY 2034) — Linear Algebra & ODEs",
  summary:
    "Linear algebra organizes systems with many variables; differential equations describe how systems evolve. Together they model circuits, control systems, and signals. This module covers matrices and linear systems, eigenvalues, and the differential equations whose solutions are the transients and oscillations of electrical systems.",
  lessons: [
    {
      id: "m2l1",
      title: "Matrices, Linear Systems & the Inverse",
      minutes: 16,
      concept:
        "<p>Engineering problems often become systems of linear equations \\( A\\mathbf{x} = \\mathbf{b} \\). Circuit analysis (Module 7) produces exactly such systems from Kirchhoff's laws. We solve them with <strong>Gaussian elimination</strong> or, conceptually, the inverse: \\( \\mathbf{x} = A^{-1}\\mathbf{b} \\).</p>" +
        "<p>Core ideas:</p>" +
        "<ul>" +
        "<li><strong>Matrix multiplication</strong> composes linear transformations; inner dimensions must match.</li>" +
        "<li>The <strong>determinant</strong> \\( \\det(A) \\) is nonzero iff \\(A\\) is invertible (the system has a unique solution).</li>" +
        "<li><strong>Rank</strong> counts independent equations; rank-deficiency means no unique solution.</li>" +
        "<li>The <strong>inverse</strong> \\( A^{-1} \\) satisfies \\( A^{-1}A = I \\).</li>" +
        "</ul>" +
        "<p>For an \\(n\\)-node circuit, nodal analysis yields \\( G\\mathbf{v} = \\mathbf{i} \\) where \\(G\\) is a conductance matrix — solving it gives all node voltages at once. Linear algebra is what lets us analyze circuits with dozens of nodes systematically rather than by ad hoc substitution, and it scales to the huge sparse systems that circuit simulators (SPICE) solve.</p>",
      terms: [
        { term: "linear system Ax=b", def: "Many linear equations in matrix form; circuits produce these." },
        { term: "determinant", def: "det(A) ≠ 0 iff A is invertible (unique solution exists)." },
        { term: "rank", def: "Number of independent equations/columns; full rank ⇒ unique solution." },
        { term: "inverse A⁻¹", def: "Undoes A: x = A⁻¹b solves the system (when A is invertible)." },
      ],
      code: [
        {
          caption: "Solve a 3-node circuit's nodal equations Gv = i with NumPy",
          code:
            "import numpy as np\n\n" +
            "# conductance matrix G (siemens) and injected currents i (amps)\n" +
            "G = np.array([[ 0.3, -0.1, -0.1],\n" +
            "              [-0.1,  0.25, -0.05],\n" +
            "              [-0.1, -0.05, 0.2 ]])\n" +
            "i = np.array([1.0, 0.0, -0.5])\n\n" +
            "v = np.linalg.solve(G, i)        # solve Gv = i for node voltages\n" +
            "print('node voltages (V):', np.round(v, 3))\n" +
            "print('det(G) =', round(np.linalg.det(G), 4), '(nonzero -> unique solution)')",
        },
      ],
      scenario: {
        title: "How SPICE analyzes a million-transistor chip",
        body:
          "<p>A modern circuit simulator (SPICE) analyzing a chip with millions of nodes doesn't guess — it applies Kirchhoff's laws to build an enormous linear system \\( G\\mathbf{v} = \\mathbf{i} \\) and solves it with linear-algebra algorithms (exploiting sparsity). Every DC operating point and every time step of a transient simulation is, at its heart, solving \\( A\\mathbf{x}=\\mathbf{b} \\).</p>" +
          "<p>This is why linear algebra is foundational rather than optional for an electrical engineer: it's the machinery beneath the tools you'll use daily. Understanding that nodal analysis produces a matrix equation — and that a nonzero determinant guarantees a unique solution — turns circuit simulation from black magic into applied linear algebra. The same framework reappears in control (state-space, Module 18) and signal processing.</p>",
      },
      takeaways: [
        "Engineering systems reduce to Ax = b; solve by elimination or conceptually x = A⁻¹b.",
        "det(A) ≠ 0 (full rank) guarantees a unique solution.",
        "Nodal circuit analysis produces a conductance-matrix system Gv = i.",
        "Linear algebra is the engine inside circuit simulators and scales to huge sparse systems.",
      ],
      exercises: [
        {
          id: "m2l1q1",
          type: "mc",
          q: "A square system \\( A\\mathbf{x}=\\mathbf{b} \\) has a unique solution when:",
          choices: ["det(A) = 0", "det(A) ≠ 0 (A is full rank / invertible)", "A is not square", "b = 0"],
          answer: 1,
          explain: "A nonzero determinant means A is invertible, giving a unique solution x = A⁻¹b.",
        },
        {
          id: "m2l1q2",
          type: "mc",
          q: "Nodal analysis of a circuit produces which mathematical object?",
          choices: [
            "A single scalar equation",
            "A linear system (e.g., Gv = i) solved with linear algebra",
            "A differential equation only",
            "A probability distribution",
          ],
          answer: 1,
          explain: "Kirchhoff's current law at each node yields a linear system Gv = i in the node voltages.",
        },
        {
          id: "m2l1q3",
          type: "mc",
          q: "If a circuit's conductance matrix is rank-deficient (det = 0), it means:",
          choices: [
            "The circuit runs faster",
            "There is no unique solution (e.g., an under-determined or degenerate circuit)",
            "The voltages are all zero",
            "The matrix is symmetric",
          ],
          answer: 1,
          explain: "Rank deficiency / zero determinant implies no unique solution — a modeling or topology issue.",
        },
      ],
    },
    {
      id: "m2l2",
      title: "Eigenvalues, Eigenvectors & System Modes",
      minutes: 15,
      concept:
        "<p>An <strong>eigenvector</strong> \\(\\mathbf{v}\\) and <strong>eigenvalue</strong> \\(\\lambda\\) satisfy \\( A\\mathbf{v} = \\lambda\\mathbf{v} \\): \\(A\\) only scales \\(\\mathbf{v}\\). They're found from the characteristic equation \\( \\det(A-\\lambda I)=0 \\).</p>" +
        "<p>Eigenvalues reveal a system's intrinsic behavior. In a state-space model \\( \\dot{\\mathbf{x}} = A\\mathbf{x} \\) (Module 18), the eigenvalues of \\(A\\) are the <strong>natural modes</strong>: their real parts determine stability (negative ⇒ decaying/stable, positive ⇒ growing/unstable) and their imaginary parts set oscillation frequencies. A circuit's resonant frequencies and a control system's stability are eigenvalue problems.</p>" +
        "<p>Eigen-decomposition also <em>diagonalizes</em> systems, decoupling complicated interactions into independent modes — making otherwise messy dynamics tractable. The same math powers PCA, vibration analysis, and Google's PageRank. For an electrical engineer, the key intuition is: <strong>eigenvalues tell you how a system naturally behaves — whether it settles, oscillates, or blows up.</strong></p>",
      terms: [
        { term: "eigenvalue/eigenvector", def: "Av = λv: a direction A only scales; λ is the scale factor." },
        { term: "characteristic equation", def: "det(A − λI) = 0, whose roots are the eigenvalues." },
        { term: "natural modes", def: "Eigenvalues of a system matrix; govern stability and oscillation." },
        { term: "stability (from λ)", def: "Negative real parts ⇒ decaying/stable; positive ⇒ growing/unstable." },
      ],
      scenario: {
        title: "Will the system settle or oscillate forever?",
        body:
          "<p>A control engineer models a system as \\( \\dot{\\mathbf{x}} = A\\mathbf{x} \\) and computes the eigenvalues of \\(A\\). If all eigenvalues have negative real parts, every natural mode decays and the system returns to equilibrium — <strong>stable</strong>. If any eigenvalue has a positive real part, that mode grows without bound — <strong>unstable</strong> (think of audio feedback screeching louder and louder). Complex eigenvalues \\( \\sigma \\pm j\\omega \\) mean oscillation at frequency \\(\\omega\\), decaying or growing per the sign of \\(\\sigma\\).</p>" +
          "<p>This single eigenvalue test — read directly from \\( A \\) — determines whether an aircraft autopilot, a power grid, or an amplifier is stable. It connects Module 2 to control (Module 18) and circuits' resonance. Eigenvalues turn the abstract question 'how will this system behave?' into a concrete computation, which is why they're among the most powerful tools in an engineer's kit.</p>",
      },
      takeaways: [
        "Eigenvalues/eigenvectors satisfy Av = λv; found from det(A − λI) = 0.",
        "A system's eigenvalues are its natural modes governing stability and oscillation.",
        "Negative real parts ⇒ stable (decaying); positive ⇒ unstable (growing); imaginary parts ⇒ oscillation.",
        "Eigen-analysis decouples complex dynamics and underlies control, resonance, and more.",
      ],
      exercises: [
        {
          id: "m2l2q1",
          type: "mc",
          q: "Eigenvalues are found by solving:",
          choices: ["\\( A\\mathbf{x}=\\mathbf{b} \\)", "\\( \\det(A-\\lambda I)=0 \\)", "\\( A=A^\\top \\)", "\\( \\nabla f = 0 \\)"],
          answer: 1,
          explain: "The characteristic equation det(A − λI) = 0 yields the eigenvalues λ.",
        },
        {
          id: "m2l2q2",
          type: "mc",
          q: "In \\( \\dot{\\mathbf{x}} = A\\mathbf{x} \\), the system is STABLE when the eigenvalues of \\(A\\) have:",
          choices: [
            "Positive real parts",
            "Negative real parts (modes decay to equilibrium)",
            "Zero imaginary parts only",
            "Magnitude greater than 1",
          ],
          answer: 1,
          explain: "Negative real parts make each mode decay, so the system returns to equilibrium — stable.",
        },
        {
          id: "m2l2q3",
          type: "mc",
          q: "A complex eigenvalue \\( \\sigma + j\\omega \\) indicates the corresponding mode:",
          choices: [
            "Is purely constant",
            "Oscillates at frequency \\(\\omega\\), with growth/decay set by the sign of \\(\\sigma\\)",
            "Cannot exist",
            "Has zero energy",
          ],
          answer: 1,
          explain: "The imaginary part ω sets oscillation frequency; the real part σ sets growth (σ>0) or decay (σ<0).",
        },
      ],
    },
    {
      id: "m2l3",
      title: "Differential Equations: Transients & Oscillations",
      minutes: 17,
      concept:
        "<p>A <strong>differential equation (DE)</strong> relates a function to its derivatives, describing how a system evolves. Electrical engineering runs on them.</p>" +
        "<p><strong>First-order</strong> DEs like \\( \\frac{dx}{dt} + \\frac{1}{\\tau}x = 0 \\) have exponential solutions \\( x(t) = x_0 e^{-t/\\tau} \\) — exactly the charging/discharging of an <strong>RC</strong> or <strong>RL</strong> circuit, with <strong>time constant</strong> \\( \\tau = RC \\) or \\( L/R \\). After \\( \\sim 5\\tau \\), the transient is essentially over.</p>" +
        "<p><strong>Second-order</strong> DEs like \\( \\frac{d^2x}{dt^2} + 2\\zeta\\omega_n\\frac{dx}{dt} + \\omega_n^2 x = 0 \\) model <strong>RLC</strong> circuits and mechanical systems. Solving the <strong>characteristic equation</strong> \\( s^2 + 2\\zeta\\omega_n s + \\omega_n^2 = 0 \\) gives roots that determine the response: <strong>overdamped</strong> (distinct real roots, slow no overshoot), <strong>critically damped</strong> (fastest without overshoot), or <strong>underdamped</strong> (complex roots, oscillatory ringing). The <strong>damping ratio</strong> \\(\\zeta\\) and <strong>natural frequency</strong> \\(\\omega_n\\) summarize the behavior. These same forms reappear in control systems (Module 14/18) — the characteristic-equation roots are precisely the eigenvalues/poles of the system.</p>",
      terms: [
        { term: "time constant τ", def: "τ = RC or L/R; sets how fast a first-order transient decays (≈5τ to settle)." },
        { term: "characteristic equation", def: "Algebraic equation from a DE whose roots determine the response." },
        { term: "damping ratio ζ", def: "Governs overdamped (ζ>1), critical (ζ=1), or underdamped/oscillatory (ζ<1) response." },
        { term: "natural frequency ωₙ", def: "The undamped oscillation frequency of a second-order system." },
      ],
      code: [
        {
          caption: "RC discharge: exponential solution and the 5τ settling rule",
          code:
            "import numpy as np\n\n" +
            "R, C = 1000.0, 1e-6        # 1 kΩ, 1 µF\n" +
            "tau = R*C\n" +
            "V0 = 5.0\n" +
            "print('time constant tau =', tau, 's')\n" +
            "for k in [1, 2, 3, 5]:\n" +
            "    t = k*tau\n" +
            "    v = V0*np.exp(-t/tau)\n" +
            "    print(f't={k}tau: v={v:.4f} V  ({100*v/V0:.1f}% of start)')\n" +
            "print('After ~5 tau the capacitor is essentially discharged.')",
        },
      ],
      scenario: {
        title: "Why a camera flash and a heartbeat monitor both ring",
        body:
          "<p>An RLC circuit governed by \\( \\frac{d^2v}{dt^2} + 2\\zeta\\omega_n\\frac{dv}{dt} + \\omega_n^2 v = 0 \\) can respond three ways. <strong>Underdamped</strong> (\\(\\zeta<1\\)): it overshoots and rings — useful in oscillators, problematic as unwanted noise. <strong>Critically damped</strong> (\\(\\zeta=1\\)): fastest settling with no overshoot — what you want for a sensor or a fast-recovering flash circuit. <strong>Overdamped</strong> (\\(\\zeta>1\\)): sluggish, no overshoot.</p>" +
          "<p>An engineer chooses \\(R, L, C\\) to place the characteristic roots where the application needs them — fast and clean, or deliberately oscillatory. The very same second-order math, with the same damping ratio and natural frequency, governs control-system step responses (Module 14). Learning to read a characteristic equation's roots is reading a system's destiny: settle smoothly, ring, or sit sluggish.</p>",
      },
      takeaways: [
        "First-order RC/RL circuits decay exponentially with time constant τ = RC or L/R (≈5τ to settle).",
        "Second-order RLC systems are governed by a characteristic equation whose roots set the response.",
        "Damping ratio ζ: overdamped (ζ>1), critically damped (ζ=1, fastest no overshoot), underdamped (ζ<1, rings).",
        "These roots are the system's poles/eigenvalues — the same idea reused in control and signals.",
      ],
      exercises: [
        {
          id: "m2l3q1",
          type: "mc",
          q: "An RC circuit discharges as \\( v(t)=V_0 e^{-t/\\tau} \\) with \\( \\tau = RC \\). After about how many time constants is it essentially settled?",
          choices: ["1τ", "5τ", "100τ", "0.1τ"],
          answer: 1,
          explain: "After ~5τ the exponential has decayed to under 1% — the standard settling rule of thumb.",
        },
        {
          id: "m2l3q2",
          type: "mc",
          q: "A second-order system with damping ratio \\( \\zeta < 1 \\) is:",
          choices: [
            "Overdamped (sluggish, no overshoot)",
            "Underdamped (oscillatory, overshoots/rings)",
            "Critically damped",
            "Unstable always",
          ],
          answer: 1,
          explain: "ζ < 1 gives complex roots → an underdamped, ringing response.",
        },
        {
          id: "m2l3q3",
          type: "mc",
          q: "For the fastest response with NO overshoot, you design for:",
          choices: ["Overdamped (ζ>1)", "Critically damped (ζ=1)", "Underdamped (ζ<1)", "Undamped (ζ=0)"],
          answer: 1,
          explain: "Critical damping (ζ=1) gives the quickest settling without overshoot.",
        },
        {
          id: "m2l3q4",
          type: "mc",
          q: "The roots of a system's characteristic equation are also known as its:",
          choices: ["Time constants only", "Poles / eigenvalues", "RMS values", "Gradients"],
          answer: 1,
          explain: "Characteristic-equation roots are the system's poles (eigenvalues) — central in control and signals.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m2quiz1",
      type: "mc",
      q: "Nodal circuit analysis yields what kind of problem to solve?",
      choices: ["A linear system Gv = i", "A single derivative", "A probability", "A Fourier series"],
      answer: 0,
      explain: "Kirchhoff's laws give a linear system in the node voltages, solved with linear algebra.",
    },
    {
      id: "m2quiz2",
      type: "mc",
      q: "A unique solution to \\( A\\mathbf{x}=\\mathbf{b} \\) requires:",
      choices: ["det(A)=0", "det(A)≠0 (full rank)", "A non-square", "b=0"],
      answer: 1,
      explain: "Invertibility (nonzero determinant / full rank) guarantees a unique solution.",
    },
    {
      id: "m2quiz3",
      type: "mc",
      q: "A system \\( \\dot{\\mathbf{x}}=A\\mathbf{x} \\) is unstable if any eigenvalue of A has:",
      choices: ["Negative real part", "Positive real part", "Zero imaginary part", "Magnitude < 1"],
      answer: 1,
      explain: "A positive real part makes that mode grow without bound — instability.",
    },
    {
      id: "m2quiz4",
      type: "mc",
      q: "The time constant of an RC circuit is:",
      choices: ["R/C", "RC", "1/(RC)", "R+C"],
      answer: 1,
      explain: "τ = RC for an RC circuit (and L/R for RL); it sets the decay rate.",
    },
    {
      id: "m2quiz5",
      type: "mc",
      q: "An underdamped second-order system (ζ<1) exhibits:",
      choices: ["No overshoot", "Oscillatory ringing with overshoot", "Instant settling", "Constant output"],
      answer: 1,
      explain: "Complex characteristic roots produce oscillation/overshoot — the underdamped response.",
    },
    {
      id: "m2quiz6",
      type: "mc",
      q: "Why are eigenvalues central to system analysis?",
      choices: [
        "They equal the determinant",
        "They are the natural modes determining stability and oscillation",
        "They have no physical meaning",
        "They only apply to images",
      ],
      answer: 1,
      explain: "Eigenvalues are a system's natural modes; their location dictates stability and dynamic behavior.",
    },
  ],
});
