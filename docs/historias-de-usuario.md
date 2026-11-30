# Historias de usuario — RutaSmart-Lite

| ID | Historia de usuario | Criterios de aceptación |
|---|---|---|
| HU-01 | Como **coordinador de despacho**, quiero registrar una entrega, para controlar los pedidos del día. | `POST /entregas` con `cliente` y `direccion` devuelve **201** y el id de la entrega con estado `pendiente`. Si faltan datos, devuelve **400**. |
| HU-02 | Como **coordinador de despacho**, quiero filtrar las entregas por estado, para priorizar las pendientes. | `GET /entregas?estado=pendiente` devuelve únicamente las entregas de ese estado. Un estado inválido devuelve **400**. |
| HU-03 | Como **comprador**, quiero ver la hora estimada de llegada de mi pedido, para saber cuándo lo recibiré. | `GET /entregas/:id/eta` calcula el tiempo como distancia ÷ velocidad promedio (30 km/h por defecto) y devuelve la hora estimada. Id inexistente devuelve **404**. |
| HU-04 | Como **conductor**, quiero registrar el comprobante de entrega (firma o foto), para dejar evidencia. | `PATCH /entregas/:id/entregar` no permite marcar la entrega como `entregada` sin comprobante (**400**). Con comprobante válido cambia el estado. |
| HU-05 | Como **gerente**, quiero un reporte de cumplimiento, para medir el desempeño de la flota. | `GET /reportes/cumplimiento` devuelve total de entregas, entregadas y el porcentaje de cumplimiento. |
