# Projeto 1 — IEI: Site Estático com Reverse Proxy Cache

**Unidade Curricular:** Introdução à Engenharia Informática (Universidade de Aveiro)  
**Turma:** TP1 | **Grupo:** `g01`  
**Tópico 1:** Site Estático de Alta Performance com Reverse Proxy Cache

---

## Arquitetura do Sistema

A solução isola o servidor de origem numa rede interna Docker (`internal_net`) sem exposição direta ao exterior. Todo o tráfego externo entra exclusivamente pela porta `8080` através do contentor de *Reverse Proxy Cache*.

~~~mermaid
flowchart LR
    Client([Cliente / Browser]) -->|HTTP :8080| Cache[NGINX Reverse Proxy Cache<br/>iei-cache]
    subgraph internal_net [Rede Interna Docker Isolada]
        Cache -->|Cache MISS| Backend[NGINX Static Origin<br/>iei-backend]
        Backend -.->|Volume Read-Only| Files[(./site)]
    end
~~~

### Componentes
* **`iei-cache` (`nginx:alpine`):** Reverse proxy exposto na porta `8080` com cache em disco (`proxy_cache_path`), *time-to-live* configurável e cabeçalho de diagnóstico `X-Cache-Status` (`HIT` / `MISS` / `BYPASS`).
* **`iei-backend` (`nginx:alpine`):** Servidor web estático acessível apenas na rede privada `internal_net`, com *healthcheck* nativo em IPv4 (`127.0.0.1`).

---

## Estrutura do Repositório

| Caminho | Descrição |
| :--- | :--- |
| `docker-compose.yml` | Orquestração dos contentores, rede interna isolada e *healthchecks* |
| `cache/default.conf` | Configuração do NGINX Reverse Proxy e políticas de cache |
| `backend/nginx.conf` | Configuração do servidor estático interno |
| `site/` | Ficheiros estáticos do website (HTML, CSS, JS e imagens) |
| `tests/` | Scripts e resultados dos testes de carga (`ab`) |
| `AGENTS.md` | Regras de colaboração, convenções Git e diretrizes de uso de IA |

---

## Como Executar e Validar

### 1. Arrancar a infraestrutura
~~~bash
docker compose up -d
~~~

### 2. Verificar estado e isolamento de portas
~~~bash
docker ps
~~~
*(O contentor `iei-backend` deve apresentar estado `healthy` e apenas `iei-cache` deve mapear `0.0.0.0:8080->80/tcp`).*

### 3. Testar o funcionamento da Cache (`MISS` vs. `HIT`)
~~~bash
curl -I http://localhost:8080/
curl -I http://localhost:8080/
~~~

### 4. Desligar os contentores
~~~bash
docker compose down
~~~
