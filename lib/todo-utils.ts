import type { StatusKey, Task } from "./todo-types";
import { AVATAR_COLORS, AVATAR_NAMES } from "./todo-types";

const today = new Date();

export function barColor(status: StatusKey, pct: number): string {
  if (status === "done") return "#6bfac0";
  if (pct < 0.4) return "#ff6b6b";
  if (pct < 0.7) return "#f5a623";
  return "#7c6bfa";
}

export function formatDate(d: string): string {
  return d ? new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "";
}

export function getDateChipClass(date: string, status: StatusKey): "" | "late" | "soon" {
  if (status === "done" || !date) return "";
  const diff = (new Date(date).getTime() - today.getTime()) / 86400000;
  return diff < 0 ? "late" : diff < 3 ? "soon" : "";
}

export function getAvatarProps(taskId: number): { color: string; name: string }[] {
  const n = (taskId % 2) + 1;
  return Array.from({ length: Math.min(n, 3) }, (_, i) => {
    const ai = (taskId + i) % AVATAR_COLORS.length;
    return { color: AVATAR_COLORS[ai], name: AVATAR_NAMES[ai] };
  });
}

export { today };
