COURSE.modules.push({
  id: "m3",
  num: 3,
  title: "Discrete Mathematics",
  source: "MA-UY 2314 — Discrete Mathematics",
  summary:
    "Discrete math is the mathematics of distinct, countable structures — the foundation of digital systems, algorithms, and computer engineering. This module covers logic and proof, number systems and Boolean algebra (the direct basis of digital logic), and combinatorics and graph theory used throughout computing and networks.",
  lessons: [
    {
      id: "m3l1",
      title: "Logic, Sets & Proof",
      minutes: 15,
      concept:
        "<p><strong>Propositional logic</strong> manipulates true/false statements with connectives: AND (\\(\\land\\)), OR (\\(\\lor\\)), NOT (\\(\\lnot\\)), IMPLIES (\\(\\rightarrow\\)). <strong>Truth tables</strong> enumerate all input combinations — the same tool you'll use for digital gates (Module 8). Logical equivalences like <strong>De Morgan's laws</strong>, \\( \\lnot(A\\land B) = \\lnot A \\lor \\lnot B \\), are used constantly to simplify both proofs and circuits.</p>" +
        "<p><strong>Sets</strong> (collections of objects) with operations union, intersection, and complement formalize grouping and are the basis of probability (Module 4) and databases. <strong>Predicate logic</strong> adds quantifiers \\( \\forall \\) (for all) and \\( \\exists \\) (there exists).</p>" +
        "<p><strong>Proof techniques</strong> — direct, contradiction, and especially <strong>induction</strong> — establish that statements hold for all cases. Induction (prove a base case, then that truth at \\(n\\) implies truth at \\(n+1\\)) is the backbone of reasoning about algorithms and recursively defined systems. Precise logical reasoning is what separates a correct design from one that 'usually works.'</p>",
      terms: [
        { term: "propositional logic", def: "True/false statements combined with AND, OR, NOT, IMPLIES." },
        { term: "De Morgan's laws", def: "¬(A∧B)=¬A∨¬B and ¬(A∨B)=¬A∧¬B; simplify logic and circuits." },
        { term: "quantifiers", def: "∀ (for all) and ∃ (there exists) in predicate logic." },
        { term: "induction", def: "Prove a base case, then n ⇒ n+1, to establish a claim for all n." },
      ],
      scenario: {
        title: "De Morgan's law saves gates on a chip",
        body:
          "<p>A digital designer needs the function \\( \\lnot(A \\land B) \\) (a NAND). Suppose their library is short on AND gates but rich in NOR/OR gates. De Morgan's law says \\( \\lnot(A\\land B) = \\lnot A \\lor \\lnot B \\) — they can implement the identical logic by inverting the inputs and OR-ing them. The logical equivalence, proved in discrete math, becomes a concrete hardware substitution that saves silicon area and cost.</p>" +
          "<p>This is why logic isn't abstract for an electrical/computer engineer: every Boolean identity is a circuit transformation. The truth tables and equivalences here are <em>literally</em> the algebra of the digital gates in Module 8 and the datapaths in Module 11. Logic is the bridge between mathematical reasoning and physical hardware.</p>",
      },
      takeaways: [
        "Propositional logic + truth tables underlie digital gates (Module 8).",
        "De Morgan's laws and other equivalences simplify both proofs and circuits.",
        "Sets and quantifiers formalize grouping and statements; sets ground probability.",
        "Proof by induction is the core tool for reasoning about algorithms and recursion.",
      ],
      exercises: [
        {
          id: "m3l1q1",
          type: "mc",
          q: "De Morgan's law states that \\( \\lnot(A \\land B) \\) equals:",
          choices: ["\\( \\lnot A \\land \\lnot B \\)", "\\( \\lnot A \\lor \\lnot B \\)", "\\( A \\lor B \\)", "\\( A \\land B \\)"],
          answer: 1,
          explain: "¬(A∧B) = ¬A ∨ ¬B — a NAND equals OR of the inverted inputs.",
        },
        {
          id: "m3l1q2",
          type: "mc",
          q: "Proof by induction works by:",
          choices: [
            "Checking one example",
            "Proving a base case, then showing truth at n implies truth at n+1",
            "Assuming the conclusion",
            "Drawing a truth table",
          ],
          answer: 1,
          explain: "Induction: establish the base case and the inductive step (n ⇒ n+1) to cover all n.",
        },
        {
          id: "m3l1q3",
          type: "mc",
          q: "A truth table is directly used in EE to:",
          choices: [
            "Compute integrals",
            "Specify the output of a digital logic function for every input combination",
            "Measure RMS",
            "Solve differential equations",
          ],
          answer: 1,
          explain: "Truth tables define combinational logic outputs for all inputs — the basis of gate design.",
        },
      ],
    },
    {
      id: "m3l2",
      title: "Number Systems & Boolean Algebra",
      minutes: 16,
      concept:
        "<p>Digital systems represent everything in <strong>binary</strong> (base 2). You must fluently convert among binary, decimal, and <strong>hexadecimal</strong> (base 16, where one hex digit = 4 bits). An \\(n\\)-bit unsigned number ranges \\(0\\) to \\(2^n-1\\).</p>" +
        "<p>Signed integers use <strong>two's complement</strong>: negate by inverting all bits and adding 1. This elegant scheme lets the same adder hardware handle addition and subtraction, and an \\(n\\)-bit two's-complement number ranges \\(-2^{n-1}\\) to \\(2^{n-1}-1\\). <strong>Overflow</strong> occurs when a result exceeds this range — a real bug source in embedded systems.</p>" +
        "<p><strong>Boolean algebra</strong> is the algebra of \\(\\{0,1\\}\\) with AND (·), OR (+), NOT. Its identities (e.g., \\( A + AB = A \\), distributive, De Morgan) let us <strong>minimize</strong> logic expressions — fewer terms means fewer gates. <strong>Karnaugh maps</strong> are a visual minimization tool. Any Boolean function can be written in <strong>sum-of-products</strong> form. This algebra is the direct mathematical foundation of every digital circuit (Module 8) and the arithmetic units inside processors (Module 11).</p>",
      terms: [
        { term: "binary/hex", def: "Base 2 / base 16; one hex digit = 4 bits. n bits → 2ⁿ values." },
        { term: "two's complement", def: "Signed representation: invert bits and add 1 to negate; one adder does +/−." },
        { term: "overflow", def: "Result exceeding the representable range of n bits — a common bug." },
        { term: "Boolean algebra / K-map", def: "Algebra of {0,1}; minimization (e.g., Karnaugh maps) reduces gate count." },
      ],
      code: [
        {
          caption: "Binary, hex, and two's-complement arithmetic in Python",
          code:
            "x = 0b1011        # binary literal = 11\n" +
            "print('0b1011 =', x, '= hex', hex(x))\n\n" +
            "def twos_complement(val, bits):\n" +
            "    if val < 0:\n" +
            "        val = (1 << bits) + val      # wrap negatives\n" +
            "    return format(val & ((1<<bits)-1), '0{}b'.format(bits))\n\n" +
            "print('-5 in 8-bit twos complement:', twos_complement(-5, 8))\n" +
            "print(' 5 in 8-bit twos complement:', twos_complement(5, 8))\n" +
            "print('8-bit signed range:', -2**7, 'to', 2**7 - 1)",
        },
      ],
      scenario: {
        title: "The overflow bug that flipped a value negative",
        body:
          "<p>An 8-bit signed counter in two's complement holds values from −128 to +127. A program increments it past 127, and instead of 128 (unrepresentable in 8 signed bits) it wraps to −128 — a sudden jump from the largest positive to the most negative value. This <strong>overflow</strong> has caused real failures, from game high-score glitches to safety-critical sensor faults.</p>" +
          "<p>Understanding number representation makes such bugs predictable and preventable: you know the exact range of every integer type, why two's complement wraps the way it does, and when to use a wider type. This is daily reality in embedded systems (Module 13) and computer architecture (Module 11), where you work close to the bits. Boolean algebra and number systems aren't trivia — they're the substrate your code and hardware run on.</p>",
      },
      takeaways: [
        "Be fluent in binary/decimal/hex; n bits represent 2ⁿ values (one hex digit = 4 bits).",
        "Two's complement represents signed integers so one adder does both + and −; watch for overflow.",
        "Boolean algebra ({0,1}, AND/OR/NOT) and K-maps minimize logic to fewer gates.",
        "These directly underpin digital logic (Module 8) and processor arithmetic (Module 11).",
      ],
      exercises: [
        {
          id: "m3l2q1",
          type: "mc",
          q: "How many distinct values can an \\(n\\)-bit unsigned number represent?",
          choices: ["\\(n\\)", "\\(2n\\)", "\\(2^n\\)", "\\(n^2\\)"],
          answer: 2,
          explain: "n bits give 2ⁿ combinations (0 to 2ⁿ−1 unsigned).",
        },
        {
          id: "m3l2q2",
          type: "mc",
          q: "To negate a number in two's complement, you:",
          choices: [
            "Just add a minus sign",
            "Invert all bits and add 1",
            "Shift left by one",
            "Reverse the bit order",
          ],
          answer: 1,
          explain: "Two's-complement negation = bitwise NOT then +1, which lets one adder handle subtraction.",
        },
        {
          id: "m3l2q3",
          type: "mc",
          q: "An 8-bit signed (two's complement) counter at +127 is incremented. It becomes:",
          choices: ["128", "−128 (overflow wraps around)", "0", "255"],
          answer: 1,
          explain: "127+1 overflows the signed 8-bit range, wrapping to −128.",
        },
        {
          id: "m3l2q4",
          type: "mc",
          q: "The purpose of Boolean minimization (e.g., Karnaugh maps) is to:",
          choices: [
            "Increase the number of gates",
            "Reduce a logic expression to fewer terms/gates (less area, cost, power)",
            "Convert to decimal",
            "Add overflow protection",
          ],
          answer: 1,
          explain: "Minimization yields simpler equivalent logic, saving gates, area, and power.",
        },
      ],
    },
    {
      id: "m3l3",
      title: "Combinatorics, Graphs & Relations",
      minutes: 14,
      concept:
        "<p><strong>Combinatorics</strong> is the art of counting. <strong>Permutations</strong> (order matters) number \\( \\frac{n!}{(n-r)!} \\); <strong>combinations</strong> (order doesn't) number \\( \\binom{n}{r} = \\frac{n!}{r!(n-r)!} \\). Counting underlies probability (Module 4), the size of state spaces, address ranges, and the complexity of algorithms.</p>" +
        "<p><strong>Graphs</strong> — sets of <strong>vertices</strong> connected by <strong>edges</strong> — model networks of every kind: circuits (nodes and components), communication networks, computer networks, dependency graphs, and finite state machines. Key concepts: paths, connectivity, trees (acyclic connected graphs), and algorithms like shortest path (Dijkstra) and minimum spanning tree.</p>" +
        "<p><strong>Relations</strong> generalize functions and underpin databases and equivalences. For an electrical/computer engineer, graph theory is especially central: routing on chips and networks, analyzing circuit topology, scheduling, and modeling state machines (Module 8) are all graph problems. Discrete structures are the connective tissue between mathematics and computing systems.</p>",
      terms: [
        { term: "permutation / combination", def: "Ordered count n!/(n−r)! / unordered count C(n,r)." },
        { term: "graph (vertices, edges)", def: "A model of networks: circuits, communication, dependencies, state machines." },
        { term: "tree", def: "A connected acyclic graph; models hierarchies and spanning structures." },
        { term: "shortest path / MST", def: "Classic graph algorithms (Dijkstra, minimum spanning tree) for routing/networks." },
      ],
      scenario: {
        title: "Routing a network is a graph problem",
        body:
          "<p>When a router forwards your packet (Module 15) toward its destination, it's solving a <strong>shortest-path</strong> problem on a graph whose vertices are routers and whose edges are links weighted by cost/latency. Algorithms like Dijkstra's — pure graph theory — compute the best route. The same abstraction models traces on a circuit board (minimize wire length), task scheduling, and the state-transition diagrams of digital systems (Module 8).</p>" +
          "<p>Seeing these problems as graphs unlocks a powerful, well-studied toolkit instead of ad hoc reasoning. For a computer engineer, graphs are arguably the most-used discrete structure: chip routing, network design, dependency resolution, and finite-state-machine analysis all reduce to vertices and edges. Discrete math turns 'connect these things efficiently' into solvable, optimal algorithms.</p>",
      },
      takeaways: [
        "Combinatorics counts arrangements (permutations) and selections (combinations); it grounds probability and complexity.",
        "Graphs (vertices + edges) model circuits, networks, dependencies, and state machines.",
        "Trees, shortest-path, and spanning-tree algorithms solve routing and design problems.",
        "Relations generalize functions and underpin databases — discrete structures connect math to computing.",
      ],
      exercises: [
        {
          id: "m3l3q1",
          type: "mc",
          q: "When order does NOT matter, the number of ways to choose \\(r\\) of \\(n\\) items is:",
          choices: ["\\( n^r \\)", "\\( \\binom{n}{r} = \\frac{n!}{r!(n-r)!} \\)", "\\( n! \\)", "\\( \\frac{n!}{(n-r)!} \\)"],
          answer: 1,
          explain: "That's the combination C(n,r); the last option (order matters) is the permutation.",
        },
        {
          id: "m3l3q2",
          type: "mc",
          q: "A network router choosing the lowest-cost route is solving which graph problem?",
          choices: ["Sorting", "Shortest path (e.g., Dijkstra)", "Integration", "Boolean minimization"],
          answer: 1,
          explain: "Routing = shortest path on a weighted graph of routers and links.",
        },
        {
          id: "m3l3q3",
          type: "mc",
          q: "Why is graph theory especially central to computer/electrical engineering?",
          choices: [
            "It isn't used",
            "Circuits, networks, chip routing, and state machines are all naturally modeled as graphs",
            "It only applies to calculus",
            "It replaces Boolean algebra",
          ],
          answer: 1,
          explain: "Vertices-and-edges models pervade EE/CE: topology, routing, networks, and FSMs are graph problems.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m3quiz1",
      type: "mc",
      q: "De Morgan's law lets a NAND \\( \\lnot(A\\land B) \\) be implemented as:",
      choices: ["\\( \\lnot A \\land \\lnot B \\)", "\\( \\lnot A \\lor \\lnot B \\)", "\\( A \\land B \\)", "\\( A \\rightarrow B \\)"],
      answer: 1,
      explain: "¬(A∧B)=¬A∨¬B — invert inputs and OR them.",
    },
    {
      id: "m3quiz2",
      type: "mc",
      q: "An n-bit unsigned number represents how many values?",
      choices: ["n", "2ⁿ", "n²", "2n"],
      answer: 1,
      explain: "2ⁿ combinations (0 … 2ⁿ−1).",
    },
    {
      id: "m3quiz3",
      type: "mc",
      q: "Two's complement is used because it lets one adder circuit perform:",
      choices: ["Only addition", "Both addition and subtraction", "Multiplication only", "Division"],
      answer: 1,
      explain: "Representing negatives in two's complement means subtraction is just adding the negated value.",
    },
    {
      id: "m3quiz4",
      type: "mc",
      q: "Karnaugh maps / Boolean minimization aim to:",
      choices: ["Add gates", "Reduce gate count for an equivalent function", "Convert hex to binary", "Increase power"],
      answer: 1,
      explain: "Minimization simplifies logic, reducing gates, area, and power.",
    },
    {
      id: "m3quiz5",
      type: "mc",
      q: "Routers, chip routing, and finite state machines are commonly modeled using:",
      choices: ["Differential equations", "Graphs", "RMS values", "Fourier series"],
      answer: 1,
      explain: "These are graph problems (vertices and edges) — graph theory is central to CE/EE.",
    },
    {
      id: "m3quiz6",
      type: "mc",
      q: "Proof by induction is most directly useful for:",
      choices: [
        "Measuring voltage",
        "Establishing that a statement holds for all n (algorithms, recursion)",
        "Minimizing gates",
        "Counting overflow",
      ],
      answer: 1,
      explain: "Induction proves claims over all natural numbers — the basis for reasoning about algorithms/recursion.",
    },
  ],
});
