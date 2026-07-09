COURSE.modules.push({
  id: "m5",
  num: 5,
  title: "Programming, Data Structures & OOP",
  source: "CS-UY 1114 / 1134 / 2124 — Programming, Data Structures & Object-Oriented Programming",
  summary:
    "Computer engineering demands fluent programming. This module covers programming fundamentals (including the memory model that matters for embedded work), the core data structures and Big-O analysis that determine efficiency, and object-oriented design for building large, maintainable systems. Labs run real Python; the concepts transfer directly to C/C++.",
  lessons: [
    {
      id: "m5l1",
      title: "Programming Fundamentals & the Memory Model",
      minutes: 16,
      concept:
        "<p>Programming expresses computation precisely. The essentials: <strong>variables</strong> and <strong>types</strong>, <strong>control flow</strong> (if/else, loops), and <strong>functions</strong> for modular, reusable logic. NYU's sequence uses C/C++, where you also confront the <strong>memory model</strong> directly — crucial for embedded and systems work.</p>" +
        "<ul>" +
        "<li><strong>Stack vs. heap</strong>: local variables live on the fast, automatically-managed stack; dynamically allocated memory lives on the heap and must be managed.</li>" +
        "<li><strong>Pointers</strong> hold memory addresses. They enable efficient data structures and direct hardware access, but mismanagement causes the infamous bugs: dangling pointers, leaks, buffer overflows.</li>" +
        "<li><strong>Manual memory management</strong> (C/C++ <code>malloc/free</code>, <code>new/delete</code>): you allocate and must free — forgetting causes <strong>memory leaks</strong>; freeing twice or using freed memory causes crashes/corruption.</li>" +
        "</ul>" +
        "<p>Unlike higher-level languages, C/C++ gives you the control (and the responsibility) needed when every byte and cycle counts — exactly the regime of microcontrollers (Module 13). Understanding where data lives and who owns it is what separates code that works on a PC from code that survives on a resource-constrained device.</p>",
      terms: [
        { term: "stack vs heap", def: "Auto-managed local storage vs. manually managed dynamic allocation." },
        { term: "pointer", def: "A variable holding a memory address; powerful but error-prone." },
        { term: "memory leak", def: "Failing to free heap memory, exhausting it over time." },
        { term: "buffer overflow", def: "Writing past an allocated region, corrupting memory (a major bug/security flaw)." },
      ],
      code: [
        {
          caption: "Illustrating references and a simple function (Python; concepts map to C/C++ pointers)",
          code:
            "def increment_all(values, by):\n" +
            "    # 'values' refers to the same list object (like a pointer/reference)\n" +
            "    for i in range(len(values)):\n" +
            "        values[i] += by\n\n" +
            "data = [10, 20, 30]\n" +
            "increment_all(data, 5)          # modifies the original via reference\n" +
            "print('after in-place modification:', data)\n\n" +
            "# In C/C++ you'd pass a pointer (int*) to achieve the same in-place effect,\n" +
            "# and you'd be responsible for allocating/freeing any heap memory.",
        },
      ],
      scenario: {
        title: "The memory leak that crashed a device after three days",
        body:
          "<p>An embedded controller works perfectly in testing but mysteriously crashes after running for about three days. The cause: a function allocates a small buffer on the heap each cycle but forgets to free it — a tiny <strong>memory leak</strong>. On a PC with gigabytes of RAM you might never notice; on a microcontroller with kilobytes, the leak exhausts memory in days, and the device dies.</p>" +
          "<p>Diagnosing this requires understanding the heap, allocation, and ownership — exactly the memory-model knowledge C/C++ forces you to internalize. In embedded and systems engineering (Modules 11, 13), where resources are tiny and uptime is critical, knowing where every byte goes isn't pedantry; it's the difference between a reliable product and a field failure. This is why the CS core emphasizes the memory model, not just syntax.</p>",
      },
      takeaways: [
        "Master variables, control flow, and functions; C/C++ adds direct memory control.",
        "Stack holds locals (auto); heap holds dynamic allocations (you must manage them).",
        "Pointers enable efficient structures and hardware access but cause leaks/overflows if mismanaged.",
        "Memory discipline is critical on resource-constrained embedded devices.",
      ],
      exercises: [
        {
          id: "m5l1q1",
          type: "mc",
          q: "A memory leak occurs when a program:",
          choices: [
            "Reads a file twice",
            "Allocates heap memory but never frees it, gradually exhausting available memory",
            "Uses too many functions",
            "Runs too fast",
          ],
          answer: 1,
          explain: "Unfreed heap allocations accumulate; on small devices this exhausts memory and crashes the system.",
        },
        {
          id: "m5l1q2",
          type: "mc",
          q: "Local variables in a typical C/C++ program are stored on the:",
          choices: ["Heap", "Stack (automatically managed)", "Disk", "Network"],
          answer: 1,
          explain: "Locals live on the stack and are automatically reclaimed; dynamic data goes on the heap.",
        },
        {
          id: "m5l1q3",
          type: "mc",
          q: "A pointer is best described as:",
          choices: [
            "A type of loop",
            "A variable that holds a memory address",
            "A function",
            "A floating-point number",
          ],
          answer: 1,
          explain: "Pointers store addresses, enabling efficient structures and hardware access (and classic bugs if misused).",
        },
      ],
    },
    {
      id: "m5l2",
      title: "Data Structures & Big-O Analysis",
      minutes: 17,
      concept:
        "<p>A <strong>data structure</strong> organizes data for efficient access and modification. The right choice can change a program from instant to unusable. Core structures:</p>" +
        "<table class='tbl'><tr><th>Structure</th><th>Strength</th><th>Typical access</th></tr>" +
        "<tr><td>Array</td><td>O(1) indexed access</td><td>by position</td></tr>" +
        "<tr><td>Linked list</td><td>O(1) insert/delete at known node</td><td>sequential</td></tr>" +
        "<tr><td>Stack / Queue</td><td>LIFO / FIFO ordering</td><td>ends only</td></tr>" +
        "<tr><td>Hash table</td><td>O(1) average lookup by key</td><td>by key</td></tr>" +
        "<tr><td>Binary search tree</td><td>O(log n) ordered ops</td><td>by key, sorted</td></tr></table>" +
        "<p><strong>Big-O notation</strong> describes how running time (or memory) grows with input size \\(n\\): \\(O(1)\\) constant, \\(O(\\log n)\\) logarithmic, \\(O(n)\\) linear, \\(O(n\\log n)\\) (good sorts), \\(O(n^2)\\) quadratic, \\(O(2^n)\\) intractable. It captures <em>scalability</em>, ignoring constant factors. Choosing an \\(O(\\log n)\\) structure over \\(O(n)\\) is the difference between code that scales to millions and code that grinds to a halt. Algorithmic efficiency, not just correctness, is a core engineering skill — especially where compute is limited.</p>",
      terms: [
        { term: "data structure", def: "An organization of data for efficient access/modification." },
        { term: "hash table", def: "Key→value store with O(1) average lookup." },
        { term: "Big-O", def: "How resource use grows with input size n, ignoring constants." },
        { term: "O(log n) vs O(n)", def: "Logarithmic (e.g., balanced tree/binary search) vastly outscales linear." },
      ],
      code: [
        {
          caption: "Why structure choice matters: linear scan O(n) vs. hash lookup O(1)",
          code:
            "import time\n\n" +
            "N = 200000\n" +
            "items = list(range(N))\n" +
            "lookup_set = set(items)         # hash-based, O(1) average membership\n" +
            "target = N - 1                  # worst case for a linear scan\n\n" +
            "t0 = time.time(); _ = target in items;      t_list = time.time()-t0\n" +
            "t0 = time.time(); _ = target in lookup_set; t_set  = time.time()-t0\n" +
            "print(f'list scan  O(n):   {t_list*1e3:.3f} ms')\n" +
            "print(f'set lookup O(1):   {t_set*1e3:.3f} ms')\n" +
            "print('Same answer, but the structure changes the scaling dramatically.')",
        },
      ],
      scenario: {
        title: "From 3 hours to 3 seconds by changing one structure",
        body:
          "<p>A program checks, for each of a million records, whether an ID exists in a reference collection. Written with the reference as a <strong>list</strong>, each check is an \\(O(n)\\) scan, so the whole job is \\(O(n^2)\\) — hours of runtime. Swapping the list for a <strong>hash set</strong> makes each check \\(O(1)\\) on average, turning the job into \\(O(n)\\) — seconds. One data-structure choice, a thousand-fold speedup, identical output.</p>" +
          "<p>This is the practical force of Big-O thinking. Correct code that's \\(O(n^2)\\) can be useless at scale, while an \\(O(n)\\) approach sails through. Engineers internalize the cost of operations on each structure so they reach for the right one instinctively. On embedded systems with scarce cycles (Module 13), and in any data-heavy application, algorithmic efficiency is as important as correctness.</p>",
      },
      takeaways: [
        "Different structures (array, list, stack/queue, hash table, tree) suit different access patterns.",
        "Big-O describes how cost scales with n, ignoring constants — it captures scalability.",
        "Choosing O(log n)/O(1) over O(n)/O(n²) can be the difference between feasible and unusable.",
        "Efficiency, not just correctness, is a core engineering concern — especially with limited compute.",
      ],
      exercises: [
        {
          id: "m5l2q1",
          type: "mc",
          q: "Average-case lookup by key in a hash table is:",
          choices: ["O(n)", "O(1)", "O(n²)", "O(2ⁿ)"],
          answer: 1,
          explain: "Hash tables provide O(1) average lookup, which is why they're ideal for membership/key access.",
        },
        {
          id: "m5l2q2",
          type: "mc",
          q: "Big-O notation primarily captures:",
          choices: [
            "Exact runtime in seconds",
            "How resource usage grows with input size n (scalability), ignoring constants",
            "The programming language",
            "Memory addresses",
          ],
          answer: 1,
          explain: "Big-O describes asymptotic growth, the key to scalability — constants and hardware aside.",
        },
        {
          id: "m5l2q3",
          type: "mc",
          q: "Checking membership for each of n items against a list (each check O(n)) gives total complexity:",
          choices: ["O(n)", "O(n log n)", "O(n²)", "O(1)"],
          answer: 2,
          explain: "n checks × O(n) each = O(n²); using a hash set makes each check O(1), reducing it to O(n).",
        },
        {
          id: "m5l2q4",
          type: "mc",
          q: "A balanced binary search tree supports ordered operations in:",
          choices: ["O(1)", "O(log n)", "O(n)", "O(2ⁿ)"],
          answer: 1,
          explain: "Balanced BSTs give O(log n) search/insert/delete while keeping keys ordered.",
        },
      ],
    },
    {
      id: "m5l3",
      title: "Object-Oriented Programming",
      minutes: 14,
      concept:
        "<p><strong>Object-oriented programming (OOP)</strong> organizes large programs around <strong>objects</strong> — bundles of data (attributes) and behavior (methods) defined by <strong>classes</strong>. Its four pillars:</p>" +
        "<ul>" +
        "<li><strong>Encapsulation</strong>: hide internal state behind a clean interface, so code can't depend on (or break) internals. A class exposes <em>what</em> it does, not <em>how</em>.</li>" +
        "<li><strong>Abstraction</strong>: model real entities (a Sensor, a Motor, a PacketBuffer) at the right level of detail.</li>" +
        "<li><strong>Inheritance</strong>: derive specialized classes from general ones, reusing code (a <code>TemperatureSensor</code> is-a <code>Sensor</code>).</li>" +
        "<li><strong>Polymorphism</strong>: different classes respond to the same interface in their own way (call <code>read()</code> on any sensor type).</li>" +
        "</ul>" +
        "<p>OOP tames complexity in large systems by enforcing modularity and reuse — essential when projects grow to thousands of lines across a team. In C++ these concepts map to classes, virtual functions, and templates. The design discipline OOP encourages (clear interfaces, separation of concerns) is what makes a senior design project (Module 20) maintainable rather than a tangled mess.</p>",
      terms: [
        { term: "class / object", def: "A blueprint bundling data + behavior; an object is an instance of a class." },
        { term: "encapsulation", def: "Hiding internal state behind a clean interface." },
        { term: "inheritance", def: "Deriving specialized classes from general ones to reuse code." },
        { term: "polymorphism", def: "One interface, many implementations across related classes." },
      ],
      code: [
        {
          caption: "OOP with inheritance and polymorphism: a family of sensors",
          code:
            "class Sensor:\n" +
            "    def __init__(self, name): self.name = name\n" +
            "    def read(self): raise NotImplementedError\n\n" +
            "class TemperatureSensor(Sensor):\n" +
            "    def read(self): return '23.5 C'\n\n" +
            "class VoltageSensor(Sensor):\n" +
            "    def read(self): return '3.30 V'\n\n" +
            "sensors = [TemperatureSensor('temp1'), VoltageSensor('vcc')]\n" +
            "for s in sensors:                 # polymorphism: same call, different behavior\n" +
            "    print(f'{s.name}: {s.read()}')",
        },
      ],
      scenario: {
        title: "Adding a new sensor without touching old code",
        body:
          "<p>A robotics team's codebase reads from many sensors. Thanks to OOP, every sensor inherits from a common <code>Sensor</code> class with a <code>read()</code> method, and the main loop just calls <code>read()</code> on each — <strong>polymorphism</strong> means it doesn't care which concrete type it's talking to. When a new <code>LidarSensor</code> is added, the team writes one new class; the main loop works unchanged because it depends only on the shared interface (<strong>encapsulation</strong> and <strong>abstraction</strong> at work).</p>" +
          "<p>This is OOP's payoff: systems grow by <em>extension</em> rather than by editing fragile, interconnected code. On a large senior design project or a real product, this modularity is what keeps the codebase maintainable as features pile up and multiple engineers contribute. Good object-oriented design is the software counterpart of good modular hardware design — clean interfaces between well-defined components.</p>",
      },
      takeaways: [
        "OOP organizes programs around objects (data + behavior) defined by classes.",
        "Encapsulation, abstraction, inheritance, and polymorphism are its four pillars.",
        "These enable modularity and reuse, taming complexity in large systems.",
        "Clean interfaces let systems grow by extension — vital for team-scale projects.",
      ],
      exercises: [
        {
          id: "m5l3q1",
          type: "mc",
          q: "Encapsulation means:",
          choices: [
            "Copying code between classes",
            "Hiding an object's internal state behind a clean interface",
            "Running code faster",
            "Allocating memory manually",
          ],
          answer: 1,
          explain: "Encapsulation exposes a well-defined interface while hiding (and protecting) internal details.",
        },
        {
          id: "m5l3q2",
          type: "mc",
          q: "Polymorphism allows:",
          choices: [
            "Only one class to exist",
            "Different classes to respond to the same interface/call in their own way",
            "Memory to be freed automatically",
            "Faster integer math",
          ],
          answer: 1,
          explain: "With polymorphism, code calls a common method and each class implements it appropriately.",
        },
        {
          id: "m5l3q3",
          type: "mc",
          q: "Adding a new sensor type by writing one subclass, with the main loop unchanged, demonstrates:",
          choices: [
            "A memory leak",
            "OOP modularity (inheritance + polymorphism enabling extension without modification)",
            "Big-O analysis",
            "A buffer overflow",
          ],
          answer: 1,
          explain: "Depending on a shared interface lets you extend the system by adding classes, not editing existing code.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m5quiz1",
      type: "mc",
      q: "Why does the CS core emphasize the memory model (stack/heap, pointers) for ECE students?",
      choices: [
        "It's only academic",
        "Embedded/systems work demands precise control of limited memory; leaks and overflows are real failures",
        "Memory is infinite",
        "It speeds up typing",
      ],
      answer: 1,
      explain: "Resource-constrained devices require disciplined memory management to be reliable.",
    },
    {
      id: "m5quiz2",
      type: "mc",
      q: "A hash table's average lookup time is:",
      choices: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
      answer: 1,
      explain: "O(1) average — the reason hash tables are go-to for key-based access.",
    },
    {
      id: "m5quiz3",
      type: "mc",
      q: "Big-O of O(n²) vs O(n) matters because:",
      choices: [
        "They're identical",
        "At large n, O(n²) becomes far slower — possibly unusable — even if correct",
        "O(n²) uses less memory always",
        "Constants dominate",
      ],
      answer: 1,
      explain: "Asymptotic growth dominates at scale; quadratic algorithms can be infeasible where linear ones thrive.",
    },
    {
      id: "m5quiz4",
      type: "mc",
      q: "Inheritance in OOP primarily enables:",
      choices: ["Manual memory freeing", "Code reuse by deriving specialized classes from general ones", "Faster loops", "Hashing"],
      answer: 1,
      explain: "Subclasses reuse and specialize a base class's behavior.",
    },
    {
      id: "m5quiz5",
      type: "mc",
      q: "Choosing a hash set over a list for repeated membership checks changes total complexity from:",
      choices: ["O(n) to O(n²)", "O(n²) to O(n)", "O(1) to O(n)", "No change"],
      answer: 1,
      explain: "O(1) lookups replace O(n) scans, turning an O(n²) job into O(n).",
    },
    {
      id: "m5quiz6",
      type: "multi",
      q: "Which are pillars of object-oriented programming? (Select all that apply.)",
      choices: ["Encapsulation", "Inheritance", "Polymorphism", "Overclocking"],
      answer: [0, 1, 2],
      explain: "Encapsulation, abstraction, inheritance, and polymorphism are OOP's pillars; overclocking is unrelated.",
    },
  ],
});
