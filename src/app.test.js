const request = require('supertest');
const app = require('./app');

describe('API de TODOs', () => {
  beforeEach(() => {
    if (typeof app.resetTodos === 'function') {
      app.resetTodos();
    }
  });

  describe('GET /health', () => {
    it('deve retornar status ok', async () => {
      const res = await request(app).get('/health');
      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('ok');
    });
  });

  describe('POST /api/todos', () => {
    it('deve criar um novo TODO', async () => {
      const res = await request(app)
        .post('/api/todos')
        .send({ title: 'Primeira tarefa' });
      
      expect(res.statusCode).toBe(201);
      expect(res.body.title).toBe('Primeira tarefa');
      expect(res.body.completed).toBe(false);
      expect(res.body.id).toBeDefined();
    });

    it('deve retornar erro 400 se título vazio', async () => {
      const res = await request(app)
        .post('/api/todos')
        .send({ title: '' });
      
      expect(res.statusCode).toBe(400);
      expect(res.body.error).toBeDefined();
    });

    it('deve retornar erro 400 se título ausente', async () => {
      const res = await request(app)
        .post('/api/todos')
        .send({});
      
      expect(res.statusCode).toBe(400);
    });
  });

  describe('GET /api/todos', () => {
    it('deve retornar lista de TODOs', async () => {
      const res = await request(app).get('/api/todos');
      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    it('deve filtrar TODOs completados', async () => {
      // Criar alguns TODOs
      await request(app).post('/api/todos').send({ title: 'Tarefa 1' });
      const res2 = await request(app).post('/api/todos').send({ title: 'Tarefa 2' });
      
      // Marcar um como completado
      await request(app)
        .put(`/api/todos/${res2.body.id}`)
        .send({ completed: true });
      
      // Filtrar apenas completados
      const res = await request(app).get('/api/todos?completed=true');
      expect(res.statusCode).toBe(200);
      expect(res.body.some(t => t.completed === true)).toBe(true);
    });

    it('deve filtrar TODOs não completados', async () => {
      const res = await request(app).get('/api/todos?completed=false');
      expect(res.statusCode).toBe(200);
      expect(res.body.every(t => t.completed === false)).toBe(true);
    });
  });

  describe('PUT /api/todos/:id', () => {
    it('deve atualizar um TODO', async () => {
      const createRes = await request(app)
        .post('/api/todos')
        .send({ title: 'Tarefa para atualizar' });
      
      const id = createRes.body.id;
      
      const res = await request(app)
        .put(`/api/todos/${id}`)
        .send({ title: 'Tarefa atualizada', completed: true });
      
      expect(res.statusCode).toBe(200);
      expect(res.body.title).toBe('Tarefa atualizada');
      expect(res.body.completed).toBe(true);
    });

    it('deve retornar 404 para TODO inexistente', async () => {
      const res = await request(app)
        .put('/api/todos/99999')
        .send({ title: 'Não existe' });
      
      expect(res.statusCode).toBe(404);
    });
  });

  describe('DELETE /api/todos/:id', () => {
    it('deve deletar um TODO', async () => {
      const createRes = await request(app)
        .post('/api/todos')
        .send({ title: 'Tarefa para deletar' });
      
      const id = createRes.body.id;
      
      const res = await request(app).delete(`/api/todos/${id}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.id).toBe(id);
    });

    it('deve retornar 404 ao deletar TODO inexistente', async () => {
      const res = await request(app).delete('/api/todos/99999');
      expect(res.statusCode).toBe(404);
    });
  });
});
