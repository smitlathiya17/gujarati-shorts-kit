// Page contract: window.READY, window.render(t), window.DUR
const M = await import('./film.js');
window.DUR = await M.init();
window.render = t => M.frame(t);
window.READY = true;
