COURSE.modules.push({
  id: "m18",
  num: 18,
  title: "Linear Systems & State-Space Control (Graduate)",
  source: "ECE-GY 6253 — Linear Systems (MS core)",
  summary:
    "The graduate view of systems uses state-space — a powerful matrix framework that handles multiple inputs/outputs and forms the basis of modern control, estimation, and robotics. This module covers the state-space representation, the structural properties of controllability and observability, and state-feedback control with observers (including the Kalman filter).",
  lessons: [
    {
      id: "m18l1",
      title: "State-Space Representation",
      minutes: 17,
      concept:
        "<p>Classical analysis (Module 10) uses transfer functions — great for single-input single-output systems. Modern control uses <strong>state-space</strong>, which describes a system by its internal <strong>state</strong> \\(\\mathbf{x}\\) (the minimal set of variables capturing its condition, e.g., positions, velocities, capacitor voltages, inductor currents). A linear system is:</p>" +
        "<p>\\[ \\dot{\\mathbf{x}} = A\\mathbf{x} + B\\mathbf{u}, \\qquad \\mathbf{y} = C\\mathbf{x} + D\\mathbf{u} \\]</p>" +
        "<p>Here \\(\\mathbf{u}\\) is the input, \\(\\mathbf{y}\\) the output, and the matrices have clear roles: \\(A\\) is the system dynamics (how the state evolves on its own), \\(B\\) how inputs drive it, \\(C\\) how outputs are read from the state, \\(D\\) any direct feedthrough.</p>" +
        "<p>Any high-order differential equation (Module 2) can be rewritten as a system of first-order equations in this matrix form. The payoff: state-space naturally handles <strong>multiple inputs and outputs (MIMO)</strong>, nonlinearities (via linearization), and time-varying systems — things transfer functions struggle with. And crucially, the <strong>eigenvalues of \\(A\\)</strong> are the system's poles/natural modes (Module 2), so stability is read directly from \\(A\\). State-space is the language of modern control, robotics, aerospace, and estimation.</p>",
      terms: [
        { term: "state x", def: "Minimal set of variables capturing the system's condition at an instant." },
        { term: "state-space model", def: "ẋ = Ax + Bu, y = Cx + Du: matrix description of a dynamic system." },
        { term: "A, B, C, D", def: "Dynamics, input, output, and feedthrough matrices." },
        { term: "MIMO", def: "Multiple-input multiple-output systems, handled naturally by state-space." },
      ],
      scenario: {
        title: "Why aerospace and robotics live in state-space",
        body:
          "<p>A quadcopter has many coupled variables — three positions, three velocities, three angles, three angular rates — driven by four motor inputs, all interacting. A single transfer function can't capture this tangle, but a <strong>state-space</strong> model \\( \\dot{\\mathbf{x}}=A\\mathbf{x}+B\\mathbf{u} \\) does so naturally: the state vector \\(\\mathbf{x}\\) holds all twelve variables, \\(A\\) encodes how they influence each other, and \\(B\\) how the four motors act. The whole MIMO system is one clean matrix equation.</p>" +
          "<p>This is why aerospace, robotics, and modern control are built on state-space (Module 1's linear algebra now doing heavy lifting). The eigenvalues of \\(A\\) reveal stability and modes (Module 2); the framework extends to estimation (Lesson 3) and optimal control. Converting messy coupled dynamics into \\( \\dot{\\mathbf{x}}=A\\mathbf{x}+B\\mathbf{u} \\) is the graduate engineer's first move — it turns intractable interacting systems into structured, analyzable, controllable matrix problems.</p>",
      },
      takeaways: [
        "State-space describes a system by its internal state: ẋ = Ax + Bu, y = Cx + Du.",
        "A=dynamics, B=input, C=output, D=feedthrough; any high-order ODE converts to this first-order matrix form.",
        "It naturally handles MIMO, time-varying, and (via linearization) nonlinear systems — unlike transfer functions.",
        "The eigenvalues of A are the system's poles/modes; stability is read directly from A.",
      ],
      exercises: [
        {
          id: "m18l1q1",
          type: "mc",
          q: "In the state-space model \\( \\dot{\\mathbf{x}}=A\\mathbf{x}+B\\mathbf{u} \\), the matrix \\(A\\) represents:",
          choices: [
            "How outputs are measured",
            "The internal system dynamics (how the state evolves on its own)",
            "The input feedthrough",
            "The reference signal",
          ],
          answer: 1,
          explain: "A is the dynamics matrix; B maps inputs in, C reads outputs, D is direct feedthrough.",
        },
        {
          id: "m18l1q2",
          type: "mc",
          q: "A key advantage of state-space over transfer functions is that it:",
          choices: [
            "Only works for single-input single-output systems",
            "Naturally handles multiple-input multiple-output (MIMO) and time-varying systems",
            "Avoids matrices",
            "Ignores dynamics",
          ],
          answer: 1,
          explain: "State-space elegantly represents coupled MIMO and time-varying systems that transfer functions handle poorly.",
        },
        {
          id: "m18l1q3",
          type: "mc",
          q: "The stability of a state-space system is determined by the:",
          choices: ["Eigenvalues of A (its poles/modes)", "Size of B", "Value of D", "Number of outputs"],
          answer: 0,
          explain: "The eigenvalues of A are the system's poles; their locations set stability (Module 2/10).",
        },
        {
          id: "m18l1q4",
          type: "mc",
          q: "The 'state' of a system is:",
          choices: [
            "Its output only",
            "The minimal set of variables that captures its condition and determines future behavior with the input",
            "The input only",
            "A single scalar always",
          ],
          answer: 1,
          explain: "The state is the minimal memory of the system needed (with future inputs) to predict its evolution.",
        },
      ],
    },
    {
      id: "m18l2",
      title: "Controllability, Observability & Modal Analysis",
      minutes: 15,
      concept:
        "<p>Two structural questions are fundamental to whether you can control and monitor a system:</p>" +
        "<ul>" +
        "<li><strong>Controllability</strong>: can the input \\(\\mathbf{u}\\) drive the state to any desired value? Tested via the <strong>controllability matrix</strong> \\( [B\\;AB\\;A^2B\\;\\dots] \\) having full rank (Module 2's rank!). If a system isn't controllable, some modes simply can't be influenced.</li>" +
        "<li><strong>Observability</strong>: can the internal state be reconstructed from the outputs \\(\\mathbf{y}\\)? Tested via the <strong>observability matrix</strong> having full rank. If not observable, some states are hidden from your sensors.</li>" +
        "</ul>" +
        "<p>These dual properties (a beautiful symmetry) determine what's achievable: you can only place all closed-loop poles if controllable, and only build a full state estimator if observable.</p>" +
        "<p><strong>Modal analysis</strong> uses the eigenvectors/eigenvalues of \\(A\\) (Module 2) to decompose the system into independent <strong>modes</strong> — decoupling complex dynamics into simple exponential/oscillatory behaviors. This reveals which modes are fast/slow, stable/unstable, and controllable/observable. Together, these concepts tell an engineer, before designing any controller, whether the design goals are even possible — a uniquely powerful diagnostic of the state-space framework.</p>",
      terms: [
        { term: "controllability", def: "Whether inputs can drive the state anywhere; controllability matrix full rank." },
        { term: "observability", def: "Whether outputs let you reconstruct the full state; observability matrix full rank." },
        { term: "modal analysis", def: "Decomposing dynamics into independent modes via eigenvectors/eigenvalues of A." },
        { term: "duality", def: "Controllability and observability are dual (symmetric) structural properties." },
      ],
      scenario: {
        title: "Discovering you can't stabilize a system — before wasting months",
        body:
          "<p>An engineer is tasked with stabilizing a system that has an unstable mode. Before designing anything, they check <strong>controllability</strong> and find that the unstable mode is <em>uncontrollable</em> — no input can influence it. This is decisive: no controller, however clever, can stabilize it; the system needs a hardware change (a new actuator) instead. Separately, an <strong>unobservable</strong> unstable mode would mean no sensor arrangement can even detect the impending blow-up.</p>" +
          "<p>These checks — both reducing to <strong>matrix rank</strong> tests (Module 2) on the controllability/observability matrices — save enormous effort by revealing what's fundamentally possible up front. They're a hallmark of the state-space approach: it doesn't just help you design controllers, it tells you whether your goals are achievable at all, and guides where to add actuators or sensors. This structural insight is unavailable from classical transfer-function methods and is central to graduate control and robotics.</p>",
      },
      takeaways: [
        "Controllability: can inputs drive the state anywhere? (controllability matrix full rank).",
        "Observability: can outputs reconstruct the full state? (observability matrix full rank).",
        "Both reduce to rank tests (Module 2) and determine what control/estimation is achievable.",
        "Modal analysis decomposes dynamics into independent modes via A's eigenstructure.",
      ],
      exercises: [
        {
          id: "m18l2q1",
          type: "mc",
          q: "Controllability asks whether:",
          choices: [
            "The output can be measured",
            "The input can drive the state to any desired value",
            "The system is stable",
            "The poles are real",
          ],
          answer: 1,
          explain: "Controllability = can inputs steer the state anywhere; tested by the controllability matrix's rank.",
        },
        {
          id: "m18l2q2",
          type: "mc",
          q: "Observability concerns whether:",
          choices: [
            "Inputs can move the state",
            "The internal state can be reconstructed from the outputs",
            "The system is fast",
            "The matrix A is symmetric",
          ],
          answer: 1,
          explain: "Observability = can sensors/outputs reveal the full internal state; a rank test on the observability matrix.",
        },
        {
          id: "m18l2q3",
          type: "mc",
          q: "If an unstable mode is uncontrollable, then:",
          choices: [
            "Any controller can stabilize it",
            "No controller can stabilize it — a hardware change (e.g., new actuator) is needed",
            "It is automatically stable",
            "It becomes observable",
          ],
          answer: 1,
          explain: "An uncontrollable mode cannot be influenced by any input, so no feedback can stabilize it.",
        },
        {
          id: "m18l2q4",
          type: "mc",
          q: "Controllability and observability tests fundamentally reduce to checking the ___ of a matrix.",
          choices: ["determinant sign", "rank (Module 2)", "trace", "size"],
          answer: 1,
          explain: "Full rank of the controllability/observability matrix is the criterion — rank from linear algebra.",
        },
      ],
    },
    {
      id: "m18l3",
      title: "State Feedback, Observers & the Kalman Filter",
      minutes: 16,
      concept:
        "<p>With a controllable system, <strong>state-feedback control</strong> sets the input as \\( \\mathbf{u} = -K\\mathbf{x} \\), making the closed-loop dynamics \\( \\dot{\\mathbf{x}} = (A-BK)\\mathbf{x} \\). By choosing the gain matrix \\(K\\), we can place the closed-loop eigenvalues (poles) <em>anywhere</em> we want — <strong>pole placement</strong> — directly designing stability, speed, and damping. The <strong>Linear Quadratic Regulator (LQR)</strong> chooses \\(K\\) optimally to minimize a cost balancing performance and control effort.</p>" +
        "<p>But feedback needs the state \\(\\mathbf{x}\\), which we often can't measure directly — only outputs \\(\\mathbf{y}\\). If the system is observable, an <strong>observer (state estimator)</strong> reconstructs \\(\\hat{\\mathbf{x}}\\) from inputs and outputs by running a model and correcting it with the measured error. Combine an observer with state feedback and the <strong>separation principle</strong> lets you design each independently.</p>" +
        "<p>When measurements and the model are noisy (Module 4), the optimal observer is the celebrated <strong>Kalman filter</strong> — which optimally fuses a prediction with noisy measurements, weighting each by its uncertainty. The Kalman filter is one of the most important algorithms in engineering: it's in GPS, spacecraft navigation (it guided Apollo), robotics, and sensor fusion everywhere. This lesson is where state-space, control, probability, and estimation unite into the modern toolkit.</p>",
      terms: [
        { term: "state feedback u=−Kx", def: "Feedback that places closed-loop eigenvalues (poles) anywhere via gain K." },
        { term: "pole placement / LQR", def: "Designing K to set poles, or optimally via a quadratic cost (LQR)." },
        { term: "observer / estimator", def: "Reconstructs the unmeasured state x̂ from inputs and outputs (needs observability)." },
        { term: "Kalman filter", def: "Optimal observer under noise; fuses model prediction with noisy measurements by uncertainty." },
      ],
      code: [
        {
          caption: "Pole placement: choosing feedback gain K moves the closed-loop eigenvalues",
          code:
            "import numpy as np\n\n" +
            "A = np.array([[0., 1.], [2., -1.]])   # open-loop (has an unstable mode)\n" +
            "B = np.array([[0.], [1.]])\n" +
            "print('open-loop eigenvalues:', np.round(np.linalg.eigvals(A), 3))\n\n" +
            "K = np.array([[6., 5.]])              # chosen feedback gain\n" +
            "Acl = A - B @ K                        # closed-loop dynamics\n" +
            "print('closed-loop eigenvalues:', np.round(np.linalg.eigvals(Acl), 3))\n" +
            "print('Feedback moved the poles into the left half-plane -> stabilized.')",
        },
      ],
      scenario: {
        title: "How the Kalman filter put astronauts on the Moon",
        body:
          "<p>Apollo's navigation faced a hard problem: estimate the spacecraft's position and velocity from noisy, intermittent sensor readings and an imperfect dynamics model. The solution was the <strong>Kalman filter</strong> — an optimal <strong>observer</strong> that continually predicts the state from the model, then corrects the prediction with each noisy measurement, weighting both by their uncertainties (Module 4's probability). It produced far better estimates than any sensor alone, and it guided the missions.</p>" +
          "<p>Today the same algorithm runs in your phone's GPS, every drone and self-driving car (sensor fusion), and countless control systems. It's the capstone of this module: a controllable, observable system (Lesson 2) modeled in state-space (Lesson 1) is controlled by state feedback and its hidden state is estimated by a Kalman filter — uniting linear algebra (Module 1), dynamics (Module 2), control (Module 14), and probability (Module 4). This integrated, matrix-based, noise-aware framework is the heart of modern control, robotics, and aerospace engineering.</p>",
      },
      takeaways: [
        "State feedback u = −Kx places closed-loop poles anywhere (pole placement); LQR does it optimally.",
        "An observer reconstructs the unmeasured state from inputs/outputs (requires observability).",
        "The separation principle lets controller and observer be designed independently.",
        "The Kalman filter is the optimal observer under noise — fusing prediction and measurement by uncertainty (GPS, Apollo, robotics).",
      ],
      exercises: [
        {
          id: "m18l3q1",
          type: "mc",
          q: "State feedback \\( \\mathbf{u}=-K\\mathbf{x} \\) allows an engineer to:",
          choices: [
            "Measure the output",
            "Place the closed-loop poles (eigenvalues) where desired, designing stability and response",
            "Avoid using the state",
            "Eliminate the input",
          ],
          answer: 1,
          explain: "Choosing K shapes A−BK's eigenvalues — pole placement designs the closed-loop behavior.",
        },
        {
          id: "m18l3q2",
          type: "mc",
          q: "An observer (state estimator) is needed when:",
          choices: [
            "The system is uncontrollable",
            "The state cannot be measured directly, so it must be reconstructed from outputs (requires observability)",
            "There is no noise",
            "The system has no input",
          ],
          answer: 1,
          explain: "Observers reconstruct the unmeasured state from inputs and outputs — possible when the system is observable.",
        },
        {
          id: "m18l3q3",
          type: "mc",
          q: "The Kalman filter is best described as:",
          choices: [
            "A type of analog filter",
            "The optimal state observer under noise, fusing model prediction with noisy measurements by their uncertainties",
            "A power converter",
            "A sorting algorithm",
          ],
          answer: 1,
          explain: "It optimally combines a predicted state and noisy measurements, weighting by uncertainty — used in GPS, robotics, aerospace.",
        },
        {
          id: "m18l3q4",
          type: "mc",
          q: "The Kalman filter unites which earlier areas?",
          choices: [
            "Only power systems",
            "State-space dynamics, control, and probability/estimation (Modules 1, 2, 4, 14)",
            "Only digital logic",
            "Electromagnetics only",
          ],
          answer: 1,
          explain: "It combines linear-algebra state-space, dynamics, control, and probabilistic estimation into one optimal estimator.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m18quiz1",
      type: "mc",
      q: "The state-space model is written as:",
      choices: [
        "\\( y = mx + b \\)",
        "\\( \\dot{\\mathbf{x}} = A\\mathbf{x}+B\\mathbf{u},\\; \\mathbf{y}=C\\mathbf{x}+D\\mathbf{u} \\)",
        "\\( V = IR \\)",
        "\\( C = B\\log_2(1+\\text{SNR}) \\)",
      ],
      answer: 1,
      explain: "The standard linear state-space form uses the A, B, C, D matrices.",
    },
    {
      id: "m18quiz2",
      type: "mc",
      q: "System stability in state-space is determined by the:",
      choices: ["Size of B", "Eigenvalues of A", "Number of outputs", "Value of D"],
      answer: 1,
      explain: "A's eigenvalues are the poles; their locations set stability.",
    },
    {
      id: "m18quiz3",
      type: "mc",
      q: "Controllability and observability tests reduce to checking the ___ of a matrix.",
      choices: ["trace", "rank", "determinant sign", "diagonal"],
      answer: 1,
      explain: "Full rank of the controllability/observability matrix is the criterion (linear algebra, Module 2).",
    },
    {
      id: "m18quiz4",
      type: "mc",
      q: "Pole placement via state feedback (u = −Kx) lets you:",
      choices: ["Measure outputs", "Set the closed-loop eigenvalues/poles where you want", "Remove the plant", "Avoid feedback"],
      answer: 1,
      explain: "Choosing K positions the closed-loop poles, designing stability and dynamics.",
    },
    {
      id: "m18quiz5",
      type: "mc",
      q: "The Kalman filter is the optimal state estimator when:",
      choices: ["There is no noise", "Measurements and the model are noisy (it fuses them by uncertainty)", "The system is uncontrollable", "There is no input"],
      answer: 1,
      explain: "It optimally combines prediction and noisy measurement under uncertainty — GPS, robotics, aerospace.",
    },
    {
      id: "m18quiz6",
      type: "mc",
      q: "State-space is preferred for robotics/aerospace because it:",
      choices: [
        "Avoids math",
        "Handles coupled MIMO dynamics in one matrix framework and supports modern control/estimation",
        "Only works for single variables",
        "Ignores stability",
      ],
      answer: 1,
      explain: "It captures many coupled variables and inputs at once, enabling modern control, estimation, and analysis.",
    },
  ],
});
