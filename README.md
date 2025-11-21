# GS Front Web - Plataforma de Busca de Profissionais

## Resumo do Projeto

Este projeto é uma plataforma web desenvolvida em React que permite buscar e visualizar perfis de profissionais. A aplicação foi criada como parte de um trabalho acadêmico e oferece funcionalidades de busca, filtros avançados e interação com profissionais através de recomendações e mensagens.

### Funcionalidades Principais:
- **Busca de Profissionais**: Busca por nome, cargo ou tecnologias
- **Filtros Avançados**: Filtre por área, cidade ou tecnologia específica
- **Visualização de Perfis**: Cards informativos com detalhes dos profissionais
- **Modal Detalhado**: Visualize informações completas do profissional
- **Modo Escuro/Claro**: Alternância entre temas
- **Recomendar Profissional**: Página dedicada para recomendar profissionais
- **Enviar Mensagem**: Página para enviar mensagens aos profissionais
- **Design Responsivo**: Funciona perfeitamente em diferentes tamanhos de tela

### Tecnologias Utilizadas:
- **React 18**: Biblioteca JavaScript para construção da interface
- **Vite**: Ferramenta de build e servidor de desenvolvimento
- **Tailwind CSS**: Framework CSS para estilização
- **React Router DOM**: Navegação entre páginas
- **PostCSS**: Processamento de CSS

## 👥 Integrantes do Grupo

1. **Diego Zandonadi** - RM: 561488
2. **Davi Alves dos Santos** - RM: 566279

## 🔐 Usuários e Senhas

Este projeto não possui sistema de autenticação ou login. A aplicação é totalmente aberta e não requer credenciais para acesso. Todos os dados dos profissionais estão armazenados em um arquivo JSON local (`src/data/profissionais.json`).

## Instalação do Projeto

### Pré-requisitos:
- Node.js instalado (versão 16 ou superior)
- npm ou yarn instalado

### Passos para Instalação:

1. **Clone o repositório** (ou extraia a pasta compactada):
```bash
git clone https://github.com/DiegoZandonadi/GS-Front-Web.git
cd GS-Front-Web
```

2. **Instale as dependências**:
```bash
npm install
```

3. **Execute o projeto em modo de desenvolvimento**:
```bash
npm run dev
```

4. **Acesse a aplicação**:
   - Abra seu navegador e acesse: `http://localhost:5173`
   - O Vite iniciará um servidor de desenvolvimento local
stcss.config.js        # Configuração do PostCSS


## Link do Repositório

**GitHub**: https://github.com/DiegoZandonadi/GS-Front-Web.git


## Como Usar a Aplicação

1. **Buscar Profissionais**: Digite o nome, cargo ou tecnologia na barra de busca
2. **Aplicar Filtros**: Use os filtros de área, cidade ou tecnologia para refinar a busca
3. **Ver Detalhes**: Clique em um card de profissional para abrir o modal com informações completas
4. **Recomendar**: No modal, clique em "Recomendar profissional" para acessar a página de recomendação
5. **Enviar Mensagem**: No modal, clique em "Enviar mensagem" para acessar a página de envio de mensagem

(Com os melhores professores possíveis (Caio e Daniel)
