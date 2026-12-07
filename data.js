// ============================================================
//  EDIT THIS FILE to update the site. No other file needs to change.
//  To add a project, copy one block in PROJECTS and fill it in.
// ============================================================

const PROFILE = {
  name: "Wisdom Asiedu",
  tagline: "Embedded hardware and software developer.",
  about: "I'm Wisdom, an embedded hardware and software developer, currently sharpening my Linux and Python skills. I enjoy working from the command line and turning small scripts into tools people can actually use. Most recently I built the main menu for a team project that controls WiFi and audio on Linux. This page collects my projects as I go.",
  email: "awisdom648@gmail.com",
  github: "https://github.com/Asiedu-Wisdom",
  linkedin: "",                           // optional
};

const PROJECTS = [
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
  //   image: "assets/next.png",          // one screenshot, or use images: [{ src, caption }, ...] for a gallery
  //   links: { code: "https://github.com/...", live: "https://..." },
  // },
];
