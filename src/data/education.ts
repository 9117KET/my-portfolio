// Degrees, current first.

export interface Education {
  degree: string;
  school: string;
  /** Written to follow the school after a comma, e.g. "since October 2026". */
  when: string;
}

export const education: Education[] = [
  {
    degree: "M.Sc. Artificial Intelligence",
    school: "FAU Erlangen-Nürnberg",
    when: "since October 2026",
  },
  {
    degree: "B.Sc. Computer Science",
    school: "Constructor University Bremen",
    when: "2025",
  },
];

/** Shown on Home under the opening paragraph. */
export const currentStudyNote =
  "Now studying for an M.Sc. in Artificial Intelligence at FAU Erlangen-Nürnberg, and open to working student roles.";
