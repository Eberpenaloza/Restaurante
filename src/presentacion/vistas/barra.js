// Barra con el usuario y el botón "Cerrar sesión", que se inyecta en index.html
module.exports = `
<div style="position:fixed;top:12px;right:20px;z-index:9999;display:flex;gap:12px;align-items:center;font:14px system-ui,sans-serif;color:#f1e6e8">
  <span id="sesion-usuario"></span>
  <button id="sesion-salir" style="background:#a8680f;color:#fff;border:0;border-radius:6px;padding:8px 14px;font:inherit;cursor:pointer">Cerrar sesión</button>
</div>
<script>
(() => {
  const f = window.fetch;
  window.fetch = async (...a) => { const r = await f(...a); if (r.status === 401) location.href = '/login'; return r; };
  f('/api/me').then(r => r.json()).then(u => { document.getElementById('sesion-usuario').textContent = (u.nombre || u.usuario) + ' · ' + u.rol; });
  document.getElementById('sesion-salir').onclick = () => f('/logout', {method: 'POST'}).then(() => location.href = '/login');
})();
</script>`;
