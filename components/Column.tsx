"use client";

import { useState } from "react";
import type { ColumnDef } from "@/lib/todo-types";
import type { StatusKey } from "@/lib/todo-types";
import type { Task } from "@/lib/todo-types";
import { TaskCard } from "./Card";

const DRAG_DATA_TYPE = "application/x-task-id";

export function Column({
  col,
  tasks,
  onAddTask,
  onDropTask,
}: {
  col: ColumnDef;
  tasks: Task[];
  onAddTask: () => void;
  onDropTask: (taskId: number, targetStatus: StatusKey) => void;
}) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    const related = e.relatedTarget as Node | null;
    if (!e.currentTarget.contains(related)) setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const raw = e.dataTransfer.getData(DRAG_DATA_TYPE);
    if (raw === "") return;
    const taskId = parseInt(raw, 10);
    if (Number.isNaN(taskId)) return;
    onDropTask(taskId, col.key);
  };

  return (
    <div
      className="flex flex-col gap-2 sm:gap-3 max-h-full flex-1 min-w-[260px] sm:min-w-[280px] border-l border-dotted first:border-l-0"
      style={{ width: "var(--tf-col-w)", borderColor: "var(--tf-border)" }}
    >
      <div className="flex items-center justify-between px-0.5">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm" style={{ color: "var(--tf-text)" }}>
            {col.label} ({tasks.length})
          </span>
        </div>
        <button
          type="button"
          onClick={onAddTask}
          className="text-xs font-medium rounded-lg px-3 py-1.5 border border-dashed transition-colors hover:border-[var(--tf-accent)] hover:text-[var(--tf-accent)]"
          style={{ borderColor: "var(--tf-border)", color: "var(--tf-text-muted)" }}
        >
          Add new task
        </button>
      </div>
      <div
        className={`flex flex-col gap-2 flex-1 min-h-[320px] rounded-xl tf-scroll-thin overflow-y-auto transition-colors ${
          isDragOver ? "ring-2 ring-[var(--tf-accent)] ring-inset rounded-xl" : ""
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
        {/* Drop zone placeholder */}
        <div
          className={`flex-shrink-0 min-h-[100px] rounded-xl border-2 border-dashed flex items-center justify-center mt-2 transition-colors ${
            isDragOver ? "border-[var(--tf-accent)] bg-[var(--tf-drop-bg)]" : ""
          }`}
          style={
            !isDragOver
              ? { borderColor: "var(--tf-border)", background: "var(--tf-surface2)", color: "var(--tf-text-muted)" }
              : { color: "var(--tf-text-muted)" }
          }
        >
          <span className="text-sm">Drag your task here...</span>
        </div>
      </div>
    </div>
  );
}
