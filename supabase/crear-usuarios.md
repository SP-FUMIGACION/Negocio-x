# Crear usuarios reales en Supabase Auth

Crea las cuentas manualmente en:

```text
Supabase Dashboard > Authentication > Users > Add user
```

Usuarios esperados por la app:

```text
Jhosue  -> jhosue@ledgerquest.local
Linda   -> linda@ledgerquest.local
Steven  -> steven@ledgerquest.local
```

Usa una contraseña para cada uno. Para pruebas puedes usar `1234`, pero para uso real conviene cambiarla.

No uses una `service_role key` en el navegador para crear usuarios automáticamente. Esa llave solo debe vivir en servidor o Edge Functions.
