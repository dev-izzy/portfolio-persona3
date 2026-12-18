import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import BgVideo from "../components/BgVideo";
import { STREAMS } from "../data/streams";
import profile from "../data/profile";
const posterGithub = "src/assets/images/posters/poster-github.avif";
const makotoAvatar = "src/assets/images/avatars/makoto.webp";
const aigisAvatar = "src/assets/images/avatars/aigis.webp";
const mitsuruAvatar = "src/assets/images/avatars/mitsuru.webp";
const junpeiAvatar = "src/assets/images/avatars/junpei.webp";
const yukariAvatar = "src/assets/images/avatars/yukari.webp";
const fuukaAvatar = "src/assets/images/avatars/fuuka.webp";
const akihikoAvatar = "src/assets/images/avatars/akihiko.webp";
const makotoNp = "src/assets/images/nameplates/makoto.webp";
const aigisNp = "src/assets/images/nameplates/aigis.webp";
const mitsuruNp = "src/assets/images/nameplates/mitsuru.webp";
const junpeiNp = "src/assets/images/nameplates/junpei.webp";
const yukariNp = "src/assets/images/nameplates/yukari.webp";
const fuukaNp = "src/assets/images/nameplates/fuuka.webp";
const akihikoNp = "src/assets/images/nameplates/akihiko.webp";
import { fetchGitHubStats } from "../services/githubService";

const REPO_AVATARS = [aigisAvatar, mitsuruAvatar, junpeiAvatar, yukariAvatar, fuukaAvatar, akihikoAvatar];
const REPO_NAMEPLATES = [aigisNp, mitsuruNp, junpeiNp, yukariNp, fuukaNp, akihikoNp];
const TAG_COLORS = ["#ff5c8a", "#3ce2ff", "#ffbe55", "#4de1c1", "#8c9eff", "#ff85a8"];

const COMPENDIUM = [
  {
    id: "profile",
    avatar: makotoAvatar,
    nameplate: makotoNp,
    lv: "—",
    lang: "Perfil",
    title: profile.github.displayName,
    subtitle: profile.socials.githubHandle || "GitHub",
    summary: profile.github.bio,
    skills: profile.github.skills,
    url: profile.socials.githubUrl,
    cta: "Ver perfil →",
  },
  ...profile.github.repos.map((repo, idx) => ({
    id: repo.id,
    avatar: REPO_AVATARS[idx % REPO_AVATARS.length],
    nameplate: REPO_NAMEPLATES[idx % REPO_NAMEPLATES.length],
    lv: String(repo.year).slice(-2),
    lang: repo.tags?.[0]?.tag || "CODE",
    title: repo.title,
    subtitle: repo.repoPath,
    summary: repo.summary,
    skills: (repo.tags || []).map((t, tIdx) => ({
      tag: t.tag,
      name: t.name,
      color: TAG_COLORS[(idx + tIdx) % TAG_COLORS.length],
    })),
    url: repo.url,
    cta: repo.cta || "Ver repositório →",
  })),
];

