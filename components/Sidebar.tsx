"use client";

import { useState } from "react";
import { useTodo } from "@/context/TodoContext";

function ToggleSunIcon({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M10 1.66669C10.4602 1.66669 10.8333 2.03978 10.8333 2.50002V3.33335C10.8333 3.79359 10.4602 4.16669 10 4.16669C9.53977 4.16669 9.16667 3.79359 9.16667 3.33335V2.50002C9.16667 2.03978 9.53977 1.66669 10 1.66669ZM15.8926 4.10746C16.218 4.43289 16.218 4.96053 15.8926 5.28597L15.3033 5.87522C14.9779 6.20066 14.4503 6.20066 14.1248 5.87522C13.7994 5.54979 13.7994 5.02215 14.1248 4.69671L14.7141 4.10746C15.0395 3.78202 15.5672 3.78202 15.8926 4.10746ZM4.10744 4.10746C4.43288 3.78202 4.96052 3.78202 5.28595 4.10746L5.87521 4.69671C6.20065 5.02215 6.20065 5.54979 5.87521 5.87523C5.54977 6.20066 5.02214 6.20066 4.6967 5.87523L4.10744 5.28597C3.78201 4.96053 3.78201 4.4329 4.10744 4.10746ZM10 6.66669C8.15905 6.66669 6.66667 8.15907 6.66667 10C6.66667 11.841 8.15905 13.3334 10 13.3334C11.841 13.3334 13.3333 11.841 13.3333 10C13.3333 8.15907 11.841 6.66669 10 6.66669ZM5 10C5 7.2386 7.23858 5.00002 10 5.00002C12.7614 5.00002 15 7.2386 15 10C15 12.7614 12.7614 15 10 15C7.23858 15 5 12.7614 5 10ZM1.66667 10C1.66667 9.53978 2.03977 9.16669 2.5 9.16669H3.33334C3.79358 9.16669 4.16667 9.53978 4.16667 10C4.16667 10.4603 3.79358 10.8334 3.33334 10.8334H2.5C2.03977 10.8334 1.66667 10.4603 1.66667 10ZM15.8333 10C15.8333 9.53978 16.2064 9.16669 16.6667 9.16669H17.5C17.9602 9.16669 18.3333 9.53978 18.3333 10C18.3333 10.4603 17.9602 10.8334 17.5 10.8334H16.6667C16.2064 10.8334 15.8333 10.4603 15.8333 10ZM4.6967 14.1248C5.02214 13.7994 5.54977 13.7994 5.87521 14.1248C6.20065 14.4502 6.20065 14.9779 5.87521 15.3033L5.28595 15.8926C4.96052 16.218 4.43288 16.218 4.10744 15.8926C3.78201 15.5671 3.78201 15.0395 4.10744 14.7141L4.6967 14.1248ZM14.1248 15.3033C13.7994 14.9779 13.7994 14.4502 14.1248 14.1248C14.4503 13.7994 14.9779 13.7994 15.3033 14.1248L15.8926 14.7141C16.218 15.0395 16.218 15.5671 15.8926 15.8926C15.5672 16.218 15.0395 16.218 14.7141 15.8926L14.1248 15.3033ZM10 15.8334C10.4602 15.8334 10.8333 16.2064 10.8333 16.6667V17.5C10.8333 17.9603 10.4602 18.3334 10 18.3334C9.53977 18.3334 9.16667 17.9603 9.16667 17.5V16.6667C9.16667 16.2064 9.53977 15.8334 10 15.8334Z" fill="currentColor" />
    </svg>
  );
}

