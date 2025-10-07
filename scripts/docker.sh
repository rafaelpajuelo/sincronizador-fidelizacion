#!/usr/bin/env bash
set -e
# Directorio donde está este script
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# Proyecto = padre de scripts/
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
# Fichero .env en la carpeta del proyecto
ENV_FILE="$PROJECT_ROOT/.env.test"

IMAGE="sincronizador-facturador-canchas"
CONTAINER="sync-facturador-canchas"
NETWORK="proxynet"
PORT="3015:3015"
VOLUME="./logs:/app/logs/"

#  Elimina el contenedor anterior si existe
# Borra el contenedor anterior si existe
if docker ps -a --format '{{.Names}}' | grep -q "^${CONTAINER}$"; then
  docker rm -f "$CONTAINER"
fi
#  Arranca en background con env-file absoluto
docker run -d \
  --name $CONTAINER \
  --network $NETWORK \
  -p $PORT \
  --env-file "$ENV_FILE" \
  -v $VOLUME \
  $IMAGE:latest
