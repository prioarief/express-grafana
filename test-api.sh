#!/bin/bash

BASE_URL="http://localhost:3000"

echo "=== Health Check ==="
curl -s $BASE_URL/health | jq .

echo -e "\n=== Get All Users ==="
curl -s $BASE_URL/api/users | jq .

echo -e "\n=== Create User ==="
curl -s -X POST $BASE_URL/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Diana","email":"diana@example.com"}' | jq .

echo -e "\n=== Get User by ID ==="
curl -s $BASE_URL/api/users/1 | jq .

echo -e "\n=== Update User ==="
curl -s -X PUT $BASE_URL/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice Updated"}' | jq .

echo -e "\n=== Delete User ==="
curl -s -X DELETE $BASE_URL/api/users/2 | jq .

echo -e "\n=== Trigger 404 ==="
curl -s $BASE_URL/api/users/999 | jq .

echo -e "\n=== Prometheus Metrics ==="
curl -s $BASE_URL/metrics | head -30
