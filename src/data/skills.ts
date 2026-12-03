import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    name: "Controls & Automation",
    skills: [
      { name: "Siemens TIA Portal",           level: 4 },
      { name: "WinCC Unified (HMI)",           level: 4 },
      { name: "PLC Programming (LAD/FBD/SCL)", level: 4 },
      { name: "PROFINET",                      level: 4 },
      { name: "P&ID Interpretation",           level: 4 },
      { name: "Panel Schematics",              level: 4 },
      { name: "Instrumentation (4-20 mA)",     level: 4 },
    ],
  },
  {
    name: "Hardware & Test",
    skills: [
      { name: "Altium Designer",    level: 4 },
      { name: "LTspice",            level: 4 },
      { name: "DC / BLDC Motors",   level: 4 },
      { name: "Microcontrollers",   level: 4 },
      { name: "Oscilloscope",       level: 4 },
      { name: "Multimeter",         level: 4 },
      { name: "SMT / THT Soldering", level: 4 },
    ],
  },
  {
    name: "Programming & Tools",
    skills: [
      { name: "C / C++",          level: 4 },
      { name: "Python",           level: 4 },
      { name: "MATLAB / Simulink", level: 4 },
      { name: "KiCad",            level: 4 },
      { name: "Verilog",          level: 4 },
      { name: "Bluebeam Revu",    level: 4 },
      { name: "Excel",            level: 4 },
    ],
  },
];
