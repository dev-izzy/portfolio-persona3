import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BgVideo from "./BgVideo";
const char1 = "src/assets/images/nameplates/makoto.webp";
const char2 = "src/assets/images/nameplates/junpei.webp";
const char3 = "src/assets/images/nameplates/yukari.webp";
import { STREAMS } from "../data/streams";
import profile from "../data/profile";
const posterEquip = "src/assets/images/posters/poster-equip.avif";
const newsign = "src/assets/images/ui/badge-new.webp";
const icon1 = "src/assets/images/icons/icon-github.webp";
const icon2 = "src/assets/images/icons/icon-linkedin.webp";
const icon3 = "src/assets/images/icons/icon-email.webp";
import { fetchGitHubStats } from "../services/githubService";

const CHARS = [char1, char2, char3];
const EMAIL_ADDR = profile.socials.email;
const WORK_EMAIL_ADDR = profile.socials.emailTrabalho;

const ROLES = [
  { text: "LEADER", stampBg: "#c81d25" },
  { text: "PARTY", stampBg: "#c81d25" },
  { text: "PARTY", stampBg: "#c81d25" },
];

const SOCIAL_ICONS = {
  github: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  ),
  linkedin: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  email: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
};

function getChannels(stats) {
  const { githubHandle, githubUrl, linkedinUrl } = profile.socials;
  const channels = [
    {
      id: "github", label: "GitHub", handle: githubHandle, roleTag: "Código",
      icon: SOCIAL_ICONS.github, barIcon: icon1,
      effect: "Veja meus projetos públicos no GitHub.",
      slots: [
        { category: "Perfil", label: "GitHub", shortUrl: githubHandle, url: githubUrl, isNew: true },
        { category: "Código", label: "Repositórios", shortUrl: "Repos", url: githubUrl + "?tab=repositories" },
        { category: "Favoritos", label: "Estrelas", shortUrl: "Stars", url: githubUrl + "?tab=stars" },
      ],
      stats: [
        { tag: "REPO", value: stats.repos, color: "#f3ee78" },
        { tag: "STR", value: stats.stars, color: "#e6df38" },
      ],
    },
    {
      id: "linkedin", label: "LinkedIn", handle: linkedinUrl, roleTag: "Rede",
      icon: SOCIAL_ICONS.linkedin, barIcon: icon2,
      effect: "Meu perfil profissional e minhas publicações.",
      slots: [
        { category: "Perfil", label: "LinkedIn", shortUrl: "Perfil", url: linkedinUrl },
        { category: "Atividade", label: "Publicações", shortUrl: "Posts", url: linkedinUrl.replace(/\/$/, "") + "/recent-activity/all/" },
      ],
      stats: [],
    },
    {
      id: "email", label: "E-mail", handle: EMAIL_ADDR, roleTag: "Contato direto",
      icon: SOCIAL_ICONS.email, barIcon: icon3,
      effect: "Copie meu endereço ou escreva um e-mail.",
      slots: [
        { category: "Pessoal", label: "Copiar e-mail", shortUrl: "Copiar", copy: EMAIL_ADDR },
        { category: "Trabalho", label: "Copiar e-mail", shortUrl: "Copiar", copy: WORK_EMAIL_ADDR },
        { category: "Mensagem", label: "Abrir e-mail pessoal", shortUrl: "Enviar", url: "mailto:" + EMAIL_ADDR },
      ],
      stats: [],
    },
  ];
  for (const channel of channels) {
    if (!channel.handle) {
      channel.handle = "Em breve";
      channel.slots = [];
      channel.effect = "Ainda não adicionei este canal de contato.";
    }
  }
  return channels;
}