export default function GitHubPage() {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [stats, setStats] = useState({ repos: "—", stars: "—", followers: "—" });
  const rowRefs = useRef([]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    let alive = true;
    fetchGitHubStats().then((data) => {
      if (alive && data) {
        setStats({
          repos: data.repos ?? "—",
          stars: data.stars ?? "—",
          followers: data.followers ?? "—",
        });
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    rowRefs.current[active]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [active]);

  const current = COMPENDIUM[active];

  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "Enter" && e.target.closest("a, button, [role='button']") &&
          !e.target.closest(".qst-row, .cp-row")) return;
      if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
      if (e.key === "ArrowDown") setActive((i) => Math.min(COMPENDIUM.length - 1, i + 1));
      if (e.key === "Enter" && current.url) {
        e.preventDefault();
        if (!e.repeat) window.open(current.url, "_blank", "noopener,noreferrer");
      }
      if (e.key === "ArrowLeft" || e.key === "Escape" || e.key === "Backspace") navigate("/", { replace: true });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current.url, navigate]);

  return (
    <div id="menu-screen" style={{ background: "#220613" }}>
      <BgVideo src={STREAMS.github} poster={posterGithub} />

      <div className="cp-stage">
        <div className="cp-watermark" aria-hidden="true">GITHUB</div>

        {/* Left Kinetic P3R Nameplate Compendium Bars */}
        <div className="cp-list-col">
          <div className="cp-list-meta">
            <span>Repositórios</span>
            <span>{COMPENDIUM.length} itens</span>
          </div>

          <div className="cp-list-scroll">
            {COMPENDIUM.map((entry, idx) => (
              <div
                key={entry.id}
                ref={(el) => { rowRefs.current[idx] = el; }}
                className={`cp-row-outer${active === idx ? " active" : ""}${mounted ? " mounted" : ""}`}
              >
                <div className="cp-row-slash" aria-hidden="true" />
                <button
                  type="button"
                  className="cp-row"
                  onMouseEnter={() => setActive(idx)}
                  onFocus={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                >
                  <img className="cp-row-np" src={entry.nameplate} decoding="async" alt="" />
                  <span className="cp-row-fill" aria-hidden="true" />
                  <div className="cp-row-content">
                    <span className="cp-row-lv">{entry.id === "profile" ? "" : "’" + entry.lv}</span>
                    <span className="cp-row-title">{entry.title}</span>
                  </div>
                </button>
              </div>
            ))}
          </div>

          <div className="cp-live-strip" aria-label="Live GitHub stats">
            <div className="cp-live-stat">
              <span className="cp-live-label">REPOS</span>
              <span className="cp-live-val">{stats.repos}</span>
            </div>
            <div className="cp-live-stat">
              <span className="cp-live-label">Estrelas</span>
              <span className="cp-live-val">{stats.stars}</span>
            </div>
            <div className="cp-live-stat">
              <span className="cp-live-label">Seguidores</span>
              <span className="cp-live-val">{stats.followers}</span>
            </div>
          </div>
        </div>

        {/* Reactive Center-Left Showcase Card (Leaves Kotone Open on Right!) */}
        <div className={`cp-right${mounted ? " mounted" : ""}`}>
          <div className="cp-card-inner" key={current.id}>
            <div className="cp-top-ribbon">
              <div className="cp-lv-box">
                <span className="cp-lv-word">Ano</span>
                <span className="cp-lv-num">{current.lv}</span>
              </div>
              <div>
                <div className="cp-name">{current.title}</div>
                <div className="cp-sub">{current.subtitle}</div>
              </div>
              <div className="cp-head-avatar-box">
                <img className="cp-head-avatar" src={current.avatar} decoding="async" alt="" />
                <span className="cp-head-lang">{current.lang}</span>
              </div>
            </div>

            <div className="cp-white-slab">
              <div className="cp-summary">{current.summary}</div>

              <div className="cp-skills-row">
                {current.skills.map((sk) => (
                  <div className="cp-skill-chip" key={sk.name}>
                    <span className="cp-skill-tag" style={{ background: sk.color }}>{sk.tag}</span>
                    <span className="cp-skill-name">{sk.name}</span>
                  </div>
                ))}
              </div>

            </div>

            {current.url && <div className="cp-action-bar">
              <button
                type="button"
                className="cp-open-btn"
                onClick={() => window.open(current.url, "_blank", "noopener,noreferrer")}
              >
                <span className="cp-open-btn-wipe" aria-hidden="true" />
                <span className="cp-open-btn-label">{current.cta}</span>
              </button>
            </div>}
          </div>
        </div>
      </div>

      <div className="cp-footer">
        <div className="cp-footer-row"><span className="cp-footer-key">↑↓</span><span>Selecionar</span></div>
        <div className="cp-footer-row"><span className="cp-footer-key">↵</span><span>Abrir</span></div>
        <button className="cp-footer-row voltar" onClick={() => navigate("/", { replace: true })}><span className="cp-footer-key">ESC</span><span>Voltar</span></button>
      </div>

      <div className="cp-mobile-controls" aria-label="GitHub mobile controls">
        <button className="cp-mobile-btn" type="button" onClick={() => navigate("/", { replace: true })}>
          Voltar
        </button>
        <button disabled={!current.url} className="cp-mobile-btn" type="button" onClick={() => window.open(current.url, "_blank", "noopener,noreferrer")}>
          Abrir
        </button>
      </div>
    </div>
  );
}
