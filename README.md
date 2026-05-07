# Flashcard UI - Frontend Completo

Sistema de flashcards com player de audio integrado, autenticação, gestão de decks e cards, e animações fluidas.

## 🎨 Stack Tecnológica

### Frontend
- **React 18** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **React Router** - Navegação
- **Zustand** - Gerenciamento de estado
- **React Hook Form** + **Zod** - Formulários validados
- **Framer Motion** - Animações
- **Tailwind CSS** - Estilização
- **Lucide React** - Ícones
- **Recharts** - Gráficos

### Integrações
- **Axios** - API client
- **Flashcard API** - Backend em Node.js

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação
```bash
npm install
```

### Desenvolvimento
```bash
npm run dev
```

O frontend roda em: `http://localhost:5173`

### Build
```bash
npm run build
```

O build gera arquivos em: `dist/`

### Pré-visualização
```bash
npm run preview
```

## 📁 Estrutura de Arquivos

```
flashcard-ui/
├── src/
│   ├── api/              # API client e schemas
│   ├── components/       # Componentes reutilizáveis
│   │   ├── auth/         # Forms de autenticação
│   │   ├── cards/        # Componentes de cards
│   │   ├── decks/        # Componentes de decks
│   │   ├── layout/       # Layouts (Header, Footer)
│   │   └── ...
│   ├── context/          # React contexts
│   ├── hooks/            # Custom hooks
│   ├── pages/            # Páginas da aplicação
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Decks.tsx
│   │   ├── DeckDetail.tsx
│   │   ├── Cards.tsx
│   │   ├── CreateCard.tsx
│   │   ├── CreateDeck.tsx
│   │   ├── CardDetail.tsx
│   │   └── NotFound.tsx
│   ├── store/            # Zustand stores
│   ├── styles/           # Estilos globais
│   ├── types/            # TypeScript types
│   └── utils/            # Utilitários
├── public/               # Assets estáticos
├── package.json
├── tsconfig.json
├── vite.config.ts
└── index.html
```

## 🎯 Páginas Implementadas

### 1. **Login** (`/login`)
- Formulário de login com validação
- Integração com API de autenticação
- Redirecionamento para dashboard

### 2. **Register** (`/register`)
- Formulário de registro
- Validação de dados
- Automação de login após registro

### 3. **Dashboard** (`/dashboard`)
- Visão geral do usuário
- Estatísticas de decks e cards
- Lista de decks recentes
- Acesso rápido para ações

### 4. **Decks List** (`/decks`)
- Lista de todos os decks
- Busca e filtros
- Criação de novos decks
- Acesso para cada deck

### 5. **Deck Detail** (`/decks/:deckId`)
- Informações do deck
- Lista de cards
- Ações de edição/exclusão
- Criação de novos cards

### 6. **Cards List** (`/decks/:deckId/cards`)
- Lista de cards do deck
- Busca
- Criação, edição, exclusão
- Opção de treinar

### 7. **Create Card** (`/decks/:deckId/cards/new`)
- Formulário para criar card
- Tipos: text, image, audio, mixed
- Upload de audio
- Validação

### 8. **Card Detail** (`/cards/:cardId`)
- Animação de flip card
- Controles de navegação
- Feedback de resposta (correto/incorreto)
- Estatísticas de acertos
- Progresso

### 9. **Create Deck** (`/decks/new`)
- Formulário para criar deck
- Personalização: nome, descrição, ícone, cor
- Preview visual

### 10. **404** (`*`)
- Página não encontrada
- Links para navegação

## 🎭 Funcionalidades Principais

### Autenticação
- ✅ Login com validação de email/senha
- ✅ Registro com validação de dados
- ✅ Token de autenticação (localStorage)
- ✅ Redirecionamento baseado no estado
- ✅ Proteção de rotas

### Gestão de Decks
- ✅ Criar decks com customização
- ✅ Editar informações de decks
- ✅ Deletar decks
- ✅ Listagem e busca
- ✅ Visualização detalhada

