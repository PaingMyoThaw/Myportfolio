// Everything about you that isn't a project lives here, so the pages
// only handle layout. Text is copied from the old home page.

export const site = {
  name: "Paing Myo Thaw",
  role: "Autonomous / Embedded systems / Robotics",
  description: "My software, embedded systems, and robotics portfolio.",
  // Keep this short: what you are, what you build, and with what.
  bio: [
    "Computing Science undergraduate with a Diploma in Electrical & Electronic Engineering, where I specialized in Robotics and Control.",
    "I build robotic and embedded systems that combine software, electronics and AI, working mostly in C/C++, Python, Linux and ROS.",
  ],
  links: [{ label: "GitHub", href: "https://github.com/PaingMyoThaw" }],
  contact:
    "Interested in my projects or discussing an opportunity? Connect with me on GitHub.",
  // Used when a page is shared on social media and has no image of its own.
  defaultImage: "images/projects/autonomous-navigation/robot.jpg",
};

// Every item here should be backed by a project, so a reader can check it.
export const skills = [
  {
    title: "Robotics",
    summary: "Mapping, localization and control for mobile robots.",
    items: ["ROS", "ROS 2", "SLAM", "AMCL", "LiDAR", "Webots", "PID control"],
  },
  {
    title: "Embedded & Linux",
    summary: "Working close to the hardware, from microcontrollers to kernel modules.",
    items: [
      "Linux",
      "Kernel modules",
      "μT-Kernel RTOS",
      "Raspberry Pi",
      "Pico W",
      "Arduino",
      "I2C",
      "PWM",
      "Motor control",
    ],
  },
  {
    title: "Languages",
    summary: "What I write most of my projects in.",
    items: ["C", "C++", "Python", "Rust", "Bash"],
  },
  {
    title: "Tools & web",
    summary: "Building, versioning and shipping the software.",
    items: ["Git", "Make", "CMake", "Actix Web", "MariaDB", "HTML & CSS"],
  },
];
