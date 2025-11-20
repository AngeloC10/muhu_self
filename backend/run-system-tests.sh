#!/bin/bash

# Script para ejecutar pruebas de sistema de MuhuTravel
# Uso: ./run-system-tests.sh [opción]
# Opciones: all, watch, coverage, quick

echo "================================"
echo "🧪 MuhuTravel System Tests"
echo "================================"
echo ""

case "$1" in
  all)
    echo "📋 Ejecutando todas las pruebas..."
    npm run test:all
    ;;
  watch)
    echo "👀 Ejecutando en modo observador..."
    npm run test:system:watch
    ;;
  coverage)
    echo "📊 Generando reporte de cobertura..."
    npm run test:coverage
    ;;
  quick)
    echo "⚡ Ejecutando solo pruebas de sistema..."
    npm run test:system
    ;;
  *)
    echo "Opciones disponibles:"
    echo "  ./run-system-tests.sh all      - Ejecutar todas las pruebas"
    echo "  ./run-system-tests.sh watch    - Modo observador"
    echo "  ./run-system-tests.sh coverage - Reporte de cobertura"
    echo "  ./run-system-tests.sh quick    - Solo pruebas de sistema"
    echo ""
    echo "Ejecutando pruebas de sistema por defecto..."
    npm run test:system
    ;;
esac
