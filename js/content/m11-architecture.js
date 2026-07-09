COURSE.modules.push({
  id: "m11",
  num: 11,
  title: "Computer Architecture & Organization",
  source: "CS-UY 2214 — Computer Architecture and Organization",
  summary:
    "Computer architecture connects digital logic (Module 8) to working computers. This module covers how instructions execute on a datapath, the memory hierarchy and caching that bridge the speed gap, and the pipelining and parallelism that make modern processors fast — the bridge between hardware and software.",
  lessons: [
    {
      id: "m11l1",
      title: "Instruction Set Architecture & the Datapath",
      minutes: 16,
      concept:
        "<p>The <strong>Instruction Set Architecture (ISA)</strong> is the contract between hardware and software: the set of instructions a processor understands (e.g., RISC-V, ARM, x86) — arithmetic, logic, load/store, branches. Software is ultimately compiled into these instructions encoded in binary (Module 3).</p>" +
        "<p>A processor executes instructions via the <strong>fetch–decode–execute cycle</strong>, orchestrated by a control-unit FSM (Module 8): fetch the instruction from memory, decode it, execute (often in the <strong>ALU</strong>, built from the adders/logic of Module 8), and write back the result. The <strong>datapath</strong> wires together the components: the <strong>register file</strong> (fast on-chip storage), the ALU, multiplexers selecting operands, and buses.</p>" +
        "<p>The classic organization is the <strong>von Neumann architecture</strong> (instructions and data share memory). Programs use a <strong>program counter</strong> to track the current instruction and a <strong>stack</strong> for function calls (Module 5). This is where the abstract code you write becomes concrete electrical activity: every line of a program is a sequence of these hardware operations. Understanding the datapath demystifies what 'running a program' physically means.</p>",
      terms: [
        { term: "ISA", def: "Instruction Set Architecture: the instructions a CPU understands (hardware/software contract)." },
        { term: "fetch–decode–execute", def: "The cycle a processor repeats, controlled by an FSM." },
        { term: "datapath / ALU / registers", def: "Wired components: register file, arithmetic-logic unit, muxes, buses." },
        { term: "von Neumann", def: "Architecture where instructions and data share the same memory." },
      ],
      scenario: {
        title: "What 'a = b + c' really does in hardware",
        body:
          "<p>A single line of code, <code>a = b + c</code>, becomes several machine instructions: <em>load</em> b from memory into a register, <em>load</em> c into another register, <em>add</em> the registers in the ALU, and <em>store</em> the result back to a's memory location. Each instruction runs through fetch–decode–execute, with the control unit (an FSM) steering multiplexers and the register file along the datapath. The ALU's adder is the combinational circuit from Module 8.</p>" +
          "<p>Seeing this makes the whole stack click: high-level code (Module 5) → instructions (ISA) → datapath activity → gates and flip-flops (Module 8) → transistors (Module 9) → physics (Module 6). Computer architecture is the crucial middle layer that turns logic design into a programmable machine. It's also why understanding the hardware makes you a better programmer — you grasp why memory access patterns, data types, and loops have real performance consequences.</p>",
      },
      takeaways: [
        "The ISA is the hardware/software contract — the instructions a CPU executes.",
        "Processors repeat fetch–decode–execute, controlled by an FSM (Module 8).",
        "The datapath wires registers, the ALU (built from Module 8 adders/logic), and muxes together.",
        "High-level code compiles to instructions that become concrete datapath/gate activity.",
      ],
      exercises: [
        {
          id: "m11l1q1",
          type: "mc",
          q: "The Instruction Set Architecture (ISA) is best described as:",
          choices: [
            "The physical wiring of a chip",
            "The contract defining the instructions a processor understands (hardware/software interface)",
            "A programming language",
            "The clock signal",
          ],
          answer: 1,
          explain: "The ISA specifies the instructions software can use — the interface between hardware and software.",
        },
        {
          id: "m11l1q2",
          type: "mc",
          q: "The processor's basic operating cycle is:",
          choices: [
            "Compile–link–run",
            "Fetch–decode–execute",
            "Read–write–erase",
            "Charge–discharge",
          ],
          answer: 1,
          explain: "Processors repeatedly fetch an instruction, decode it, and execute it.",
        },
        {
          id: "m11l1q3",
          type: "mc",
          q: "The ALU inside a CPU is fundamentally built from:",
          choices: [
            "Capacitors only",
            "The combinational logic (adders, logic gates) from digital design",
            "Transformers",
            "Antennas",
          ],
          answer: 1,
          explain: "The arithmetic-logic unit is combinational logic — adders, multiplexers, gates (Module 8).",
        },
        {
          id: "m11l1q4",
          type: "mc",
          q: "In a von Neumann architecture, instructions and data:",
          choices: ["Are stored in separate memories", "Share the same memory", "Cannot coexist", "Are analog"],
          answer: 1,
          explain: "Von Neumann machines store instructions and data in the same memory.",
        },
      ],
    },
    {
      id: "m11l2",
      title: "The Memory Hierarchy & Caching",
      minutes: 16,
      concept:
        "<p>There's a fundamental tension: fast memory is small and expensive; large memory is slow and cheap. The solution is a <strong>memory hierarchy</strong>, from fastest/smallest to slowest/largest: <strong>registers</strong> → <strong>cache</strong> (L1/L2/L3) → <strong>main memory (RAM)</strong> → <strong>storage (SSD/disk)</strong>. Each level is slower but larger than the one above.</p>" +
        "<p>The hierarchy works because of <strong>locality of reference</strong>: programs tend to reuse recently-accessed data (<em>temporal locality</em>) and access nearby data (<em>spatial locality</em>). A <strong>cache</strong> keeps recently/likely-used data close to the CPU. A <strong>cache hit</strong> is fast; a <strong>cache miss</strong> forces a slow fetch from a lower level. The <strong>hit rate</strong> dramatically affects performance — a few percent miss rate can dominate runtime because misses are so costly.</p>" +
        "<p>This is why <em>how</em> you access memory matters as much as how much you compute: iterating an array sequentially (good spatial locality) can be many times faster than random access, even with identical operations. The memory hierarchy is one of the most important performance concepts in computing, and it connects directly to writing efficient code (Module 5) and the realities of embedded systems (Module 13).</p>",
      terms: [
        { term: "memory hierarchy", def: "Registers → cache → RAM → storage: faster/smaller to slower/larger." },
        { term: "locality of reference", def: "Programs reuse recent data (temporal) and nearby data (spatial)." },
        { term: "cache hit/miss", def: "Data found in cache (fast) vs. fetched from a slower level (costly)." },
        { term: "hit rate", def: "Fraction of accesses served by cache; dominates real performance." },
      ],
      scenario: {
        title: "The same loop, 10× faster by respecting the cache",
        body:
          "<p>Two programs sum the elements of a large 2-D array. One iterates row-by-row (the order the data is laid out in memory); the other column-by-column. They do the identical arithmetic, yet the row-major version can run several times faster. Why? Sequential access has excellent <strong>spatial locality</strong> — each cache line brought in is fully used — while the strided column access causes a <strong>cache miss</strong> on nearly every element, repeatedly paying the slow main-memory penalty.</p>" +
          "<p>This is the memory hierarchy made vivid: performance often hinges not on operation count but on access patterns. Understanding caches and locality lets engineers write code that's orders of magnitude faster, design data structures that fit the hardware, and explain mysterious slowdowns. It's a defining insight that ties algorithms (Module 5) to real machines — and it's invisible unless you understand the architecture beneath your code.</p>",
      },
      takeaways: [
        "The memory hierarchy (registers→cache→RAM→storage) trades speed for size at each level.",
        "Caches exploit locality of reference (temporal and spatial) to keep likely data close.",
        "Cache hit rate dominates real performance because misses are very costly.",
        "Memory access patterns can matter more than operation count — locality-friendly code is far faster.",
      ],
      exercises: [
        {
          id: "m11l2q1",
          type: "mc",
          q: "The memory hierarchy exists because:",
          choices: [
            "Engineers like complexity",
            "Fast memory is small/expensive and large memory is slow/cheap, so levels balance the trade-off",
            "RAM is always fastest",
            "Caches store programs permanently",
          ],
          answer: 1,
          explain: "Layering fast-small and slow-large memories gives near-fast speed at near-cheap cost — leveraging locality.",
        },
        {
          id: "m11l2q2",
          type: "mc",
          q: "Caches improve performance by exploiting:",
          choices: [
            "Random access",
            "Locality of reference (reuse of recent and nearby data)",
            "Slower clocks",
            "Larger instructions",
          ],
          answer: 1,
          explain: "Temporal and spatial locality mean recently/nearby-accessed data is likely reused — ideal for caching.",
        },
        {
          id: "m11l2q3",
          type: "mc",
          q: "Why can row-major array traversal vastly outperform column-major (same operations)?",
          choices: [
            "It does fewer additions",
            "Sequential access has good spatial locality (cache hits); strided access causes frequent cache misses",
            "It uses less memory total",
            "Columns are illegal",
          ],
          answer: 1,
          explain: "Access pattern, not operation count, drives cache behavior — locality-friendly access is much faster.",
        },
      ],
    },
    {
      id: "m11l3",
      title: "Pipelining & Parallelism",
      minutes: 15,
      concept:
        "<p>To go faster, processors overlap work. <strong>Pipelining</strong> splits instruction execution into stages (fetch, decode, execute, memory, write-back) so that, like an assembly line, multiple instructions are in progress at once — ideally finishing one per clock cycle. This boosts <strong>throughput</strong> without speeding any single instruction.</p>" +
        "<p>Pipelining introduces <strong>hazards</strong>: <em>data hazards</em> (an instruction needs a result not yet ready), <em>control hazards</em> (branches change which instruction is next), and <em>structural hazards</em>. These are handled by forwarding, stalls, and <strong>branch prediction</strong> (guessing branch outcomes to keep the pipeline full).</p>" +
        "<p>Beyond pipelining, modern performance comes from <strong>parallelism</strong>: <strong>superscalar</strong> CPUs issue multiple instructions per cycle; <strong>multicore</strong> processors run independent threads; <strong>SIMD</strong> applies one operation to many data elements; and <strong>GPUs</strong> exploit massive data parallelism (which is why they power deep learning). <strong>Amdahl's law</strong> tempers expectations: speedup is limited by the fraction of work that must stay serial. Architecture's central story is the relentless pursuit of performance through overlap and parallelism — the reason your devices keep getting faster even as single-thread clock speeds plateau.</p>",
      terms: [
        { term: "pipelining", def: "Overlapping instruction stages like an assembly line to raise throughput." },
        { term: "hazards", def: "Data/control/structural conflicts in a pipeline, handled by forwarding, stalls, prediction." },
        { term: "parallelism", def: "Superscalar, multicore, SIMD, GPU — doing many operations at once." },
        { term: "Amdahl's law", def: "Speedup is limited by the serial (non-parallelizable) fraction of a task." },
      ],
      scenario: {
        title: "Why GPUs took over deep learning",
        body:
          "<p>Training a neural network is mostly enormous matrix multiplications (Module 1) — the <em>same</em> operation applied to millions of independent numbers. A CPU with a few powerful cores handles this serially-ish; a <strong>GPU</strong> with thousands of simpler cores performs the operations massively in parallel (data parallelism / SIMD). The result: GPUs train models orders of magnitude faster, which is a major reason the deep-learning revolution happened when it did.</p>" +
          "<p>This illustrates the architectural principle that performance now comes from <strong>parallelism</strong>, not ever-faster clocks (which hit physical limits). But <strong>Amdahl's law</strong> reminds us: if part of a task is inherently serial, that part caps the achievable speedup no matter how many cores you add. Understanding pipelining, parallelism, and their limits is essential for writing fast software and for appreciating why hardware is shaped the way it is — the capstone of computer architecture.</p>",
      },
      takeaways: [
        "Pipelining overlaps instruction stages to raise throughput (ideally one instruction/cycle).",
        "Hazards (data/control/structural) are managed by forwarding, stalls, and branch prediction.",
        "Modern speed comes from parallelism: superscalar, multicore, SIMD, and GPUs.",
        "Amdahl's law: the serial fraction limits overall speedup — parallelism isn't unlimited.",
      ],
      exercises: [
        {
          id: "m11l3q1",
          type: "mc",
          q: "Pipelining improves performance by:",
          choices: [
            "Making each instruction execute instantly",
            "Overlapping the stages of multiple instructions (like an assembly line) to increase throughput",
            "Removing the clock",
            "Reducing the instruction count",
          ],
          answer: 1,
          explain: "Pipelining keeps several instructions in flight at once, boosting throughput, not single-instruction latency.",
        },
        {
          id: "m11l3q2",
          type: "mc",
          q: "A branch instruction can cause which pipeline issue?",
          choices: ["A control hazard (uncertainty about the next instruction)", "A memory leak", "A cache permanently filling", "Rectification"],
          answer: 0,
          explain: "Branches create control hazards; branch prediction guesses the outcome to keep the pipeline full.",
        },
        {
          id: "m11l3q3",
          type: "mc",
          q: "Why are GPUs so effective for deep learning?",
          choices: [
            "They have one very fast core",
            "Thousands of cores exploit massive data parallelism for the repeated operations (matrix math)",
            "They store more data",
            "They eliminate the need for memory",
          ],
          answer: 1,
          explain: "Deep learning is highly data-parallel matrix math; GPUs' many cores execute it in parallel.",
        },
        {
          id: "m11l3q4",
          type: "mc",
          q: "Amdahl's law states that overall speedup from parallelism is limited by:",
          choices: [
            "The clock color",
            "The fraction of the task that must remain serial",
            "The number of registers",
            "The cache size only",
          ],
          answer: 1,
          explain: "The non-parallelizable (serial) portion caps the maximum achievable speedup.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m11quiz1",
      type: "mc",
      q: "The ISA defines:",
      choices: ["The chip's physical layout", "The set of instructions a processor understands", "The clock frequency", "The cache size"],
      answer: 1,
      explain: "The Instruction Set Architecture is the hardware/software contract of available instructions.",
    },
    {
      id: "m11quiz2",
      type: "mc",
      q: "A CPU's ALU is constructed from:",
      choices: ["Transformers", "Combinational logic (adders, gates) from digital design", "Antennas", "Capacitor banks"],
      answer: 1,
      explain: "The ALU is combinational logic — the adders and gates of Module 8.",
    },
    {
      id: "m11quiz3",
      type: "mc",
      q: "Caches speed up programs by exploiting:",
      choices: ["Randomness", "Locality of reference", "Slower clocks", "Larger files"],
      answer: 1,
      explain: "Temporal/spatial locality means recently/nearby data is reused — perfect for caching.",
    },
    {
      id: "m11quiz4",
      type: "mc",
      q: "Row-major vs column-major traversal performance differences are explained by:",
      choices: ["Operation count", "Cache behavior / spatial locality", "The ISA", "Clock speed"],
      answer: 1,
      explain: "Access pattern determines cache hits/misses; sequential access is far more cache-friendly.",
    },
    {
      id: "m11quiz5",
      type: "mc",
      q: "Pipelining primarily increases:",
      choices: ["Single-instruction speed", "Throughput (instructions completed per unit time)", "Memory size", "Voltage"],
      answer: 1,
      explain: "Overlapping stages raises throughput, ideally completing one instruction per cycle.",
    },
    {
      id: "m11quiz6",
      type: "mc",
      q: "Modern performance gains come largely from parallelism because:",
      choices: [
        "Clock speeds increase without limit",
        "Single-thread clock speed has plateaued, so multicore/SIMD/GPU parallelism drives improvement",
        "Memory is infinite",
        "Software got slower",
      ],
      answer: 1,
      explain: "With clock scaling stalled, parallelism (cores, SIMD, GPUs) is the main path to more performance.",
    },
  ],
});
