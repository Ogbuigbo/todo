"use client";

import { useEffect, useRef, useState } from "react";
import { useTodo } from "@/context/TodoContext";
import type { StatusKey } from "@/lib/todo-types";
import { today } from "@/lib/todo-utils";

export function AddTaskModal({
  open,
  defaultStatus = "todo",
  onClose,
}: {
  open: boolean;
  defaultStatus?: StatusKey;
  onClose: () => void;
}) {
  const { addTask } = useTodo();
  const [title, setTitle] = useState("");
  const [project, setProject] = useState("");
  const [status, setStatus] = useState<StatusKey>(defaultStatus);
  const [progress, setProgress] = useState(0);
  const [date, setDate] = useState("");
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTitle("");
      setProject("");
      setStatus(defaultStatus);
      setProgress(0);
      setDate("");
      setTimeout(() => titleRef.current?.focus(), 160);
    }
  }, [open, defaultStatus]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSubmit = () => {
    const t = title.trim();
    if (!t) {
      titleRef.current?.focus();
      return;
    }
    const prog = Math.min(10, Math.max(0, progress));
    addTask({
      title: t,
      project: project.trim() || "Personal",
      status,
      progress: status === "done" ? 10 : prog,
      max: 10,
      date: date || today.toISOString().split("T")[0],
      tags: 0,
      att: 0,
    });
    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center bg-black/55 backdrop-blur-[10px] opacity-100 transition-opacity duration-200"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="rounded-[17px] p-6 w-[400px] border shadow-[0_40px_80px_rgba(0,0,0,0.5)] transition-transform duration-200"
        style={{ background: "var(--tf-surface)", borderColor: "var(--tf-border-hover)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-5">
          <div className="font-bold text-base" style={{ color: "var(--tf-text)" }}>
            Add new task
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[17px] rounded border-0 bg-transparent transition-all duration-150 hover:bg-[var(--tf-surface3)]"
            style={{ color: "var(--tf-text-muted)" }}
          >
            ✕
          </button>
        </div>
        <div className="flex flex-col gap-1 mb-3">
          <label className="text-[11.5px] font-medium" style={{ color: "var(--tf-text-muted)" }}>
            Task title *
          </label>
          <input
            ref={titleRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Design landing page"
            className="rounded-lg py-2 px-3 text-[13px] w-full border outline-none transition-[border-color] duration-150 focus:border-[var(--tf-accent)]"
            style={{ background: "var(--tf-surface2)", borderColor: "var(--tf-border)", color: "var(--tf-text)" }}
          />
        </div>
        <div className="flex flex-col gap-1 mb-3">
          <label className="text-[11.5px] font-medium" style={{ color: "var(--tf-text-muted)" }}>
            Project
          </label>
          <input
            value={project}
            onChange={(e) => setProject(e.target.value)}
            placeholder="e.g. Dribbble marketing"
            className="rounded-lg py-2 px-3 text-[13px] w-full border outline-none transition-[border-color] duration-150 focus:border-[var(--tf-accent)]"
            style={{ background: "var(--tf-surface2)", borderColor: "var(--tf-border)", color: "var(--tf-text)" }}
          />
        </div>
        <div className="flex flex-col gap-1 mb-3">
          <label className="text-[11.5px] font-medium" style={{ color: "var(--tf-text-muted)" }}>
            Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as StatusKey)}
            className="rounded-lg py-2 px-3 text-[13px] w-full border outline-none transition-[border-color] duration-150 focus:border-[var(--tf-accent)]"
            style={{ background: "var(--tf-surface2)", borderColor: "var(--tf-border)", color: "var(--tf-text)" }}
          >
            <option value="todo">To do</option>
            <option value="inprogress">In progress</option>
            <option value="done">Done</option>
          </select>
        </div>
        <div className="flex flex-col gap-1 mb-3">
          <label className="text-[11.5px] font-medium" style={{ color: "var(--tf-text-muted)" }}>
            Progress (0–10)
          </label>
          <input
            type="number"
            min={0}
            max={10}
            value={progress}
            onChange={(e) => setProgress(parseInt(e.target.value, 10) || 0)}
            className="rounded-lg py-2 px-3 text-[13px] w-full border outline-none transition-[border-color] duration-150 focus:border-[var(--tf-accent)]"
            style={{ background: "var(--tf-surface2)", borderColor: "var(--tf-border)", color: "var(--tf-text)" }}
          />
        </div>
        <div className="flex flex-col gap-1 mb-3">
          <label className="text-[11.5px] font-medium" style={{ color: "var(--tf-text-muted)" }}>
            Due date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg py-2 px-3 text-[13px] w-full border outline-none transition-[border-color] duration-150 focus:border-[var(--tf-accent)]"
            style={{ background: "var(--tf-surface2)", borderColor: "var(--tf-border)", color: "var(--tf-text)" }}
          />
        </div>
        <div className="flex gap-2 mt-5">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-lg border text-[13px] bg-transparent transition-all duration-150 hover:border-[var(--tf-border-hover)]"
            style={{ borderColor: "var(--tf-border)", color: "var(--tf-text-muted)" }}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 py-2.5 rounded-lg border-0 text-[13px] font-medium bg-[var(--tf-accent)] text-white transition-all duration-150 hover:opacity-90"
          >
            Create task
          </button>
        </div>
      </div>
    </div>
  );
}