### Gestão de Cards
- ✅ Criar cards com diferentes tipos
- ✅ Editar cards existentes
- ✅ Deletar cards
- ✅ Upload de audio
- ✅ Listagem organizada

### Player de Audio
- ✅ Player integrado no card
- ✅ Controles completos (play/pause/stop)
- ✅ Barra de progresso
- ✅ Controle de volume
- ✅ Validação de formato

### Animações
- ✅ Card flip animation
- ✅ Animações de entrada/saída
- ✅ Transições suaves
- ✅ Hover effects
- ✅ Loading states

### UI/UX
- ✅ Design responsivo (mobile-first)
- ✅ Tema moderno (roxo/índigo)
- ✅ Gradientes
- ✅ Sombras suaves
- ✅ Feedback visual
- ✅ Formulários validados

## 🔐 Autenticação

O sistema usa:
- **Zustand** para gerenciar estado de autenticação
- **LocalStorage** para armazenar token e usuário
- **Axios interceptors** para adicionar token nas requisições
- **Protected/Public routes** para proteger a navegação

## 🌐 Integração com Backend

### API Endpoints
| Funcionalidade | Endpoint |
|---------------|----------|
| **Auth Login** | POST /api/auth/login |
| **Auth Register** | POST /api/auth/register |
| **Auth Me** | GET /api/auth/me |
| **Decks List** | GET /api/decks |
| **Deck Get** | GET /api/decks/:id |
| **Deck Create** | POST /api/decks |
| **Deck Update** | PUT /api/decks/:id |
| **Deck Delete** | DELETE /api/decks/:id |
| **Cards List** | GET /api/decks/:deckId/cards |
| **Card Get** | GET /api/cards/:id |
| **Card Create** | POST /api/decks/:deckId/cards |
| **Card Update** | PUT /api/cards/:id |
| **Card Delete** | DELETE /api/cards/:id |
| **Card Stats** | PATCH /api/cards/:id/stats |
| **Audio Upload** | POST /api/upload |

### Proxy Vite
O `vite.config.ts` configura proxy para `/api` → `http://localhost:3001`

## 🎨 Estilos

- **Tailwind CSS** para classes utilitárias
- **Custom CSS** para animações e gradientes
- **Design system** consistente
- **Mobile-first** approach
- **Dark mode** ready (com base)

## 📦 Componentes Principais

### Componentes de Cards
- `CardFlip` - Animação de flip 3D
- `CardAnimation` - Controles de playback
- `CardStats` - Gráficos de estatísticas

### Componentes de Decks
- `DeckCard` - Card de deck
- `DeckList` - Lista de decks

### Componentes de Auth
- `LoginForm` - Formulário de login
- `RegisterForm` - Formulário de registro

### Componentes de Layout
- `Header` - Barra de navegação
- `Footer` - Rodapé
- `Layout` - Layout principal

## 🧪 Testes

```bash
# Rodar testes
npm test

# Coverage
npm run test:coverage
```

## 🚀 Deploy

### Build para produção
```bash
npm run build
```

Os arquivos gerados ficam em `dist/`

### Variáveis de Ambiente
```bash
cp .env.example .env
```

## 📝 Roadmap Futuro

- [ ] Dark mode toggle
- [ ] Reset de senha
- [ ] Exportação de dados (PDF, CSV)
- [ ] Gráficos avançados de progresso
- [ ] Modo de estudo focado
- [ ] Sistema de revisão espaçada (Spaced Repetition)
- [ ] Comunidade de decks
- [ ] Analytics detalhados
- [ ] Mobile app (React Native)

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

MIT License - Veja `LICENSE` para detalhes

## 📧 Contato

- **GitHub**: @decimaldi
- **Email**: tales@openclaw.ai

---

Desenvolvido com ❤️ usando React + TypeScript + Vite
