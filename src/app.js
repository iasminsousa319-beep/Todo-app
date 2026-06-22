const express = require('express');
const app = express();

app.use(express.json());

// Armazenamento em memória de TODOs
let todos = [];
let nextId = 1;

// Helper para reiniciar estado durante testes
app.resetTodos = () => {
  todos = [];
  nextId = 1;
};

// GET - Listar todos os TODOs
// Query params: completed (true/false) para filtrar por status
app.get('/api/todos', (req, res) => {
  let result = todos;
  
  if (req.query.completed !== undefined) {
    const completed = req.query.completed === 'true';
    result = todos.filter(t => t.completed === completed);
  }
  
  res.json(result);
});

// GET - Obter TODO por ID
app.get('/api/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) {
    return res.status(404).json({ error: 'TODO não encontrado' });
  }
  res.json(todo);
});

// POST - Criar novo TODO
app.post('/api/todos', (req, res) => {
  if (!req.body.title || req.body.title.trim() === '') {
    return res.status(400).json({ error: 'Título é obrigatório' });
  }
  
  const todo = {
    id: nextId++,
    title: req.body.title,
    completed: false,
    createdAt: new Date()
  };
  
  todos.push(todo);
  res.status(201).json(todo);
});

// PUT - Atualizar TODO
app.put('/api/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) {
    return res.status(404).json({ error: 'TODO não encontrado' });
  }
  
  if (req.body.title !== undefined) {
    todo.title = req.body.title;
  }
  if (req.body.completed !== undefined) {
    todo.completed = req.body.completed;
  }
  
  res.json(todo);
});

// DELETE - Remover TODO
app.delete('/api/todos/:id', (req, res) => {
  const index = todos.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'TODO não encontrado' });
  }
  
  const deleted = todos.splice(index, 1);
  res.json(deleted[0]);
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Iniciar servidor se executado diretamente
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
}

module.exports = app;
