/** Shared by the lazy 3D pile and the always-loaded stage/legend (keep this file dependency-free). */
export type SkillKey = { name: string; group: number; groupLabel: string };

/** Cap colour + label ink per skill group (cycled). */
export const CAP_COLORS = [
  { body: "#FFFFFF", ink: "#0B1D32" },
  { body: "#62C7E8", ink: "#0B1D32" },
  { body: "#172E48", ink: "#F8FAFD" },
  { body: "#A8BED1", ink: "#0B1D32" },
];
