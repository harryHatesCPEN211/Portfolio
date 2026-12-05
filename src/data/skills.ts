import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    name: "Controls & Automation",
    skills: [
      { name: "Siemens TIA Portal" },
      { name: "WinCC Unified (HMI)" },
      { name: "PLC Programming (LAD/FBD/SCL)" },
      { name: "PROFINET" },
      { name: "P&ID Interpretation" },
      { name: "Panel Schematics" },
      { name: "Instrumentation (4-20 mA)" },
    ],
  },
  {
    name: "Hardware & Test",
    skills: [
      { name: "Altium Designer" },
      { name: "LTspice" },
      { name: "DC / BLDC Motors" },
      { name: "Microcontrollers" },
      { name: "Oscilloscope" },
      { name: "Multimeter" },
      { name: "SMT / THT Soldering" },
    ],
  },
  {
    name: "Programming & Tools",
    skills: [
      { name: "C / C++" },
      { name: "Python" },
      { name: "MATLAB / Simulink" },
      { name: "KiCad" },
      { name: "Verilog" },
      { name: "Bluebeam Revu" },
      { name: "Excel" },
    ],
  },
];
