"use client";

import { useState, useEffect } from "react";
import type { StatusKey } from "@/lib/todo-types";
import { IconNav } from "./IconNav";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { Board } from "./Board";
import { Panel3D } from "./Panel3D";
import { AddTaskModal } from "./AddTaskModal";

export function TodoApp() {
  const [modalOpen, setModalOpen] = useState(false);
  const [tab, setTab] = useState<"board" | "list">("board");
  const [modalDefaultStatus, setModalDefaultStatus] = useState<StatusKey>("todo");
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openModal = (defaultStatus?: StatusKey) => {
    setModalDefaultStatus(defaultStatus ?? "todo");
    setModalOpen(true);
  };

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  return (
    <div className="tf-app-root flex h-screen overflow-hidden bg-[var(--tf-bg)]">
      <IconNav
        sidebarExpanded={sidebarExpanded}
        onSidebarToggle={() => setSidebarExpanded((v) => !v)}
        className="hidden lg:flex"
      />
      <Sidebar
        expanded={sidebarExpanded}
        onToggle={() => setSidebarExpanded((v) => !v)}
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />
      <div className="flex flex-col flex-1 overflow-hidden min-w-0 bg-[var(--tf-surface2)] min-h-0">
        <Header
          onNewTask={() => openModal()}
          tab={tab}
          onTabChange={setTab}
          onMobileMenuToggle={() => setMobileMenuOpen((v) => !v)}
        />
        <main className="flex-1 flex overflow-hidden min-w-0 min-h-0">
          <Board onAddTask={(status) => openModal(status)} />
          <div className="hidden lg:block flex-shrink-0">
            <Panel3D />
          </div>
        </main>
      </div>
      <AddTaskModal
        open={modalOpen}
        defaultStatus={modalDefaultStatus}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
