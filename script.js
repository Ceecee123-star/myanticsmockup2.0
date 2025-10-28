
// Simple countdown to Dec 31, 2025 23:59:59 local time
(function(){
  const el = document.querySelector('[data-countdown]');
  if(!el) return;
  function update(){
    const target = new Date('2025-12-31T23:59:59');
    const now = new Date();
    const diff = Math.max(0, target - now);
    const s = Math.floor(diff/1000);
    const d = Math.floor(s/86400);
    const h = Math.floor((s%86400)/3600);
    const m = Math.floor((s%3600)/60);
    const sec = Math.floor(s%60);
    el.querySelector('[data-d]').textContent = String(d);
    el.querySelector('[data-h]').textContent = String(h).padStart(2,'0');
    el.querySelector('[data-m]').textContent = String(m).padStart(2,'0');
    el.querySelector('[data-s]').textContent = String(sec).padStart(2,'0');
  }
  update();
  setInterval(update, 1000);
})();
