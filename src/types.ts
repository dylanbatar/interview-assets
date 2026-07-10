export type CategoryId =
  | "fundamentos"
  | "frontend"
  | "react"
  | "angular"
  | "node"
  | "typescript"
  | "backend"
  | "databases"
  | "system-design"
  | "arquitectura";

export interface Category {
  id: CategoryId;
  label: string;
  /** Short accent color used for the pill / dot (tailwind-ish hex). */
  color: string;
}

export interface Question {
  id: string;
  /** The question prompt. */
  text: string;
  /** Categories this question belongs to (can be more than one). */
  categories: CategoryId[];
  /**
   * Ids of related follow-up questions. Follow-ups are themselves full
   * questions and can appear in their own categories too.
   */
  followUps?: string[];
  /** Optional answer. When absent the UI shows an "in development" note. */
  answer?: string;
}
