// ============================================================
//  EDIT THIS FILE to update the site. No other file needs to change.
//  To add a project, copy one block in PROJECTS and fill it in.
// ============================================================

const PROFILE = {
  name: "Wisdom Asiedu",
  tagline: "Embedded hardware and software developer.",
  about: "I'm Wisdom, an embedded hardware and software developer. My MSc is in Electronic & Embedded Systems Engineering at JUNIA ISEN in Lille. I like projects that go from a block diagram to firmware to a working device on the bench, like my ESP32 solar energy monitoring system, and I'm also building my Linux and Python skills. This page collects my projects as I go.",
  email: "awisdom648@gmail.com",
  github: "https://github.com/Asiedu-Wisdom",
  linkedin: "",                           // optional
};

const PROJECTS = [
  {
    title: "Solar Energy Harvesting & Monitoring System",
    summary: "A self-powered ESP32 system that harvests solar energy into an 18650 cell through an MPPT charger, measures panel and load power with two INA219s, and reports live on an LCD and a Wi-Fi dashboard. It protects the battery with low-voltage and over-temperature cutoffs. Measured charger efficiency is about 86%.",
    tech: ["ESP32", "C++ / Arduino", "INA219", "MPPT", "KiCad"],
    status: "Custom PCB in progress",
    image: "assets/solar/card.png",
    imageBg: "#ffffff",
    page: "projects/solar-energy.html",
    links: { code: "", live: "" },
  },
  {
    title: "Linux Wireless Control System",
    summary: "A set of interactive Bash scripts for controlling a Linux machine from the terminal. A main menu (menu.sh, my contribution) launches a WiFi & Audio control panel that lists, connects to and disconnects from WiFi networks with nmcli, shows live connection and volume status, and adjusts or mutes system volume with pactl/amixer.",
    tech: ["Bash", "Linux", "nmcli", "PulseAudio / ALSA"],
    collaboration: "Group project with AgyemangDev and teammates",
    images: [
      { src: "assets/linux-menu.png", caption: "Main menu" },
      { src: "assets/linux-wifi.png", caption: "WiFi control" },
      { src: "assets/linux-volume.png", caption: "Setting the volume to 80%" },
    ],
    links: {
      code: "https://github.com/AgyemangDev/linux",
      live: "",
    },
  },
  // {
  //   title: "Next project",
  //   summary: "One or two sentences.",
  //   tech: ["..."],
  //   page: "projects/next.html",          // optional: link to a full write-up page
  //   image: "assets/next.png",          // one screenshot, or use images: [{ src, caption }, ...] for a gallery
  //   links: { code: "https://github.com/...", live: "https://..." },
  // },
];
