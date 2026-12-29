// Everything the generated SVGs say lives here. Edit, then run `node scripts/build.ts`.

export interface Project {
  name: string;
  url: string;
  language: "C#" | "Rust" | "TypeScript" | "Blood";
  icon: "moon" | "sliders" | "drop" | "nodes";
  tagline: string;
  status?: string;
  site?: { url: string; label: string };
}

export const profile = {
  name: "Niklas Petersen",
  handle: "niklasfp",
  terminal: [
    { cmd: "whoami", out: "Niklas Petersen · software engineer · Copenhagen, DK" },
    { cmd: "cat focus.txt", out: ".NET · native AOT · Rust · tools that get out of your way" },
  ],
  stack: [
    "C#", ".NET", "Native AOT", "ASP.NET Core", "Aspire",
    "Rust", "Blood", "TypeScript", "Node", "Docker", "Swift",
  ],
  projects: [
    {
      name: "nightowl",
      url: "https://github.com/niklasfp/nightowl",
      site: { url: "https://niklasfp.github.io/nightowl/", label: "Website" },
      language: "C#",
      icon: "moon",
      tagline: "Keep-the-computer-awake CLI with native sleep inhibitors for Windows, macOS and Linux. Native AOT, no daemon.",
    },
    {
      name: "terminal-settings",
      url: "https://github.com/niklasfp/terminal-settings",
      site: { url: "https://niklasfp.github.io/terminal-settings/", label: "Playground" },
      language: "Rust",
      icon: "sliders",
      tagline: "A real settings window for the Rio and Ghostty terminals: native apps plus a browser playground.",
    },
    {
      name: "bloodpad",
      url: "https://github.com/niklasfp/bloodpad",
      site: { url: "https://niklasfp.github.io/bloodpad/", label: "Website" },
      language: "Blood",
      icon: "drop",
      tagline: "Notepad++-inspired native GPU code editor for Windows, macOS and Linux, written in Blood.",
    },
    {
      name: "glintdiff",
      url: "https://github.com/niklasfp/glintdiff",
      language: "Rust",
      icon: "nodes",
      tagline: "Fast, low-memory Git branch review TUI and native desktop app, written in Rust.",
    },
  ] satisfies Project[],
};
