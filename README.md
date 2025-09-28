# PlayFit - Plataforma de Fitness

Uma plataforma moderna de fitness desenvolvida com Next.js, TypeScript e TailwindCSS.

## 🚀 Tecnologias

- **Next.js 15** com TypeScript
- **TailwindCSS** para estilização
- **Google Fonts** (Lilita One e Roboto)
- **JSON Server** para mock backend
- **React Hooks** para gerenciamento de estado

## 📦 Instalação

1. Clone o repositório
2. Instale as dependências:
```bash
npm install
```

## 🏃‍♂️ Como executar

### 1. Iniciar o mock backend
```bash
npm run mock
```
O backend estará disponível em `http://localhost:3001`

### 2. Iniciar o frontend
```bash
npm run dev
```
O frontend estará disponível em `http://localhost:3000`

## 🎯 Funcionalidades

### Páginas Implementadas

- **Login** (`/login`): Sistema de autenticação com validação
- **Acessar Conta** (`/acessar`): Formulário de login com campos de email e senha
- **Home** (`/home`): Dashboard principal com dados dinâmicos

### Mock Backend

O projeto inclui um mock backend com os seguintes endpoints:

- `GET /usuarios` - Lista de usuários
- `GET /aulas` - Lista de aulas
- `GET /desafios` - Lista de desafios
- `GET /ranking` - Lista do ranking
- `GET /recados` - Lista de recados

### Dados de Teste

**Usuários disponíveis:**
- Aluno: `alice@email.com` / `123456`
- Professor: `cecilia@email.com` / `123456`

## 🎨 Design System

### Cores
- **Vermelho destaque**: `#FF5757`
- **Azul botões secundários**: `#4A90E2`
- **Azul links**: `#007BFF`
- **Fundo**: `#F5F5F5`
- **Texto padrão**: `#333333`

### Fontes
- **Títulos**: Lilita One Regular
- **Textos**: Roboto Regular/Medium

## 📁 Estrutura do Projeto

```
src/
├── app/           # Páginas do App Router
├── components/    # Componentes reutilizáveis
├── pages/         # Páginas principais
└── styles/        # Estilos globais
```

## 🔧 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run start` - Inicia servidor de produção
- `npm run mock` - Inicia o mock backend
- `npm run lint` - Executa o linter

## 📱 Responsividade

O projeto é totalmente responsivo e funciona em:
- Desktop
- Tablet
- Mobile

## 🚀 Próximos Passos

- Implementar sistema de cadastro
- Adicionar mais funcionalidades de interação
- Implementar autenticação real
- Adicionar testes automatizados