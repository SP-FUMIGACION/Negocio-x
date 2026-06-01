// Configuración de Supabase para Ledger Quest.
// URL del proyecto Supabase. No uses /rest/v1/ aquí.
// La anon public key puede usarse en frontend; NO pongas aquí service_role keys.
// Los usuarios reales se crean en Supabase Auth. Estos correos son el puente temporal
// entre el selector de nombres del sistema y las cuentas Auth.

window.LEDGER_SUPABASE_CONFIG = {
  url: "https://mwhejpwivnjbmkkdjhmt.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im13aGVqcHdpdm5qYm1ra2RqaG10Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAzNDcwNjUsImV4cCI6MjA5NTkyMzA2NX0.kFkGnsA3e4fY-UeBmnjhmWFvSOzuXkVIA4hmjpHLSIA",
  authUsers: {
    Jhosue: "jhosue@ledgerquest.local",
    Linda: "linda@ledgerquest.local",
    Steven: "steven@ledgerquest.local"
  }
};
