/* Đồng bộ trạng thái app với Supabase (bảng public.app_state).
   Dùng: SBSYNC.init({ app, perUser, getData, onRemote, label }) ; gọi SBSYNC.push() mỗi khi dữ liệu đổi.
   Bản web bắt buộc đăng nhập; quyền lấy từ app_members + app_roles. Chạy trong Claude thì chỉ lưu trên máy. */
(function () {
  const C = window.PMO_CONFIG || window.APP_CONFIG || {};
  const cid = Math.random().toString(36).slice(2) + Date.now().toString(36);
  let sb = null, opt = null, scope = null, canWrite = false, timer = null, ready = false, email = "", lastAt = null, statusText = "", ME = null, base = {}, at = 0, writing = 0;
  const PERMS = { view: "Xem dữ liệu", plan: "Xếp roster, duyệt nghỉ", target: "Target và giao bàn", revenue: "Nhập doanh thu", payroll: "Giờ công và lương", staff: "Hồ sơ nhân sự", floor: "Sơ đồ chỗ ngồi", outlet: "Thiết lập outlet", request: "Gửi đơn nghỉ, đổi ca", users: "Người dùng và vai trò" };
  // Phần dữ liệu nào cần quyền nào, giống hàm roster_keep trên máy chủ
  const NEED = { roster: "plan outlet", leave: "plan", cut: "plan outlet", pub: "plan", req: "plan request", assign: "target floor", zoneW: "target floor outlet", up: "target outlet", rev: "revenue", att: "payroll", staff: "staff", tables: "floor outlet", zones: "floor", ttypes: "outlet", tpl: "outlet", parts: "outlet", levels: "outlet", outlet: "outlet" };
  const can = p => !!ME && ME.perms.includes(p), locked = () => ME ? Object.keys(NEED).filter(k => !NEED[k].split(" ").some(can)) : [];
  const toast = m => { let t = document.getElementById("sbt"); if (!t) { t = document.createElement("div"); t.id = "sbt"; } const open = [...document.querySelectorAll("dialog[open]")].pop(); (open || document.body).append(t); t.textContent = m; t.style.display = "block"; clearTimeout(t._t); t._t = setTimeout(() => t.style.display = "none", 3500); };
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function css() {
    const s = document.createElement("style");
    s.textContent = `#sbx{position:relative}#sbx:not(#sbhost #sbx){position:fixed;right:12px;bottom:12px;z-index:9999}
#sbx .chip{background:none;border:0;border-radius:9px;padding:0 10px;cursor:pointer;display:flex;flex-direction:row;gap:8px;align-items:center;min-height:42px;font:inherit;font-size:14px;color:var(--mut)}#sbx .chip:hover{background:var(--soft)}
#sbx .dot{width:9px;height:9px;border-radius:50%;margin:0;background:var(--mut)}#sbx .dot.ok{background:var(--ok)}#sbx .dot.wait{background:var(--warn)}#sbx .dot.err{background:var(--bad)}
#sbx .pn{position:absolute;right:0;top:48px;z-index:30;width:min(320px,calc(100vw - 32px));background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px;box-shadow:0 14px 34px rgb(5 20 12/.2);display:none;overflow-wrap:anywhere}#sbx:not(#sbhost #sbx) .pn{top:auto;bottom:48px}
#sbx .pn.open{display:block}
#sbt{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:12px 18px;border-radius:10px;font-weight:550;z-index:9999;display:none;max-width:92vw}
#sbx .m{color:var(--mut);font-size:14px;margin:4px 0 0}
@media(max-width:600px){#sbx .chip{padding:0 4px}#sbx .chip time{display:none}}`;
    document.head.appendChild(s);
  }
  function ui() {
    let el = document.getElementById("sbx");
    if (!el) { css(); el = document.createElement("div"); el.id = "sbx"; (document.getElementById("sbhost") || document.body).appendChild(el); el.addEventListener("click", onClick);
      document.addEventListener("click", e => { if (!e.target.closest("#sbx")) el.querySelector(".pn").classList.remove("open"); });
      document.addEventListener("keydown", e => { if (e.key === "Escape") el.querySelector(".pn").classList.remove("open"); }); }
    const st = !sb ? "" : !email ? "off" : !scope ? "err" : canWrite ? (timer ? "wait" : "ok") : "ok";
    const label = !email ? "Đăng nhập để đồng bộ" : !scope ? "Chưa được cấp quyền" : timer ? "Đang lưu…" : (canWrite ? "Đã đồng bộ" : "Chỉ xem");
    const open = el.querySelector(".pn")?.classList.contains("open");
    el.innerHTML = `<div class="pn${open ? " open" : ""}"><b>${esc(email)}</b>${ME ? `<p class="m">${esc(ME.roleName)}</p>` : ""}<p class="m">${esc(statusText || (canWrite ? "Dữ liệu được lưu lên máy chủ và đồng bộ giữa các máy." : "Tài khoản chỉ có quyền xem."))}</p><div style="margin-top:12px;display:flex;gap:8px"><button class="btn s" data-a="pw">Đổi mật khẩu</button><button class="btn s" data-a="out">Đăng xuất</button></div></div>
      <button class="chip" data-a="tog" aria-expanded="${!!open}"><span class="dot ${st}"></span>${esc(label)}${email && scope && !timer && lastAt ? `<time>${lastAt.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}</time>` : ""}</button>`;
  }
  function onClick(e) {
    const a = e.target.closest("[data-a]")?.dataset.a;
    if (a === "tog") { const o = document.querySelector("#sbx .pn").classList.toggle("open"); document.querySelector("#sbx .chip").setAttribute("aria-expanded", o); }
    if (a === "pw") ACCESS.password(sb, email, false, toast);
    if (a === "out") (timer ? (clearTimeout(timer), write()) : Promise.resolve()).then(() => sb.auth.signOut({ scope: "local" })).then(() => location.reload());
  }
  async function pull(first) {
    const { data, error } = await sb.from("app_state").select("data,updated_at").eq("app", opt.app).eq("scope", scope).maybeSingle();
    if (error) throw new Error("Không đọc được dữ liệu. Kiểm tra mạng rồi thử lại.");
    if (data && data.data) { at = +new Date(data.updated_at); opt.onRemote(data.data, !!first); lastAt = new Date(); }
    else if (canWrite) await write();
    ready = true; ui();
  }
  async function write() {
    timer = null;
    if (!canWrite) return;
    const d = Object.assign({}, opt.getData(), { _cid: cid });
    const now = new Date(), old = at; at = +now; writing++;
    const { error } = await sb.from("app_state").upsert({ app: opt.app, scope, data: d, updated_at: now.toISOString() });
    writing--; if (error && at === +now) at = old;
    if (error) statusText = "Không lưu được: " + error.message; else { statusText = ""; lastAt = new Date(); }
    ui();
  }
  // Tải lại nếu máy chủ có bản khác bản đang giữ trên máy này
  async function refresh() {
    if (!ready || writing) return;
    try {
      const { data } = await sb.from("app_state").select("updated_at").eq("app", opt.app).eq("scope", scope).maybeSingle();
      if (data && !writing && +new Date(data.updated_at) !== at) await pull(false);
    } catch (e) { console.error(e); }
  }
  function push() {
    if (!ready || !canWrite) return;
    clearTimeout(timer); timer = setTimeout(write, 1500); ui();
  }
  async function init(o) {
    opt = o;
    if (window.claude || !window.supabase || !C.SUPABASE_URL || !C.SUPABASE_ANON_KEY) return;
    sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY);
    const { data: { session } } = await sb.auth.getSession();
    if (!session) { ACCESS.login(ACCESS.gate(), sb, "Đăng nhập " + (o.label || "")); return; }
    const box = (h, p, b) => { const g = ACCESS.gate(`<div class="ax-in"><h1>${esc(h)}</h1>${p ? `<p>${esc(p)}</p>` : ""}${b ? `<button class="ax-b p">${esc(b)}</button>` : ""}</div>`); return g.querySelector("button"); };
    box("Đang tải dữ liệu…");
    email = session.user.email || "";
    try {
      if (o.perUser) { scope = session.user.id; canWrite = true; }
      else {
        ME = await ACCESS.me(sb, o.app, "app_members", email);
        if (!ME || !can("view")) { box("Chưa được cấp quyền", email + " chưa có trong danh sách người dùng. Liên hệ quản trị để được thêm.", "Đăng nhập email khác").onclick = () => sb.auth.signOut({ scope: "local" }).then(() => location.reload()); return; }
        scope = "main"; canWrite = ME.perms.some(p => p !== "view" && p !== "users");
      }
      await pull(true);
    } catch (e) { scope = null; box("Không tải được dữ liệu", e.message, "Thử lại").onclick = () => location.reload(); return; }
    document.querySelector(".ax-gate")?.remove(); ui(); ACCESS.askFirst(sb, session, toast);
    sb.channel("app_state_" + o.app).on("postgres_changes", { event: "*", schema: "public", table: "app_state", filter: "app=eq." + o.app }, p => {
      const r = p.new; if (!r || r.scope !== scope) return;
      if (!r.data) return refresh();   // bản ghi quá 1 MB: Supabase chỉ báo có thay đổi, không gửi nội dung
      if (r.data._cid === cid) return;
      at = +new Date(r.updated_at); opt.onRemote(r.data, false); lastAt = new Date(); ui();
    }).subscribe();
    document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });   // mở lại máy hoặc tab: lấy bản mới trước khi sửa
    addEventListener("beforeunload", () => { if (timer) write(); });
  }
  // Ghi nhớ phần chỉ được xem; nếu bị sửa trên máy thì trả lại như cũ
  function setBase(S) { base = {}; for (const k of locked()) base[k] = JSON.stringify(S[k]); }
  function guard(S) { let n = 0; if (scope && ready) for (const k in base) if (JSON.stringify(S[k]) !== base[k]) { S[k] = base[k] === undefined ? undefined : JSON.parse(base[k]); n++; } return n > 0; }
  const settings = (el, tab) => ACCESS.settings(el, tab, { sb, app: opt.app, table: "app_members", me: email, role: ME.role, perms: PERMS, toast });
  window.SBSYNC = { init, push, can, setBase, guard, settings, get full() { return !scope || !locked().length; }, get on() { return !!scope; } };
})();
