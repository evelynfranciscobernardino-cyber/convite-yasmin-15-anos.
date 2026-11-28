const io = new IntersectionObserver(
    es => es.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
        }
    }),
    { threshold: .15 }
);

document.querySelectorAll('.revela').forEach((e, i) => {
    e.style.transitionDelay = (e.closest('.hero') ? i * .18 : 0) + 's';
    io.observe(e);
});

const T = new Date(2027, 0, 23, 19, 0, 0);

function tick() {
    let ms = T - Date.now();
    if (ms < 0) ms = 0;

    const p = n => String(n).padStart(2, '0');

    d.textContent = Math.floor(ms / 864e5);
    h.textContent = p(Math.floor(ms / 36e5) % 24);
    m.textContent = p(Math.floor(ms / 6e4) % 60);
    s.textContent = p(Math.floor(ms / 1e3) % 60);
}

tick();
setInterval(tick, 1000);

const ics = document.getElementById('ics');

ics.onclick = e => {
    e.preventDefault();

    const t = 'BEGIN:VCALENDAR\r\n' +
              'VERSION:2.0\r\n' +
              'BEGIN:VEVENT\r\n' +
              'DTSTART:20270123T190000\r\n' +
              'DTEND:20270123T235900\r\n' +
              'SUMMARY:15 anos da Yasmin\r\n' +
              'LOCATION:Recanto dos Amigos - PR-580 km 17\r\n' +
              'END:VEVENT\r\n' +
              'END:VCALENDAR';

    try {
        const a = document.createElement('a');
        a.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(t);
        a.download = '15-anos-yasmin.ics';
        a.click();
    } catch (x) { }
};

if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
    for (let i = 0; i < 26; i++) {
        const e = document.createElement('i');
        e.className = 's';
        e.style.left = Math.random() * 100 + '%';
        e.style.animationDuration = (10 + Math.random() * 14) + 's';
        e.style.animationDelay = (-Math.random() * 20) + 's';
        document.body.appendChild(e);
    }
}

const musica = document.getElementById('musica');
const btnMusica = document.getElementById('btn-musica');

btnMusica.onclick = () => {
    if (musica.paused) {
        musica.play();
        btnMusica.textContent = '♪ Pausar música';
    } else {
        musica.pause();
        btnMusica.textContent = '♪ Tocar música';
    }
};