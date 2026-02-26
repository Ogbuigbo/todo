"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { StatusKey, Task } from "@/lib/todo-types";
import { INITIAL_TASKS, NEXT_ID_START } from "@/lib/initial-tasks";

type Theme = "light" | "dark";
type StatusFilter = "all" | StatusKey;
type ProjectFilter = string; // "all" or project name

interface TodoContextValue {
  tasks: Task[];
  nextId: number;
  statusFilter: StatusFilter;
  projectFilter: ProjectFilter;
  theme: Theme;
  setStatusFilter: (s: StatusFilter) => void;
  setProjectFilter: (p: ProjectFilter) => void;
  setTheme: (t: Theme) => void;
  addTask: (task: Omit<Task, "id">) => void;
  deleteTask: (id: number) => void;
  moveTask: (taskId: number, newStatus: StatusKey, beforeId: number | null) => void;
  filteredTasks: Task[];
  allTasks: Task[];
}

const TodoContext = createContext<TodoContextValue | null>(null);

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [nextId, setNextId] = useState(NEXT_ID_START);
  const [statusFilter, setStatusFilterState] = useState<StatusFilter>("all");
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("all");
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", t);
    }
  }, []);

  const setStatusFilter = useCallback((s: StatusFilter) => {
    setStatusFilterState(s);
  }, []);

  const filteredTasks = useMemo(() => {
    let t = tasks;
    if (projectFilter !== "all") t = t.filter((x) => x.project === projectFilter);
    if (statusFilter !== "all") t = t.filter((x) => x.status === statusFilter);
    return t;
  }, [tasks, projectFilter, statusFilter]);

  const addTask = useCallback(
    (task: Omit<Task, "id">) => {
      const newTask: Task = {
        ...task,
        id: nextId,
        progress: task.status === "done" ? task.max : task.progress,
      };
      setTasks((prev) => [...prev, newTask]);
      setNextId((n) => n + 1);
    },
    [nextId]
  );

  const deleteTask = useCallback((id: number) => {
    setTasks((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const moveTask = useCallback((taskId: number, newStatus: StatusKey, beforeId: number | null) => {
    setTasks((prev) => {
      const task = prev.find((x) => x.id === taskId);
      if (!task) return prev;
      const updated = { ...task, status: newStatus, progress: newStatus === "done" ? task.max : task.progress };
      const without = prev.filter((x) => x.id !== taskId);
      if (beforeId !== null) {
        const idx = without.findIndex((x) => x.id === beforeId);
        if (idx >= 0) {
          without.splice(idx, 0, updated);
          return without;
        }
      }
      return [...without, updated];
    });
  }, []);

  const value: TodoContextValue = useMemo(
    () => ({
      tasks,
      nextId,
      statusFilter,
      projectFilter,
      theme,
      setStatusFilter,
      setProjectFilter,
      setTheme,
      addTask,
      deleteTask,
      moveTask,
      filteredTasks,
      allTasks: tasks,
    }),
    [
      tasks,
      nextId,
      statusFilter,
      projectFilter,
      theme,
      setStatusFilter,
      setProjectFilter,
      setTheme,
      addTask,
      deleteTask,
      moveTask,
      filteredTasks,
    ]
  );

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

export function useTodo() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("useTodo must be used within TodoProvider");
  return ctx;
}
