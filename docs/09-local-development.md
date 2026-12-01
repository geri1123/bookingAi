# Local Development

## Prerequisites

- Node.js + [pnpm](https://pnpm.io/) (this is a pnpm workspace — see root
  `package.json` / `pnpm-workspace.yaml`)
- Docker + Docker Compose (only for Kafka and Redis)

## 1. Start Kafka + Redis in Docker

```bash
docker compose up -d
```

`docker-compose.yml` contains only the infrastructure:

| Container | Purpose | Address |
|---|---|---|
| `kafka` | event bus (plaintext, no SASL) | `localhost:9092` |
| `redis` | cache / rate-limiting / shared state | `localhost:6379` |

Postgres is not in Docker — each service uses its own database via
`DATABASE_URL` in its `.env`.

## 2. Run the services

Each service runs on your machine with hot reload:

```bash
pnpm install                # once, at the repo root
cd <service>                # e.g. core-service
npx prisma migrate deploy   # only for services with a prisma/ folder
pnpm run start:dev
```

## Where each service's config comes from

Every service reads its config from its own `<service>/.env` (see each
service's `src/config/`). For local dev they point at the Docker containers:

```
KAFKA_BROKERS=localhost:9092      # billing-service uses KAFKA_BROKER
REDIS_URL=redis://localhost:6379
KAFKA_TOPIC_REPLICATION_FACTOR=1  # core-service; a single local broker
```

Leave `KAFKA_SASL_USERNAME` / `KAFKA_SASL_PASSWORD` unset locally — when they
are empty the services connect to Kafka without SSL/SASL. The previous cloud
values (Confluent / Redis Cloud) are kept commented out as `# [cloud] ...`.

## Testing webhooks locally

`communication-service`'s Meta/WhatsApp webhooks require a public HTTPS URL.
Use a tunnel (e.g. `ngrok http 8000`) pointed at the gateway, and register
`https://<tunnel>/comm/webhooks/whatsapp` and `https://<tunnel>/comm/webhooks/meta`
in the Meta App Dashboard. `test-webhook.js` at the repo root is a small script
useful for sending synthetic webhook payloads while developing.

## Useful commands

```bash
# unit tests / e2e tests / coverage (per service)
pnpm run test
pnpm run test:e2e
pnpm run test:cov

# Kafka / Redis logs
docker compose logs -f kafka
docker compose logs -f redis

# list Kafka topics
docker compose exec kafka /opt/kafka/bin/kafka-topics.sh --bootstrap-server localhost:9092 --list

# Redis CLI
docker compose exec redis redis-cli

# stop (add -v to also wipe Kafka/Redis data)
docker compose down
```