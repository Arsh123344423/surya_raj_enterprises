"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import StoryHeader, { type StoryPageIndex } from "@/components/StoryHeader";
import StoryRail from "@/components/StoryRail";
import HeroPage from "@/components/HeroPage";
import EquipmentPage from "@/components/EquipmentPage";
import FooterPage from "@/components/FooterPage";
import AuditModal from "@/components/AuditModal";

const PAGE_HASHES: Record<StoryPageIndex, string> = {
  0: "#hero",
  1: "#equipment",
  2: "#footer",
};

const PAGE_IDS: Record<StoryPageIndex, string> = {
  0: "hero",
  1: "equipment",
  2: "footer",
};

const TRANSITION_LOCK_MS = 540;

function isDesktopStage(): boolean {
  if (typeof window === "undefined") return true;
  return window.innerWidth >= 1024 && window.innerHeight >= 680;
}

export default function Home() {
  const [currentPage, setCurrentPage] = useState<StoryPageIndex>(0);
  const [preloaded, setPreloaded] = useState(false);
  const [selectedEquipmentId, setSelectedEquipmentId] = useState<string | null>(
    null
  );
  const [auditOpen, setAuditOpen] = useState(false);
  const [auditSubject, setAuditSubject] = useState("");

  const stageRef = useRef<HTMLElement | null>(null);
  const lockUntilRef = useRef<number>(0);
  const lastInnerScrollAtRef = useRef<number>(0);

  const navigateTo = useCallback((target: StoryPageIndex) => {
    if (!isDesktopStage()) {
      setCurrentPage(target);
      const el = document.getElementById(PAGE_IDS[target]);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", PAGE_HASHES[target]);
      }
      return;
    }

    const now = performance.now();
    if (now < lockUntilRef.current) return;
    setCurrentPage((prev) => {
      if (prev === target) return prev;
      lockUntilRef.current = now + TRANSITION_LOCK_MS;
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", PAGE_HASHES[target]);
      }
      return target;
    });
  }, []);

  const stepPage = useCallback((delta: 1 | -1) => {
    const now = performance.now();
    if (now < lockUntilRef.current) return;
    setCurrentPage((prev) => {
      const next = Math.max(0, Math.min(2, prev + delta)) as StoryPageIndex;
      if (next === prev) return prev;
      lockUntilRef.current = now + TRANSITION_LOCK_MS;
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", PAGE_HASHES[next]);
      }
      return next;
    });
  }, []);

  // Initial load reveal + hash deep-link
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setPreloaded(true);
      });
    });

    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      const target: StoryPageIndex | null =
        hash === "#equipment"
          ? 1
          : hash === "#footer" || hash === "#contact"
            ? 2
            : null;
      if (target !== null) {
        setCurrentPage(target);
        if (!isDesktopStage()) {
          setTimeout(() => {
            document
              .getElementById(PAGE_IDS[target])
              ?.scrollIntoView({ behavior: "auto", block: "start" });
          }, 60);
        }
      }
    }

    return () => cancelAnimationFrame(raf);
  }, []);

  // Lock body scroll on mobile when a modal is open
  useEffect(() => {
    const modalActive = Boolean(selectedEquipmentId) || auditOpen;
    if (typeof document === "undefined") return;
    if (modalActive && !isDesktopStage()) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [selectedEquipmentId, auditOpen]);

  // Mobile/Tablet: track active section cleanly on natural scroll
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const updateActiveOnScroll = () => {
      if (isDesktopStage()) return;
      const sections: { id: string; index: StoryPageIndex }[] = [
        { id: "hero", index: 0 },
        { id: "equipment", index: 1 },
        { id: "footer", index: 2 },
      ];
      const probeY = window.innerHeight * 0.4;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          setCurrentPage(s.index);
          break;
        }
      }
    };

    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveOnScroll);
  }, []);

  // Desktop: Reset panel scroll position when switching pages
  useEffect(() => {
    if (!isDesktopStage()) return;
    const panels = stageRef.current?.querySelectorAll(".page-panel");
    panels?.forEach((panel, idx) => {
      if (idx === currentPage) {
        (panel as HTMLElement).scrollTop = 0;
      }
    });
  }, [currentPage]);

  // Desktop-only wheel & keyboard stage transitions (mobile uses native scroll!)
  useEffect(() => {
    const modalActive = Boolean(selectedEquipmentId) || auditOpen;

    const getScrollStatus = (
      delta: 1 | -1
    ): "inner" | "edge-cooldown" | "switch" => {
      const activePanel = stageRef.current?.querySelector(
        ".page-panel.is-active"
      ) as HTMLElement | null;
      if (!activePanel) return "switch";
      const overflowY = window.getComputedStyle(activePanel).overflowY;
      if (overflowY !== "auto" && overflowY !== "scroll") return "switch";

      const maxScroll = activePanel.scrollHeight - activePanel.clientHeight;
      if (maxScroll <= 6) return "switch";

      const now = performance.now();
      const canMoveDown = delta === 1 && activePanel.scrollTop < maxScroll - 4;
      const canMoveUp = delta === -1 && activePanel.scrollTop > 4;

      if (canMoveDown || canMoveUp) {
        lastInnerScrollAtRef.current = now;
        return "inner";
      }

      if (now - lastInnerScrollAtRef.current < 320) {
        return "edge-cooldown";
      }

      return "switch";
    };

    const onWheel = (e: WheelEvent) => {
      if (modalActive || !isDesktopStage()) return;
      if (Math.abs(e.deltaY) <= 4 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        return;
      }
      const dir: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      const status = getScrollStatus(dir);
      if (status === "inner") return;
      e.preventDefault();
      if (status === "edge-cooldown") return;
      stepPage(dir);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (auditOpen) setAuditOpen(false);
        if (selectedEquipmentId) setSelectedEquipmentId(null);
        return;
      }
      if (modalActive || !isDesktopStage()) return;

      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        stepPage(1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        stepPage(-1);
      } else if (e.key === "Home") {
        e.preventDefault();
        navigateTo(0);
      } else if (e.key === "End") {
        e.preventDefault();
        navigateTo(2);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [auditOpen, selectedEquipmentId, stepPage, navigateTo]);

  const handleOpenAudit = useCallback((subject = "") => {
    setAuditSubject(subject);
    setAuditOpen(true);
  }, []);

  const handleInspectEquipmentFromFooter = useCallback(
    (equipmentId: string) => {
      setSelectedEquipmentId(equipmentId);
      navigateTo(1);
    },
    [navigateTo]
  );

  const plateState = (plateIdx: StoryPageIndex) => {
    if (currentPage === plateIdx) return "is-active";
    return currentPage > plateIdx ? "is-past" : "is-future";
  };

  return (
    <main
      ref={stageRef}
      className={`story-stage ${preloaded ? "" : "is-pre"}`}
      aria-label="Suryaraj Fire Safety Enterprises 3-Page Story"
    >
      {/* Background Photographic Camera Plates */}
      <div className="plate-layer" aria-hidden="true">
        <div className={`story-plate story-plate-hero ${plateState(0)}`}>
          <Image
            src="/images/background.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectPosition: "72% center" }}
          />
        </div>

        <div className={`story-plate ${plateState(1)}`}>
          <Image
            src="/images/4.jpg"
            alt=""
            fill
            sizes="100vw"
            style={{ objectPosition: "center center" }}
          />
        </div>

        <div className={`story-plate ${plateState(2)}`}>
          <Image
            src="/images/2.jpg"
            alt=""
            fill
            sizes="100vw"
            style={{ objectPosition: "center 35%" }}
          />
        </div>
      </div>

      {/* Tinted Slate Scrim */}
      <div className="stage-scrim" data-page={currentPage} aria-hidden="true" />

      {/* Persistent Chrome */}
      <StoryHeader
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenAudit={() => handleOpenAudit()}
        preloaded={preloaded}
      />

      <StoryRail
        currentPage={currentPage}
        onNavigate={navigateTo}
        preloaded={preloaded}
      />

      {/* 3 Story Pages */}
      <HeroPage
        active={currentPage === 0}
        preloaded={preloaded}
        onExploreEquipment={() => navigateTo(1)}
        onOpenAudit={() => handleOpenAudit()}
      />

      <EquipmentPage
        active={currentPage === 1}
        directionState={
          currentPage === 1 ? "active" : currentPage > 1 ? "above" : "below"
        }
        selectedEquipmentId={selectedEquipmentId}
        onSelectEquipment={setSelectedEquipmentId}
        onGoFooter={() => navigateTo(2)}
        onRequestQuoteFor={(name) => handleOpenAudit(name)}
      />

      <FooterPage
        active={currentPage === 2}
        onNavigate={navigateTo}
        onInspectEquipment={handleInspectEquipmentFromFooter}
        onOpenAudit={() => handleOpenAudit()}
      />

      {/* Interactive Audit & BOM Request Modal */}
      <AuditModal
        key={auditSubject || "default"}
        open={auditOpen}
        initialSubject={auditSubject}
        onClose={() => setAuditOpen(false)}
      />
    </main>
  );
}
