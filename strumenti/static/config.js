/* Impostazioni del sito: le modifica Manuel direttamente su GitHub (matita → Commit changes).

   RECENSIONI (Supabase)
   supabaseUrl: il "Project URL" (Project Settings → Data API), tipo https://abcd1234.supabase.co
   supabaseAnonKey: la "publishable key" (Project Settings → API Keys), inizia con sb_publishable_
   (va bene anche la vecchia chiave "anon public"). Sono dati pubblici per natura, protetti dalle
   regole di supabase/schema.sql. Non incollare MAI qui la "secret key" o la "service_role".

   STATISTICHE (GoatCounter, facoltative, senza cookie)
   goatcounter: solo il nome scelto su goatcounter.com, per esempio "manualeclaude". Vuoto = spente. */
window.MANUALE_CONFIG = {
  supabaseUrl: "",
  supabaseAnonKey: "",
  goatcounter: ""
};
