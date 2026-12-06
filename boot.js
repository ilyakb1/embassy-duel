const config = JSON.parse(document.getElementById('godot-config').textContent);
config.canvas = document.getElementById('canvas');
const engine = new Engine(config);
engine.startGame().then(() => { document.body.dataset.booted = 'true'; }).catch((err) => { console.error('BOOT_FAIL ' + err); });
document.addEventListener('securitypolicyviolation', (e) => {
  console.error('CSP_VIOLATION ' + e.violatedDirective + ' ' + e.blockedURI);
});
