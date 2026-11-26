// ==========================================
// 1. LÓGICA DO BOTÃO DE TEMA (CLARO / ESCURO)
// ==========================================
const botaoTema = document.getElementById('botao-tema');
const body = document.body;

const temaSalvo = localStorage.getItem('tema');

if (temaSalvo === 'escuro') {
    body.classList.add('escuro');
    botaoTema.innerHTML = '<i class="fa-solid fa-sun"></i> Tema';
}

botaoTema.addEventListener('click', (evento) => {
    evento.preventDefault();

    body.classList.toggle('escuro');

    const estaEscuro = body.classList.contains('escuro');

    if (estaEscuro) {
        botaoTema.innerHTML = '<i class="fa-solid fa-sun"></i> Tema';
        localStorage.setItem('tema', 'escuro');
    } else {
        botaoTema.innerHTML = '<i class="fa-solid fa-moon"></i> Tema';
        localStorage.setItem('tema', 'claro');
    }
});

// ==========================================
// 2. RENDERIZAÇÃO DINÂMICA E FILTRO DE PROJETOS
// ==========================================
const meusProjetos = [
    {
        titulo: "Projeto História do Android",
        periodo: "2026",
        categoria: "html-css",
        tecnologias: ["HTML5", "CSS3", "Design Responsivo"],
        descricao: "Artigo interativo e responsivo que conta a evolução dos mascotes do sistema Android, com paleta de cores e layout adaptável.",
        detalhes: "Desenvolvido com variáveis CSS, fontes externas personalizadas, listas estilizadas e vídeos responsivos.",
        imagem: "imagens/projeto-android.jpg",
        linkSite: "https://github.io",
        linkCodigo: "https://github.com"
    },
    {
        titulo: "Projeto Cordel Moderno",
        periodo: "2025",
        categoria: "html-css",
        tecnologias: ["HTML5", "CSS3", "Efeito Parallax"],
        descricao: "Site literário dedicado ao cordel de Milton Duarte, aplicando efeito parallax nas imagens de fundo e tipografia responsiva.",
        detalhes: "Construído com HTML5 semântico e CSS3 avançado, explorando unidades relativas (vw) e background-attachment fixed.",
        imagem: "imagens/projeto-cordel.jpg",
        linkSite: "https://github.io",
        linkCodigo: "https://github.com"
    },
    {
        titulo: "Projeto Redes Sociais",
        periodo: "2025",
        categoria: "html-css",
        tecnologias: ["HTML5", "CSS3", "Iframes"],
        descricao: "Interface interativa que simula a tela de um smartphone navegando entre diferentes perfis de redes sociais.",
        detalhes: "Utiliza iframes personalizados, posicionamento absoluto e botões interativos com efeitos de transição em CSS3.",
        imagem: "imagens/projeto-social.jpg",
        linkSite: "https://github.io",
        linkCodigo: "https://github.com"
    },
    {
        titulo: "Portfólio Pessoal Interativo",
        periodo: "2026",
        categoria: "javascript",
        tecnologias: ["HTML5", "CSS3", "JavaScript", "DOM"],
        descricao: "Portfólio profissional responsivo com alternância de tema claro/escuro e filtragem dinâmica de projetos.",
        detalhes: "Construído com CSS Grid, Flexbox, variáveis CSS e manipulação do DOM com LocalStorage.",
        imagem: "imagens/projeto-01-videos.jpg",
        linkSite: "#home",
        linkCodigo: "https://github.com"
    }
];

const projetoContainer = document.getElementById('projeto-container');
const botoesFiltro = document.querySelectorAll('.btn-filtro');

function renderizarProjetos(filtro = 'todos') {
    projetoContainer.innerHTML = '';

    const projetosFiltrados = filtro === 'todos'
        ? meusProjetos
        : meusProjetos.filter(projeto => projeto.categoria === filtro);

    projetosFiltrados.forEach(projeto => {
        const tagsHTML = projeto.tecnologias
            .map(tech => `<span class="tag-tech">${tech}</span>`)
            .join('');

        const cardHTML = `
            <div class="projeto">
                <img src="${projeto.imagem}" alt="${projeto.titulo}" class="foto">
                <div class="projeto-info">
                    <p class="periodo">${projeto.periodo}</p>
                    <h3 class="titulo">${projeto.titulo}</h3>
                    <div class="projeto-tags">${tagsHTML}</div>
                    <p>${projeto.descricao}</p>
                    <details class="descricao">
                        <summary>Saiba mais...</summary>
                        <p>${projeto.detalhes}</p>
                    </details>
                    <div class="projeto-links">
                        <a href="${projeto.linkSite}" target="_blank" rel="nofollow" class="btn-projeto">
                            <i class="fa-solid fa-arrow-up-right-from-square"></i> Ver Site
                        </a>
                        <a href="${projeto.linkCodigo}" target="_blank" rel="nofollow" class="btn-projeto btn-outline">
                            <i class="fa-brands fa-github"></i> Código
                        </a>
                    </div>
                </div>
            </div>
        `;

        projetoContainer.innerHTML += cardHTML;
    });
}

botoesFiltro.forEach(botao => {
    botao.addEventListener('click', () => {
        botoesFiltro.forEach(btn => btn.classList.remove('ativo'));
        botao.classList.add('ativo');

        const categoriaEscolhida = botao.getAttribute('data-filtro');
        renderizarProjetos(categoriaEscolhida);
    });
});

renderizarProjetos();
