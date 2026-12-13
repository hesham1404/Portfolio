"use client";

import dynamic from "next/dynamic";

const AboutSection = dynamic(() =>
  import("@/components/sections/AboutSection").then((m) => m.AboutSection)
);
const SkillsSection = dynamic(() =>
  import("@/components/sections/SkillsSection").then((m) => m.SkillsSection)
);
const ExperienceSection = dynamic(() =>
  import("@/components/sections/ExperienceSection").then(
    (m) => m.ExperienceSection
  )
);
const ProjectsSection = dynamic(() =>
  import("@/components/sections/ProjectsSection").then((m) => m.ProjectsSection)
);
const EducationSection = dynamic(() =>
  import("@/components/sections/EducationSection").then(
    (m) => m.EducationSection
  )
);
const ContactSection = dynamic(() =>
  import("@/components/sections/ContactSection").then((m) => m.ContactSection)
);

/**
 * Code-splits below-the-fold sections into separate client chunks so the
 * initial Hero view compiles, paints, and hydrates immediately.
 */
export function BelowFoldSections() {
  return (
    <>
      <div className="section-divider mx-auto max-w-6xl" />
      <AboutSection />
      <div className="section-divider mx-auto max-w-6xl" />
      <SkillsSection />
      <div className="section-divider mx-auto max-w-6xl" />
      <ExperienceSection />
      <div className="section-divider mx-auto max-w-6xl" />
      <ProjectsSection />
      <div className="section-divider mx-auto max-w-6xl" />
      <EducationSection />
      <div className="section-divider mx-auto max-w-6xl" />
      <ContactSection />
    </>
  );
}
