# Proyecto: Sistema de Gestión de Arte y Cultura

**Dominio:** Estudio de Arte y Teatro.
**Decisiones de Diseño:**
- Se utilizaron **Interfaces** para `Artista`, `Obra` y `Funcion` para asegurar que los datos sigan una estructura rígida.
- Se implementaron **Type Literals** para las `AreaCultural` para evitar errores de escritura (ej. escribir "teatro" en minúscula).
- Las funciones incluyen validaciones de lógica de negocio (como el control de aforo) usando tipos explícitos de retorno.