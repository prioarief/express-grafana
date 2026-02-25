#!/bin/bash

echo "📁 Creating required directories..."
mkdir -p logs
mkdir -p prometheus
mkdir -p loki
mkdir -p promtail
mkdir -p grafana/provisioning/datasources
mkdir -p grafana/provisioning/dashboards

echo "📦 Installing dependencies..."
npm install

echo "🐳 Starting full stack with Docker Compose..."
docker-compose up --build -d

echo ""
echo "✅ Stack is running!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🚀 Express API   → http://localhost:3000"
echo "🔍 Prometheus    → http://localhost:9090"
echo "📊 Grafana       → http://localhost:3001"
echo "   Login         → admin / admin123"
echo "📝 Loki          → http://localhost:3100"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
