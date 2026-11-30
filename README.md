# RutaSmart-Lite

API REST simplificada que simula el núcleo de **RutaSmart SaaS**, la plataforma de gestión de entregas de última milla de la empresa ficticia NexoLogística Cloud S.A.S. (caso de estudio de la Actividad II de Mantenimiento de Software).

Proyecto desarrollado para la **Actividad 4** — Corporación Universitaria Iberoamericana.

## Requisitos
- Node.js 18 o superior

## Ejecución
```bash
npm install
npm start        # http://localhost:3000
npm test         # pruebas automatizadas
```

## Endpoints (se agregan por historia de usuario)
| Historia | Endpoint | Descripción |
|---|---|---|
| HU-01 | `POST /entregas` | Registrar una entrega |
| HU-02 | `GET /entregas?estado=` | Filtrar entregas por estado |
| HU-03 | `GET /entregas/:id/eta` | Hora estimada de llegada |
| HU-04 | `PATCH /entregas/:id/entregar` | Marcar entregada con comprobante |
| HU-05 | `GET /reportes/cumplimiento` | Reporte de cumplimiento |

Las historias de usuario están en [`docs/historias-de-usuario.md`](docs/historias-de-usuario.md).

## Flujo de trabajo
Cada historia se desarrolla en una rama `feature/HU-0X-...`, se sube a GitHub y se integra a `main` mediante merge.

## Ejemplo de uso
```bash
curl -X POST http://localhost:3000/entregas \
  -H "Content-Type: application/json" \
  -d '{"cliente":"Ana","direccion":"Cra 5 # 10-20","distancia_km":12}'
```
