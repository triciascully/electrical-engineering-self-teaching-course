COURSE.modules.push({
  id: "m13",
  num: 13,
  title: "Embedded Systems Design",
  source: "ECE-UY 4144 — Introduction to Embedded Systems Design",
  summary:
    "Embedded systems are the computers inside everything — cars, appliances, medical devices, IoT. This module covers microcontroller architecture and I/O, interrupts and real-time behavior, and interfacing with the analog world through ADCs/DACs and communication buses. It integrates circuits, digital logic, architecture, and programming into working devices.",
  lessons: [
    {
      id: "m13l1",
      title: "Microcontrollers, GPIO & Peripherals",
      minutes: 16,
      concept:
        "<p>A <strong>microcontroller (MCU)</strong> is a complete computer on one chip: CPU (Module 11), memory (flash for code, RAM for data), and integrated <strong>peripherals</strong> — all in a low-cost, low-power package designed to control hardware. Unlike a PC processor, an MCU directly senses and drives the physical world.</p>" +
        "<p>The fundamental interface is <strong>GPIO</strong> (general-purpose input/output): pins configurable as digital inputs (read a button) or outputs (drive an LED). Software controls hardware by reading and writing <strong>memory-mapped registers</strong> — special memory addresses wired to physical pins and peripherals. Writing a 1 to a register bit might turn on an LED; reading another bit senses a switch.</p>" +
        "<p>Common peripherals: <strong>timers/counters</strong> (precise delays, PWM), <strong>PWM</strong> (pulse-width modulation to control motor speed or LED brightness by varying duty cycle), <strong>ADC/DAC</strong> (analog interface, Lesson 3), and communication interfaces (Lesson 3). Embedded programming (often C, Module 5) means manipulating these registers directly, with tight attention to memory and timing. This is where all your prior knowledge — circuits, logic, architecture, code — converges into a device that does something real.</p>",
      terms: [
        { term: "microcontroller (MCU)", def: "A full computer on a chip (CPU + memory + peripherals) for controlling hardware." },
        { term: "GPIO", def: "General-purpose I/O pins configurable as digital inputs or outputs." },
        { term: "memory-mapped registers", def: "Special addresses wired to pins/peripherals; software reads/writes them to control hardware." },
        { term: "PWM", def: "Pulse-width modulation: vary duty cycle to control motor speed, LED brightness, etc." },
      ],
      code: [
        {
          caption: "Pseudo-embedded logic: PWM duty cycle controls average power (run as Python)",
          code:
            "# PWM idea: switch fully on/off fast; average = duty cycle * supply\n" +
            "def average_voltage(duty, supply=5.0):\n" +
            "    return duty * supply\n\n" +
            "for duty in [0.0, 0.25, 0.5, 0.75, 1.0]:\n" +
            "    print(f'duty={duty*100:3.0f}%  ->  avg motor voltage = {average_voltage(duty):.2f} V')\n" +
            "print('A timer peripheral generates this PWM; software just sets the duty register.')",
        },
      ],
      scenario: {
        title: "Dimming an LED without a variable resistor",
        body:
          "<p>To dim an LED, a beginner might reach for a variable resistor — wasteful and clumsy. An embedded engineer instead uses <strong>PWM</strong>: switch the LED fully on and off thousands of times per second, varying the fraction of time it's on (the duty cycle). At 25% duty cycle the LED receives 25% average power and appears dimmer, with almost no wasted energy. The microcontroller's <strong>timer peripheral</strong> generates the PWM automatically; software just writes the desired duty cycle to a register.</p>" +
          "<p>This captures the essence of embedded design: clever use of digital control (on/off switching, Module 8/9) to achieve analog-like effects efficiently, all orchestrated by writing to <strong>memory-mapped registers</strong>. The same PWM technique controls motor speed, audio amplifiers, and power converters (Module 16). Embedded systems are where bits meet the physical world — and where every prior module pays off at once.</p>",
      },
      takeaways: [
        "A microcontroller is a full computer on a chip (CPU+memory+peripherals) for controlling hardware.",
        "GPIO pins read/drive the physical world; software controls them via memory-mapped registers.",
        "PWM efficiently controls average power (LED brightness, motor speed) by varying duty cycle.",
        "Embedded programming manipulates peripheral registers with tight memory/timing attention.",
      ],
      exercises: [
        {
          id: "m13l1q1",
          type: "mc",
          q: "Software controls a microcontroller's physical pins by:",
          choices: [
            "Soldering",
            "Reading/writing memory-mapped registers wired to the pins and peripherals",
            "Changing the clock crystal",
            "Recompiling the CPU",
          ],
          answer: 1,
          explain: "Peripherals and pins appear as special memory addresses; software reads/writes those registers.",
        },
        {
          id: "m13l1q2",
          type: "mc",
          q: "PWM (pulse-width modulation) controls average power by:",
          choices: [
            "Changing the supply voltage continuously",
            "Switching fully on/off and varying the duty cycle (fraction of time on)",
            "Adding resistance",
            "Using an antenna",
          ],
          answer: 1,
          explain: "Varying the on-time fraction sets the average delivered power efficiently — no wasted heat.",
        },
        {
          id: "m13l1q3",
          type: "mc",
          q: "A microcontroller differs from a desktop CPU mainly in that it:",
          choices: [
            "Is faster",
            "Integrates CPU, memory, and peripherals on one low-power chip to directly control hardware",
            "Cannot run code",
            "Has no memory",
          ],
          answer: 1,
          explain: "MCUs are self-contained, low-power, and built to sense/drive the physical world.",
        },
      ],
    },
    {
      id: "m13l2",
      title: "Interrupts & Real-Time Behavior",
      minutes: 15,
      concept:
        "<p>Embedded systems must respond to events promptly. <strong>Polling</strong> (repeatedly checking 'did it happen yet?') wastes the CPU and can miss fast events. <strong>Interrupts</strong> solve this: when a hardware event occurs (a button press, a timer expiring, data arriving), the CPU automatically pauses its current work, runs an <strong>interrupt service routine (ISR)</strong>, then resumes. This is efficient and responsive.</p>" +
        "<p>Interrupt-driven design demands care: ISRs should be <em>short</em>, shared data needs protection against <strong>race conditions</strong> (often via <code>volatile</code> variables and disabling interrupts in critical sections), and <strong>interrupt priorities</strong> resolve simultaneous events. <strong>Latency</strong> — the delay from event to ISR — must be bounded.</p>" +
        "<p>Many embedded systems are <strong>real-time</strong>: correctness depends on meeting timing <strong>deadlines</strong>, not just computing the right answer. A <strong>hard real-time</strong> system (airbag, motor controller) that misses a deadline fails catastrophically; <strong>soft real-time</strong> (video streaming) merely degrades. A <strong>real-time operating system (RTOS)</strong> schedules tasks to guarantee deadlines. This timing discipline — unfamiliar from desktop programming — is central to embedded engineering, where the physical world won't wait.</p>",
      terms: [
        { term: "interrupt / ISR", def: "Hardware event pauses the CPU to run a service routine, then resumes — efficient response." },
        { term: "polling vs interrupts", def: "Repeatedly checking (wasteful) vs. event-driven response (efficient)." },
        { term: "race condition", def: "Unsafe concurrent access to shared data; needs protection (volatile, critical sections)." },
        { term: "real-time / deadline", def: "Correctness requires meeting timing deadlines; hard real-time failures are catastrophic." },
      ],
      scenario: {
        title: "Why an airbag controller can't 'poll'",
        body:
          "<p>An airbag must deploy within milliseconds of a crash. Imagine the controller <em>polling</em> the crash sensor inside a slow loop also handling diagnostics and displays — it might check the sensor too late, with fatal consequences. Instead, the crash sensor triggers a high-priority <strong>interrupt</strong>: the moment it fires, the CPU drops everything and runs the deployment ISR immediately, with bounded <strong>latency</strong>. This is <strong>hard real-time</strong>: missing the deadline isn't a glitch, it's a disaster.</p>" +
          "<p>This example shows why interrupts and real-time scheduling are core embedded skills, utterly different from desktop programming where timing is loose. Engineers reason about worst-case latency, protect shared data from race conditions, assign interrupt priorities, and often use an RTOS to guarantee deadlines. In embedded systems, <em>when</em> code runs is as important as <em>what</em> it computes — the physical world imposes hard timing that software must respect.</p>",
      },
      takeaways: [
        "Interrupts let the CPU respond to events efficiently (pause, run an ISR, resume) — better than polling.",
        "Interrupt-driven code needs short ISRs, race-condition protection, and bounded latency.",
        "Real-time systems must meet timing deadlines; hard real-time misses are catastrophic.",
        "An RTOS schedules tasks to guarantee deadlines — timing is a first-class concern.",
      ],
      exercises: [
        {
          id: "m13l2q1",
          type: "mc",
          q: "An interrupt allows a microcontroller to:",
          choices: [
            "Run faster overall",
            "Respond to an event by pausing current work to run a service routine, then resuming",
            "Avoid using memory",
            "Eliminate the clock",
          ],
          answer: 1,
          explain: "Interrupts are event-driven: the CPU jumps to an ISR on an event, then returns — efficient and responsive.",
        },
        {
          id: "m13l2q2",
          type: "mc",
          q: "In a HARD real-time system, missing a deadline:",
          choices: [
            "Is acceptable",
            "Constitutes a failure (potentially catastrophic), not just degraded quality",
            "Improves performance",
            "Has no effect",
          ],
          answer: 1,
          explain: "Hard real-time correctness requires meeting deadlines; a miss is a system failure.",
        },
        {
          id: "m13l2q3",
          type: "mc",
          q: "Why is polling often inferior to interrupts for fast events?",
          choices: [
            "Polling uses no CPU",
            "Polling wastes CPU cycles and may respond too late or miss the event",
            "Interrupts are slower",
            "Polling is more accurate",
          ],
          answer: 1,
          explain: "Continuous checking wastes cycles and risks late/missed responses; interrupts react promptly.",
        },
        {
          id: "m13l2q4",
          type: "mc",
          q: "A race condition in an interrupt-driven system arises from:",
          choices: [
            "Running too slowly",
            "Unsafe concurrent access to shared data between the main code and an ISR",
            "Too much memory",
            "A matched antenna",
          ],
          answer: 1,
          explain: "Shared data accessed by both an ISR and main code can corrupt without protection (volatile, critical sections).",
        },
      ],
    },
    {
      id: "m13l3",
      title: "Interfacing the Analog World: ADC, DAC & Buses",
      minutes: 15,
      concept:
        "<p>The world is analog; microcontrollers are digital. <strong>Analog-to-digital converters (ADCs)</strong> bridge in: they <strong>sample</strong> a continuous voltage at intervals and <strong>quantize</strong> it to a digital number. Two specs dominate: <strong>sampling rate</strong> (must obey the Nyquist criterion — sample at more than twice the highest signal frequency, Module 17) and <strong>resolution</strong> (bits; an \\(n\\)-bit ADC has \\(2^n\\) levels, so more bits = finer detail but quantization error remains). <strong>DACs</strong> go the other way, producing analog outputs (audio, control signals).</p>" +
        "<p>Microcontrollers talk to sensors, memory, and other chips via standard <strong>communication buses</strong>:</p>" +
        "<ul>" +
        "<li><strong>UART</strong>: simple asynchronous serial (two wires), good for point-to-point.</li>" +
        "<li><strong>SPI</strong>: fast synchronous serial with a clock; good for high-speed peripherals.</li>" +
        "<li><strong>I2C</strong>: two-wire bus addressing many devices; great for sensors.</li>" +
        "</ul>" +
        "<p>These protocols (each an FSM-like sequence, Module 8) are how an embedded system reads a temperature sensor, drives a display, or logs to memory. Mastering ADC/DAC sampling and bus interfacing is what lets a microcontroller perceive and act on the real world — the culmination of the embedded skill set and the gateway to DSP (Module 17).</p>",
      terms: [
        { term: "ADC / DAC", def: "Convert analog↔digital by sampling and quantizing (ADC) / reconstructing (DAC)." },
        { term: "sampling rate / Nyquist", def: "Sample > 2× the highest frequency to avoid aliasing (Module 17)." },
        { term: "resolution (bits)", def: "An n-bit ADC has 2ⁿ levels; more bits = finer quantization." },
        { term: "UART / SPI / I2C", def: "Standard serial buses connecting MCUs to sensors, memory, and chips." },
      ],
      scenario: {
        title: "Reading a temperature sensor, end to end",
        body:
          "<p>An embedded thermostat reads a digital temperature sensor over the <strong>I2C</strong> bus: the MCU addresses the sensor on the two-wire bus, the sensor returns a number, and software converts it to degrees. If instead the sensor were analog (a thermistor in a voltage divider, Module 7), the MCU would <strong>sample</strong> the voltage with its <strong>ADC</strong> — choosing a sufficient sampling rate and resolution — then convert the digital value to temperature. To act, it might drive a heater via PWM and show the reading on an SPI display.</p>" +
          "<p>This single device exercises nearly the entire curriculum: a voltage divider (Module 7), ADC sampling (with Nyquist, Module 17), bus protocols (FSMs, Module 8), register-level programming (Module 5/11), and PWM control (Lesson 1). That integration is exactly what embedded systems — and the senior design project (Module 20) — are about: combining circuits, logic, architecture, and software into a thing that senses and acts. ADC/DAC and buses are the senses and voice of the embedded computer.</p>",
      },
      takeaways: [
        "ADCs sample and quantize analog signals into digital numbers; DACs reconstruct analog outputs.",
        "Sampling rate must exceed twice the highest frequency (Nyquist); resolution (bits) sets fineness.",
        "UART, SPI, and I2C are standard buses connecting MCUs to sensors, memory, and chips.",
        "ADC/DAC + buses let an embedded system perceive and act on the real world — integrating the whole curriculum.",
      ],
      exercises: [
        {
          id: "m13l3q1",
          type: "mc",
          q: "An analog-to-digital converter (ADC) works by:",
          choices: [
            "Amplifying the signal",
            "Sampling a continuous voltage at intervals and quantizing it to a digital value",
            "Transmitting radio waves",
            "Storing code in flash",
          ],
          answer: 1,
          explain: "An ADC samples in time and quantizes in amplitude, producing digital numbers from analog signals.",
        },
        {
          id: "m13l3q2",
          type: "mc",
          q: "An n-bit ADC can represent how many distinct levels?",
          choices: ["n", "2ⁿ", "n²", "2n"],
          answer: 1,
          explain: "Resolution: 2ⁿ quantization levels for n bits.",
        },
        {
          id: "m13l3q3",
          type: "mc",
          q: "I2C is a communication bus characterized by:",
          choices: [
            "A single wire, no addressing",
            "Two wires that can address many devices — popular for sensors",
            "Wireless radio",
            "Analog only",
          ],
          answer: 1,
          explain: "I2C uses two wires (data + clock) and device addresses to talk to many peripherals.",
        },
        {
          id: "m13l3q4",
          type: "mc",
          q: "To digitize a signal without aliasing, the sampling rate must be:",
          choices: [
            "Any value",
            "Greater than twice the highest frequency in the signal (Nyquist)",
            "Exactly the signal frequency",
            "Less than the signal frequency",
          ],
          answer: 1,
          explain: "Nyquist requires sampling above 2× the maximum frequency to avoid aliasing (Module 17).",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "m13quiz1",
      type: "mc",
      q: "A microcontroller is best described as:",
      choices: ["A power supply", "A complete computer on a chip (CPU+memory+peripherals) for controlling hardware", "An antenna", "A transformer"],
      answer: 1,
      explain: "MCUs integrate CPU, memory, and peripherals to sense and drive the physical world.",
    },
    {
      id: "m13quiz2",
      type: "mc",
      q: "Software controls peripherals/pins by:",
      choices: ["Rewiring the chip", "Reading/writing memory-mapped registers", "Changing the antenna", "Adjusting the supply only"],
      answer: 1,
      explain: "Peripherals appear as registers at special addresses that software manipulates.",
    },
    {
      id: "m13quiz3",
      type: "mc",
      q: "Interrupts are preferred over polling for fast events because they:",
      choices: ["Use more power", "Respond promptly and efficiently without wasting CPU cycles checking", "Are slower", "Need no ISR"],
      answer: 1,
      explain: "Event-driven interrupts react immediately and free the CPU from constant checking.",
    },
    {
      id: "m13quiz4",
      type: "mc",
      q: "In a hard real-time system, meeting timing deadlines is:",
      choices: ["Optional", "Required for correctness (a miss is a failure)", "Only about speed", "Irrelevant"],
      answer: 1,
      explain: "Hard real-time correctness depends on deadlines, not just computing the right result.",
    },
    {
      id: "m13quiz5",
      type: "mc",
      q: "An ADC's resolution refers to:",
      choices: ["Its sampling rate", "The number of quantization levels (bits)", "Its supply voltage", "The bus speed"],
      answer: 1,
      explain: "Resolution = bits → 2ⁿ levels; finer resolution captures smaller voltage differences.",
    },
    {
      id: "m13quiz6",
      type: "mc",
      q: "Embedded systems are notable for integrating which prior modules?",
      choices: [
        "Only programming",
        "Circuits, digital logic, architecture, and programming into a real device",
        "Only electromagnetics",
        "None",
      ],
      answer: 1,
      explain: "Embedded design unites circuits (M7), logic (M8), architecture (M11), and code (M5) into working hardware.",
    },
  ],
});
