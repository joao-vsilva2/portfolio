# Portfólio Acadêmico e Técnico - João Victor da Silva

Site de portfólio pessoal responsivo, acessível e leve, desenvolvido para apresentar produções técnicas em Ciência da Computação e materiais didáticos na área de Educação. Projetado sem dependências externas para hospedagem gratuita e direta no **GitHub Pages**.

---

## 📋 Índice

1. [Visão Geral e Arquitetura](#visão-geral-e-arquitetura)
2. [Estrutura de Diretórios](#estrutura-de-diretórios)
3. [Funcionalidades Principais](#funcionalidades-principais)
4. [Acessibilidade (WCAG 2.1)](#acessibilidade-wcag-21)
5. [Esquema de Dados (`data/projects.json`)](#esquema-de-dados-dataprojectsjson)
6. [Como Executar Localmente](#como-executar-localmente)
7. [Como Adicionar ou Editar Projetos](#como-adicionar-ou-editar-projetos)
8. [Deploy no GitHub Pages](#deploy-no-github-pages)

---

## Visão Geral e Arquitetura

O projeto segue uma arquitetura estática desacoplada (*Static Site*), separando estrutura, apresentação, comportamento e dados:

* **HTML5 Semântico (`index.html`):** Estruturação por *landmarks* (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`) e metadados otimizados para SEO.
* **CSS3 Moderno (`css/styles.css`):** Estilização baseada em *CSS Custom Properties* (variáveis nativas) para temas claro/escuro, CSS Grid e Flexbox para layouts responsivos sem uso de frameworks.
* **JavaScript Puro / Vanilla JS (`js/main.js`):** Manipulação do DOM, alternância de tema com persistência em `localStorage`, consumo assíncrono de dados via `fetch()`, filtragem dinâmica e sanitização contra XSS.
* **Camada de Dados (`data/projects.json`):** Armazenamento estruturado dos projetos, permitindo atualizações de conteúdo sem necessidade de modificar o código HTML.

---

## Estrutura de Diretórios

```text
seu-usuario.github.io/
├── index.html          # Página principal e estrutura semântica das seções
├── README.md           # Documentação técnica do projeto
├── css/
│   └── styles.css      # Folha de estilos, tokens de tema e media queries
├── js/
│   └── main.js         # Lógica de tema, menu mobile, fetch() e filtros
├── data/
│   └── projects.json   # Base de dados dos projetos técnicos e pedagógicos
└── img/
    └── sua-foto.jpg    # Fotografia de perfil exibida na seção Hero