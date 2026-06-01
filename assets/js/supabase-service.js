/* Ledger Quest — Supabase Auth + datos en línea + presencia
   - Login real con Supabase Auth.
   - Datos compartidos en Postgres.
   - Chat/membresía con Realtime Presence.
*/
(function () {
  const TABLES = {
    profiles: "ledger_profiles",
    transactions: "ledger_transactions",
    missingItems: "ledger_missing_items",
    chatMessages: "ledger_chat_messages"
  };

  let client = null;
  let dataChannel = null;
  let presenceChannel = null;
  let presenceCallback = null;
  let onlineUsers = new Map();

  const cfg = () => window.LEDGER_SUPABASE_CONFIG || {};
  const clean = value => String(value || "").trim();

  function configured() {
    const current = cfg();
    return (
      clean(current.url).startsWith("https://") &&
      clean(current.anonKey).length > 40 &&
      !clean(current.url).includes("/rest/v1")
    );
  }

  function isReady() {
    return Boolean(client);
  }

  function authMap() {
    return cfg().authUsers || {};
  }

  function slugUsername(username) {
    return clean(username)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "")
      || "usuario";
  }

  function usernameFromEmail(email = "") {
    const local = clean(email).split("@")[0] || "usuario";
    const known = Object.entries(authMap()).find(([, mappedEmail]) =>
      clean(mappedEmail).toLowerCase() === clean(email).toLowerCase()
    );
    if (known) return known[0];
    return local.charAt(0).toUpperCase() + local.slice(1);
  }

  function emailForUsername(username) {
    const found = Object.entries(authMap()).find(([name]) =>
      name.toLowerCase() === clean(username).toLowerCase()
    );
    return found ? found[1] : `${slugUsername(username)}@ledgerquest.local`;
  }

  function normalizeProfile(row, fallback = {}) {
    const email = row?.email || fallback.email || "";
    const username = row?.username || fallback.username || usernameFromEmail(email);
    return {
      id: row?.id || fallback.id,
      username,
      email,
      source: "supabase",
      createdAt: row?.created_at || fallback.createdAt || new Date().toISOString(),
      lastSeen: row?.last_seen || fallback.lastSeen || null
    };
  }

  function toTransaction(row) {
    return {
      id: row.id,
      date: row.tx_date,
      name: row.name,
      amount: Number(row.amount),
      type: row.type,
      payment: row.payment,
      createdAt: row.created_at,
      createdBy: row.created_by || null
    };
  }

  function fromTransaction(tx) {
    return {
      id: tx.id,
      tx_date: tx.date,
      name: tx.name,
      amount: Number(tx.amount),
      type: tx.type,
      payment: tx.payment,
      created_by: tx.createdBy || null,
      created_at: tx.createdAt || new Date().toISOString()
    };
  }

  function toMissingItem(row) {
    return {
      id: row.id,
      name: row.name,
      qty: Number(row.qty),
      done: Boolean(row.done),
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      createdBy: row.created_by || null
    };
  }

  function fromMissingItem(item) {
    return {
      id: item.id,
      name: item.name,
      qty: Number(item.qty),
      done: Boolean(item.done),
      created_by: item.createdBy || null,
      created_at: item.createdAt || new Date().toISOString(),
      updated_at: item.updatedAt || new Date().toISOString()
    };
  }

  function toChatMessage(row) {
    return {
      id: row.id,
      kind: row.kind || "message",
      userId: row.user_id || null,
      username: row.username || null,
      text: row.text,
      time: row.created_at
        ? new Date(row.created_at).toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" })
        : "",
      createdAt: row.created_at,
      status: row.status || "sent",
      replyToId: row.reply_to_id || null,
      reactions: row.reactions || {}
    };
  }

  function fromChatMessage(message) {
    return {
      id: message.id,
      kind: message.kind || "message",
      user_id: message.userId || null,
      username: message.username || null,
      text: message.text || "",
      status: message.status || "sent",
      reply_to_id: message.replyToId || null,
      reactions: message.reactions || {},
      created_at: message.createdAt || new Date().toISOString()
    };
  }

  function normalizeChangePayload(payload) {
    const domainByTable = {
      [TABLES.transactions]: "transactions",
      [TABLES.missingItems]: "missingItems",
      [TABLES.chatMessages]: "chatMessages",
      [TABLES.profiles]: "profiles"
    };

    const domain = domainByTable[payload.table];
    if (!domain) return null;

    const convert = domain === "transactions"
      ? toTransaction
      : domain === "missingItems"
        ? toMissingItem
        : domain === "chatMessages"
          ? toChatMessage
          : normalizeProfile;

    return {
      domain,
      eventType: payload.eventType,
      newRow: payload.new ? convert(payload.new) : null,
      oldRow: payload.old ? convert(payload.old) : null
    };
  }

  async function init() {
    if (!configured()) return { ok: false, reason: "missing-config" };
    if (!window.supabase?.createClient) return { ok: false, reason: "missing-sdk" };

    client = window.supabase.createClient(clean(cfg().url), clean(cfg().anonKey), {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });

    return { ok: true };
  }

  async function ensureProfile(authUser, preferredUsername) {
    if (!client || !authUser?.id) return null;

    const fallback = normalizeProfile(null, {
      id: authUser.id,
      email: authUser.email,
      username: preferredUsername || authUser.user_metadata?.username || usernameFromEmail(authUser.email)
    });

    const row = {
      id: authUser.id,
      username: fallback.username,
      email: fallback.email,
      last_seen: new Date().toISOString()
    };

    const { error } = await client
      .from(TABLES.profiles)
      .upsert(row, { onConflict: "id" });

    if (error) throw error;

    const { data, error: selectError } = await client
      .from(TABLES.profiles)
      .select("*")
      .eq("id", authUser.id)
      .maybeSingle();

    if (selectError) throw selectError;
    return normalizeProfile(data, fallback);
  }

  async function getSessionUser() {
    if (!client) return null;
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    const authUser = data.session?.user;
    if (!authUser) return null;
    const profile = await ensureProfile(authUser);
    await startPresence(profile);
    return profile;
  }

  async function signInUser(username, password) {
    if (!client) throw new Error("Supabase no está inicializado.");
    const email = emailForUsername(username);
    const { data, error } = await client.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;
    const profile = await ensureProfile(data.user, username);
    await startPresence(profile);
    return profile;
  }

  async function signOut() {
    stopPresence();
    if (!client) return;
    await client.auth.signOut();
  }

  async function loadTeamUsers() {
    if (!client) return [];
    const { data: sessionData } = await client.auth.getSession();
    if (!sessionData.session) return [];

    const { data, error } = await client
      .from(TABLES.profiles)
      .select("*")
      .order("username", { ascending: true });

    if (error) throw error;

    const profiles = (data || []).map(row => normalizeProfile(row));
    const configuredProfiles = Object.entries(authMap()).map(([username, email]) => {
      const existing = profiles.find(profile => profile.username.toLowerCase() === username.toLowerCase());
      return existing || {
        id: `pending-${slugUsername(username)}`,
        username,
        email,
        source: "supabase",
        createdAt: new Date().toISOString(),
        lastSeen: null
      };
    });

    return configuredProfiles;
  }

  async function loadAll() {
    if (!client) return { transactions: [], missingItems: [], chatMessages: [] };

    const { data: sessionData } = await client.auth.getSession();
    if (!sessionData.session) return { transactions: [], missingItems: [], chatMessages: [] };

    const [txResult, missingResult, chatResult] = await Promise.all([
      client.from(TABLES.transactions).select("*").order("tx_date", { ascending: true }).order("created_at", { ascending: true }),
      client.from(TABLES.missingItems).select("*").order("created_at", { ascending: false }),
      client.from(TABLES.chatMessages).select("*").order("created_at", { ascending: true })
    ]);

    const firstError = txResult.error || missingResult.error || chatResult.error;
    if (firstError) throw firstError;

    return {
      transactions: (txResult.data || []).map(toTransaction),
      missingItems: (missingResult.data || []).map(toMissingItem),
      chatMessages: (chatResult.data || []).map(toChatMessage)
    };
  }

  async function upsertTransaction(tx) {
    if (!client) return;
    const { error } = await client.from(TABLES.transactions).upsert(fromTransaction(tx));
    if (error) throw error;
  }

  async function deleteTransaction(id) {
    if (!client) return;
    const { error } = await client.from(TABLES.transactions).delete().eq("id", id);
    if (error) throw error;
  }

  async function upsertMissingItem(item) {
    if (!client) return;
    const { error } = await client.from(TABLES.missingItems).upsert(fromMissingItem(item));
    if (error) throw error;
  }

  async function deleteMissingItem(id) {
    if (!client) return;
    const { error } = await client.from(TABLES.missingItems).delete().eq("id", id);
    if (error) throw error;
  }

  async function upsertChatMessage(message) {
    if (!client || message.kind === "system") return;
    const { error } = await client.from(TABLES.chatMessages).upsert(fromChatMessage(message));
    if (error) throw error;
  }

  function subscribe(callback) {
    if (!client) return null;
    if (dataChannel) client.removeChannel(dataChannel);

    dataChannel = client
      .channel("ledger-quest-db")
      .on("postgres_changes", { event: "*", schema: "public", table: TABLES.transactions }, payload => {
        const change = normalizeChangePayload(payload);
        if (change) callback(change);
      })
      .on("postgres_changes", { event: "*", schema: "public", table: TABLES.missingItems }, payload => {
        const change = normalizeChangePayload(payload);
        if (change) callback(change);
      })
      .on("postgres_changes", { event: "*", schema: "public", table: TABLES.chatMessages }, payload => {
        const change = normalizeChangePayload(payload);
        if (change) callback(change);
      })
      .on("postgres_changes", { event: "*", schema: "public", table: TABLES.profiles }, payload => {
        const change = normalizeChangePayload(payload);
        if (change) callback(change);
      })
      .subscribe();

    return dataChannel;
  }

  function parsePresenceState() {
    if (!presenceChannel) return [];
    const raw = presenceChannel.presenceState();
    const seen = new Map();

    Object.values(raw).flat().forEach(item => {
      const id = item.user_id || item.id;
      if (!id) return;
      seen.set(id, {
        id,
        username: item.username || "Usuario",
        onlineAt: item.online_at || new Date().toISOString()
      });
    });

    onlineUsers = seen;
    return Array.from(onlineUsers.values());
  }

  function emitPresence() {
    const users = parsePresenceState();
    if (typeof presenceCallback === "function") presenceCallback(users);
  }

  async function startPresence(user) {
    if (!client || !user?.id) return;
    stopPresence(false);

    presenceChannel = client.channel("ledger-quest-online", {
      config: { presence: { key: user.id } }
    });

    presenceChannel
      .on("presence", { event: "sync" }, emitPresence)
      .on("presence", { event: "join" }, emitPresence)
      .on("presence", { event: "leave" }, emitPresence)
      .subscribe(async status => {
        if (status === "SUBSCRIBED") {
          await presenceChannel.track({
            user_id: user.id,
            username: user.username,
            online_at: new Date().toISOString()
          });
          emitPresence();
        }
      });
  }

  function stopPresence(clear = true) {
    if (presenceChannel && client) {
      client.removeChannel(presenceChannel);
    }
    presenceChannel = null;
    if (clear) {
      onlineUsers = new Map();
      emitPresence();
    }
  }

  function subscribePresence(callback) {
    presenceCallback = callback;
    emitPresence();
    return () => {
      presenceCallback = null;
    };
  }

  function getOnlineUsers() {
    return Array.from(onlineUsers.values());
  }

  window.LedgerQuestSupabase = {
    init,
    isReady,
    getSessionUser,
    signInUser,
    signOut,
    loadTeamUsers,
    loadAll,
    subscribe,
    subscribePresence,
    startPresence,
    stopPresence,
    getOnlineUsers,
    upsertTransaction,
    deleteTransaction,
    upsertMissingItem,
    deleteMissingItem,
    upsertChatMessage
  };
})();
