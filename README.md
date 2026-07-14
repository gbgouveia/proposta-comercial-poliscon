# Póliscon | Landing Page de Proposta Comercial

Este projeto consiste em uma Landing Page de apresentação comercial premium desenvolvida sob medida para a **Póliscon**. A proposta apresenta a implantação da solução integrada do **Dashboard Inteligente** e do **Richard IA (Assistente Virtual)**.

A página conta com visual de software de alto padrão, animações fluidas baseadas em `gsap` e `framer-motion`, rolagem suave via `lenis` e efeitos interativos.

---

## 🚀 Tecnologias Utilizadas

- **Core**: React 19 + Vite 8
- **Estilo**: CSS Vanilla Customizado com suporte a Glassmorphism e gradientes dinâmicos
- **Animações**: Framer Motion + GSAP (efeitos magnéticos e paralaxe 3D)
- **Efeitos**: Canvas Confetti (comemoração de aprovação)
- **Rolagem**: Lenis Smooth Scroll
- **Qualidade/Linter**: Oxlint para análise estática ultra rápida

---

## 🛠️ Como Executar o Projeto Localmente

### 1. Pré-requisitos
Certifique-se de ter o **Node.js** instalado em sua máquina.

### 2. Instalar as dependências
Abra o terminal na pasta do projeto e execute:
```bash
npm install
```

### 3. Rodar em modo de desenvolvimento
Para iniciar o servidor local:
```bash
npm run dev
```
O projeto estará disponível por padrão em `http://localhost:5173`.

---

## 📦 Como Gerar o Build de Produção

Para compilar e otimizar o projeto para produção:
```bash
npm run build
```
Os arquivos gerados serão salvos na pasta `/dist`, prontos para distribuição.

---

## 🌐 Configuração e Deploy no GitHub Pages

O projeto já está configurado no `vite.config.js` para ser servido a partir do subdiretório:
```javascript
base: '/proposta-comercial-poliscon/'
```

### Passo a Passo para Publicação

Siga os comandos abaixo no terminal para enviar as alterações para o seu repositório do GitHub e realizar a publicação no GitHub Pages:

#### 1. Inicializar o repositório Git (caso ainda não esteja inicializado)
```bash
git init
```

#### 2. Adicionar o repositório remoto
```bash
git remote add origin https://github.com/gbgouveia/proposta-comercial-poliscon.git
```

#### 3. Salvar as alterações e realizar o commit
```bash
git add .
git commit -m "feat: atualizacoes premium, otimizacoes e config gh-pages"
```

#### 4. Enviar para a branch principal do GitHub
```bash
git branch -M main
git push -u origin main
```

#### 5. Realizar o Deploy no GitHub Pages
O projeto já conta com o script de deploy automatizado via biblioteca `gh-pages`. Basta rodar:
```bash
npm run deploy
```
Esse comando executará automaticamente o build (`npm run build`) e publicará a pasta `/dist` na branch `gh-pages` do seu repositório.

Após alguns instantes, sua landing page estará acessível em:
**`https://gbgouveia.github.io/proposta-comercial-poliscon/`**
