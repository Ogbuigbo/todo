"use client";

import { useTodo } from "@/context/TodoContext";
import { COLS } from "@/lib/todo-types";
import type { StatusKey } from "@/lib/todo-types";
import { Column } from "./Column";

export function Board({ onAddTask }: { onAddTask: (defaultStatus?: StatusKey) => void }) {
  const { filteredTasks, moveTask } = useTodo();

  const handleDropTask = (taskId: number, targetStatus: StatusKey) => {
    moveTask(taskId, targetStatus, null);
  };

  return (
    <div className="flex-1 overflow-x-auto overflow-y-hidden py-3 px-3 sm:py-4 sm:px-4 lg:py-5 lg:px-5">
      <div className="flex gap-3 sm:gap-4 h-full min-w-max items-start">
        {COLS.map((col) => (
          <Column
            key={col.key}
            col={col}
            tasks={filteredTasks.filter((t) => t.status === col.key)}
            onAddTask={() => onAddTask(col.key)}
            onDropTask={handleDropTask}
          />
        ))}
      </div>
    </div>
  );
}
