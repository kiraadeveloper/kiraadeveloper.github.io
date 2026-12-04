# Jorge Santos | Link na Bio

Página estilo **link in bio** com o perfil e as redes em um só lugar: TikTok, GitHub, Instagram e WhatsApp.

🌐 https://kiraadeveloper.github.io

## Funcionalidades

- Foto de perfil central, nome, @ e bio
- Prévia do perfil do TikTok: abre ao passar o mouse e fixa ao clicar ou tocar
- Tema escuro e claro, com a escolha salva no navegador (usa a preferência do sistema na primeira visita)
- Layout responsivo, pensado primeiro para celular
- Meta tags para prévia de compartilhamento (Open Graph e Twitter card), favicon e ícone para tela inicial
- Sem dependências: HTML, CSS e JavaScript puros

## Tecnologias

HTML5, CSS3 e JavaScript, fontes Inter e JetBrains Mono (Google Fonts), ícones em SVG inline e deploy no GitHub Pages.

## Estrutura

```
├── index.html
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── img/
        ├── avatar.png, avatar-256.webp, avatar-128.webp
        ├── favicon-64.png, apple-touch-icon.png
        └── og-image.png
```

## Como rodar localmente

Abra o `index.html` no navegador. Não precisa de build nem de servidor.

## Como editar

- **Links e textos:** direto no `index.html`.
- **Cores e tema:** variáveis no início de `assets/css/style.css` (`:root` para o escuro, `:root[data-theme="light"]` para o claro).
- **Foto:** troque os arquivos de `assets/img/` mantendo os nomes.

## Ideias futuras

- Mover os links para um arquivo de configuração, para reaproveitar a página com outros clientes
- Seção de projetos
- Contador de cliques
