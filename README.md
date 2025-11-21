# GS Front Web

Plataforma web para busca e visualização de profissionais, desenvolvida com React e Tailwind CSS.

## 🚀 Tecnologias

- **React 18** - Biblioteca JavaScript para construção de interfaces
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS utility-first
- **PostCSS** - Ferramenta para transformar CSS

## ✨ Funcionalidades

- 🔍 Busca de profissionais por nome
- 🎯 Filtros avançados (área, cidade, tecnologia)
- 📱 Design responsivo
- 🌙 Modo escuro/claro
- 💼 Cards informativos de profissionais
- 📋 Modal com detalhes completos

## 📦 Instalação

```bash
# Instalar dependências
npm install
```

## 🏃 Executar

```bash
# Modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Linter
npm run lint
```

## 📁 Estrutura do Projeto

```
GSfront-web/
├── src/
│   ├── components/      # Componentes React
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── Filters.jsx
│   │   ├── Modal.jsx
│   │   └── ProfessionalCard.jsx
│   ├── data/            # Dados dos profissionais
│   │   └── profissionais.json
│   ├── App.jsx          # Componente principal
│   ├── main.jsx         # Ponto de entrada
│   └── index.css        # Estilos globais
├── index.html
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🛠️ Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria o build de produção
- `npm run preview` - Visualiza o build de produção
- `npm run lint` - Executa o linter ESLint

## 📝 Licença

Este projeto é privado.
