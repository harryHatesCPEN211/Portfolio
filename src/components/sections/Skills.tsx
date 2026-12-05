"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { skillCategories } from "@/data/skills";

export function Skills() {
  return (
    <section
      id="skills"
      className="relative py-32 px-6 lg:px-12 border-t border-border overflow-hidden"
      aria-label="Skills"
    >
      {/* TIA Portal screenshot background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/TIA_Portal_754x400.png"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>

      <div className="max-w-7xl mx-auto">
        <SectionHeader label="Skills" title="What I work with" number="02" />

        {/* Cards — glass style so the background bleeds through */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((category, ci) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: ci * 0.1,
                ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
              }}
              className="bg-black/50 backdrop-blur-md border border-white/10 rounded-card p-6"
            >
              <h3 className="font-mono text-sm tracking-[0.15em] uppercase text-accent-light mb-6">
                {category.name}
              </h3>

              <ul className="space-y-4" role="list">
                {category.skills.map((skill, si) => (
                  <motion.li
                    key={skill.name}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: ci * 0.1 + si * 0.05,
                      ease: "easeOut",
                    }}
                    className="text-sm font-mono text-gray-200"
                  >
                    {skill.name}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
