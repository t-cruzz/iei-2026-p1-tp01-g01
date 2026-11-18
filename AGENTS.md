# AGENTS.md - Contexto e Diretivas do Projeto 01 (IEI)

## 1. Arquitetura
- **backend:** Servidor web NGINX a servir ficheiros estáticos via volume, isolado na rede interna.
- **cache:** Reverse Proxy Cache NGINX na porta 8080 que interceta pedidos e faz cache das respostas do backend.

## 2. Regras de Segurança
- APENAS o serviço `cache` expõe portas (`8080:80`). O `backend` nunca tem `ports:`.
- Comunicação exclusiva via rede bridge interna do Docker Compose.

## 3. Workflow Git
- Nunca fazer push direto para a `main`. Usar feature branches e Pull Requests revistos por colegas.
