COURSE.modules.push({
  id: "m8",
  num: 8,
  title: "Digital Logic & State Machine Design",
  source: "ECE-UY 2204 — Digital Logic and State Machine Design",
  summary:
    "Digital logic turns the Boolean algebra of Module 3 into hardware. This module covers combinational logic (gates building adders and multiplexers), sequential logic (flip-flops and registers that add memory and timing), and finite state machines — the controllers at the heart of every digital system, from processors to protocols.",
  lessons: [
    {
      id: "m8l1",
      title: "Combinational Logic & Building Blocks",
      minutes: 16,
      concept:
        "<p><strong>Combinational logic</strong> produces outputs that depend only on the current inputs (no memory). It's built from <strong>gates</strong> — AND, OR, NOT, NAND, NOR, XOR — which directly implement the Boolean algebra of Module 3. <strong>NAND</strong> (and NOR) are 'universal': any logic function can be built from NAND gates alone.</p>" +
        "<p>Any function can be written in <strong>sum-of-products</strong> form from its truth table, then minimized (Karnaugh maps, Module 3) to use fewer gates. From gates we assemble reusable <strong>building blocks</strong>:</p>" +
        "<ul>" +
        "<li><strong>Adders</strong>: a full adder sums two bits plus a carry; chaining them makes a multi-bit adder — the core of arithmetic (Module 11).</li>" +
        "<li><strong>Multiplexers (MUX)</strong>: select one of several inputs via control lines — the routing element of datapaths.</li>" +
        "<li><strong>Decoders/encoders</strong>: convert between binary codes and one-hot lines (e.g., address decoding for memory).</li>" +
        "</ul>" +
        "<p>Real gates have <strong>propagation delay</strong>, so signals take time to ripple through — the ultimate limit on combinational speed. These blocks are the vocabulary of all digital design; processors are, at bottom, vast arrangements of them.</p>",
      terms: [
        { term: "combinational logic", def: "Output depends only on present inputs (no memory)." },
        { term: "universal gate", def: "NAND (or NOR) alone can build any logic function." },
        { term: "sum-of-products", def: "Canonical form of a Boolean function from its truth table." },
        { term: "MUX / adder / decoder", def: "Standard building blocks: select, arithmetic, code conversion." },
      ],
      code: [
        {
          caption: "Build a 1-bit full adder from Boolean logic and verify its truth table",
          code:
            "def full_adder(a, b, cin):\n" +
            "    s = a ^ b ^ cin                         # sum = XOR of all three\n" +
            "    cout = (a & b) | (b & cin) | (a & cin)  # carry-out (majority)\n" +
            "    return s, cout\n\n" +
            "print(' a b cin | sum cout')\n" +
            "for a in (0,1):\n" +
            "    for b in (0,1):\n" +
            "        for cin in (0,1):\n" +
            "            s, c = full_adder(a, b, cin)\n" +
            "            print(f' {a} {b}  {cin}  |  {s}    {c}')",
        },
      ],
      scenario: {
        title: "From a truth table to the ALU inside a CPU",
        body:
          "<p>A processor's arithmetic logic unit (ALU) adds 64-bit numbers. That capability is built entirely from the humble full adder: chain 64 of them (or use faster carry-lookahead structures) and you have a 64-bit adder. Multiplexers select whether the ALU adds, subtracts, ANDs, or ORs, based on control bits. Decoders translate instruction bits into the right control signals. Every one of these is combinational logic derived from truth tables and minimized Boolean expressions.</p>" +
          "<p>This is the profound idea of digital design: complex computation is assembled from simple, well-understood blocks that each implement a Boolean function. The propagation delay through these gates sets how fast the ALU — and thus the processor — can run. Understanding combinational logic means understanding the literal building material of every computer (Module 11), connecting Boolean algebra (Module 3) to working hardware.</p>",
      },
      takeaways: [
        "Combinational logic (no memory) is built from gates implementing Boolean algebra; NAND/NOR are universal.",
        "Any function → sum-of-products from a truth table, then minimized to fewer gates.",
        "Adders, multiplexers, and decoders are the reusable building blocks of datapaths.",
        "Propagation delay through gates limits combinational speed; CPUs are vast gate arrangements.",
      ],
      exercises: [
        {
          id: "m8l1q1",
          type: "mc",
          q: "Why is the NAND gate called 'universal'?",
          choices: [
            "It is the fastest gate",
            "Any logic function can be built using only NAND gates",
            "It uses no power",
            "It has no delay",
          ],
          answer: 1,
          explain: "NAND (and NOR) are functionally complete — any Boolean function is realizable with them alone.",
        },
        {
          id: "m8l1q2",
          type: "mc",
          q: "A multiplexer (MUX) performs which function?",
          choices: [
            "Adds two numbers",
            "Selects one of several inputs to pass to the output, based on control lines",
            "Stores a bit",
            "Converts analog to digital",
          ],
          answer: 1,
          explain: "A MUX routes one selected input to the output — the basic selection element in datapaths.",
        },
        {
          id: "m8l1q3",
          type: "mc",
          q: "Combinational logic is defined by the property that its output depends on:",
          choices: [
            "Past inputs (it has memory)",
            "Only the present inputs (no memory)",
            "The clock only",
            "Random noise",
          ],
          answer: 1,
          explain: "Combinational outputs are a pure function of current inputs; memory requires sequential logic.",
        },
        {
          id: "m8l1q4",
          type: "mc",
          q: "Propagation delay through gates matters because it:",
          choices: [
            "Increases accuracy",
            "Limits how fast a combinational circuit can produce a stable output",
            "Reduces gate count",
            "Eliminates the clock",
          ],
          answer: 1,
          explain: "Signals take time to ripple through gates; this delay caps the achievable speed.",
        },
      ],
    },
    {
      id: "m8l2",
      title: "Sequential Logic: Memory & Timing",
      minutes: 16,
      concept:
        "<p><strong>Sequential logic</strong> adds <em>memory</em>: outputs depend on inputs <em>and</em> stored state. The basic memory element is the <strong>flip-flop</strong> — most commonly the <strong>D flip-flop</strong>, which captures its input on a <strong>clock</strong> edge and holds it until the next edge.</p>" +
        "<p>The <strong>clock</strong> synchronizes the whole system: state updates happen on clock edges, so combinational logic between flip-flops must finish settling within one clock period. This gives the fundamental timing constraints: <strong>setup time</strong> (data must be stable before the edge) and <strong>hold time</strong> (stable after). Violating them causes <strong>metastability</strong> — unpredictable behavior. The <strong>maximum clock frequency</strong> is set by the longest combinational path between registers (the critical path).</p>" +
        "<p>Flip-flops compose into <strong>registers</strong> (store multi-bit words), <strong>shift registers</strong> (serial/parallel conversion), and <strong>counters</strong>. The distinction between combinational (instant, memoryless) and sequential (clocked, stateful) logic is the foundation of all synchronous digital design — and the reason every chip has a clock signal governing its tempo.</p>",
      terms: [
        { term: "flip-flop", def: "Single-bit memory element; the D flip-flop captures input on a clock edge." },
        { term: "clock", def: "Periodic signal synchronizing state updates on its edges." },
        { term: "setup/hold time", def: "Data must be stable before/after the clock edge or metastability results." },
        { term: "critical path", def: "Longest combinational delay between registers; sets the max clock frequency." },
      ],
      scenario: {
        title: "Why a chip has a maximum clock speed",
        body:
          "<p>A processor is advertised at, say, 3 GHz. Where does that number come from? Between every pair of registers sits combinational logic with some propagation delay. The signal launched from one register must settle at the next register's input <em>before</em> the next clock edge (respecting setup time). The slowest such path — the <strong>critical path</strong> — determines the minimum clock period, hence the maximum clock frequency.</p>" +
          "<p>Push the clock faster than the critical path allows and data won't be stable in time: setup violations cause <strong>metastability</strong> and errors. This is why chip designers obsess over shortening critical paths (pipelining, faster logic) and why overclocking eventually fails. The interplay of combinational delay and clocked registers — pure sequential-logic timing — sets the speed of every digital system, directly feeding computer architecture (Module 11).</p>",
      },
      takeaways: [
        "Sequential logic adds memory: outputs depend on inputs and stored state, updated on clock edges.",
        "The D flip-flop is the basic memory element; the clock synchronizes the whole system.",
        "Setup/hold timing must be met or metastability causes errors.",
        "The critical (longest combinational) path between registers sets the maximum clock frequency.",
      ],
      exercises: [
        {
          id: "m8l2q1",
          type: "mc",
          q: "The key difference between sequential and combinational logic is that sequential logic:",
          choices: [
            "Is always faster",
            "Has memory — its output depends on stored state, updated on clock edges",
            "Uses no gates",
            "Cannot be clocked",
          ],
          answer: 1,
          explain: "Sequential logic stores state (flip-flops) and updates synchronously with the clock.",
        },
        {
          id: "m8l2q2",
          type: "mc",
          q: "A processor's maximum clock frequency is fundamentally limited by:",
          choices: [
            "The number of registers",
            "The critical path — the longest combinational delay between registers",
            "The supply voltage only",
            "The amount of RAM",
          ],
          answer: 1,
          explain: "Signals must settle within one clock period; the slowest register-to-register path caps the clock.",
        },
        {
          id: "m8l2q3",
          type: "mc",
          q: "Violating a flip-flop's setup/hold time can cause:",
          choices: [
            "Faster operation",
            "Metastability — unpredictable, unstable output",
            "Lower power",
            "More memory",
          ],
          answer: 1,
          explain: "Data changing too close to the clock edge can drive the flip-flop metastable, producing errors.",
        },
        {
          id: "m8l2q4",
          type: "mc",
          q: "A D flip-flop captures its input:",
          choices: ["Continuously", "On a clock edge, holding it until the next edge", "Only at power-up", "Randomly"],
          answer: 1,
          explain: "The D flip-flop samples D at the clock edge and holds that value until the next edge.",
        },
      ],
    },
    {
      id: "m8l3",
      title: "Finite State Machines",
      minutes: 15,
      concept:
        "<p>A <strong>finite state machine (FSM)</strong> is a system with a finite set of <strong>states</strong>, transitioning between them based on inputs, producing outputs. It's how digital systems implement <em>control</em> and <em>sequence</em>: traffic-light controllers, communication protocols, vending machines, and a CPU's control unit are all FSMs.</p>" +
        "<p>Two flavors: a <strong>Moore machine</strong>'s output depends only on the current state; a <strong>Mealy machine</strong>'s output depends on state <em>and</em> input (often fewer states, but output can glitch). FSM design follows a clean recipe: draw the <strong>state diagram</strong> (states as nodes, transitions as edges — a graph, Module 3), assign a binary <strong>state encoding</strong>, build the <strong>next-state logic</strong> (combinational) feeding <strong>state registers</strong> (sequential flip-flops), and derive the output logic.</p>" +
        "<p>This unites the whole module: combinational logic computes next state and outputs; sequential flip-flops hold the current state; the clock paces transitions. FSMs are the conceptual bridge from gates to <em>behavior</em> — they're how you make hardware <em>do</em> a sequence of things, and they reappear as the control logic inside the processors of Module 11.</p>",
      terms: [
        { term: "finite state machine", def: "Finite states + input-driven transitions + outputs; implements control/sequencing." },
        { term: "Moore vs Mealy", def: "Output depends on state only (Moore) vs. state and input (Mealy)." },
        { term: "state diagram", def: "Graph of states (nodes) and transitions (edges) specifying behavior." },
        { term: "next-state logic", def: "Combinational logic computing the next state, stored in state registers each clock." },
      ],
      scenario: {
        title: "The traffic light is a finite state machine",
        body:
          "<p>A traffic-light controller cycles Green → Yellow → Red → Green, holding each for a set time and responding to a pedestrian button. This is a textbook <strong>FSM</strong>: each light color is a state, a timer (or count) input triggers transitions, and the outputs are the lamp signals. The designer draws a state diagram, encodes the states in bits, builds combinational next-state logic, and clocks it through flip-flops — exactly the module's tools combined.</p>" +
          "<p>The same FSM pattern scales up enormously: the <strong>control unit</strong> of a CPU (Module 11) is an FSM that sequences through fetch, decode, execute states; communication protocols are FSMs tracking handshake states; UI logic, vending machines, and elevators are FSMs. Recognizing a problem as 'a finite set of states with rules for moving between them' is one of the most powerful design abstractions in digital engineering — it turns desired <em>behavior</em> into systematic hardware.</p>",
      },
      takeaways: [
        "An FSM has finite states with input-driven transitions and outputs — it implements control and sequencing.",
        "Moore outputs depend on state only; Mealy on state and input.",
        "Design: state diagram (a graph) → encoding → combinational next-state logic → state registers + output logic.",
        "FSMs unite combinational + sequential logic and form the control unit of processors.",
      ],
      exercises: [
        {
          id: "m8l3q1",
          type: "mc",
          q: "A finite state machine is used to implement:",
          choices: [
            "Pure arithmetic with no memory",
            "Control and sequencing — moving through states based on inputs",
            "Analog filtering",
            "Power conversion",
          ],
          answer: 1,
          explain: "FSMs sequence through states based on inputs — the basis of controllers and protocols.",
        },
        {
          id: "m8l3q2",
          type: "mc",
          q: "In a Moore machine, the output depends on:",
          choices: ["The current state only", "The state and the input", "Random noise", "The clock frequency"],
          answer: 0,
          explain: "Moore outputs depend solely on the current state; Mealy outputs also depend on the input.",
        },
        {
          id: "m8l3q3",
          type: "mc",
          q: "An FSM combines this module's concepts as:",
          choices: [
            "Only combinational gates",
            "Combinational next-state logic + sequential state registers, paced by the clock",
            "Only flip-flops",
            "Analog components",
          ],
          answer: 1,
          explain: "Next-state logic (combinational) feeds state flip-flops (sequential), clocked each cycle.",
        },
        {
          id: "m8l3q4",
          type: "mc",
          q: "A CPU's control unit is essentially:",
          choices: ["A single resistor", "A finite state machine sequencing fetch/decode/execute", "A capacitor", "A voltage divider"],
          answer: 1,
          explain: "The control unit is an FSM that steps the processor through its instruction cycle (Module 11).",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m8quiz1",
      type: "mc",
      q: "Combinational logic differs from sequential logic in that it:",
      choices: ["Has memory", "Depends only on current inputs (no memory)", "Requires a clock", "Stores state"],
      answer: 1,
      explain: "Combinational outputs are a function of present inputs only; sequential logic adds memory.",
    },
    {
      id: "m8quiz2",
      type: "mc",
      q: "Which gate is universal (can build any logic function alone)?",
      choices: ["AND", "OR", "NAND", "XOR"],
      answer: 2,
      explain: "NAND (and NOR) are functionally complete.",
    },
    {
      id: "m8quiz3",
      type: "mc",
      q: "A processor's maximum clock frequency is set by:",
      choices: ["RAM size", "The critical (longest combinational) path between registers", "The number of gates total", "The supply color"],
      answer: 1,
      explain: "Signals must settle within a clock period; the slowest path caps the clock.",
    },
    {
      id: "m8quiz4",
      type: "mc",
      q: "The basic single-bit memory element clocked on an edge is the:",
      choices: ["Multiplexer", "D flip-flop", "Full adder", "Decoder"],
      answer: 1,
      explain: "The D flip-flop captures and holds one bit per clock edge.",
    },
    {
      id: "m8quiz5",
      type: "mc",
      q: "A traffic-light controller or CPU control unit is best modeled as a:",
      choices: ["Voltage divider", "Finite state machine", "Low-pass filter", "Resistor network"],
      answer: 1,
      explain: "Both sequence through states based on inputs — finite state machines.",
    },
    {
      id: "m8quiz6",
      type: "mc",
      q: "FSM design starts by drawing a state diagram, which is fundamentally a:",
      choices: ["Truth table", "Graph (states as nodes, transitions as edges)", "Phasor diagram", "Bode plot"],
      answer: 1,
      explain: "State diagrams are graphs (Module 3) specifying states and transitions.",
    },
  ],
});
