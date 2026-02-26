"use client";

import {
  IconLogo,
  IconBoard,
  IconProfile,
  IconCalendar,
  IconChart,
  IconCloud,
  IconDocs,
  IconSettings,
} from "./icons/SidebarIcons";

type IconNavProps = {
  sidebarExpanded?: boolean;
  onSidebarToggle?: () => void;
  className?: string;
};

export function IconNav({ sidebarExpanded, onSidebarToggle, className = "" }: IconNavProps) {
  const btnClass =
    "w-10 h-10 flex items-center justify-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-colors";
  const activeBtnClass =
    "w-10 h-10 flex items-center justify-center rounded-lg bg-white text-[#1a1a2e]";

  return (
    <nav className={`w-14 flex-shrink-0 flex flex-col items-center py-4 bg-[#1a1a24] border-r border-white/5 ${className}`.trim()}>
      {onSidebarToggle && (
        <button
          type="button"
          onClick={onSidebarToggle}
          className={`${btnClass} mb-2`}
          title={sidebarExpanded ? "Collapse sidebar" : "Expand sidebar"}
          aria-label={sidebarExpanded ? "Collapse sidebar" : "Expand sidebar"}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        </button>
      )}
      <div className="w-10 h-10 flex items-center justify-center text-white mb-6">
        <IconLogo className="w-6 h-[26px]" />
      </div>
      <div className="flex flex-col gap-1">
        <button type="button" className={activeBtnClass} title="Board">
          <IconBoard className="w-5 h-5" />
        </button>
        <button type="button" className={btnClass} title="Profile">
          <IconProfile className="w-5 h-5" />
        </button>
        <button type="button" className={btnClass} title="Calendar">
          <IconCalendar className="w-5 h-5" />
        </button>
        <button type="button" className={btnClass} title="Analytics">
          <IconChart className="w-5 h-5" />
        </button>
        <button type="button" className={btnClass} title="Cloud">
          <IconCloud className="w-5 h-5" />
        </button>
        <button type="button" className={btnClass} title="Docs">
          <IconDocs className="w-5 h-5" />
        </button>
        <button type="button" className={btnClass} title="Settings">
          <IconSettings className="w-5 h-5" />
        </button>
      </div>
      <div className="mt-auto">
        <button type="button" className={btnClass} title="Log out">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
