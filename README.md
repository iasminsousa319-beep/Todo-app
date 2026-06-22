# Todo App

Aplicação de gerenciamento de tarefas (TODOs) com API REST, testes automatizados e pipeline CI/CD.

## Funcionalidades

- ✅ API REST completa para gerenciamento de TODOs
- ✅ Testes automatizados com Jest
- ✅ Pipeline CI/CD com GitHub Actions
- ✅ Docker support
- ✅ Health checks

## Instalação

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Setup

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Executar testes
npm test

# Executar com coverage
npm test -- --coverage
```

## Endpoints da API

### Listar TODOs
```
GET /api/todos
```
Query params:
- `completed=true` - retorna apenas TODOs concluídos
- `completed=false` - retorna apenas TODOs não concluídos

### Criar TODO
```
POST /api/todos
Body: { "title": "Minha tarefa" }
```

### Atualizar TODO
```
PUT /api/todos/:id
Body: { "title": "Nova título", "completed": true }
```

### Deletar TODO
```
DELETE /api/todos/:id
```

### Health Check
```
GET /health
```

## Docker

```bash
# Build
docker build -t todo-app .

# Run
docker run -p 3000:3000 todo-app
```

A imagem Docker também é publicada automaticamente no GitHub Container Registry quando há push para a branch `main`.

Exemplo de tag pública:

```bash
docker pull ghcr.io/<OWNER>/todo-app:latest
```

## CI/CD

O projeto usa GitHub Actions para:
- Executar testes em múltiplas versões do Node (18.x, 20.x)
- Build e verificação de Docker
- Verificação de coverage com Codecov
- Deploy checks para branch main

Ver `.github/workflows/ci.yml` para detalhes.

## Contribuindo

Veja [CONTRIBUTING.md](./CONTRIBUTING.md)

## Estrutura de Branches

- `main` - Branch de produção (protegida)
- `develop` - Branch de desenvolvimento
- `feature/*` - Novas features
- `bugfix/*` - Correções de bugs

## Licença

MIT
