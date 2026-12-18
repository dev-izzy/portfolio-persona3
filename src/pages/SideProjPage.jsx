import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import BgVideo from "../components/BgVideo";
import { STREAMS } from "../data/streams";
import profile from "../data/profile";
const posterProjects = "src/assets/images/posters/poster-projects.avif";

const TABS = [
  { id: "all", label: "Todos" },
  ...Array.from(new Set(profile.projects.map((p) => p.category)), (category) => ({
    id: category, label: category,
  })),
];

const QUEST_NAMEPLATES = ["fuuka", "makoto", "aigis", "yukari", "junpei", "mitsuru", "akihiko"];
const QUESTS = profile.projects.map((p, idx) => ({
  ...p,
  nameplate: `src/assets/images/nameplates/${QUEST_NAMEPLATES[idx % QUEST_NAMEPLATES.length]}.webp`,
}));

export default function SideProjPage() {
  const navigate = useNavigate();
  const [tabIdx, setTabIdx] = useState(0);
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const activeRow = useRef(null);

  const currentTab = TABS[tabIdx];
  const filtered =
    currentTab.id === "all"
      ? QUESTS
      : QUESTS.filter((q) => q.category === currentTab.id);

  const safeActive = Math.min(active, Math.max(0, filtered.length - 1));
  const selected = filtered[safeActive];

  useEffect(() => {
    activeRow.current?.scrollIntoView({ block: "nearest" });
  }, [selected, currentTab]);

  const switchTab = (nextIdx) => {
    setTabIdx((nextIdx + TABS.length) % TABS.length);
    setActive(0);
  };

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "Enter" && e.target.closest("a, button, [role='button']") &&
          !e.target.closest(".qst-row, .cp-row")) return;
      if (e.key.startsWith("Arrow")) e.preventDefault();
      if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
      if (e.key === "ArrowDown") setActive((i) => Math.max(0, Math.min(filtered.length - 1, i + 1)));
      if (e.key === "ArrowRight") switchTab(tabIdx + 1);
      if (e.key === "ArrowLeft") switchTab(tabIdx - 1);
      if (e.key === "Enter" && selected?.url) {
        e.preventDefault();
        if (!e.repeat) window.open(selected.url, "_blank", "noopener,noreferrer");
      }
      if (e.key === "Escape" || e.key === "Backspace") navigate("/", { replace: true });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [filtered.length, navigate, selected, tabIdx]);

  return (
    <div id="menu-screen" style={{ background: "#18121c" }}>
      <BgVideo src={STREAMS.projects} poster={posterProjects} />

      <div className="qst-overlay">
        <div className="qst-page-title" aria-hidden="true">Projetos</div>
        <div className={`qst-board${mounted ? " mounted" : ""}`}>
          <div className="qst-header">
            <div className="qst-watermark">Missões ({filtered.length})</div>

            <div className="qst-tabs" role="tablist" aria-label="Filtrar projetos">
              <span className="qst-tab-key" aria-hidden="true">
                <span className="qst-tab-arrow">◄</span> L
              </span>
              {TABS.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={tabIdx === idx}
                  className={`qst-tab-btn${tabIdx === idx ? " active" : ""}`}
                  onClick={() => switchTab(idx)}
                >
                  {tabIdx === idx && <span className="qst-tab-bg" aria-hidden="true" />}
                  <span className="qst-tab-label">{tab.label}</span>
                </button>
              ))}
              <span className="qst-tab-key" aria-hidden="true">
                R <span className="qst-tab-arrow">►</span>
              </span>
            </div>
          </div>

          <div className="qst-cols" aria-hidden="true">
            <span>Agente</span>
            <span>Projeto</span>
            <span>Ano</span>
            <span>Status</span>
          </div>

          <div className="qst-list" key={`qlist-${currentTab.id}`}>
            {filtered.map((quest, idx) => (
              <div
                key={quest.id}
                className={`qst-row-outer${safeActive === idx ? " active" : ""}`}
              >
                <div className="qst-row-slash" aria-hidden="true" />
                <button
                  type="button"
                  className="qst-row"
                  ref={safeActive === idx ? activeRow : null}
                  aria-pressed={safeActive === idx}
                  onMouseMove={() => setActive(idx)}
                  onFocus={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                >
                  <img className="qst-row-np" src={quest.nameplate} decoding="async" alt="" />
                  <span className="qst-row-fill" aria-hidden="true" />
                  <div className="qst-row-content">
                    <span className="qst-row-code">{quest.code}</span>
                    <span className="qst-row-title">{quest.title}</span>
                    <span className="qst-row-year">{quest.year}</span>
                    <span className="qst-row-status">{quest.status}</span>
                  </div>
                </button>
              </div>
            ))}
          </div>

          {selected ? <div className="qst-task-box" key={selected.id}>
            <div className="qst-task-top">
              <span className="qst-task-label">#{selected.code} · {selected.title}</span>
            </div>
            <div className="qst-task-desc">{selected.summary}</div>
            <div className="qst-task-bottom">
              <div className="qst-tags">
                {selected.tags.map((tag) => (
                  <span className="qst-tag" key={tag}>{tag}</span>
                ))}
              </div>
              {selected.url && <button
                type="button"
                className="qst-open-btn"
                onClick={() => window.open(selected.url, "_blank", "noopener,noreferrer")}
              >
                <span className="qst-open-btn-wipe" aria-hidden="true" />
                <span className="qst-open-btn-label">{selected.cta || "Ver projeto"} →</span>
              </button>}
            </div>
          </div> : <div className="qst-task-box">Projetos em breve.</div>}
        </div>
      </div>

      <div className={`qst-footer${mounted ? " mounted" : ""}`}>
        <div className="qst-footer-row"><span className="qst-footer-key">↑↓</span><span>Selecionar</span></div>
        <div className="qst-footer-row"><span className="qst-footer-key">←→</span><span>Filtrar</span></div>
        {selected?.url && <div className="qst-footer-row"><span className="qst-footer-key">↵</span><span>Abrir</span></div>}
        <button className="qst-footer-row voltar" onClick={() => navigate("/", { replace: true })}><span className="qst-footer-key">ESC</span><span>Voltar</span></button>
      </div>

      <div className="qst-mobile-controls" aria-label="Controles de projetos">
        <button className="qst-mobile-btn" type="button" onClick={() => navigate("/", { replace: true })}>
          Voltar
        </button>
        {selected?.url && (
          <button
            className="qst-mobile-btn"
            type="button"
            onClick={() => window.open(selected.url, "_blank", "noopener,noreferrer")}
          >
            Abrir
          </button>
        )}
      </div>
    </div>
  );
}
