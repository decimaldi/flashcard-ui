# Vídeo Tutorial: Como Executar o Projeto

## Passo a Passo

### 1. Clonar o Repositório
```bash
git clone https://github.com/decimaldi/flashcards-api.git
cd flashcards-api
```

### 2. Iniciar o Backend
```bash
cd backend
npm install
npm run dev
```

O backend estará rodando em: `http://localhost:3001`

### 3. Iniciar o Frontend
Em outra terminal:
```bash
cd frontend
npm install
npm run dev
```

O frontend estará rodando em: `http://localhost:5173`

### 4. Acessar a Aplicação

Abra seu navegador e vá em: `http://localhost:5173`

## Fluxo do App

1. **Carregar áudio** → Clique em "Carregar áudio" e selecione um arquivo (MP3, WAV, OGG, M4A)
2. **Tocar áudio** → Clique no botão Play para iniciar
3. **Controles** → Pause, Repetir, Barra de progresso
4. **Volume** → Ajuste o volume com o slider

## Problemas Comuns

### Backend não inicia
- Verifique se a porta 3001 está disponível
- Certifique-se de que o Node.js está instalado (versão 18+ recomendada)

### Frontend não conecta com Backend
- Verifique se o backend está rodando em `http://localhost:3001`
- Verifique o console do navegador para erros de CORS

### Upload falha
- Verifique se o arquivo é um formato de áudio válido
- Verifique se o backend está rodando

## Recursos

- **Backend API**: `http://localhost:3001/api`
- **Frontend**: `http://localhost:5173`
- **Storage Local**: `backend/uploads/`
- **API Documentação**: `backend/README.md`

## Comandos Úteis

### Parar o projeto
- Pressione `Ctrl + C` em cada terminal

### Reinstalar dependências
```bash
cd backend && rm -rf node_modules package-lock.json && npm install
cd ../frontend && rm -rf node_modules package-lock.json && npm install
```

### Limpar arquivos de upload
```bash
cd backend && rm -rf uploads/*
```

## Próximos Passos

1. Implementar sistema de usuários
2. Migrar para Cloud (AWS S3/Cloudinary)
3. Adicionar histórico de áudios
4. Implementar treinos de escuta
5. Adicionar exportação de dados

---

**Suporte**: Abra uma issue no GitHub ou entre em contato.