export default function Socials() {
  const [active, setActive] = useState(0);
  const [activeSlot, setActiveSlot] = useState(0);
  const [copied, setCopied] = useState(null);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(null), 2200);
    return () => clearTimeout(timer);
  }, [copied]);
  const [mounted, setMounted] = useState(false);
  const [githubStats, setGithubStats] = useState({ repos: "—", stars: "—" });
  const navigate = useNavigate();

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    let alive = true;
    fetchGitHubStats().then((stats) => {
      if (alive && stats) {
        setGithubStats({
          repos: stats.repos ?? "—",
          stars: stats.stars ?? "—",
        });
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  const channels = getChannels(githubStats);
  const current = channels[active];
  const safeSlot = Math.min(activeSlot, current.slots.length - 1);

  const handleSlotAction = async (slot) => {
    if (slot?.copy) {
      try {
        await navigator.clipboard.writeText(slot.copy);
        setCopied(slot);
      } catch {
        setCopied(null);
      }
    } else if (slot?.url) {
      window.open(slot.url, "_blank", "noopener,noreferrer");
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "Enter" && e.target.closest("a, button, [role='button']") &&
          !e.target.closest(".qst-row, .cp-row")) return;
      if (e.key === "ArrowUp") {
        setActive((i) => Math.max(0, i - 1));
        setActiveSlot(0);
      } else if (e.key === "ArrowDown") {
        setActive((i) => Math.min(channels.length - 1, i + 1));
        setActiveSlot(0);
      } else if (e.key === "ArrowRight" && current.slots.length) {
        setActiveSlot((s) => (s + 1) % current.slots.length);
      } else if (e.key === "ArrowLeft") {
        navigate("/", { replace: true });
      } else if (e.key === "Enter") {
        handleSlotAction(current.slots[safeSlot]);
      } else if (e.key === "Escape" || e.key === "Backspace") {
        navigate("/", { replace: true });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [channels.length, current.slots, navigate, safeSlot]);

  return (
    <div id="menu-screen" style={{ background: "#24220b" }}>
      <BgVideo src={STREAMS.socials} poster={posterEquip} />

      <div className="eq-stage">
        <div className="eq-page-title" aria-hidden="true">Redes e contato</div>
        <div className="eq-layout">
          <div className="eq-bars-col" role="navigation">
            {channels.map((item, i) => (
              <div
                key={item.id}
                className={`eq-bar-outer${active === i ? " active" : ""}${mounted ? " mounted" : ""}`}
              >
                <div className="eq-bar-frame" aria-hidden="true" />
                <div className="eq-bar-red" aria-hidden="true" />
                <div
                  className="eq-bar"
                  role="button"
                  tabIndex={0}
                  onFocus={() => {
                    setActive(i);
                    setActiveSlot(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.currentTarget.click();
                    }
                  }}
                  onClick={() => {
                    setActive(i);
                    setActiveSlot(0);
                  }}
                  onMouseEnter={() => {
                    setActive(i);
                    setActiveSlot(0);
                  }}
                >
                  <img className="eq-char" src={CHARS[i]} decoding="async" alt="" />
                  <div className="eq-bar-fill" />
                  <div className="eq-bar-content">
                    <div className="eq-role">{ROLES[i].text}</div>
                    <div className="eq-main">
                      <div className="eq-icon">{item.icon}</div>
                      <div className="eq-label">{item.label}</div>
                    </div>
                    <div className="eq-stats">
                      {item.stats.map((s) => (
                        <div className="eq-stat" key={s.tag}>
                          <div className="eq-stat-top">
                            <span className="eq-stat-tag" style={{ color: s.color, borderColor: s.color }}>
                              {s.tag}
                            </span>
                            <span className="eq-stat-num">{s.value}</span>
                          </div>
                          <div className="eq-stat-bar-color" style={{ background: s.color }} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={`eq-panel${mounted ? " mounted" : ""}`}>
            <div className="eq-head-ribbon" key={`head-${current.id}`}>
              <div>
                <div className="eq-head-title">{current.label}</div>
                <div className="eq-head-sub">{current.handle}</div>
              </div>
              <span className="eq-head-badge" style={{ background: ROLES[active].stampBg }}>
                {current.roleTag}
              </span>
            </div>

            <div className="eq-slots-stack" key={`slots-${current.id}`}>
              {current.slots.map((slot, idx) => (
                <div className="eq-slot-group" key={`${slot.category}-${slot.label}`}>
                  <span className="eq-slot-cat">{slot.category}</span>
                  <div className="eq-slot-wrap">
                    <span className="eq-slot-pointer" aria-hidden="true">▶</span>
                    <div className="eq-slot-shadow" aria-hidden="true" />
                    <button
                      type="button"
                      className={`eq-slot-btn${safeSlot === idx ? " selected" : ""}`}
                      onMouseEnter={() => setActiveSlot(idx)}
                      onFocus={() => setActiveSlot(idx)}
                      onClick={() => {
                        setActiveSlot(idx);
                        handleSlotAction(slot);
                      }}
                    >
                      <span className="eq-slot-wipe" aria-hidden="true" />
                      <span className="eq-slot-icon-badge">
                        <img className="eq-slot-icon" src={current.barIcon} decoding="async" alt="" />
                      </span>
                      <span className="eq-slot-label">{slot.label}</span>
                      {slot.copy && slot.copy === copied?.copy ? (
                        <span className="eq-slot-copied">Copiado</span>
                      ) : (
                        <span className="eq-slot-url">{slot.shortUrl} ↗</span>
                      )}
                      {slot.isNew && !(slot.copy && slot.copy === copied?.copy) && (
                        <img className="eq-slot-new" src={newsign} decoding="async" alt="New" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="eq-effect-card" key={`eff-${current.id}-${safeSlot}`}>
              <div className="eq-effect-top">
                <span className="eq-effect-pill">Contato</span>
                <span className="eq-effect-url-preview">
                  {current.slots[safeSlot]?.url || current.slots[safeSlot]?.copy || current.handle}
                </span>
              </div>
              <div className="eq-effect-text">
                {copied && current.slots[safeSlot]?.copy === copied.copy ? "Endereço copiado." : current.effect}
              </div>
              {current.id === "email" && (
                <div className="eq-contact-links" aria-label="Endereços de e-mail">
                  <a href={`mailto:${EMAIL_ADDR}`}>
                    <span>Pessoal</span>
                    <span>{EMAIL_ADDR}</span>
                  </a>
                  <a href={`mailto:${WORK_EMAIL_ADDR}`}>
                    <span>Trabalho</span>
                    <span>{WORK_EMAIL_ADDR}</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="eq-footer">
        <div className="eq-footer-row"><span className="eq-footer-key">↑↓</span><span>Canal</span></div>
        <div className="eq-footer-row"><span className="eq-footer-key">→</span><span>Trocar link</span></div>
        <div className="eq-footer-row"><span className="eq-footer-key">↵</span><span>Abrir</span></div>
        <button className="eq-footer-row voltar" onClick={() => navigate("/", { replace: true })}><span className="eq-footer-key">ESC</span><span>Voltar</span></button>
      </div>

      <div className="eq-mobile-controls" aria-label="Socials mobile controls">
        <button className="eq-mobile-btn" type="button" onClick={() => navigate("/", { replace: true })}>
          Voltar
        </button>
        <button
          className="eq-mobile-btn"
          disabled={!current.slots.length}
          type="button"
          onClick={() => handleSlotAction(current.slots[safeSlot])}
        >
          {current.slots[safeSlot]?.copy ? "Copiar e-mail" : `Abrir ${current.label}`}
        </button>
      </div>
    </div>
  );
}
