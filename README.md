# Frontend - React Player de Audio

Frontend React para treino de escuta e fala com player integrado.

## Estrutura

```
frontend/
├── src/
│   ├── components/
│   │   ├── AudioPlayer.tsx    # Componente de player
│   │   └── types.ts           # Tipos TypeScript
│   ├── App.tsx                # App principal
│   ├── main.tsx               # Entry point
│   ├── index.css              # Estilos globais
│   └── vite-env.d.ts          # Tipos do Vite
├── public/                    # Assets estáticos
├── package.json
├── tsconfig.json
├── vite.config.ts
└── index.html
```

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

O frontend roda em `http://localhost:5173`

O Vite configura proxy automático para `/api` → `http://localhost:3001`

## Build

```bash
npm run build
```

O build gera arquivos na pasta `dist/`

## Pré-visualização

```bash
npm run preview
```

## Funcionalidades

- ✅ Upload de áudio (MP3, WAV, OGG, M4A)
- ✅ Player de audio integrado
- ✅ Controles: Play, Pause, Repetir
- ✅ Barra de progresso
- ✅ Controle de volume
- ✅ Suporte para responsividade
- ✅ Mensagens de status (loading, success, error)
- ✅ Validação de tipo de arquivo

## Componentes

### AudioPlayer
Componente principal que exibe:
- Header com nome do arquivo e tempo
- Barra de progresso animada
- Controles de playback
- Controle de volume
- Botão de upload

### App
Componente principal que gerencia:
- Estado do áudio
- Upload de arquivos
- Conexão com backend API

## Integrando com Backend

### Configuração

No `vite.config.ts`, o proxy já está configurado:

```typescript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3001',
      changeOrigin: true,
    }
  }
}
```

### API Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/upload` | Upload de áudio |
| GET | `/api/audio/:filename` | Acessar áudio |

## Estilos

Estilização completa com CSS puro (sem frameworks):
- Gradientes modernos
- Sombras suaves
- Animações fluidas
- Design responsivo

## Extensões Necessárias (VS Code)

Recomendado instalar:
- ESLint
- Prettier
- TypeScript React Plugin

## Licença

MIT
