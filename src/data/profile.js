const dados = window.portfolio;
const github = dados.github.trim().replace(/^@/, "");
const githubUrl = github ? "https://github.com/" + github : "";
const tecnologias = [
  { name: "HTML", tag: "HT", color: "#ff5c39", desc: "Estrutura da página e elementos de mídia." },
  { name: "CSS", tag: "CSS", color: "#3ce2ff", desc: "Tipografia, recortes e animações dos menus." },
  { name: "JavaScript", tag: "JS", color: "#f7d94e", desc: "Controles do teclado, áudio e reprodução do fundo." },
  { name: "React", tag: "UI", color: "#61dafb", desc: "Componentes de tela, seleção e navegação." },
];
const siglas = { HTML: "HT", CSS: "CSS", JavaScript: "JS", Supabase: "DB", PWA: "PWA", Flexbox: "CSS" };

const projetos = dados.projetos.map((projeto, i) => ({
  ...projeto,
  id: i,
  code: String(i + 1).padStart(2, "0"),
}));

const repositorios = projetos.filter((projeto) =>
  github && projeto.url?.toLowerCase().startsWith(githubUrl.toLowerCase() + "/")
);

export default {
  menuTag: { line1: dados.nome || "Meu", line2: "portfólio" },
  about: {
    level: "01",
    name: dados.nome || "Meu perfil",
    title: "Desenvolvimento web",
    degree: "Portfólio",
    instituteLabel: "Tema",
    institute: "Persona 3 Reload",
    focus: "Front-end",
    experience: "Web",
    bio: dados.bio,
    meters: [{ label: "HP", value: 100 }, { label: "SP", value: 80 }],
    equippedSkills: tecnologias,
    specializations: [
      { index: "01", title: "Interfaces", tag: "Web", stack: "React e CSS", summary: "Menus com navegação por mouse, teclado e toque." },
      { index: "02", title: "Multimídia", tag: "UI", stack: "HTML e JavaScript", summary: "Entrada em vídeo, repetição contínua e lista de músicas local." },
      { index: "03", title: "Hardware", tag: "UI", stack: "manutenção, solução de problemas", summary: "Entrada em vídeo, repetição contínua e lista de músicas local." },

    ],
  },
  github: {
    username: github,
    displayName: dados.nome || github || "Meu perfil",
    bio: github ? dados.bio : "Ainda não vinculei meu perfil do GitHub. Na lista você encontra o código que serviu de base para este site.",
    skills: tecnologias,
    repos: repositorios.map((p) => ({
      ...p,
      repoPath: p.url.slice("https://github.com/".length),
      tags: p.tags.map((name) => ({ tag: siglas[name] || name.slice(0, 2).toUpperCase(), name })),
    })),
  },
  resume: {
    pdf: dados.curriculoPDF,
    educationStory: "Minha formação e trajetória de estudos.",
    educationEntries: dados.formacao,
    skillsStory: "Tecnologias que usei neste portfólio.",
    skillsEntries: tecnologias.map((t) => ({ label: t.name, meta: t.tag, headline: t.name, detail: t.desc })),
    projectsStory: "Seleção de trabalhos de desenvolvimento web.",
    projectEntries: projetos.map((p) => ({ label: p.title, meta: p.year, headline: p.category, detail: p.summary })),
    certificationsStory: "Cursos e certificados.",
    certificationsEntries: dados.certificados,
  },
  projects: projetos,
  socials: {
    githubUrl,
    githubHandle: github && "@" + github,
    linkedinUrl: dados.linkedin,
    email: dados.email,
    emailTrabalho: dados.emailTrabalho,
  },
};
