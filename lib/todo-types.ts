export type StatusKey = "todo" | "inprogress" | "done";

export interface Task {
  id: number;
  title: string;
  project: string;
  status: StatusKey;
  progress: number;
  max: number;
  date: string;
  tags: number;
  att: number;
}

export interface ColumnDef {
  key: StatusKey;
  label: string;
  dot: string;
}

export const COLS: ColumnDef[] = [
  { key: "todo", label: "To do", dot: "#7c6bfa" },
  { key: "inprogress", label: "In progress", dot: "#f5a623" },
  { key: "done", label: "Done", dot: "#6bfac0" },
];

export const AVATAR_COLORS = ["#7c6bfa", "#fa6b6b", "#6bfac0", "#f5a623", "#6bb5fa"];
export const AVATAR_NAMES = ["VK", "AR", "JM", "LS", "PD"];
