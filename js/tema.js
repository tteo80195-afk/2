// Tema ir trumpi pranešimai: reikalingi iškart, tad gyvena atskirai nuo nustatymų ekrano.
import { h } from './ui.js';
import { b } from './busena.js';

export function taikykTema() {
  const { tema, sriftas } = b.nustatymai, r = document.documentElement;
  const tamsi = tema === 'tamsi' || (tema === 'auto' && matchMedia('(prefers-color-scheme:dark)').matches);
  r.dataset.tema = tamsi ? 'tamsi' : 'sviesi'; r.dataset.sriftas = sriftas;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', tamsi ? '#14131d' : '#eceef5');
}

export function zinute(t, veiksmas) {
  document.querySelector('.zinute')?.remove();
  const z = h('div', { class: 'zinute', role: 'status' }, t, veiksmas && h('button', { type: 'button', onclick: () => { z.remove(); veiksmas.f(); } }, veiksmas.t));
  document.body.append(z);
  setTimeout(() => z.remove(), veiksmas ? 9000 : 4000);
}
