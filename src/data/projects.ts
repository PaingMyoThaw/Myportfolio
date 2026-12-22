// A block diagram drawn left to right (top to bottom on phones).
export interface Architecture {
  stages: {
    title: string;
    subtitle?: string;
    via?: string; // label on the arrow leading into this stage
    groups: { label?: string; items: string[] }[];
  }[];
  feedback?: string; // a loop drawn back underneath the stages
  caption: string;
}

export interface ProjectSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  items?: { title: string; text: string }[]; // titled points, e.g. features
  tags?: string[];
  architecture?: Architecture;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  facts: { label: string; value: string }[];
  // A GitHub URL. null shows a "coming soon" placeholder until there is one.
  repo?: string | null;
  demo?: { src: string; poster: string; caption: string };
  images?: { src: string; alt: string; caption: string; width: number; height: number }[];
  // Photos and videos still to be provided, shown as labelled empty frames.
  // Replace each with a real entry in `images` or `demo` once you have it.
  mediaPlaceholders?: { kind: "photo" | "video"; caption: string }[];
  sections: ProjectSection[];
}

export const projects: Project[] = [
  {
    slug: "autonomous-mobile-robot-navigation",
    title: "Autonomous Mobile Robot Navigation",
    description:
      "Co-developed a ROS-based autonomous navigation project using 2D LiDAR and an RGB-D camera. My work covered mapping, visual recognition, and navigation, combining SLAM, AMCL localization, path planning, and image-triggered robot actions.",
    technologies: ["ROS", "C++", "RViz", "SLAM", "AMCL", "LiDAR", "RGB-D"],
    facts: [
      { label: "Type", value: "Academic team project" },
      { label: "Team", value: "3 contributors" },
      { label: "Platform", value: "Haigui mobile robot" },
      { label: "My role", value: "Mapping, visual recognition & navigation" },
    ],
    images: [
      {
        src: "images/projects/autonomous-navigation/robot.jpg",
        alt: "A mobile robot in a laboratory with visual markers and obstacles.",
        caption: "The robot in the laboratory test environment.",
        width: 768,
        height: 480,
      },
      {
        src: "images/projects/autonomous-navigation/occupancy-map.png",
        alt: "An RViz occupancy map showing obstacles and colored costmap inflation layers.",
        caption: "The occupancy map and obstacle inflation layers visualized in RViz.",
        width: 582,
        height: 497,
      },
      {
        src: "images/projects/autonomous-navigation/trajectory.png",
        alt: "A robot trajectory between points C, B, and A around two UR5 workstations and a teacher's table.",
        caption: "The navigation trajectory documented in the project report.",
        width: 1271,
        height: 613,
      },
    ],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        paragraphs: [
          "This project explores autonomous mobile robot navigation in a laboratory environment using the Haigui robot, a 2D LiDAR, and an RGB-D camera. ROS connects the sensors, mapping, localization, navigation, and visual recognition components.",
          "The route starts at point C, passes through point B, and finishes at point A. The environment includes two UR5 workstations and a teacher's table, giving the robot obstacles to account for while navigating between the designated points.",
        ],
      },
      {
        id: "features",
        title: "Navigation features",
        paragraphs: ["The system combines spatial navigation with visual cues:"],
        bullets: [
          "LiDAR-based SLAM to build a map of the environment.",
          "AMCL localization to estimate the robot's pose within a saved map.",
          "Occupancy-grid path planning with costmaps and obstacle inflation layers.",
          "Local navigation that uses LiDAR observations to respond to obstacles.",
          "Camera-based visual recognition that identifies start, middle, and end markers and triggers corresponding actions.",
        ],
      },
      {
        id: "contribution",
        title: "My contribution",
        paragraphs: [
          "My work covered mapping, visual recognition, and navigation. I worked on representing the environment as a map, recognizing the visual cues used along the route, and connecting those cues with the robot's navigation behavior.",
          "These areas brought together map creation and reuse, localization, path planning, and image-triggered actions. The task required the robot to interpret both its position in the environment and the visual markers associated with each stage of the route.",
        ],
      },
      {
        id: "architecture",
        title: "Technical architecture",
        paragraphs: [
          "The ROS launch configuration brings up robot and sensor drivers, mapping and move_base navigation, RViz visualization, and the visual recognition and robot-action nodes. The occupancy map represents free, occupied, and unknown areas, while costmap layers give the planner clearance around obstacles.",
          "The C++ action node receives recognized object identifiers through /objects and publishes geometry_msgs::Twist velocity commands to /cmd_vel. Recognizing the start marker produces arrival feedback, the middle marker triggers a turn, and the end marker stops the robot and reports that the endpoint has been reached.",
        ],
      },
      {
        id: "results",
        title: "Demonstration and observations",
        paragraphs: [
          "The report documents the laboratory setup, the RViz occupancy map, and a trajectory connecting the designated route points. The map and trajectory illustrate how the robot's route relates to the surrounding obstacles and workstations.",
          "Navigation uses LiDAR for mapping and obstacle observations, AMCL for localization in the map, and the RGB-D camera for recognizing visual goals. Combining these inputs lets the project associate a navigation stage with a specific robot action.",
        ],
      },
      {
        id: "learning",
        title: "Learning and integration",
        paragraphs: [
          "The project developed my understanding of how SLAM, localization, path planning, and visual recognition fit together in a robot navigation system. Saving and reloading maps also made it possible to reuse the mapped environment for later navigation.",
          "A central integration task was connecting taught visual images to the appropriate behavior at the start, middle, and end of the route. This linked perception outputs with motion commands and made the navigation task depend on both spatial and visual information.",
        ],
      },
    ],
  },
  {
    slug: "autonomous-robotic-car",
    title: "Autonomous Robotic Car – Embedded Motion Control",
    description:
      "Developed an RTOS-based robotic car using Raspberry Pi Pico W and embedded C, integrating PID motor control, encoder feedback, multi-sensor communication and concurrent task management for real-time robotic motion.",
    technologies: [
      "C",
      "μT-Kernel 3.0",
      "Raspberry Pi Pico W",
      "PID control",
      "PWM",
      "GPIO",
      "I2C",
      "Interrupts",
      "Git",
    ],
    facts: [
      { label: "Module", value: "INF2004 Embedded Systems" },
      { label: "Platform", value: "Raspberry Pi Pico W (RP2040)" },
      { label: "Language", value: "C" },
      { label: "Operating system", value: "μT-Kernel 3.0 RTOS" },
      { label: "Category", value: "Embedded systems, robotics, real-time systems" },
    ],
    repo: "https://github.com/MctMarcus3/INF2004-RoboCar-T16",
    mediaPlaceholders: [
      { kind: "photo", caption: "The assembled robotic car." },
      { kind: "photo", caption: "Close-up of the Pico W, motor driver shield and sensors." },
      { kind: "video", caption: "The car driving under closed-loop PID control." },
    ],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        paragraphs: [
          "Developed an autonomous robotic car using Raspberry Pi Pico W, integrating embedded firmware, real-time task scheduling, sensor interfaces and motor control.",
          "The project focused on implementing reliable robotic motion through encoder-based feedback, PID control and real-time sensor processing. Using μT-Kernel 3.0, the system was designed to manage multiple concurrent tasks while maintaining responsive robot behaviour.",
        ],
      },
      {
        id: "objectives",
        title: "Project objectives",
        paragraphs: [],
        bullets: [
          "Develop an embedded motion control system using C.",
          "Implement closed-loop motor speed control using PID.",
          "Estimate wheel speed and distance using encoder feedback.",
          "Integrate hardware sensors for environmental awareness.",
          "Manage concurrent operations using an RTOS.",
          "Improve system reliability through synchronization and interrupt handling.",
        ],
      },
      {
        id: "architecture",
        title: "System architecture",
        paragraphs: [
          "The Raspberry Pi Pico W serves as the central processing unit and runs μT-Kernel 3.0 to coordinate multiple embedded tasks. The sensor acquisition tasks collect information from the IMU, ultrasonic sensor and wheel encoders.",
          "Encoder feedback is processed by the PID controller to calculate motor speed corrections. These corrections are translated into PWM signals and transmitted to the motor driver.",
          "Mutexes, interrupts, timers and RTOS scheduling are used to coordinate hardware access and time-sensitive operations.",
        ],
        architecture: {
          stages: [
            {
              title: "Sensors",
              groups: [
                {
                  items: [
                    "Wheel encoders",
                    "IMU (accelerometer & magnetometer)",
                    "Ultrasonic sensor",
                    "Line-tracking sensors",
                  ],
                },
              ],
            },
            {
              title: "Raspberry Pi Pico W",
              subtitle: "RP2040 · μT-Kernel 3.0",
              via: "Sensor data",
              groups: [
                {
                  label: "Tasks",
                  items: ["Sensor acquisition", "PID control", "Motor control", "System logging"],
                },
                {
                  label: "Coordination",
                  items: ["Mutexes", "GPIO interrupts", "Timers & cyclic handlers"],
                },
              ],
            },
            {
              title: "Drive",
              via: "PWM",
              groups: [{ items: ["Motor driver shield", "Left DC motor", "Right DC motor"] }],
            },
          ],
          feedback: "Encoder pulses → PID speed correction",
          caption:
            "Sensor data flows into the Pico W, whose RTOS tasks turn it into PWM motor commands. Wheel encoder feedback closes the speed control loop.",
        },
      },
      {
        id: "features",
        title: "Key technical features",
        paragraphs: [],
        items: [
          {
            title: "Real-time task management",
            text: "Utilized μT-Kernel 3.0 to manage concurrent tasks for motor control, sensor acquisition, PID calculations and system logging.",
          },
          {
            title: "Closed-loop PID control",
            text: "Implemented feedback-based motor speed regulation using wheel encoder measurements to reduce differences between desired and actual motor speeds.",
          },
          {
            title: "Multi-sensor integration",
            text: "Integrated IMU, ultrasonic sensors, wheel encoders and line sensors to support motion estimation and environmental awareness.",
          },
          {
            title: "Interrupt-driven data acquisition",
            text: "Utilized GPIO interrupts to capture encoder pulses efficiently without continuously polling hardware.",
          },
          {
            title: "Resource synchronization",
            text: "Applied mutex-based synchronization to manage shared hardware resources and prevent conflicts between concurrent RTOS tasks.",
          },
          {
            title: "Differential drive motion control",
            text: "Independently controlled left and right motors using PWM signals to support forward movement, turning and motion correction.",
          },
        ],
      },
      {
        id: "hardware",
        title: "Hardware components",
        paragraphs: [],
        bullets: [
          "Raspberry Pi Pico W (RP2040)",
          "Two DC motors with wheel encoders",
          "Motor driver shield",
          "Ultrasonic sensor",
          "IMU (accelerometer and magnetometer)",
          "Line-tracking sensors",
          "Robotic car chassis",
        ],
      },
      {
        id: "challenges",
        title: "Technical challenges and solutions",
        paragraphs: [],
        items: [
          {
            title: "Inconsistent motor speeds",
            text: "Implemented encoder-based feedback and PID control to regulate individual motor speeds.",
          },
          {
            title: "Noisy encoder signals",
            text: "Applied interrupt-based pulse detection and debouncing techniques.",
          },
          {
            title: "Concurrent hardware access",
            text: "Used mutex synchronization to protect shared hardware resources.",
          },
          {
            title: "Sensor communication issues",
            text: "Debugged I2C communication and corrected hardware interface configurations.",
          },
          {
            title: "Time-sensitive operations",
            text: "Utilized RTOS task scheduling, timers and cyclic handlers to coordinate time-sensitive operations.",
          },
          {
            title: "Shared data consistency",
            text: "Applied interrupt synchronization and protected shared variables to improve data consistency.",
          },
        ],
      },
      {
        id: "skills",
        title: "Skills demonstrated",
        paragraphs: [],
        tags: [
          "Embedded C programming",
          "Firmware development",
          "Real-time operating systems",
          "Multitasking and task synchronization",
          "Hardware-software integration",
          "PID feedback control",
          "Interrupt handling",
          "PWM motor control",
          "Sensor interfacing",
          "I2C communication",
          "Embedded system debugging",
          "Robotics system integration",
          "Git version control",
        ],
      },
      {
        id: "learning",
        title: "Learning outcomes",
        paragraphs: [
          "This project strengthened my understanding of how embedded software interacts with physical hardware under real-time constraints.",
          "I gained practical experience designing concurrent embedded systems, implementing feedback control mechanisms, debugging hardware communication and managing shared resources.",
          "The project also provided a strong foundation for developing more complex autonomous robotic systems.",
        ],
      },
    ],
  },
  {
    slug: "usb-mouse-tracking-driver",
    title: "USB Mouse Movement Tracking Driver",
    demo: {
      src: "videos/usb-mouse-tracking-demo.mp4",
      poster: "videos/usb-mouse-tracking-demo-poster.jpg",
      caption: "A demonstration of USB mouse activity tracking on Raspberry Pi OS.",
    },
    description:
      "Co-developed a Linux kernel driver on Raspberry Pi 4 to track USB mouse movement and clicks, with a command-line application and live web dashboard. My contribution focused on the Makefile, build system, and module loading workflow.",
    technologies: ["C", "Linux kernel", "Raspberry Pi OS", "GNU Make", "Bash", "Python"],
    facts: [
      { label: "Type", value: "Academic team project" },
      { label: "Team", value: "5 contributors" },
      { label: "Platform", value: "Raspberry Pi 4 / Raspberry Pi OS" },
      { label: "My role", value: "Makefile, build system & module loading" },
      { label: "Result", value: "15 of 15 automated tests passing" },
    ],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        paragraphs: [
          "Developed for CSC1107 Operating Systems, this project implements a Linux loadable kernel module that tracks USB mouse activity on a Raspberry Pi 4. It records cumulative X and Y movement, left, right, and middle clicks, and the total number of input events.",
          "The project connects hardware input, kernel-space event handling, a character device, and user-space applications in one pipeline. A terminal application and a browser dashboard provide two ways to inspect the collected statistics.",
        ],
      },
      {
        id: "features",
        title: "System features",
        paragraphs: ["The team built a complete workflow for tracking, viewing, and resetting mouse activity:"],
        bullets: [
          "A kernel input handler captures relative movement and mouse button presses through the Linux input subsystem.",
          "The /dev/mouse_tracker character device exposes statistics and accepts a reset command.",
          "A C application provides single-read, continuous watch, and reset modes.",
          "Python programs stream statistics over HTTP JSON to a live browser dashboard.",
          "A Makefile and Bash scripts support building, loading, testing, and cleaning up the project.",
        ],
      },
      {
        id: "contribution",
        title: "My contribution",
        paragraphs: [
          "I handled the Makefile, build system, and module loading workflow. The build compiles both mouse_tracker.ko, the loadable kernel module, and mouse_tracker_app, the user-space C application.",
          "The Makefile uses the running kernel's build directory for module compilation and GCC for the application. It also provides a clean target to remove generated artifacts, making rebuilding and testing more repeatable for the team.",
        ],
      },
      {
        id: "architecture",
        title: "Technical architecture",
        paragraphs: [
          "The kernel module registers an input handler and a character device. The handler updates shared counters, while the character device lets user-space programs retrieve a snapshot or reset the statistics using standard file operations.",
          "A spinlock protects the shared counters during event handling, reads, and resets. Data crosses the kernel/user-space boundary through copy_to_user() and copy_from_user(). Networking and display logic stay in user space, where a Python streamer sends the statistics to an HTTP server and browser dashboard.",
        ],
      },
      {
        id: "testing",
        title: "Testing and results",
        paragraphs: [
          "Testing was carried out on a Raspberry Pi 4 Model B running 64-bit Raspberry Pi OS. The automated test suite reported 15 passing checks and zero failures, covering the build, module loading, device availability, reads, resets, watch mode, and cleanup.",
          "Kernel logs verified mouse detection, device creation, device access, and reset handling. The dashboard was also checked against the device output while moving and clicking the mouse to confirm that the displayed values reflected live activity.",
        ],
      },
      {
        id: "learning",
        title: "Challenges and learning",
        paragraphs: [
          "This project helped me connect operating systems theory with a practical Linux driver. I developed a clearer understanding of how device registration creates a /dev interface, why kernel and user-space data need explicit transfer functions, and how synchronization protects statistics shared by multiple execution contexts.",
          "I also learned the importance of resource cleanup when a module is unloaded. The current implementation aggregates activity across relative input devices, and its polling dashboard is intended for demonstration. Per-device tracking, configurable device permissions, and authenticated streaming are possible areas for further development.",
        ],
      },
    ],
  },
  {
    slug: "patient-management-system",
    title: "Patient Management System",
    demo: {
      src: "videos/patient-management-demo.mp4",
      poster: "videos/patient-management-demo-poster.jpg",
      caption: "A walkthrough of the Patient Management System.",
    },
    description:
      "Co-developed a clinic management system using Rust, Actix Web, and MariaDB, integrating appointments, patient records, prescriptions, and billing. My contribution focused on medical records management and printable patient reports combining clinical notes, prescriptions, appointment history, and outstanding balances.",
    technologies: ["Rust", "Actix Web", "MariaDB", "SQLx", "Tera", "HTML & CSS"],
    facts: [
      { label: "Type", value: "Academic team project" },
      { label: "Team", value: "5 contributors" },
      { label: "My role", value: "Medical records & report generation" },
    ],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        paragraphs: [
          "Developed for CSC1106 Web Programming, this web application connects a clinic's clinical and administrative workflows in one place. A shared relational database links patients, doctors, appointments, medical records, prescriptions, and billing information.",
          "The goal was to reduce manual administration and keep related patient information organized, rather than maintaining separate records for each part of the clinic workflow.",
        ],
      },
      {
        id: "features",
        title: "System features",
        paragraphs: ["The team developed interconnected modules to support the clinic workflow:"],
        bullets: [
          "Patient registration, search, and a chronological patient history timeline.",
          "Appointment scheduling with conflict detection and priority-based rescheduling for emergency appointments.",
          "A check-in queue for tracking waiting, called, completed, and skipped appointments.",
          "Medical records, prescriptions, invoices, and patient reports.",
          "Role-based access for administrators, doctors, receptionists, and billing staff.",
        ],
      },
      {
        id: "contribution",
        title: "My contribution",
        paragraphs: [
          "I implemented medical records management and medical report generation. Medical records link symptoms, diagnoses, treatment notes, and prescriptions to the relevant patient, doctor, and appointment.",
          "The generated report consolidates patient details, appointment information, medical records, prescriptions, outstanding balances, and recent timeline history into a structured view. I also created the report template and a Print Report action so staff can print directly from the browser.",
        ],
      },
      {
        id: "architecture",
        title: "Technical architecture",
        paragraphs: [
          "The backend uses Rust and Actix Web for routing, HTTP requests, and server-side logic. SQLx connects the application to MariaDB, while Tera renders HTML templates styled with CSS.",
          "The code separates authentication, route handlers, data models, and business services. Database relationships connect each patient's appointments, records, prescriptions, and invoices so information can be retrieved across modules.",
        ],
      },
      {
        id: "challenges",
        title: "Challenges and learning",
        paragraphs: [
          "A key challenge in my report feature was retrieving the correct patient's information across several related tables. Patient identifiers and record relationships had to remain consistent when bringing medical records, prescriptions, invoices, and timeline events into one report.",
          "Another challenge was presenting the same report clearly on screen and in print. This work gave me practical experience with relational data, server-rendered templates, backend feature integration, and collaborative development.",
        ],
      },
    ],
  },
  {
    slug: "tic-tac-toe-ai",
    title: "Tic-Tac-Toe with Minimax AI",
    description:
      "Co-developed a Tic-Tac-Toe game in C with a GTK4 interface, local two-player mode, and AI difficulty settings. My contribution focused on the perfect Minimax opponent, using recursive game-tree search to select optimal moves.",
    technologies: ["C", "GTK4", "Minimax", "GCC", "CMake", "MSYS2"],
    facts: [
      { label: "Type", value: "Academic team project" },
      { label: "Team", value: "4 contributors" },
      { label: "Course", value: "CSC1103 Programming Methodology" },
      { label: "Year", value: "2025" },
      { label: "My role", value: "Perfect Minimax AI" },
      { label: "Result", value: "Unbeaten in 10 hard-mode games (1 win, 9 draws)" },
    ],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        paragraphs: [
          "This project was developed for a brief from a nursery childcare organization: create an accessible 3-by-3 Tic-Tac-Toe game that supports children's motor skills, analytical thinking, and social interaction. The design considered the memory, processing, and power constraints of an IoT tablet.",
          "The team built the game in C with a GTK4 graphical interface. It supports local two-player games and single-player games against an AI, with difficulty settings to provide different levels of challenge.",
        ],
      },
      {
        id: "features",
        title: "Game features",
        paragraphs: ["The game combines familiar rules with selectable AI behavior:"],
        bullets: [
          "A graphical 3-by-3 board with X and O symbols, turn handling, and win or draw feedback.",
          "Local two-player mode for two people sharing the same device.",
          "Single-player mode with a perfect Minimax opponent and less challenging AI options.",
          "Move validation and win detection across rows, columns, and diagonals.",
          "A modular structure separating the interface, game state, and AI decision logic.",
        ],
      },
      {
        id: "contribution",
        title: "My contribution",
        paragraphs: [
          "I implemented the perfect Minimax AI. The algorithm recursively explores legal future board states, alternating between the AI's best response and the human player's best response to evaluate each candidate move.",
          "Terminal positions receive scores for an AI win, a human win, or a draw. Depth-adjusted scoring favors faster wins and delays unavoidable losses. After evaluating a simulated move, the algorithm restores the board so the next candidate starts from the correct game state.",
        ],
      },
      {
        id: "architecture",
        title: "Technical architecture",
        paragraphs: [
          "The main module coordinates player input, board updates, AI turns, and interface feedback. The game state stores the board, current player, selected mode, and GTK widgets. The AI module evaluates that board and returns a move for the controller to apply.",
          "The project compares full Minimax search with an imperfect depth-limited variant and explores a linear-regression-based opponent. GCC, MSYS2, and CMake were used in the Windows build workflow.",
        ],
      },
      {
        id: "evaluation",
        title: "Evaluation and results",
        paragraphs: [
          "In the report's ten-game hard-mode trial, the Minimax opponent recorded one win, nine draws, and no human wins.",
          "The evaluation also compared response time, search depth, and the number of game states explored. Full search examined tens of thousands of states, while the depth-limited variant examined substantially fewer. Memory usage was discussed using search behavior and recursion depth; it was not measured directly.",
        ],
      },
      {
        id: "learning",
        title: "Challenges and learning",
        paragraphs: [
          "The project connected recursive algorithms with an interactive application. Implementing Minimax required careful handling of terminal states, turn alternation, and board restoration during search.",
          "Comparing difficulty levels also highlighted a design trade-off: a strategically strong opponent is useful for a challenge, while a deliberately imperfect opponent can make the game more approachable for beginners. Search depth provides one way to adjust both difficulty and computation.",
        ],
      },
    ],
  },
];
