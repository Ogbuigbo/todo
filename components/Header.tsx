"use client";

import { useTodo } from "@/context/TodoContext";
import { today } from "@/lib/todo-utils";
import { IconSearch, IconNotifications, IconCalendarHeader } from "./icons/HeaderIcons";

const dateStr = today.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export function Header({
  onNewTask,
  tab,
  onTabChange,
  onMobileMenuToggle,
}: {
  onNewTask: () => void;
  tab: "board" | "list";
  onTabChange: (t: "board" | "list") => void;
  onMobileMenuToggle?: () => void;
}) {
  const { theme } = useTodo();
  const isLight = theme === "light";
  const iconBtnClass = "p-2 cursor-pointer rounded-lg hover:bg-[var(--tf-surface2)] transition-colors flex items-center justify-center";
  const iconColor = { color: "var(--tf-text-muted)" };

  return (
    <header
      className="flex flex-col flex-shrink-0 border-b transition-[background,border-color] duration-300"
      style={{ borderColor: "var(--tf-border)", background: "var(--tf-header-bg)" }}
    >
      {/* Top row: Hamburger (mobile) + Welcome + icons + date + avatar */}
      <div className="flex items-center justify-between gap-2 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center gap-2 min-w-0">
          {onMobileMenuToggle && (
            <button
              type="button"
              onClick={onMobileMenuToggle}
              className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-[var(--tf-surface2)] transition-colors flex items-center justify-center flex-shrink-0"
              style={iconColor}
              aria-label="Open menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            </button>
          )}
          <h1 className="text-base sm:text-lg font-medium truncate" style={{ color: "var(--tf-text)" }}>
            Welcome back, Vincent 👋
          </h1>
        </div>
        <div className="flex items-center gap-1 sm:gap-4 flex-shrink-0">
          <button type="button" className={iconBtnClass} style={iconColor} title="Search">
            <IconSearch className="w-5 h-5" />
          </button>
          <button type="button" className={iconBtnClass} style={iconColor} title="Notifications">
            <IconNotifications className="w-5 h-5" />
          </button>
          <button type="button" className={iconBtnClass} style={iconColor} title="Calendar">
            <IconCalendarHeader className="w-5 h-5" />
          </button>
          <span className="text-xs sm:text-sm font-medium hidden sm:inline" style={{ color: "var(--tf-text-muted)" }}>{dateStr}</span>
          <div className="w-8 h-8 rounded-full bg-[var(--tf-accent)] flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">V</div>
        </div>
      </div>
      {/* Second row: Board view / Add view, Filter, Sort, New template */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 pb-3 sm:px-6">
        <div className="flex items-center gap-4 sm:gap-6">
          <button
            type="button"
            onClick={() => onTabChange("board")}
            className={`text-sm font-medium pb-2 cursor-pointer border-b-2 transition-colors ${
              tab === "board"
                ? "border-[var(--tf-accent)]"
                : "border-transparent hover:border-[var(--tf-border)]"
            }`}
            style={{ color: tab === "board" ? "var(--tf-text)" : "var(--tf-text-muted)" }}
          >
            Board view
          </button>
          <button
            type="button"
            className="text-sm font-medium pb-2 cursor-pointer border-b-2 border-transparent hover:border-[var(--tf-border)] transition-colors"
            style={{ color: "var(--tf-text-muted)" }}
          >
            + Add view
          </button>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            className="px-2.5 py-1.5 sm:px-3 cursor-pointer rounded-lg text-xs sm:text-sm border transition-colors hover:bg-[var(--tf-surface2)]"
            style={{ borderColor: "var(--tf-border)", color: "var(--tf-text-muted)" }}
          >
            Filter
          </button>
          <button
            type="button"
            className="px-2.5 py-1.5 cursor-pointer sm:px-3 rounded-lg text-xs sm:text-sm border transition-colors hover:bg-[var(--tf-surface2)] flex items-center gap-1"
            style={{ borderColor: "var(--tf-border)", color: "var(--tf-text-muted)" }}
          >
            Sort ⋮
          </button>
          <button
            type="button"
            onClick={onNewTask}
            className="px-3 py-1.5 sm:px-4 sm:py-2 cursor-pointer rounded-[19px] text-xs sm:text-sm font-medium text-white border-0 transition-colors whitespace-nowrap"
            style={{ backgroundColor: isLight ? "#1C1D22" : "#2563eb" }}
          >
            New template
          </button>
        </div>
      </div>
    </header>
  );
}
