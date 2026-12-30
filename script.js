/*
 * 先在 Supabase 建立專案，將 Project URL 與 anon/publishable key 填入下方。
 * 若尚未設定，頁面仍可展示範例祝福，但不同手機之間不會同步。
 */
const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY";
const TABLE = "blessings";

const form = document.getElementById("blessingForm");
const wall = document.getElementById("blessingWall");
const status = document.getElementById("formStatus");
const wallStatus = document.getElementById("wallStatus");
const submitBtn = document.getElementById("submitBtn");
const configured = SUPABASE_URL.startsWith("https://") && !SUPABASE_ANON_KEY.startsWith("YOUR_");
let db = null;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function renderBlessings(items) {
  wall.innerHTML = "";
  if (!items.length) {
    wall.innerHTML = '<p class="empty-note">第一份祝福，等候您來寫下。</p>';
    return;
  }
  items.forEach(item => {
    const card = document.createElement("article");
    card.className = "blessing-card";
    card.innerHTML = `<span class="card-lotus">❀</span><p>${escapeHTML(item.message)}</p><strong>${escapeHTML(item.name)}</strong>`;
    wall.appendChild(card);
  });
}
async function loadBlessings() {
  if (!db) return;
  const { data, error } = await db.from(TABLE).select("id,name,message,created_at").order("created_at", {ascending:false}).limit(100);
  if (error) {
    wallStatus.innerHTML = '<span class="status-dot"></span>祝福牆連線中，請稍後重試';
    console.error(error);
    return;
  }
  renderBlessings(data || []);
  wallStatus.innerHTML = '<span class="status-dot"></span>祝福牆同步中 · 最新 100 份祝福';
}
if (configured && window.supabase) {
  db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  loadBlessings();
  db.channel("public-blessings")
    .on("postgres_changes", {event:"INSERT",schema:"public",table:TABLE}, () => loadBlessings())
    .subscribe();
  // Polling fallback also keeps the wall fresh if realtime publication is not enabled.
  setInterval(loadBlessings, 10000);
} else {
  wallStatus.innerHTML = '<span class="status-dot"></span>預覽模式：完成 Supabase 設定後即可跨手機即時同步';
}
form.addEventListener("submit", async event => {
  event.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const message = document.getElementById("guestMessage").value.trim();
  if (!name || !message) return;
  if (!db) {
    status.textContent = "目前是預覽模式。請先完成 Supabase 設定，祝福才能儲存並同步到大螢幕。";
    return;
  }
  submitBtn.disabled = true;
  submitBtn.textContent = "送出中…";
  const { error } = await db.from(TABLE).insert([{name, message}]);
  submitBtn.disabled = false;
  submitBtn.innerHTML = '送出祝福 <span>✧</span>';
  if (error) {
    status.textContent = "送出未成功，請稍後再試。";
    console.error(error);
    return;
  }
  form.reset();
  status.textContent = "祝福已送出，感謝您的心意！";
  await loadBlessings();
});