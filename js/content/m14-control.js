COURSE.modules.push({
  id: "m14",
  num: 14,
  title: "Feedback Control Systems",
  source: "ECE-UY 3064 — Feedback Control (restricted elective)",
  summary:
    "Control systems make things behave as desired — holding a temperature, steering a drone, regulating a voltage — using feedback. This module covers the feedback principle and transfer-function modeling, stability and response analysis, and PID control, the most widely used control strategy in industry. It builds directly on signals & systems (Module 10).",
  lessons: [
    {
      id: "m14l1",
      title: "The Feedback Principle & Closed-Loop Systems",
      minutes: 16,
      concept:
        "<p>A <strong>control system</strong> drives a <strong>plant</strong> (the thing being controlled) toward a desired <strong>reference</strong>. The key distinction:</p>" +
        "<ul>" +
        "<li><strong>Open-loop</strong>: apply a fixed input, hope for the best (a toaster on a timer). No correction for disturbances or errors.</li>" +
        "<li><strong>Closed-loop (feedback)</strong>: measure the output, compute the <strong>error</strong> (reference − measured), and adjust the input to reduce it. A thermostat measures temperature and switches heating accordingly.</li>" +
        "</ul>" +
        "<p>Feedback is transformative: it automatically rejects <strong>disturbances</strong>, compensates for <strong>uncertainty</strong> in the plant, and can stabilize and linearize behavior — the same principle that made op-amps precise (Module 9). Systems are modeled with <strong>transfer functions</strong> (Module 10) and <strong>block diagrams</strong>. For a loop with forward path \\(G(s)\\) and feedback \\(H(s)\\), the closed-loop transfer function is \\( \\frac{G(s)}{1+G(s)H(s)} \\).</p>" +
        "<p>That \\( 1+G(s)H(s)=0 \\) is the <strong>characteristic equation</strong> whose roots (the closed-loop poles) determine stability and response. Feedback control is one of engineering's most powerful and universal ideas — present in every regulated system from cruise control to power grids.</p>",
      terms: [
        { term: "open vs closed loop", def: "Fixed input (no correction) vs. measure-and-correct using feedback." },
        { term: "error signal", def: "Reference − measured output; feedback acts to reduce it." },
        { term: "closed-loop TF", def: "G/(1+GH): combines forward path G and feedback H." },
        { term: "characteristic equation", def: "1+G(s)H(s)=0; its roots (closed-loop poles) set stability/response." },
      ],
      scenario: {
        title: "Cruise control on a hill",
        body:
          "<p>An <strong>open-loop</strong> cruise control would set a fixed throttle for 65 mph on flat ground — then slow down going uphill and speed up downhill, because nothing corrects for the disturbance. A <strong>closed-loop</strong> cruise control measures actual speed, computes the <strong>error</strong> versus 65 mph, and increases throttle on hills and eases off on descents, holding speed despite the changing grade. Feedback turns 'hope it works' into 'guarantee it works.'</p>" +
          "<p>This is the universal power of feedback: by continuously measuring and correcting, the system rejects disturbances (hills, wind) and tolerates uncertainty (vehicle weight, engine variation) it was never explicitly told about. The same loop regulates your home temperature, a drone's attitude, a power supply's voltage, and a robot's position. Modeling these as transfer functions and analyzing the closed-loop poles (Module 10) is how engineers design behavior — making feedback control one of the most broadly applicable skills in all of engineering.</p>",
      },
      takeaways: [
        "Open-loop applies fixed inputs; closed-loop measures output and corrects the error.",
        "Feedback rejects disturbances, tolerates plant uncertainty, and can stabilize/linearize systems.",
        "Systems are modeled with transfer functions/block diagrams; closed-loop TF = G/(1+GH).",
        "The characteristic equation 1+GH=0 gives closed-loop poles that determine stability and response.",
      ],
      exercises: [
        {
          id: "m14l1q1",
          type: "mc",
          q: "The defining feature of a closed-loop (feedback) control system is that it:",
          choices: [
            "Applies a fixed input regardless of output",
            "Measures the output and adjusts the input to reduce the error",
            "Uses no sensors",
            "Cannot reject disturbances",
          ],
          answer: 1,
          explain: "Feedback control measures the output, computes error vs. reference, and corrects accordingly.",
        },
        {
          id: "m14l1q2",
          type: "mc",
          q: "A major benefit of feedback is that it:",
          choices: [
            "Increases disturbances",
            "Automatically rejects disturbances and tolerates plant uncertainty",
            "Removes the need for a sensor",
            "Makes systems open-loop",
          ],
          answer: 1,
          explain: "By correcting error continuously, feedback rejects disturbances and copes with uncertainty.",
        },
        {
          id: "m14l1q3",
          type: "mc",
          q: "For forward path \\(G(s)\\) and feedback \\(H(s)\\), the closed-loop transfer function is:",
          choices: ["\\( G(s)H(s) \\)", "\\( \\frac{G(s)}{1+G(s)H(s)} \\)", "\\( G(s)+H(s) \\)", "\\( \\frac{1}{G(s)} \\)"],
          answer: 1,
          explain: "The standard closed-loop transfer function is G/(1+GH).",
        },
        {
          id: "m14l1q4",
          type: "mc",
          q: "Open-loop cruise control fails on hills because it:",
          choices: [
            "Measures speed too often",
            "Applies a fixed throttle with no feedback to correct for the disturbance",
            "Uses too many sensors",
            "Has unstable poles",
          ],
          answer: 1,
          explain: "Without feedback, it can't correct the speed error caused by the changing grade.",
        },
      ],
    },
    {
      id: "m14l2",
      title: "Stability, Transient & Steady-State Response",
      minutes: 16,
      concept:
        "<p>The first requirement of any control system is <strong>stability</strong>: bounded inputs must produce bounded outputs. As in Module 10, this means all closed-loop <strong>poles</strong> lie in the left half-plane. An unstable controller is worse than none — outputs diverge (think of a poorly-tuned loop oscillating wildly). Tools to assess stability without solving for roots include the <strong>Routh–Hurwitz criterion</strong> and, graphically, the <strong>root locus</strong> (how poles move as gain varies), <strong>Bode</strong>, and <strong>Nyquist</strong> plots with their <strong>gain and phase margins</strong> (how much safety before instability).</p>" +
        "<p>Beyond just stable, we want good <strong>performance</strong>, split into:</p>" +
        "<ul>" +
        "<li><strong>Transient response</strong>: rise time, peak <strong>overshoot</strong>, and settling time — governed by the dominant poles' damping ratio and natural frequency (Module 2).</li>" +
        "<li><strong>Steady-state error</strong>: the leftover error after settling. Adding integral action (next lesson) can drive it to zero.</li>" +
        "</ul>" +
        "<p>There are inherent <strong>trade-offs</strong>: increasing gain often speeds response but reduces stability margins and increases overshoot. Control design is the art of placing closed-loop poles to balance speed, overshoot, and robustness — turning the pole-and-stability theory of Module 10 into deliberate, designed behavior.</p>",
      terms: [
        { term: "stability (control)", def: "Bounded input → bounded output; all closed-loop poles in the left half-plane." },
        { term: "transient response", def: "Rise time, overshoot, settling time — set by dominant-pole damping/frequency." },
        { term: "steady-state error", def: "Residual error after settling; integral action can eliminate it." },
        { term: "gain/phase margin", def: "How much gain/phase change a loop tolerates before going unstable." },
      ],
      scenario: {
        title: "The drone that oscillated itself out of the sky",
        body:
          "<p>A student tunes a drone's attitude controller and cranks up the gain to make it respond snappily. It does — too much. With high gain, the closed-loop poles move toward the imaginary axis, the system becomes lightly damped, and the drone overshoots its target angle, overshoots the correction, and oscillates with growing amplitude until it flips. The loop crossed from stable to unstable: poles entered the right half-plane.</p>" +
          "<p>This is the central tension of control design: more gain means faster response but less stability margin and more overshoot. Engineers use root locus to see exactly how poles migrate with gain, and Bode/Nyquist margins to quantify the safety buffer. The fix is principled tuning (and adding damping), not guesswork. Understanding that <em>pole locations dictate behavior</em> — straight from Module 10 — is what separates a controller that performs from one that destroys the system it's meant to govern.</p>",
      },
      takeaways: [
        "Stability (all closed-loop poles in the left half-plane) is the first requirement; assess via Routh, root locus, Bode/Nyquist margins.",
        "Transient response (rise time, overshoot, settling) is set by dominant-pole damping and frequency.",
        "Steady-state error is the residual after settling; integral action can drive it to zero.",
        "Higher gain trades faster response for less stability margin and more overshoot — design balances these.",
      ],
      exercises: [
        {
          id: "m14l2q1",
          type: "mc",
          q: "A control system is stable when its closed-loop poles are:",
          choices: ["In the right half-plane", "In the left half-plane (negative real parts)", "On the imaginary axis", "At infinity"],
          answer: 1,
          explain: "Left-half-plane poles give decaying (bounded) responses — stability (Module 10).",
        },
        {
          id: "m14l2q2",
          type: "mc",
          q: "Increasing controller gain typically:",
          choices: [
            "Always improves everything",
            "Speeds response but reduces stability margins and increases overshoot",
            "Has no effect",
            "Eliminates the plant",
          ],
          answer: 1,
          explain: "More gain pushes poles toward instability — a fundamental speed-vs-stability trade-off.",
        },
        {
          id: "m14l2q3",
          type: "mc",
          q: "Steady-state error is:",
          choices: [
            "The initial spike in the response",
            "The residual error remaining after the system settles",
            "The same as overshoot",
            "Always zero",
          ],
          answer: 1,
          explain: "It's the leftover difference from the reference after transients die out; integral action can remove it.",
        },
        {
          id: "m14l2q4",
          type: "mc",
          q: "Gain and phase margins quantify:",
          choices: [
            "The system's weight",
            "How much gain/phase change the loop can tolerate before becoming unstable",
            "The steady-state error exactly",
            "The sampling rate",
          ],
          answer: 1,
          explain: "Margins measure the safety buffer before instability — key robustness metrics.",
        },
      ],
    },
    {
      id: "m14l3",
      title: "PID Control & Design",
      minutes: 16,
      concept:
        "<p>The <strong>PID controller</strong> is the workhorse of industry, computing the control action from the error \\(e(t)\\) via three terms:</p>" +
        "<p>\\[ u(t) = K_p\\,e(t) + K_i\\!\\int e(t)\\,dt + K_d\\,\\frac{de(t)}{dt} \\]</p>" +
        "<ul>" +
        "<li><strong>Proportional (\\(K_p\\))</strong>: responds to the present error — bigger error, bigger push. Alone, it leaves steady-state error.</li>" +
        "<li><strong>Integral (\\(K_i\\))</strong>: accumulates past error — eliminates steady-state error, but too much causes overshoot/oscillation (and 'integral windup').</li>" +
        "<li><strong>Derivative (\\(K_d\\))</strong>: responds to the rate of change of error — anticipates the future, adding damping to reduce overshoot, but amplifies noise.</li>" +
        "</ul>" +
        "<p><strong>Tuning</strong> the three gains balances speed, overshoot, and steady-state accuracy (methods like Ziegler–Nichols give starting points). PID is everywhere — temperature controllers, motor drives, drones, process plants — because it's simple, intuitive, and effective for most systems. It directly applies the calculus of Module 1 (integral and derivative of the error) and the stability analysis of this module. Mastering PID is the practical capstone of classical control.</p>",
      terms: [
        { term: "PID controller", def: "u = Kp·e + Ki·∫e + Kd·de/dt: proportional, integral, derivative action." },
        { term: "proportional / integral / derivative", def: "Present error / accumulated past error / rate of change (anticipation)." },
        { term: "integral action", def: "Eliminates steady-state error but can cause overshoot/windup." },
        { term: "tuning", def: "Choosing Kp, Ki, Kd to balance speed, overshoot, and accuracy." },
      ],
      code: [
        {
          caption: "Simulate a PID controller regulating a simple plant to a setpoint",
          code:
            "import numpy as np\n\n" +
            "Kp, Ki, Kd = 2.0, 1.0, 0.5\n" +
            "setpoint, x, v = 1.0, 0.0, 0.0     # control x toward setpoint\n" +
            "dt, integral, prev_err = 0.05, 0.0, setpoint\n\n" +
            "for step in range(120):\n" +
            "    err = setpoint - x\n" +
            "    integral += err*dt\n" +
            "    deriv = (err - prev_err)/dt\n" +
            "    u = Kp*err + Ki*integral + Kd*deriv      # PID control law\n" +
            "    v += (u - 0.5*v)*dt                       # simple plant dynamics\n" +
            "    x += v*dt\n" +
            "    prev_err = err\n" +
            "    if step % 20 == 0:\n" +
            "        print(f'step {step:3d}: x={x:.3f} (target {setpoint})')\n" +
            "print('final value:', round(x, 3), '-> integral term removes steady-state error')",
        },
      ],
      scenario: {
        title: "Tuning a 3D-printer hot-end with PID",
        body:
          "<p>A 3D printer must hold its nozzle at, say, 210°C. Pure <strong>proportional</strong> control gets close but settles a few degrees low (steady-state error) — the heater eases off as the error shrinks, never quite reaching the target. Add <strong>integral</strong> action and the accumulated error keeps nudging the heater until the temperature hits exactly 210°C. Add a touch of <strong>derivative</strong> action and overshoot during warm-up is damped. Tune \\(K_p, K_i, K_d\\) and the printer holds temperature rock-steady.</p>" +
          "<p>This is PID in the wild, and the same three-term recipe controls drones, cruise control, industrial reactors, and motor speed. Each term has an intuitive job — react to now (P), erase accumulated error (I), and anticipate (D) — combining the derivative and integral of Module 1 with the stability sense of this module. PID's blend of simplicity and effectiveness is why it remains, decades on, the most-used control strategy in engineering.</p>",
      },
      takeaways: [
        "PID computes control from error: proportional (present) + integral (past) + derivative (anticipation).",
        "Integral action eliminates steady-state error (but risks overshoot/windup); derivative adds damping (but amplifies noise).",
        "Tuning Kp, Ki, Kd balances speed, overshoot, and accuracy.",
        "PID is the industry workhorse, applying Module 1 calculus and this module's stability analysis.",
      ],
      exercises: [
        {
          id: "m14l3q1",
          type: "mc",
          q: "Which PID term eliminates steady-state error by accumulating past error?",
          choices: ["Proportional (Kp)", "Integral (Ki)", "Derivative (Kd)", "None"],
          answer: 1,
          explain: "The integral term accumulates error over time, driving steady-state error to zero.",
        },
        {
          id: "m14l3q2",
          type: "mc",
          q: "The derivative term in PID primarily:",
          choices: [
            "Increases steady-state error",
            "Responds to the rate of change of error, adding damping/anticipation (but amplifies noise)",
            "Ignores the error",
            "Sets the setpoint",
          ],
          answer: 1,
          explain: "Derivative action anticipates change to reduce overshoot, at the cost of amplifying measurement noise.",
        },
        {
          id: "m14l3q3",
          type: "mc",
          q: "A proportional-only controller often leaves:",
          choices: ["Zero error", "A steady-state error (offset)", "Infinite overshoot", "No response"],
          answer: 1,
          explain: "P-only control typically settles with a residual steady-state error; integral action removes it.",
        },
        {
          id: "m14l3q4",
          type: "mc",
          q: "PID control directly applies which Module 1 concepts to the error signal?",
          choices: ["Eigenvalues", "The integral and the derivative", "Matrix inversion", "Hashing"],
          answer: 1,
          explain: "PID uses ∫e dt (integral) and de/dt (derivative) of the error — Module 1 calculus in action.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m14quiz1",
      type: "mc",
      q: "Closed-loop (feedback) control differs from open-loop in that it:",
      choices: ["Uses a fixed input", "Measures the output and corrects the error", "Has no plant", "Cannot be analyzed"],
      answer: 1,
      explain: "Feedback measures output and adjusts input to reduce error — rejecting disturbances.",
    },
    {
      id: "m14quiz2",
      type: "mc",
      q: "A control system is stable when its closed-loop poles lie:",
      choices: ["In the right half-plane", "In the left half-plane", "On the imaginary axis only", "At the origin"],
      answer: 1,
      explain: "Left-half-plane poles give bounded, decaying responses (Module 10 stability).",
    },
    {
      id: "m14quiz3",
      type: "mc",
      q: "Increasing controller gain generally trades:",
      choices: ["Nothing", "Faster response for reduced stability margin and more overshoot", "Stability for accuracy only", "Cost for color"],
      answer: 1,
      explain: "Higher gain speeds response but moves poles toward instability — the core trade-off.",
    },
    {
      id: "m14quiz4",
      type: "mc",
      q: "The PID integral term is responsible for:",
      choices: ["Amplifying noise", "Eliminating steady-state error", "Setting the reference", "Reducing gain"],
      answer: 1,
      explain: "Integral action accumulates error to remove steady-state offset.",
    },
    {
      id: "m14quiz5",
      type: "mc",
      q: "PID remains the industry workhorse because it is:",
      choices: ["Always optimal", "Simple, intuitive, and effective for most systems", "Only for drones", "Unstable"],
      answer: 1,
      explain: "Its simplicity, intuition (P/I/D roles), and broad effectiveness keep PID ubiquitous.",
    },
    {
      id: "m14quiz6",
      type: "mc",
      q: "Feedback control extends which earlier idea from electronics (Module 9)?",
      choices: ["Rectification", "Negative feedback (as in op-amps) stabilizing and shaping behavior", "Two's complement", "Caching"],
      answer: 1,
      explain: "The op-amp's negative feedback is the same principle that underlies feedback control.",
    },
  ],
});
