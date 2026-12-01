// Hecho por Dimytron7 con ayuda de Claude y Gemini. Derechos reservados Team ARPA y asociados.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth, onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';

const firebaseConfig = {
    apiKey: 'AIzaSyDPMVy_MFKhDCvHPDuimyfMMrp9nTNSiW4',
    authDomain: 'cosmos-team-arpa.firebaseapp.com',
    projectId: 'cosmos-team-arpa',
    storageBucket: 'cosmos-team-arpa.firebasestorage.app',
    messagingSenderId: '615383418038',
    appId: '1:615383418038:web:386a0c92b19f6a2009d217'
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
auth.languageCode = 'es';

const grupo = document.getElementById('navGrupo');
const boton = document.createElement('button');
boton.type = 'button';
boton.setAttribute('aria-haspopup', 'true');
boton.setAttribute('aria-expanded', 'false');
const ICO_USER = '<svg class="ico-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 20c1-4 4-6 8-6s7 2 8 6"></path></svg>';
const FLECHA = '<svg class="mc-flecha" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const MI = (d) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>';
const OPCIONES = [
    ['Cuenta.html#progreso', 'Mi progreso', MI('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>')],
    ['Cuenta.html#logros', 'Mis logros', MI('<polygon points="12 3 14.8 9 21 9.7 16.3 14 17.6 20.5 12 17.2 6.4 20.5 7.7 14 3 9.7 9.2 9"/>')],
    ['Cuenta.html#favoritos', 'Mis favoritos', MI('<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>')],
    null,
    ['Cuenta.html#ajustes', 'Administrar cuenta', MI('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>')]
];
const panel = document.createElement('div');
panel.className = 'mc-panel';
panel.setAttribute('role', 'menu');
panel.hidden = true;
let usuario = null;

function cerrar() { panel.hidden = true; boton.setAttribute('aria-expanded', 'false'); }

function armarPanel(u) {
    const nombre = u.displayName || (u.email || '').split('@')[0] || 'Mi cuenta';
    const foto = u.photoURL ? '<img src="' + u.photoURL + '" alt="" referrerpolicy="no-referrer">' : nombre.charAt(0).toUpperCase();
    panel.innerHTML = '<div class="mc-cab"><span class="ct-foto">' + foto + '</span><div><b></b><small></small></div></div>' +
        OPCIONES.map((o) => o ? '<a role="menuitem" href="' + o[0] + '">' + o[2] + o[1] + '</a>' : '<hr>').join('') +
        '<button type="button" role="menuitem" class="mc-salir">' + MI('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>') + 'Cerrar sesión</button>';
    panel.querySelector('b').textContent = nombre;
    panel.querySelector('small').textContent = u.email || '';
    panel.querySelector('.mc-salir').addEventListener('click', async () => { cerrar(); await signOut(auth); });
}

boton.addEventListener('click', (e) => {
    if (!usuario) {
        const actual = location.pathname.split('/').pop() || 'Cosmos.html';
        location.href = 'Login.html?volver=' + encodeURIComponent(actual);
        return;
    }
    e.stopPropagation();
    if (!panel.hidden) return cerrar();
    const r = boton.getBoundingClientRect();
    panel.hidden = false;
    panel.style.top = (r.bottom + 8) + 'px';
    panel.style.left = Math.max(8, Math.min(window.innerWidth - panel.offsetWidth - 8, r.right - panel.offsetWidth)) + 'px';
    boton.setAttribute('aria-expanded', 'true');
});
document.addEventListener('click', (e) => { if (!panel.contains(e.target)) cerrar(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar(); });
window.addEventListener('scroll', cerrar, { passive: true });
window.addEventListener('resize', cerrar);

if (grupo) { grupo.appendChild(boton); document.body.appendChild(panel); }
boton.innerHTML = ICO_USER + '<span>Entrar</span>';

onAuthStateChanged(auth, (u) => {
    usuario = u;
    window.CosmosAuth = { usuario: u, auth };
    cerrar();
    if (u) {
        armarPanel(u);
        boton.innerHTML = ICO_USER + '<span></span>' + FLECHA;
        boton.querySelector('span').textContent = (u.displayName || (u.email || '').split('@')[0] || 'Mi cuenta').split(' ')[0];
    } else {
        boton.innerHTML = ICO_USER + '<span>Entrar</span>';
    }
    document.dispatchEvent(new CustomEvent('cosmos-auth', { detail: { usuario: u } }));
});