function ToggleMoonIcon({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M7.80064 2.7441C8.05491 2.99837 8.11741 3.38706 7.95565 3.70821C7.5339 4.54559 7.29601 5.49197 7.29601 6.49632C7.29601 9.92474 10.0753 12.704 13.5037 12.704C14.508 12.704 15.4544 12.4661 16.2918 12.0444C16.613 11.8826 17.0017 11.9451 17.2559 12.1994C17.5102 12.4536 17.5727 12.8423 17.4109 13.1635C16.1163 15.7339 13.4524 17.5 10.3744 17.5C6.02547 17.5 2.5 13.9746 2.5 9.62567C2.5 6.54767 4.26617 3.88368 6.83653 2.58909C7.15769 2.42734 7.54638 2.48983 7.80064 2.7441ZM5.68475 5.55802C4.73864 6.64786 4.16667 8.07027 4.16667 9.62567C4.16667 13.0541 6.94594 15.8334 10.3744 15.8334C11.9298 15.8334 13.3522 15.2614 14.442 14.3153C14.1342 14.3519 13.8211 14.3707 13.5037 14.3707C9.15481 14.3707 5.62934 10.8452 5.62934 6.49632C5.62934 6.17895 5.64816 5.86581 5.68475 5.55802Z" fill="currentColor" />
    </svg>
  );
}

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M1 1L5 5L1 9" stroke="currentColor" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M1 2L5 5L1 8" stroke="currentColor" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M9 5L1 5" stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
      <path d="M5 9L5 1" stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

type SidebarProps = {
  expanded: boolean;
  onToggle: () => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
};

