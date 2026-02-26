"use client";

import type { Task } from "@/lib/todo-types";
import type { StatusKey } from "@/lib/todo-types";
import { useTodo } from "@/context/TodoContext";
import { barColor, formatDate, getDateChipClass, getAvatarProps } from "@/lib/todo-utils";

const DRAG_DATA_TYPE = "application/x-task-id";

export function TaskCard({ task }: { task: Task }) {
  const { deleteTask, moveTask } = useTodo();
  const pct = task.progress / task.max;
  const barClr = barColor(task.status, pct);
  const dateCls = getDateChipClass(task.date, task.status);
  const avatars = getAvatarProps(task.id);

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData(DRAG_DATA_TYPE, String(task.id));
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.dropEffect = "move";
    (e.target as HTMLElement).classList.add("opacity-50");
  };

  const handleDragEnd = (e: React.DragEvent) => {
    (e.target as HTMLElement).classList.remove("opacity-50");
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={[
        "tf-task-card rounded-xl relative overflow-hidden select-none cursor-grab active:cursor-grabbing",
        "px-4 pt-2.5 pb-1.5 box-border w-full",
        "border transition-[border-color,box-shadow,transform] duration-[0.18s]",
        "shadow-sm hover:border-[var(--tf-border-hover)] hover:translate-y-[-1px] hover:shadow-md",
        "before:content-[''] before:absolute before:inset-0 before:pointer-events-none",
        "before:bg-gradient-to-br before:from-white/5 before:to-transparent before:to-55%",
        task.status === "done" ? "opacity-60" : "",
      ].join(" ")}
      style={{ background: "var(--tf-card-bg)", borderColor: "var(--tf-border)" }}
    >
      {/* Title row */}
      <div className="flex items-start justify-between mb-0.5">
        <div
          className={`font-semibold text-[13.5px] leading-tight tracking-tight flex-1 mr-2 ${
            task.status === "done" ? "line-through tf-done-title" : ""
          }`}
          style={task.status !== "done" ? { color: "var(--tf-text)" } : undefined}
        >
          {task.title}
        </div>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }}
          className="flex-shrink-0 p-1 text-sm rounded border-0 bg-transparent transition-all duration-150 hover:bg-red-500/10 hover:text-[#ff6b6b]"
          style={{ color: "var(--tf-text-dim)" }}
        >
          ✕
        </button>
      </div>

      {/* Project */}
      <div className="text-[11.5px] mb-1.5" style={{ color: "var(--tf-text-muted)" }}>
        {task.project}
      </div>

      {/* Progress bar */}
      <div className="flex items-center gap-2 mb-1.5">
        <span className="font-mono text-[10px] whitespace-nowrap" style={{ color: "var(--tf-text-muted)" }}>
          ≡ Progress
        </span>
        <div className="flex-1 h-[3.5px] rounded-sm overflow-hidden" style={{ background: "var(--tf-surface3)" }}>
          <div
            className="h-full rounded-sm transition-[width] duration-500"
            style={{ width: `${pct * 100}%`, background: barClr }}
          />
        </div>
        <span className="font-mono text-[10px] whitespace-nowrap" style={{ color: "var(--tf-text-muted)" }}>
          {task.progress}/{task.max}
        </span>
      </div>

      {/* Footer: date, move dropdown, stats, avatars */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span
          className={`font-mono text-[10px] px-2 py-0.5 rounded-full border ${
            dateCls === "late" ? "text-[#ff6b6b] border-red-500/30 bg-red-500/10" : ""
          } ${
            dateCls === "soon" ? "text-[#f5a623] border-amber-500/30 bg-amber-500/10" : ""
          }`}
          style={
            !dateCls
              ? { background: "var(--tf-surface3)", borderColor: "var(--tf-border)", color: "var(--tf-text-muted)" }
              : undefined
          }
        >
          {formatDate(task.date)}
        </span>
        <select
          value={task.status}
          onChange={(e) => moveTask(task.id, e.target.value as StatusKey, null)}
          className="text-[10px] py-1 px-2 rounded border bg-transparent cursor-pointer outline-none focus:border-[var(--tf-accent)]"
          style={{ borderColor: "var(--tf-border)", color: "var(--tf-text-muted)" }}
          onClick={(e) => e.stopPropagation()}
        >
          <option value="todo">To do</option>
          <option value="inprogress">In progress</option>
          <option value="done">Done</option>
        </select>
        <div className="flex items-center gap-2">
          {task.tags > 0 && (
            <span className="font-mono text-[10px]" style={{ color: "var(--tf-text-dim)" }}>💬{task.tags}</span>
          )}
          {task.att > 0 && (
            <span className="font-mono text-[10px]" style={{ color: "var(--tf-text-dim)" }}>📎{task.att}</span>
          )}
          <div className="flex">
            {avatars.map((a, i) => (
              <div
                key={i}
                className="w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center text-[8px] font-bold text-white -ml-1.5 first:ml-0"
                style={{ background: a.color, borderColor: "var(--tf-card-bg)" }}
              >
                {a.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
