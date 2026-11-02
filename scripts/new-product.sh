#!/usr/bin/env bash
#
# new-product.sh — Crea la estructura de un nuevo producto bajo products/
#
# Uso:
#   bash scripts/new-product.sh <nombre-del-producto>
#
# Ejemplo:
#   bash scripts/new-product.sh wealth-platform
#

set -euo pipefail

if [ $# -lt 1 ]; then
  echo "Uso: $0 <nombre-del-producto>"
  echo "Ejemplo: $0 wealth-platform"
  exit 1
fi

PRODUCT_NAME="$1"
PRODUCT_DIR="products/${PRODUCT_NAME}"

if [ -d "${PRODUCT_DIR}" ]; then
  echo "Error: El producto '${PRODUCT_NAME}' ya existe en ${PRODUCT_DIR}"
  exit 1
fi

echo "Creando producto '${PRODUCT_NAME}' en ${PRODUCT_DIR}..."

# Crear estructura de carpetas
mkdir -p "${PRODUCT_DIR}/docs"
mkdir -p "${PRODUCT_DIR}/src"
mkdir -p "${PRODUCT_DIR}/tests"
mkdir -p "${PRODUCT_DIR}/config"

# Copiar template de producto si existe
if [ -d "products/template" ]; then
  cp -r products/template/* "${PRODUCT_DIR}/"
fi

# Crear README del producto
cat > "${PRODUCT_DIR}/README.md" <<EOF
# ${PRODUCT_NAME}

Producto de TryHard Investors.

## Estructura

Este directorio contiene todo el desarrollo del producto ${PRODUCT_NAME}.

## Agentes disponibles

Consulta .agents/ (en la raíz del repositorio) para activar los distintos roles.

## Documentación

Consulta docs/ dentro de este producto para PRD, diseños, arquitectura y OKRs.

## Uso

Ejemplo:

\`\`\`
Lee .agents/ceo.md
Define la visión del producto ${PRODUCT_NAME}.
\`\`\`

o bien:

\`\`\`
Actúa según el agente backend-engineer.md.
Diseña la API de ${PRODUCT_NAME}.
\`\`\`
EOF

# Crear PRD vacío
cat > "${PRODUCT_DIR}/docs/prd.md" <<EOF
# PRD — ${PRODUCT_NAME}

## 1. Planteamiento del problema

## 2. User stories

## 3. Criterios de aceptación

## 4. Priorización (MoSCoW)

## 5. Métricas de éxito
EOF

echo "Producto '${PRODUCT_NAME}' creado con éxito en ${PRODUCT_DIR}"
echo "Siguientes pasos:"
echo "  1. Editar ${PRODUCT_DIR}/README.md"
echo "  2. Definir la visión con el agente CEO"
echo "  3. Escribir el PRD con el agente Product Manager"