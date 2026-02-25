# Express Grafana — Node.js REST API with Metrics & Logs

A production-ready Node.js Express REST API with full observability stack.

## Stack

| Tool | Purpose |
|---|---|
| **Express** | REST API framework |
| **Winston** | Structured JSON logging |
| **prom-client** | Prometheus metrics |
| **Prometheus** | Metrics scraping & storage |
| **Loki** | Log aggregation |
| **Promtail** | Log shipping to Loki |
| **Grafana** | Visualization (metrics + logs) |

## Quick Start

```bash
chmod +x setup.sh
./setup.sh
```

## Services

| Service | URL | Credentials |
|---|---|---|
| Express API | http://localhost:3000 | — |
| Prometheus | http://localhost:9090 | — |
| Grafana | http://localhost:3001 | admin / admin123 |
| Loki | http://localhost:3100 | — |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /health | Health check |
| GET | /metrics | Prometheus metrics |
| GET | /api/users | List all users |
| GET | /api/users/:id | Get user by ID |
| POST | /api/users | Create user |
| PUT | /api/users/:id | Update user |
| DELETE | /api/users/:id | Delete user |

## View Logs in Grafana

1. Open Grafana → http://localhost:3001 (admin / admin123)
2. Go to **Explore** → Select **Loki** datasource
3. Use LogQL queries:

```logql
# All logs
{job="express-api"}

# Error logs only
{job="express-api", level="error"}

# Filter by HTTP method
{job="express-api", method="POST"}

# Search by keyword
{job="express-api"} |= "User not found"

# Status 404 logs
{job="express-api"} | json | statusCode="404"
```

## View Metrics in Grafana

1. Open Grafana → Dashboard → **Express API - Metrics & Logs**
2. Available panels:
   - Request Rate (req/s)
   - Error Rate (4xx + 5xx)
   - P99 Latency
   - In-Flight Requests
   - Node.js Heap Memory
   - Live Application Logs
   - Error Logs

## Test API

```bash
chmod +x test-api.sh
./test-api.sh
```
