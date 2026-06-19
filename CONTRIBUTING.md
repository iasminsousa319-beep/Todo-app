# Contribuindo para Todo App

## Fluxo de Desenvolvimento

1. Crie uma branch a partir de `develop`:
   ```bash
   git checkout -b feature/sua-feature
   ```

2. Commit suas mudanças:
   ```bash
   git commit -m "feat: descrição da mudança"
   ```

3. Push para sua branch:
   ```bash
   git push origin feature/sua-feature
   ```

4. Abra um Pull Request para `develop`

## Testes

Todos os testes devem passar antes de merging:
```bash
npm test
```

## Regras de Pull Request

- Testes devem passar
- Coverage mínimo de 50%
- Pelo menos uma revisão antes de merging
- Workflow do GitHub Actions deve estar verde
