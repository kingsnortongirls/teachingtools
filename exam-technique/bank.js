/* Original practice material. AO allocations and exemplar marks are illustrative, not OCR-approved. */
window.EXAM_TECHNIQUE_BANK = [
  {
    "id": "G1",
    "level": "GCSE",
    "topic": "1.1 Systems architecture",
    "word": "Explain",
    "q": "Explain how increasing the cache size may improve CPU performance.",
    "points": [
      {
        "ao": "AO1",
        "text": "Cache stores frequently needed instructions or data.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "Cache has a shorter access time than RAM.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "A larger cache can reduce the number of slower RAM accesses, reducing waiting time for the CPU.",
        "requires": null
      }
    ],
    "max": 3,
    "examples": [
      {
        "text": "It makes the CPU faster.",
        "earned": [],
        "mark": 0,
        "note": "Name the mechanism and link it to reduced access time."
      },
      {
        "text": "Cache stores frequently needed instructions or data. Cache has a shorter access time than RAM. A larger cache can reduce the number of slower RAM accesses, reducing waiting time for the CPU.",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Name the mechanism and link it to reduced access time."
  },
  {
    "id": "G2",
    "level": "GCSE",
    "topic": "1.1 Systems architecture",
    "word": "Describe",
    "q": "Describe the role of the program counter and the memory address register in the fetch cycle.",
    "points": [
      {
        "ao": "AO1",
        "text": "The program counter holds the address of the next instruction.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "The memory address register holds the address of the memory location to be accessed.",
        "requires": null
      }
    ],
    "max": 2,
    "examples": [
      {
        "text": "The PC stores the next instruction and the MAR stores its address.",
        "earned": [
          1
        ],
        "mark": 1,
        "note": "Distinguish an instruction from its address."
      },
      {
        "text": "The program counter holds the address of the next instruction. The memory address register holds the address of the memory location to be accessed.",
        "earned": [
          0,
          1
        ],
        "mark": 2,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Distinguish an instruction from its address."
  },
  {
    "id": "G3",
    "level": "GCSE",
    "topic": "1.2 Memory and storage",
    "word": "Explain",
    "q": "A school buys laptops for pupils to carry between lessons. Explain two advantages of SSDs over HDDs for these laptops.",
    "points": [
      {
        "ao": "AO1",
        "text": "SSDs have no moving mechanical parts.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "This reduces the risk of damage when pupils carry the laptops.",
        "requires": 0
      },
      {
        "ao": "AO1",
        "text": "SSDs generally have faster access times.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Applications and files can open more quickly in lessons.",
        "requires": 2
      }
    ],
    "max": 4,
    "examples": [
      {
        "text": "SSDs have no moving parts. They are better.",
        "earned": [
          0
        ],
        "mark": 1,
        "note": "For each advantage, link the feature to an effect in the scenario."
      },
      {
        "text": "SSDs have no moving mechanical parts. This reduces the risk of damage when pupils carry the laptops. SSDs generally have faster access times. Applications and files can open more quickly in lessons.",
        "earned": [
          0,
          1,
          2,
          3
        ],
        "mark": 4,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "For each advantage, link the feature to an effect in the scenario."
  },
  {
    "id": "G4",
    "level": "GCSE",
    "topic": "1.2 Memory and storage",
    "word": "Calculate",
    "q": "Calculate the uncompressed size in bytes of a 64 × 32 pixel image with a colour depth of 8 bits. Show your working.",
    "points": [
      {
        "ao": "AO2",
        "text": "64 × 32 × 8 = 16,384 bits.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "16,384 ÷ 8 = 2,048 bytes.",
        "requires": null
      }
    ],
    "max": 2,
    "examples": [
      {
        "text": "16384 bytes",
        "earned": [],
        "mark": 0,
        "note": "Multiply dimensions by colour depth, then convert bits to bytes. Correct intermediate working may earn credit."
      },
      {
        "text": "64 × 32 × 8 = 16,384 bits. 16,384 ÷ 8 = 2,048 bytes.",
        "earned": [
          0,
          1
        ],
        "mark": 2,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Multiply dimensions by colour depth, then convert bits to bytes. Correct intermediate working may earn credit."
  },
  {
    "id": "G5",
    "level": "GCSE",
    "topic": "1.2 Memory and storage",
    "word": "Compare",
    "q": "Compare lossy and lossless compression in terms of data recovery and file size.",
    "points": [
      {
        "ao": "AO1",
        "text": "Lossless compression allows the original data to be reconstructed exactly, whereas lossy compression discards some information permanently.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "Lossy compression can generally achieve a greater reduction in size than lossless compression for suitable media.",
        "requires": null
      }
    ],
    "max": 2,
    "examples": [
      {
        "text": "Lossy loses data.",
        "earned": [],
        "mark": 0,
        "note": "Use paired comparisons; address both requested aspects."
      },
      {
        "text": "Lossless compression allows the original data to be reconstructed exactly, whereas lossy compression discards some information permanently. Lossy compression can generally achieve a greater reduction in size than lossless compression for suitable media.",
        "earned": [
          0,
          1
        ],
        "mark": 2,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Use paired comparisons; address both requested aspects."
  },
  {
    "id": "G6",
    "level": "GCSE",
    "topic": "1.3 Networks",
    "word": "Explain",
    "q": "Describe a star topology and explain one advantage and one drawback of using it in a school.",
    "points": [
      {
        "ao": "AO1",
        "text": "Each device has its own connection to a central switch in a star.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "A fault in one device cable need not interrupt the other classrooms.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "A failure in the central switch can interrupt all connected devices.",
        "requires": null
      }
    ],
    "max": 3,
    "examples": [
      {
        "text": "A star is better because one wire breaking does not stop the other computers.",
        "earned": [
          1
        ],
        "mark": 1,
        "note": "The advantage is valid; explain the architecture and distinguish a device link from a central failure."
      },
      {
        "text": "Each device has its own connection to a central switch in a star. A fault in one device cable need not interrupt the other classrooms. A failure in the central switch can interrupt all connected devices.",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "The advantage is valid; explain the architecture and distinguish a device link from a central failure."
  },
  {
    "id": "G7",
    "level": "GCSE",
    "topic": "1.3 Networks",
    "word": "Define",
    "q": "Define the term protocol.",
    "points": [
      {
        "ao": "AO1",
        "text": "An agreed set of rules governing communication between devices.",
        "requires": null
      }
    ],
    "max": 1,
    "examples": [
      {
        "text": "A type of internet connection.",
        "earned": [],
        "mark": 0,
        "note": "A protocol is a set of rules, not the connection itself."
      },
      {
        "text": "An agreed set of rules governing communication between devices.",
        "earned": [
          0
        ],
        "mark": 1,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "A protocol is a set of rules, not the connection itself."
  },
  {
    "id": "G8",
    "level": "GCSE",
    "topic": "1.4 Network security",
    "word": "Explain",
    "q": "A school receives many emails containing malicious attachments. Explain how staff training can reduce the risk of malware infection.",
    "points": [
      {
        "ao": "AO1",
        "text": "Training helps staff recognise suspicious attachments or senders.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Staff can avoid opening suspicious attachments or report them, reducing the chance of malicious code executing.",
        "requires": null
      }
    ],
    "max": 2,
    "examples": [
      {
        "text": "Staff will know about viruses.",
        "earned": [],
        "mark": 0,
        "note": "Describe a concrete behaviour and explain its effect on infection risk."
      },
      {
        "text": "Training helps staff recognise suspicious attachments or senders. Staff can avoid opening suspicious attachments or report them, reducing the chance of malicious code executing.",
        "earned": [
          0,
          1
        ],
        "mark": 2,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Describe a concrete behaviour and explain its effect on infection risk."
  },
  {
    "id": "G9",
    "level": "GCSE",
    "topic": "1.4 Network security",
    "word": "Describe",
    "q": "Describe how a firewall controls network traffic.",
    "points": [
      {
        "ao": "AO1",
        "text": "It examines incoming and/or outgoing traffic.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "It uses configured rules to decide which traffic to permit or block.",
        "requires": null
      }
    ],
    "max": 2,
    "examples": [
      {
        "text": "It stops all viruses.",
        "earned": [],
        "mark": 0,
        "note": "Firewalls filter traffic; they do not guarantee detection of all malware."
      },
      {
        "text": "It examines incoming and/or outgoing traffic. It uses configured rules to decide which traffic to permit or block.",
        "earned": [
          0,
          1
        ],
        "mark": 2,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Firewalls filter traffic; they do not guarantee detection of all malware."
  },
  {
    "id": "G10",
    "level": "GCSE",
    "topic": "1.5 Systems software",
    "word": "State",
    "q": "State two functions of an operating system.",
    "points": [
      {
        "ao": "AO1",
        "text": "Memory management.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "File management.",
        "requires": null
      }
    ],
    "max": 2,
    "examples": [
      {
        "text": "Memory management and managing RAM.",
        "earned": [
          0
        ],
        "mark": 1,
        "note": "Do not count two phrasings of the same function. Also accept process, device, user or interface management as distinct valid alternatives."
      },
      {
        "text": "Memory management. File management.",
        "earned": [
          0,
          1
        ],
        "mark": 2,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Do not count two phrasings of the same function. Also accept process, device, user or interface management as distinct valid alternatives."
  },
  {
    "id": "G11",
    "level": "GCSE",
    "topic": "1.6 Impacts",
    "word": "Explain",
    "q": "Explain one environmental drawback of replacing working school computers every year.",
    "points": [
      {
        "ao": "AO1",
        "text": "Replacing devices creates electronic waste or consumes resources for manufacture.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "The yearly replacements increase waste requiring disposal or demand for raw materials, with associated environmental harm.",
        "requires": 0
      }
    ],
    "max": 2,
    "examples": [
      {
        "text": "It is bad for the environment.",
        "earned": [],
        "mark": 0,
        "note": "Specify the environmental mechanism and connect it to frequent replacement."
      },
      {
        "text": "Replacing devices creates electronic waste or consumes resources for manufacture. The yearly replacements increase waste requiring disposal or demand for raw materials, with associated environmental harm.",
        "earned": [
          0,
          1
        ],
        "mark": 2,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Specify the environmental mechanism and connect it to frequent replacement."
  },
  {
    "id": "G12",
    "level": "GCSE",
    "topic": "2.1 Algorithms",
    "word": "Explain",
    "q": "A pupil needs to find a name in an unsorted list. Explain why binary search cannot be used directly.",
    "points": [
      {
        "ao": "AO1",
        "text": "Binary search requires data to be sorted.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Without ordering, comparison with the middle name cannot reliably determine which half to discard.",
        "requires": 0
      }
    ],
    "max": 2,
    "examples": [
      {
        "text": "Binary search is faster.",
        "earned": [],
        "mark": 0,
        "note": "Address the precondition, not just speed."
      },
      {
        "text": "Binary search requires data to be sorted. Without ordering, comparison with the middle name cannot reliably determine which half to discard.",
        "earned": [
          0,
          1
        ],
        "mark": 2,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Address the precondition, not just speed."
  },
  {
    "id": "G13",
    "level": "GCSE",
    "topic": "2.2 Programming fundamentals",
    "word": "Write",
    "q": "Write Python or OCR Exam Reference Language code to input a whole number and output \"Even\" if it is divisible by 2, otherwise \"Odd\".",
    "points": [
      {
        "ao": "AO3",
        "text": "Inputs a whole number into a variable.",
        "requires": null
      },
      {
        "ao": "AO3",
        "text": "Tests whether the remainder after division by 2 is zero.",
        "requires": null
      },
      {
        "ao": "AO3",
        "text": "Outputs Even on the true branch.",
        "requires": null
      },
      {
        "ao": "AO3",
        "text": "Outputs Odd on the false branch.",
        "requires": null
      }
    ],
    "max": 4,
    "examples": [
      {
        "text": "n = int(input())\nif n % 2 == 0:\n    print(\"Even\")",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "Check both outcomes and use the required programming language."
      },
      {
        "text": "n = int(input())\nif n % 2 == 0:\n    print(\"Even\")\nelse:\n    print(\"Odd\")",
        "earned": [
          0,
          1,
          2,
          3
        ],
        "mark": 4,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": true,
    "tip": "Check both outcomes and use the required programming language."
  },
  {
    "id": "G14",
    "level": "GCSE",
    "topic": "2.2 Programming fundamentals",
    "word": "Write",
    "q": "Write Python or OCR Exam Reference Language code to output the sum of the integers from 1 to 5 inclusive using iteration.",
    "points": [
      {
        "ao": "AO3",
        "text": "Initialises a total to zero.",
        "requires": null
      },
      {
        "ao": "AO3",
        "text": "Iterates over 1 through 5 inclusive.",
        "requires": null
      },
      {
        "ao": "AO3",
        "text": "Adds each value to the running total.",
        "requires": null
      },
      {
        "ao": "AO3",
        "text": "Outputs the total after the loop.",
        "requires": null
      }
    ],
    "max": 4,
    "examples": [
      {
        "text": "total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)",
        "earned": [
          0,
          2,
          3
        ],
        "mark": 3,
        "note": "Check the exclusive upper bound in Python; the accumulation and final output still earn credit."
      },
      {
        "text": "total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)",
        "earned": [
          0,
          1,
          2,
          3
        ],
        "mark": 4,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": true,
    "tip": "Check the exclusive upper bound in Python; the accumulation and final output still earn credit."
  },
  {
    "id": "G15",
    "level": "GCSE",
    "topic": "2.3 Producing robust programs",
    "word": "Identify",
    "q": "A valid age is an integer from 11 to 18 inclusive. Give one normal, one boundary and one invalid test value, labelled with the type.",
    "points": [
      {
        "ao": "AO3",
        "text": "Normal: 14 (or any integer 12–17).",
        "requires": null
      },
      {
        "ao": "AO3",
        "text": "Boundary: 11 or 18.",
        "requires": null
      },
      {
        "ao": "AO3",
        "text": "Invalid: 10 or 19 (or another value outside the valid integer range).",
        "requires": null
      }
    ],
    "max": 3,
    "examples": [
      {
        "text": "Normal: 14\nBoundary: 12\nInvalid: 19",
        "earned": [
          0,
          2
        ],
        "mark": 2,
        "note": "Test the actual limit, not a value near it."
      },
      {
        "text": "Normal: 14\nBoundary: 11\nInvalid: 19",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": true,
    "tip": "Test the actual limit, not a value near it."
  },
  {
    "id": "G16",
    "level": "GCSE",
    "topic": "2.3 Producing robust programs",
    "word": "Explain",
    "q": "Explain why validation cannot guarantee that a date of birth entered by a user is their real date of birth.",
    "points": [
      {
        "ao": "AO1",
        "text": "Validation checks whether data conforms to specified rules.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "A plausible but incorrect date could pass those rules.",
        "requires": null
      }
    ],
    "max": 2,
    "examples": [
      {
        "text": "Validation makes sure the data is correct.",
        "earned": [],
        "mark": 0,
        "note": "Distinguish acceptable format or range from factual accuracy."
      },
      {
        "text": "Validation checks whether data conforms to specified rules. A plausible but incorrect date could pass those rules.",
        "earned": [
          0,
          1
        ],
        "mark": 2,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Distinguish acceptable format or range from factual accuracy."
  },
  {
    "id": "G17",
    "level": "GCSE",
    "topic": "2.4 Boolean logic",
    "word": "Calculate",
    "q": "Give the output of (A AND B) OR NOT C when A = 1, B = 0, C = 0. Show intermediate values.",
    "points": [
      {
        "ao": "AO2",
        "text": "A AND B = 0.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "NOT C = 1.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "0 OR 1 = 1.",
        "requires": null
      }
    ],
    "max": 3,
    "examples": [
      {
        "text": "A AND B = 0\nNOT C = 0\nOutput = 0",
        "earned": [
          0
        ],
        "mark": 1,
        "note": "Evaluate NOT independently and then OR the two results."
      },
      {
        "text": "A AND B = 0. NOT C = 1. 0 OR 1 = 1.",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Evaluate NOT independently and then OR the two results."
  },
  {
    "id": "G18",
    "level": "GCSE",
    "topic": "2.5 Languages and IDEs",
    "word": "Describe",
    "q": "Describe two facilities of an IDE that help a programmer find errors.",
    "points": [
      {
        "ao": "AO1",
        "text": "A debugger can step through instructions or inspect variable values.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "Error diagnostics identify or highlight syntax errors.",
        "requires": null
      }
    ],
    "max": 2,
    "examples": [
      {
        "text": "It has a compiler.",
        "earned": [],
        "mark": 0,
        "note": "Give a facility and what it does. Other valid facilities include breakpoints or suitable error highlighting."
      },
      {
        "text": "A debugger can step through instructions or inspect variable values. Error diagnostics identify or highlight syntax errors.",
        "earned": [
          0,
          1
        ],
        "mark": 2,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Give a facility and what it does. Other valid facilities include breakpoints or suitable error highlighting."
  },
  {
    "id": "A19",
    "level": "A Level",
    "topic": "1.1.1 Structure and function of processor",
    "word": "Explain",
    "q": "Explain how pipelining can increase instruction throughput, and why a branch may reduce this improvement.",
    "points": [
      {
        "ao": "AO1",
        "text": "Pipeline stages overlap the processing of successive instructions.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "This can complete more instructions per unit time once the pipeline is full.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "A branch may change which instruction should be executed next.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Incorrectly fetched instructions may need to be discarded and the pipeline refilled.",
        "requires": null
      }
    ],
    "max": 4,
    "examples": [
      {
        "text": "Pipelining means instructions are executed faster. A branch slows it down.",
        "earned": [],
        "mark": 0,
        "note": "Distinguish throughput from latency; explain what happens after an incorrect prediction."
      },
      {
        "text": "Pipeline stages overlap the processing of successive instructions. This can complete more instructions per unit time once the pipeline is full. A branch may change which instruction should be executed next. Incorrectly fetched instructions may need to be discarded and the pipeline refilled.",
        "earned": [
          0,
          1,
          2,
          3
        ],
        "mark": 4,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Distinguish throughput from latency; explain what happens after an incorrect prediction."
  },
  {
    "id": "A20",
    "level": "A Level",
    "topic": "1.1.2 Types of processor",
    "word": "Compare",
    "q": "Compare RISC and CISC instruction sets in terms of instruction complexity and execution.",
    "points": [
      {
        "ao": "AO1",
        "text": "RISC typically uses a smaller set of simpler instructions; CISC offers more complex instructions.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "A complex operation may need several RISC instructions but fewer CISC instructions.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "Regular simple RISC instructions can facilitate pipelining; complex variable-length instructions may make decoding more involved.",
        "requires": null
      }
    ],
    "max": 3,
    "examples": [
      {
        "text": "RISC has fewer instructions.",
        "earned": [],
        "mark": 0,
        "note": "Make direct comparisons and avoid claiming either architecture is always faster."
      },
      {
        "text": "RISC typically uses a smaller set of simpler instructions; CISC offers more complex instructions. A complex operation may need several RISC instructions but fewer CISC instructions. Regular simple RISC instructions can facilitate pipelining; complex variable-length instructions may make decoding more involved.",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Make direct comparisons and avoid claiming either architecture is always faster."
  },
  {
    "id": "A21",
    "level": "A Level",
    "topic": "1.1.3 Input, output and storage",
    "word": "Justify",
    "q": "A wildlife camera stores footage in a remote location with intermittent power and frequent vibration. Justify choosing solid-state storage.",
    "points": [
      {
        "ao": "AO1",
        "text": "Solid-state storage is non-volatile.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Recorded footage is retained during a power interruption.",
        "requires": 0
      },
      {
        "ao": "AO1",
        "text": "It has no moving mechanical parts.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Vibration is less likely to cause mechanical damage than with a hard disk.",
        "requires": 2
      }
    ],
    "max": 4,
    "examples": [
      {
        "text": "It is fast and small.",
        "earned": [],
        "mark": 0,
        "note": "Tie specific properties to the stated power and vibration constraints."
      },
      {
        "text": "Solid-state storage is non-volatile. Recorded footage is retained during a power interruption. It has no moving mechanical parts. Vibration is less likely to cause mechanical damage than with a hard disk.",
        "earned": [
          0,
          1,
          2,
          3
        ],
        "mark": 4,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Tie specific properties to the stated power and vibration constraints."
  },
  {
    "id": "A22",
    "level": "A Level",
    "topic": "1.2.1 Systems software",
    "word": "Explain",
    "q": "Explain how an interrupt is handled by a CPU after it has been accepted.",
    "points": [
      {
        "ao": "AO1",
        "text": "The current execution state or required registers are saved.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "Control transfers to the relevant interrupt service routine.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "After servicing the interrupt, saved state is restored so execution can resume.",
        "requires": null
      }
    ],
    "max": 3,
    "examples": [
      {
        "text": "The computer stops and deals with the interrupt.",
        "earned": [],
        "mark": 0,
        "note": "Describe the save, service and restore sequence."
      },
      {
        "text": "The current execution state or required registers are saved. Control transfers to the relevant interrupt service routine. After servicing the interrupt, saved state is restored so execution can resume.",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Describe the save, service and restore sequence."
  },
  {
    "id": "A23",
    "level": "A Level",
    "topic": "1.2.2 Applications generation",
    "word": "Compare",
    "q": "Compare compiling a program with interpreting it in terms of translation and execution.",
    "points": [
      {
        "ao": "AO1",
        "text": "A compiler translates code before execution, whereas an interpreter executes by translating or processing instructions at runtime.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "A compiled executable may be run repeatedly without recompiling unchanged source, whereas interpreted execution normally needs the interpreter.",
        "requires": null
      }
    ],
    "max": 2,
    "examples": [
      {
        "text": "A compiler is faster.",
        "earned": [],
        "mark": 0,
        "note": "Compare the translation process rather than making a universal speed claim."
      },
      {
        "text": "A compiler translates code before execution, whereas an interpreter executes by translating or processing instructions at runtime. A compiled executable may be run repeatedly without recompiling unchanged source, whereas interpreted execution normally needs the interpreter.",
        "earned": [
          0,
          1
        ],
        "mark": 2,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Compare the translation process rather than making a universal speed claim."
  },
  {
    "id": "A24",
    "level": "A Level",
    "topic": "1.2.3 Software development",
    "word": "Justify",
    "q": "A client cannot specify all requirements for an interactive booking system at the start. Justify using iterative prototyping.",
    "points": [
      {
        "ao": "AO1",
        "text": "A prototype is an early version or model of the system.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "The client can try booking workflows and identify missing or unsuitable features.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Repeated feedback allows requirements and design to be refined before final delivery.",
        "requires": null
      }
    ],
    "max": 3,
    "examples": [
      {
        "text": "Prototyping is agile.",
        "earned": [],
        "mark": 0,
        "note": "Explain how actual customer feedback resolves uncertain requirements."
      },
      {
        "text": "A prototype is an early version or model of the system. The client can try booking workflows and identify missing or unsuitable features. Repeated feedback allows requirements and design to be refined before final delivery.",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Explain how actual customer feedback resolves uncertain requirements."
  },
  {
    "id": "A25",
    "level": "A Level",
    "topic": "1.2.4 Types of programming language",
    "word": "Describe",
    "q": "Describe encapsulation in object-oriented programming and explain its benefit.",
    "points": [
      {
        "ao": "AO1",
        "text": "Data and methods operating on it are grouped within an object or class.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "Access to internal state can be controlled via a defined interface.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "This helps prevent unintended changes to internal state or reduces coupling.",
        "requires": null
      }
    ],
    "max": 3,
    "examples": [
      {
        "text": "It hides all code.",
        "earned": [],
        "mark": 0,
        "note": "Encapsulation is not simply hiding code; explain access control and the benefit."
      },
      {
        "text": "Data and methods operating on it are grouped within an object or class. Access to internal state can be controlled via a defined interface. This helps prevent unintended changes to internal state or reduces coupling.",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Encapsulation is not simply hiding code; explain access control and the benefit."
  },
  {
    "id": "A26",
    "level": "A Level",
    "topic": "1.3.1 Compression, encryption and hashing",
    "word": "Explain",
    "q": "Explain why password storage normally uses a salted cryptographic hash rather than reversible encryption.",
    "points": [
      {
        "ao": "AO1",
        "text": "A cryptographic hash is designed to be one-way.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Verification can compare a newly computed hash without recovering the stored password.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "A salt adds a per-password value before hashing.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Distinct salts prevent identical passwords from having identical stored hashes and hinder precomputed lookup attacks.",
        "requires": null
      }
    ],
    "max": 4,
    "examples": [
      {
        "text": "Hashing encrypts the password.",
        "earned": [],
        "mark": 0,
        "note": "Distinguish hashing from reversible encryption and explain the purpose of salt."
      },
      {
        "text": "A cryptographic hash is designed to be one-way. Verification can compare a newly computed hash without recovering the stored password. A salt adds a per-password value before hashing. Distinct salts prevent identical passwords from having identical stored hashes and hinder precomputed lookup attacks.",
        "earned": [
          0,
          1,
          2,
          3
        ],
        "mark": 4,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Distinguish hashing from reversible encryption and explain the purpose of salt."
  },
  {
    "id": "A27",
    "level": "A Level",
    "topic": "1.3.2 Databases",
    "word": "Write",
    "q": "Table Product(ID, Name, Price, Stock) stores products. Write SQL to return Name and Price for products with Stock greater than 0, in descending Price order.",
    "points": [
      {
        "ao": "AO2",
        "text": "SELECT Name, Price",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "FROM Product",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "WHERE Stock > 0",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "ORDER BY Price DESC",
        "requires": null
      }
    ],
    "max": 4,
    "examples": [
      {
        "text": "SELECT Name, Price FROM Product WHERE Stock > 0 ORDER BY Price",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "The default ordering is ascending; explicitly use DESC."
      },
      {
        "text": "SELECT Name, Price\nFROM Product\nWHERE Stock > 0\nORDER BY Price DESC;",
        "earned": [
          0,
          1,
          2,
          3
        ],
        "mark": 4,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": true,
    "tip": "The default ordering is ascending; explicitly use DESC."
  },
  {
    "id": "A28",
    "level": "A Level",
    "topic": "1.3.2 Databases",
    "word": "Explain",
    "q": "Explain how referential integrity helps maintain consistency between an Order table and a Customer table.",
    "points": [
      {
        "ao": "AO1",
        "text": "A foreign key references a key in a related table.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "An order cannot refer to a non-existent customer when the constraint is enforced.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "The database can reject or handle changes that would leave orphaned orders according to its configured referential action.",
        "requires": null
      }
    ],
    "max": 3,
    "examples": [
      {
        "text": "The primary key is unique.",
        "earned": [],
        "mark": 0,
        "note": "Explain the relationship between the two tables rather than only defining a primary key."
      },
      {
        "text": "A foreign key references a key in a related table. An order cannot refer to a non-existent customer when the constraint is enforced. The database can reject or handle changes that would leave orphaned orders according to its configured referential action.",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Explain the relationship between the two tables rather than only defining a primary key."
  },
  {
    "id": "A29",
    "level": "A Level",
    "topic": "1.3.3 Networks",
    "word": "Explain",
    "q": "Explain how packet switching can deliver a file when one network route becomes unavailable.",
    "points": [
      {
        "ao": "AO1",
        "text": "Data is divided into packets containing addressing information.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "Routers forward packets using available routing information.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Packets can take alternative routes where available.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "At the destination data can be reassembled using sequencing information.",
        "requires": null
      }
    ],
    "max": 4,
    "examples": [
      {
        "text": "It sends data through another cable.",
        "earned": [],
        "mark": 0,
        "note": "Describe packets, routing and reassembly; alternate routes must exist."
      },
      {
        "text": "Data is divided into packets containing addressing information. Routers forward packets using available routing information. Packets can take alternative routes where available. At the destination data can be reassembled using sequencing information.",
        "earned": [
          0,
          1,
          2,
          3
        ],
        "mark": 4,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Describe packets, routing and reassembly; alternate routes must exist."
  },
  {
    "id": "A30",
    "level": "A Level",
    "topic": "1.3.4 Web technologies",
    "word": "Compare",
    "q": "Compare client-side and server-side processing, and explain why important submitted data must be validated on the server.",
    "points": [
      {
        "ao": "AO1",
        "text": "Client-side processing runs on the user device, whereas server-side processing runs on the server.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "Client-side processing can provide immediate interface feedback without a network request; server-side processing can access protected server resources.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "A server must independently validate important submitted data because the user can bypass client-side checks.",
        "requires": null
      }
    ],
    "max": 3,
    "examples": [
      {
        "text": "Client-side uses JavaScript and server-side uses Python.",
        "earned": [],
        "mark": 0,
        "note": "Languages alone do not define where code executes; compare execution location and trust."
      },
      {
        "text": "Client-side processing runs on the user device, whereas server-side processing runs on the server. Client-side processing can provide immediate interface feedback without a network request; server-side processing can access protected server resources. A server must independently validate important submitted data because the user can bypass client-side checks.",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Languages alone do not define where code executes; compare execution location and trust."
  },
  {
    "id": "A31",
    "level": "A Level",
    "topic": "1.4.1 Data types",
    "word": "Calculate",
    "q": "Represent −37 as an 8-bit two’s complement number. Show your working.",
    "points": [
      {
        "ao": "AO2",
        "text": "+37 = 00100101.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Invert bits: 11011010.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Add 1: 11011011.",
        "requires": null
      }
    ],
    "max": 3,
    "examples": [
      {
        "text": "00100101\n11011010",
        "earned": [
          0,
          1
        ],
        "mark": 2,
        "note": "Inversion alone is ones’ complement; add one."
      },
      {
        "text": "+37 = 00100101. Invert bits: 11011010. Add 1: 11011011.",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Inversion alone is ones’ complement; add one."
  },
  {
    "id": "A32",
    "level": "A Level",
    "topic": "1.4.2 Data structures",
    "word": "Describe",
    "q": "Describe how a circular queue uses an array and front and rear pointers.",
    "points": [
      {
        "ao": "AO1",
        "text": "Items are inserted at the rear and removed from the front.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "Pointers advance after the relevant operation.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "A pointer reaching the end can wrap to the start of the array.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "A count or suitable pointer convention distinguishes full from empty.",
        "requires": null
      }
    ],
    "max": 4,
    "examples": [
      {
        "text": "It is FIFO and the rear pointer moves.",
        "earned": [
          0,
          1
        ],
        "mark": 2,
        "note": "Explain wrapping and how full and empty states are distinguished."
      },
      {
        "text": "Items are inserted at the rear and removed from the front. Pointers advance after the relevant operation. A pointer reaching the end can wrap to the start of the array. A count or suitable pointer convention distinguishes full from empty.",
        "earned": [
          0,
          1,
          2,
          3
        ],
        "mark": 4,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Explain wrapping and how full and empty states are distinguished."
  },
  {
    "id": "A33",
    "level": "A Level",
    "topic": "1.4.3 Boolean algebra",
    "word": "Simplify",
    "q": "Simplify (A AND B) OR (A AND NOT B) using Boolean algebra. Show the main steps.",
    "points": [
      {
        "ao": "AO2",
        "text": "Factor A: A AND (B OR NOT B).",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "B OR NOT B = 1.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "A AND 1 = A.",
        "requires": null
      }
    ],
    "max": 3,
    "examples": [
      {
        "text": "B OR NOT B = 1, so the answer is 1.",
        "earned": [
          1
        ],
        "mark": 1,
        "note": "Keep the common factor A throughout."
      },
      {
        "text": "Factor A: A AND (B OR NOT B). B OR NOT B = 1. A AND 1 = A.",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Keep the common factor A throughout."
  },
  {
    "id": "A34",
    "level": "A Level",
    "topic": "1.5.1 Computing related legislation",
    "word": "Explain",
    "q": "A company stores customers’ addresses after their accounts are closed. Explain how the UK GDPR storage limitation principle is relevant.",
    "points": [
      {
        "ao": "AO1",
        "text": "Personal data should not be retained longer than necessary for its purpose.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "The company should establish whether continued retention is needed for a legitimate purpose and remove or anonymise data when no longer necessary.",
        "requires": null
      }
    ],
    "max": 2,
    "examples": [
      {
        "text": "GDPR means delete all customer details immediately.",
        "earned": [],
        "mark": 0,
        "note": "Retention may be justified; explain necessity rather than an absolute deletion rule."
      },
      {
        "text": "Personal data should not be retained longer than necessary for its purpose. The company should establish whether continued retention is needed for a legitimate purpose and remove or anonymise data when no longer necessary.",
        "earned": [
          0,
          1
        ],
        "mark": 2,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Retention may be justified; explain necessity rather than an absolute deletion rule."
  },
  {
    "id": "A35",
    "level": "A Level",
    "topic": "2.1 Computational thinking",
    "word": "Explain",
    "q": "Explain how abstraction and decomposition could help develop a railway journey planner.",
    "points": [
      {
        "ao": "AO1",
        "text": "Abstraction removes unnecessary detail while retaining relevant information.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Stations and connections can be represented without modelling buildings or scenery.",
        "requires": null
      },
      {
        "ao": "AO1",
        "text": "Decomposition divides a problem into smaller tasks.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Separate tasks could include timetable loading, route finding and fare calculation.",
        "requires": null
      }
    ],
    "max": 4,
    "examples": [
      {
        "text": "Abstraction means breaking down the problem into small parts.",
        "earned": [],
        "mark": 0,
        "note": "Do not confuse abstraction with decomposition. Apply both to the planner."
      },
      {
        "text": "Abstraction removes unnecessary detail while retaining relevant information. Stations and connections can be represented without modelling buildings or scenery. Decomposition divides a problem into smaller tasks. Separate tasks could include timetable loading, route finding and fare calculation.",
        "earned": [
          0,
          1,
          2,
          3
        ],
        "mark": 4,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Do not confuse abstraction with decomposition. Apply both to the planner."
  },
  {
    "id": "A36",
    "level": "A Level",
    "topic": "2.2.1 Programming techniques",
    "word": "Write",
    "q": "Write a recursive Python function factorial(n) for a non-negative integer n. Return 1 when n is 0.",
    "points": [
      {
        "ao": "AO3",
        "text": "Defines the function with parameter n.",
        "requires": null
      },
      {
        "ao": "AO3",
        "text": "Has a base case for n == 0 returning 1.",
        "requires": null
      },
      {
        "ao": "AO3",
        "text": "Calls factorial with n - 1.",
        "requires": null
      },
      {
        "ao": "AO3",
        "text": "Returns n multiplied by the recursive result.",
        "requires": null
      }
    ],
    "max": 4,
    "examples": [
      {
        "text": "def factorial(n):\n    return n * factorial(n-1)",
        "earned": [
          0,
          2,
          3
        ],
        "mark": 3,
        "note": "The recursive case is credited, but without a base case the recursion does not terminate normally."
      },
      {
        "text": "def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)",
        "earned": [
          0,
          1,
          2,
          3
        ],
        "mark": 4,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": true,
    "tip": "The recursive case is credited, but without a base case the recursion does not terminate normally."
  },
  {
    "id": "A37",
    "level": "A Level",
    "topic": "2.2.1 Programming techniques",
    "word": "Write",
    "q": "Write a Python function count_positive(values) that returns the number of values strictly greater than zero.",
    "points": [
      {
        "ao": "AO3",
        "text": "Defines a function with a list parameter.",
        "requires": null
      },
      {
        "ao": "AO3",
        "text": "Initialises a count and iterates through the list.",
        "requires": null
      },
      {
        "ao": "AO3",
        "text": "Tests whether each value is greater than zero.",
        "requires": null
      },
      {
        "ao": "AO3",
        "text": "Increments for matching values and returns the final count.",
        "requires": null
      }
    ],
    "max": 4,
    "examples": [
      {
        "text": "def count_positive(values):\n    count = 0\n    for v in values:\n        if v >= 0:\n            count += 1\n    return count",
        "earned": [
          0,
          1,
          3
        ],
        "mark": 3,
        "note": "Strictly greater than zero excludes zero; award independent correct elements."
      },
      {
        "text": "def count_positive(values):\n    count = 0\n    for v in values:\n        if v > 0:\n            count += 1\n    return count",
        "earned": [
          0,
          1,
          2,
          3
        ],
        "mark": 4,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": true,
    "tip": "Strictly greater than zero excludes zero; award independent correct elements."
  },
  {
    "id": "A38",
    "level": "A Level",
    "topic": "2.3 Algorithms",
    "word": "Explain",
    "q": "Explain why a binary search of a sorted array has O(log n) worst-case time complexity.",
    "points": [
      {
        "ao": "AO1",
        "text": "Each comparison eliminates approximately half of the remaining search space.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "After k comparisons the remaining size is approximately n / 2^k.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Reducing to one element requires about log₂ n comparisons, so growth is logarithmic.",
        "requires": null
      }
    ],
    "max": 3,
    "examples": [
      {
        "text": "It is O(log n) because it is faster than linear search.",
        "earned": [],
        "mark": 0,
        "note": "Explain the halving argument rather than restating the complexity."
      },
      {
        "text": "Each comparison eliminates approximately half of the remaining search space. After k comparisons the remaining size is approximately n / 2^k. Reducing to one element requires about log₂ n comparisons, so growth is logarithmic.",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Explain the halving argument rather than restating the complexity."
  },
  {
    "id": "A39",
    "level": "A Level",
    "topic": "2.3 Algorithms",
    "word": "Compare",
    "q": "Compare breadth-first and depth-first search on an unweighted graph in terms of traversal and finding a shortest path.",
    "points": [
      {
        "ao": "AO1",
        "text": "Breadth-first search explores neighbours layer by layer using a queue; depth-first search explores a branch before backtracking using a stack or recursion.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Breadth-first search finds a path with the fewest edges in an unweighted graph.",
        "requires": null
      },
      {
        "ao": "AO2",
        "text": "Depth-first search may find a longer path first and does not guarantee a shortest path.",
        "requires": null
      }
    ],
    "max": 3,
    "examples": [
      {
        "text": "BFS uses a queue and DFS uses a stack.",
        "earned": [],
        "mark": 0,
        "note": "Describe traversal order as well as the data structures; compare the shortest-path property."
      },
      {
        "text": "Breadth-first search explores neighbours layer by layer using a queue; depth-first search explores a branch before backtracking using a stack or recursion. Breadth-first search finds a path with the fewest edges in an unweighted graph. Depth-first search may find a longer path first and does not guarantee a shortest path.",
        "earned": [
          0,
          1,
          2
        ],
        "mark": 3,
        "note": "All required marking points are demonstrated."
      }
    ],
    "program": false,
    "tip": "Describe traversal order as well as the data structures; compare the shortest-path property."
  },
  {
    "id": "G40",
    "level": "GCSE",
    "topic": "1.6 Impacts",
    "word": "Discuss",
    "q": "A school plans to issue each pupil a tablet instead of printed textbooks. Discuss the ethical and environmental impacts on pupils and the school. Consider benefits and drawbacks.",
    "max": 8,
    "ideas": [
      {
        "ao": "AO1",
        "text": "Accessibility features, digital exclusion, privacy and electronic waste."
      },
      {
        "ao": "AO2",
        "text": "Apply impacts to pupils, the school, device manufacture, repair, charging and printing."
      },
      {
        "ao": "AO2",
        "text": "Develop both sides and weigh the impacts in context."
      }
    ],
    "examples": [
      {
        "mark": 2,
        "text": "Tablets use electricity and some pupils might not have internet.",
        "note": "Two relevant ideas but little explanation or school-specific reasoning."
      },
      {
        "mark": 4,
        "text": "Tablets reduce paper use because textbooks can be downloaded. Some pupils may lack internet at home so they cannot do homework. Tablets also use electricity.",
        "note": "Relevant benefits and drawbacks with some context; environmental trade-offs are underdeveloped and the school perspective is limited."
      },
      {
        "mark": 8,
        "text": "Digital textbooks can be enlarged or read aloud, helping pupils with visual or reading needs. However, pupils without reliable home internet may be disadvantaged unless the school provides offline materials. The school could reduce paper and printing, but making batteries and electronics uses raw materials and energy. Frequent replacement adds e-waste, while repair and long device lifetimes reduce that impact. Pupil data should be limited and access protected. Overall, the benefits depend on equal access, careful data handling and keeping devices in use long enough to offset their environmental cost.",
        "note": "Strong contextual discussion of both ethical and environmental factors, benefits and drawbacks, with a supported conclusion."
      }
    ],
    "tip": "GCSE Paper 1 extended responses use AO1 and AO2, not AO3. Select a best-fit band first; do not count sentences.",
    "extended": true
  },
  {
    "id": "G41",
    "level": "GCSE",
    "topic": "1.6 Impacts",
    "word": "Discuss",
    "q": "A supermarket introduces self-checkout machines. Discuss ethical and cultural impacts on customers and staff, considering benefits and drawbacks.",
    "max": 8,
    "ideas": [
      {
        "ao": "AO1",
        "text": "Employment, accessibility, privacy, autonomy and changes in shopping habits."
      },
      {
        "ao": "AO2",
        "text": "Apply points to customers and staff, including those needing assistance."
      },
      {
        "ao": "AO2",
        "text": "Weigh benefits and drawbacks rather than list them."
      }
    ],
    "examples": [
      {
        "mark": 2,
        "text": "Machines are quicker and people might lose jobs.",
        "note": "Basic assertions without developed implications."
      },
      {
        "mark": 4,
        "text": "Customers buying a few items might queue for less time. Some staff could lose checkout jobs but others may help customers. Older people might need help using the screens.",
        "note": "Some contextual explanation but limited discussion of broader impacts and mitigations."
      },
      {
        "mark": 7,
        "text": "Self-checkouts may reduce queues for small purchases, giving customers more control. However, customers with disabilities or limited digital confidence may need accessible staffed tills, otherwise convenience for some creates exclusion for others. Staff may lose repetitive checkout roles, but retraining for assistance or stock management could reduce displacement. Cameras may help detect mistakes but raise privacy concerns if footage is excessive. A mixed checkout model would preserve choice while gaining efficiency, provided staff remain available.",
        "note": "Balanced, developed and clearly contextualised; a supported judgement makes this a strong upper-band response."
      }
    ],
    "tip": "Use the stakeholders named in the question and explain the impact on each.",
    "extended": true
  },
  {
    "id": "G42",
    "level": "GCSE",
    "topic": "1.6 Impacts",
    "word": "Discuss",
    "q": "A phone manufacturer stops providing software updates after two years. Discuss ethical and environmental impacts on customers and the manufacturer.",
    "max": 8,
    "ideas": [
      {
        "ao": "AO1",
        "text": "Security updates, product lifespan, waste, resource use and consumer fairness."
      },
      {
        "ao": "AO2",
        "text": "Apply the consequences to customers and manufacturer."
      },
      {
        "ao": "AO2",
        "text": "Develop benefits and drawbacks, including trade-offs."
      }
    ],
    "examples": [
      {
        "mark": 1,
        "text": "It is bad because phones get old.",
        "note": "A limited relevant assertion."
      },
      {
        "mark": 5,
        "text": "Customers may have to buy a newer phone, which costs money and creates waste. The manufacturer saves money by not maintaining old models and may sell more phones. Old phones could become less secure.",
        "note": "Several relevant impacts, but limited development of security and environmental mechanisms."
      },
      {
        "mark": 8,
        "text": "Without security updates, newly discovered weaknesses may remain unpatched, exposing customers’ data. Customers who cannot afford a replacement face an unfair choice between cost and security. Supporting fewer models saves development and testing costs for the manufacturer and may fund new products, but early withdrawal can damage customer trust. Replacing working phones increases mining, manufacturing energy and e-waste. Longer support and repair could extend usable lifetimes, although supporting every old device indefinitely has a cost. A clear support commitment before purchase balances these interests.",
        "note": "Developed ethical and environmental reasoning, both perspectives and a justified trade-off."
      }
    ],
    "tip": "Choose a best-fit level using quality of reasoning, not a checklist total.",
    "extended": true
  },
  {
    "id": "A43",
    "level": "A Level",
    "topic": "1.2.3 Software development",
    "word": "Evaluate",
    "q": "A small software company must deliver a booking system with uncertain requirements and a fixed release date. Evaluate the suitability of iterative development compared with waterfall.",
    "max": 9,
    "ideas": [
      {
        "ao": "AO1",
        "text": "Iterative feedback and repeated increments; sequential waterfall stages and early requirements."
      },
      {
        "ao": "AO2",
        "text": "Uncertain booking workflows, client feedback, fixed release deadline and limited team capacity."
      },
      {
        "ao": "AO3",
        "text": "Compare trade-offs, prioritisation, rework and a supported recommendation."
      }
    ],
    "examples": [
      {
        "mark": 2,
        "text": "Agile is flexible and waterfall is slow.",
        "note": "Limited knowledge and unsupported comparison."
      },
      {
        "mark": 5,
        "text": "Iterative development lets clients test parts of the booking system and request changes. Waterfall has planned stages, which can help meet deadlines, but changes are harder later. I would use iterative development because requirements may change.",
        "note": "Sound contextual comparison and judgement, but insufficient consideration of scope control and the deadline."
      },
      {
        "mark": 9,
        "text": "Iterative development delivers and tests increments, allowing the client to try booking and cancellation workflows while requirements are still unclear. Feedback reduces the risk of building the wrong system but can cause scope creep and repeated integration work. Waterfall defines requirements early and provides predictable milestones and documentation, useful for a fixed release date, but late changes can be expensive because completed design and testing may need rework. A small team could time-box iterations, prioritise core booking functions and reserve time for integration and security testing. I would choose iterative development with a fixed minimum release scope: the deadline is protected while uncertain requirements are resolved through feedback.",
        "note": "Detailed knowledge, consistent scenario application and balanced evaluation ending in a reasoned recommendation."
      }
    ],
    "tip": "AO3 is evidenced by weighing trade-offs and making a reasoned decision, not simply adding a conclusion.",
    "extended": true
  },
  {
    "id": "A44",
    "level": "A Level",
    "topic": "2.3 Algorithms",
    "word": "Evaluate",
    "q": "An online library searches a large collection of book IDs. New IDs are added throughout the day, and searches are frequent. Evaluate linear search and binary search for this collection.",
    "max": 9,
    "ideas": [
      {
        "ao": "AO1",
        "text": "Linear traversal O(n); binary halving O(log n) and sorted data requirement."
      },
      {
        "ao": "AO2",
        "text": "Frequent lookups and insertion of new IDs into a sorted collection."
      },
      {
        "ao": "AO3",
        "text": "Weigh maintenance cost against search efficiency and justify a choice under conditions."
      }
    ],
    "examples": [
      {
        "mark": 2,
        "text": "Binary search is faster so use it.",
        "note": "Unsupported preference with minimal knowledge."
      },
      {
        "mark": 5,
        "text": "Linear search checks each item and works on unsorted data. Binary search halves a sorted list, so it is better for many books. However, new books must be put in order.",
        "note": "Relevant knowledge and context; the cost of maintaining order and the balance between operations need development."
      },
      {
        "mark": 9,
        "text": "Linear search scans entries and has O(n) worst-case time, but new IDs can be appended without maintaining order. Binary search halves the remaining range, giving O(log n) worst-case comparisons on a sorted array. With a large catalogue and frequent queries, this saves substantial search work. However, inserting an ID into a sorted array may require O(n) shifting, and repeated additions could dominate if updates are much more frequent than searches. Since the scenario states searches are frequent, I would maintain a sorted structure if query savings exceed update costs, perhaps batching inserts when permitted. If immediate writes dominate, a linear scan may be simpler; measuring the workload would confirm the decision.",
        "note": "Accurate complexity, sustained application and balanced workload-dependent judgement."
      }
    ],
    "tip": "Do not claim binary search works on unsorted data or that the fastest search always gives the fastest overall system.",
    "extended": true
  },
  {
    "id": "A45",
    "level": "A Level",
    "topic": "1.3.2 Databases",
    "word": "Evaluate",
    "q": "A college is replacing separate spreadsheets of students, courses and enrolments with a relational database. Evaluate the benefits and limitations of this change.",
    "max": 12,
    "ideas": [
      {
        "ao": "AO1",
        "text": "Keys, normalisation, relationships, integrity, querying and transactions."
      },
      {
        "ao": "AO2",
        "text": "Apply these to students, courses and enrolments, including migration and access."
      },
      {
        "ao": "AO3",
        "text": "Evaluate costs, complexity, reliability, access controls and suitability."
      }
    ],
    "examples": [
      {
        "mark": 3,
        "text": "Databases are better because they store lots of data and spreadsheets have errors.",
        "note": "Basic knowledge with unsupported assertions."
      },
      {
        "mark": 7,
        "text": "A student table could use StudentID as a primary key and enrolments could reference it. This reduces duplication and makes it easier to find courses. The college must train staff and move data across, which takes time. A database is probably better.",
        "note": "Sound application and some evaluation, but limited depth on relationships, integrity and operational risks."
      },
      {
        "mark": 11,
        "text": "Separate spreadsheets can duplicate student contact details and allow conflicting edits. A relational design separates Student, Course and Enrolment records; Enrolment references the student and course keys, avoiding repeated contact or course details. Referential integrity prevents orphaned enrolments and SQL joins support course registers. Transactions can protect related changes and suitable role-based permissions can limit access to sensitive student records. However, existing duplicates must be reconciled during migration, users need training, and a central service requires backups, recovery testing and administration. Poor queries or network outages may affect many staff simultaneously. Given the shared, changing enrolment data, the integrity and reporting benefits outweigh the setup cost if the college funds migration, training and resilience; a spreadsheet may remain useful for isolated exploratory calculations.",
        "note": "Thorough, balanced treatment with concrete relational examples, operational constraints and supported judgement."
      }
    ],
    "tip": "A 12-mark H446 levels question is assessed holistically using AO1, AO2 and AO3.",
    "extended": true
  }
];
