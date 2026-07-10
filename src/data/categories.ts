import type { Category } from "../types";

export const categories: Category[] = [
  { id: "fundamentos", label: "Fundamentos", color: "#a78bfa" },
  { id: "frontend", label: "Frontend", color: "#38bdf8" },
  { id: "react", label: "React", color: "#22d3ee" },
  { id: "angular", label: "Angular", color: "#f87171" },
  { id: "node", label: "Node", color: "#4ade80" },
  { id: "typescript", label: "TypeScript", color: "#60a5fa" },
  { id: "backend", label: "Backend", color: "#fbbf24" },
  { id: "databases", label: "Bases de datos", color: "#f472b6" },
  { id: "system-design", label: "System Design", color: "#fb923c" },
  { id: "arquitectura", label: "Arquitectura y patrones", color: "#c084fc" },
];

export const categoryMap: Record<string, Category> = Object.fromEntries(
  categories.map((c) => [c.id, c])
);
