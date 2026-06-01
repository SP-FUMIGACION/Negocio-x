# Ledger Quest — Supabase real y usuarios en línea

Esta versión usa Supabase para que los usuarios funcionen de forma real:

- Login con **Supabase Auth**.
- Datos compartidos en línea: movimientos, faltantes y chat.
- Presencia en tiempo real para ver quién está conectado.
- Realtime para recibir mensajes/cambios sin recargar.
- Sin opción de crear cuenta desde la app.

## Estructura

```text
index.html
assets/css/styles.css
assets/js/app.js
assets/js/supabase-config.js
assets/js/supabase-service.js
supabase/schema.sql
supabase/crear-usuarios.md
```

## Pasos obligatorios

### 1. Ejecutar el SQL

Abre Supabase Dashboard > SQL Editor y ejecuta:

```text
supabase/schema.sql
```

Esto crea:

- `ledger_profiles`
- `ledger_transactions`
- `ledger_missing_items`
- `ledger_chat_messages`
- Políticas RLS solo para usuarios autenticados.
- Realtime para las tablas.

### 2. Crear los usuarios en Supabase Auth

En Supabase Dashboard > Authentication > Users > Add user crea estas cuentas:

| Nombre en la app | Email Auth | Contraseña |
|---|---|---|
| Jhosue | `jhosue@ledgerquest.local` | La que definas |
| Linda | `linda@ledgerquest.local` | La que definas |
| Steven | `steven@ledgerquest.local` | La que definas |

Marca el email como confirmado si Supabase te da esa opción.

### 3. Entrar desde la app

En el login selecciona el nombre y escribe la contraseña que pusiste en Supabase Auth.

## Importante

La `anon public key` sí puede estar en frontend. La `service_role key` nunca debe ponerse en estos archivos.

Los correos `@ledgerquest.local` son un puente temporal para usar el selector de nombres. Más adelante puedes reemplazarlos por correos reales en `assets/js/supabase-config.js`.