export function Sidebar({ expanded, onToggle, mobileOpen = false, onMobileClose }: SidebarProps) {
  const {
    allTasks,
    statusFilter,
    projectFilter,
    theme,
    setStatusFilter,
    setProjectFilter,
    setTheme,
  } = useTodo();

  const [projectsOpen, setProjectsOpen] = useState(true);
  const [tasksOpen, setTasksOpen] = useState(true);

  const todos = allTasks.filter((x) => x.status === "todo").length;
  const inProg = allTasks.filter((x) => x.status === "inprogress").length;
  const done = allTasks.filter((x) => x.status === "done").length;
  const totalTasks = allTasks.length;
  const totalProjects = [...new Set(allTasks.map((x) => x.project))].length;
  const SIDEBAR_PROJECTS = ["Design system", "User flow", "Ux research"] as const;

  const collapseBtnClass =
    "w-9 h-9 flex items-center justify-center rounded-lg border border-[var(--tf-border)] transition-colors text-sm";
  const collapseBtnStyle = { background: "var(--tf-surface2)", color: "var(--tf-text)" };
  const isLight = theme === "light";
  const activeBg = isLight ? "#1C1D220A" : "#3C3E42";
  const activeText = isLight ? "var(--tf-text)" : "#FFFFFF";
  const inactiveText = "var(--tf-text-muted)";

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onMobileClose}
          onKeyDown={(e) => e.key === "Escape" && onMobileClose?.()}
          role="button"
          tabIndex={0}
          aria-label="Close menu"
        />
      )}
      <aside
        className={`flex flex-col border-r border-[var(--tf-border)] py-4 overflow-y-auto tf-scroll-thin transition-[width,transform] duration-200
          fixed left-0 top-0 bottom-0 z-50 w-[318px] px-3
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:relative lg:translate-x-0 lg:flex-shrink-0
          ${expanded ? "lg:w-[318px] lg:px-[28px]" : "lg:w-14 lg:px-0 lg:items-center"}
        `}
        style={{ background: "var(--tf-sidebar-bg)" }}
      >
      {(expanded || mobileOpen) && (
        <>
          {/* Top: Projects title + plus button */}
          <div className="flex items-center justify-between gap-2 mb-[38px]">
            <h2 className="font-bold text-[30px] flex-1 min-w-0" style={{ color: "var(--tf-text)" }}>
              Projects
            </h2>
            <button
              type="button"
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors hover:bg-[var(--tf-surface2)]"
              style={{ color: "var(--tf-text-muted)" }}
              aria-label="Add project"
              title="Add project"
            >
              <PlusIcon className="w-2.5 h-2.5" />
            </button>
          </div>

          {/* Team (top-level) */}
          <div className="tf-sidebar-leaf py-2 px-3 rounded-lg flex items-center justify-between hover:bg-[var(--tf-surface2)] transition-colors mb-1" style={{ color: "var(--tf-text)" }}>
            <span className="text-sm font-medium">Team</span>
            <span className="flex items-center justify-center rounded flex-shrink-0" style={{ color: "var(--tf-text-muted)" }} aria-hidden>
              <ChevronRight />
            </span>
          </div>

          {/* Projects section – dropdown */}
          <div className="mb-3">
            <button
              type="button"
              onClick={() => setProjectsOpen(!projectsOpen)}
              className={`w-full flex items-center justify-between py-2 px-2 transition-colors text-left group ${
                projectsOpen ? "rounded-t-lg " : "rounded-lg hover:bg-[var(--tf-surface2)]"
              }`}
              style={{ color: "var(--tf-text)" }}
              aria-expanded={projectsOpen}
              aria-haspopup="true"
            >
              <span className="font-semibold text-sm">Projects</span>
              <span className="flex items-center justify-center rounded flex-shrink-0" style={{ color: "var(--tf-text-muted)" }} aria-hidden>
                {projectsOpen ? <ChevronDown /> : <ChevronRight />}
              </span>
            </button>
            {projectsOpen && (
              <div
                className="ml-1 pl-3 border-l rounded-b-lg py-1.5 pr-2 space-y-0.5 -mt-px"
                style={{ borderColor: "var(--tf-border)" }}
              >
                <button
                  type="button"
                  onClick={() => { setProjectFilter("all"); onMobileClose?.(); }}
                  className="tf-sidebar-leaf w-full py-2 px-3 rounded-lg text-left text-sm transition-colors flex items-center justify-between hover:bg-[var(--tf-surface2)]"
                  style={{
                    color: projectFilter === "all" ? activeText : inactiveText,
                    background: projectFilter === "all" ? activeBg : "transparent",
                  }}
                >
                  <span className="truncate">All projects ({totalProjects})</span>
                </button>
                {SIDEBAR_PROJECTS.map((p) => {
                  const active = projectFilter === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => { setProjectFilter(p); onMobileClose?.(); }}
                      className="tf-sidebar-leaf w-full flex items-center justify-between py-2 px-3 rounded-lg text-left text-sm transition-colors hover:bg-[var(--tf-surface2)]"
                      style={{
                        color: active ? activeText : inactiveText,
                        background: active ? activeBg : "transparent",
                      }}
                    >
                      <span className="truncate flex-1">{p}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Tasks section – dropdown */}
          <div className="mb-3">
            <button
              type="button"
              onClick={() => setTasksOpen(!tasksOpen)}
              className={`w-full flex items-center justify-between py-2 px-2 transition-colors text-left group ${
                tasksOpen ? "rounded-t-lg" : "rounded-lg hover:bg-[var(--tf-surface2)]"
              }`}
              style={{ color: "var(--tf-text)" }}
              aria-expanded={tasksOpen}
              aria-haspopup="true"
            >
              <span className="font-semibold text-sm">Tasks</span>
              <span className="flex items-center justify-center rounded flex-shrink-0" style={{ color: "var(--tf-text-muted)" }} aria-hidden>
                {tasksOpen ? <ChevronDown /> : <ChevronRight />}
              </span>
            </button>
            {tasksOpen && (
              <div
                className="ml-1 pl-3 border-l rounded-b-lg py-1.5 pr-2 space-y-0.5 -mt-px"
                style={{ borderColor: "var(--tf-border)" }}
              >
                <button
                  type="button"
                  onClick={() => setStatusFilter("all")}
                  className="tf-sidebar-leaf w-full flex items-center justify-between py-2 px-3 rounded-lg text-left text-sm transition-colors hover:bg-[var(--tf-surface2)]"
                  style={{
                    color: statusFilter === "all" ? activeText : inactiveText,
                    background: statusFilter === "all" ? activeBg : "transparent",
                  }}
                >
                  <span>All tasks ({totalTasks})</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setStatusFilter("todo"); onMobileClose?.(); }}
                  className="tf-sidebar-leaf w-full flex items-center justify-between py-2 px-3 rounded-lg text-left text-sm transition-colors hover:bg-[var(--tf-surface2)]"
                  style={{
                    color: statusFilter === "todo" ? activeText : inactiveText,
                    background: statusFilter === "todo" ? activeBg : "transparent",
                  }}
                >
                  <span>To do ({todos})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter("inprogress")}
                  className="tf-sidebar-leaf w-full flex items-center justify-between py-2 px-3 rounded-lg text-left text-sm transition-colors hover:bg-[var(--tf-surface2)]"
                  style={{
                    color: statusFilter === "inprogress" ? activeText : inactiveText,
                    background: statusFilter === "inprogress" ? activeBg : "transparent",
                  }}
                >
                  <span>In progress ({inProg})</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setStatusFilter("done"); onMobileClose?.(); }}
                  className="tf-sidebar-leaf w-full flex items-center justify-between py-2 px-3 rounded-lg text-left text-sm transition-colors hover:bg-[var(--tf-surface2)]"
                  style={{
                    color: statusFilter === "done" ? activeText : inactiveText,
                    background: statusFilter === "done" ? activeBg : "transparent",
                  }}
                >
                  <span>Done ({done})</span>
                </button>
              </div>
            )}
          </div>

          {/* Reminders, Messengers (top-level) */}
          <div className="py-2 px-3 text-sm rounded-lg hover:bg-[var(--tf-surface2)] transition-colors flex items-center justify-between" style={{ color: "var(--tf-text-muted)" }}>
            <span>Reminders</span>
            <span className="flex items-center justify-center rounded flex-shrink-0" style={{ color: "var(--tf-text-muted)" }} aria-hidden>
              <ChevronRight />
            </span>
          </div>
          <div className="py-2 px-3 text-sm rounded-lg hover:bg-[var(--tf-surface2)] transition-colors flex items-center justify-between" style={{ color: "var(--tf-text-muted)" }}>
            <span>Messengers</span>
            <span className="flex items-center justify-center rounded flex-shrink-0" style={{ color: "var(--tf-text-muted)" }} aria-hidden>
              <ChevronRight />
            </span>
          </div>
        </>
      )}

      {/* Theme toggle + collapse/expand at bottom */}
      <div className={`mt-auto pt-4 border-t border-[var(--tf-border)] ${expanded ? "" : "flex flex-col items-center gap-2"}`}>
        {expanded ? (
          <div
            className="flex items-center rounded-full p-1 w-full"
            style={{ background: theme === "light" ? "#F5F5F5" : "#2A2C31" }}
          >
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`flex-1 py-2 rounded-full border-0 text-xs flex items-center justify-center gap-1.5 transition-all ${
                theme === "light" ? "font-semibold shadow-sm" : "font-medium"
              }`}
              style={{
                color: theme === "light" ? "#000000" : "#8C8C8C",
                background: theme === "light" ? "#FFFFFF" : "transparent",
                boxShadow: theme === "light" ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
              }}
            >
              <ToggleSunIcon className="w-4 h-4 flex-shrink-0" />
              Light
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`flex-1 py-2 rounded-full border-0 text-xs flex items-center justify-center gap-1.5 transition-all ${
                theme === "dark" ? "font-semibold shadow-sm" : "font-medium"
              }`}
              style={{
                color: theme === "dark" ? "#FFFFFF" : theme === "light" ? "#A0A0A0" : "#8C8C8C",
                background: theme === "dark" ? "#3C3E42" : "transparent",
                boxShadow: theme === "dark" ? "0 1px 3px rgba(0,0,0,0.2)" : "none",
              }}
            >
              <ToggleMoonIcon className="w-4 h-4 flex-shrink-0" />
              Dark
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-1.5 w-full items-center">
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`w-9 h-9 flex items-center justify-center rounded-lg border-0 transition-all ${theme === "light" ? "shadow-sm bg-white/20" : ""}`}
              style={{ color: theme === "light" ? "var(--tf-tog-act-txt)" : "var(--tf-tog-txt)" }}
              title="Light"
            >
              <ToggleSunIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`w-9 h-9 flex items-center justify-center rounded-lg border-0 transition-all ${theme === "dark" ? "shadow-sm bg-white/20" : ""}`}
              style={{ color: theme === "dark" ? "var(--tf-tog-act-txt)" : "var(--tf-tog-txt)" }}
              title="Dark"
            >
              <ToggleMoonIcon className="w-4 h-4" />
            </button>
          </div>
        )}
      
      </div>
    </aside>
    </>
  );
}
