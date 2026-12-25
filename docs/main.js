const $ = (s) => document.querySelector(s);
const make = (tag, props = {}, ...kids) => {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...kids);
  return el;
};

let toastTimer;
function toast(text) {
  const el = $('#toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2000);
}
async function copy(text, done) {
  try { await navigator.clipboard.writeText(text); toast(done); }
  catch (e) { window.prompt('아래 내용을 복사해 주세요', text); }
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-copy]');
  if (b) copy(b.dataset.copy, b.dataset.done);
});

/* 사진 */
const NAMES = { main: '표지 사진', middle: '중간 사진' };
function fill(box, file, name, alt) {
  if (file) box.append(make('img', { src: `${ROOT}photos/${file}`, alt }));
  else {
    box.classList.add('empty');
    box.append(make('span', {}, name, make('small', { textContent: box.classList.contains('r43') ? '가로 4:3' : box.classList.contains('r45') ? '세로 4:5' : box.classList.contains('hero') ? '세로 9:16' : '세로 3:4' })));
  }
}
document.querySelectorAll('[data-photo]').forEach((box) => {
  const key = box.dataset.photo;
  fill(box, PHOTOS[key], NAMES[key], key === 'main' ? "We're getting married! 이준하 · 김진아, 2027년 3월 20일" : '이준하와 김진아의 웨딩 사진');
});
const shots = PHOTOS.gallery.filter((p) => p.file);
PHOTOS.gallery.forEach((p, i) => {
  const box = make(p.file ? 'button' : 'div', { className: `photo ${{ wide: 'r43', solo: 'r45 solo' }[p.shape] || 'r34'}` });
  fill(box, p.file, `사진 ${i + 1}`, `웨딩 사진 ${i + 1}`);
  if (p.file) { box.type = 'button'; box.addEventListener('click', () => openViewer(shots.indexOf(p))); }
  $('#grid').append(box);
});

/* 크게 보기: 옆으로 밀어 넘긴다 */
const viewer = $('#viewer'), strip = $('#strip');
shots.forEach((p) => strip.append(make('div', {}, make('img', { src: `${ROOT}photos/${p.file}`, alt: '웨딩 사진', loading: 'lazy' }))));
const at = () => Math.round(strip.scrollLeft / strip.clientWidth);
const go = (i, behavior = 'smooth') => strip.scrollTo({ left: i * strip.clientWidth, behavior });
const count = () => {
  const i = at();
  $('#count').textContent = `${i + 1} / ${shots.length}`;
  viewer.querySelector('.prev').disabled = i === 0;
  viewer.querySelector('.next').disabled = i === shots.length - 1;
};
function openViewer(i) { viewer.showModal(); go(i, 'instant'); count(); }
strip.addEventListener('scroll', count, { passive: true });
viewer.querySelector('.prev').addEventListener('click', () => go(at() - 1));
viewer.querySelector('.next').addEventListener('click', () => go(at() + 1));
viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('keydown', (e) => {
  const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (step) { e.preventDefault(); go(at() + step); }
});

/* 연락처: 수집 봇이 소스에서 바로 읽지 못하게 가려 둔 번호를 푼다 */
document.querySelectorAll('[data-phone]').forEach((el) => {
  const n = [...atob(el.dataset.phone)].reverse().join('');
  [['tel', '전화'], ['sms', '문자']].forEach(([kind, text]) => {
    const a = make('a', { href: `${kind}:${n}`, textContent: text });
    a.setAttribute('aria-label', `${el.dataset.who}에게 ${text}`);
    el.append(a);
  });
});

/* 달력과 남은 날 */
const DAY = [2027, 2, 20];
{
  const first = new Date(DAY[0], DAY[1], 1).getDay();
  const last = new Date(DAY[0], DAY[1] + 1, 0).getDate();
  let row;
  for (let i = 0; i < Math.ceil((first + last) / 7) * 7; i++) {
    if (i % 7 === 0) $('#cal').append(row = make('tr'));
    const d = i - first + 1;
    const td = make('td', { textContent: d > 0 && d <= last ? d : '' });
    if (d === DAY[2]) { td.className = 'on'; td.setAttribute('aria-label', '20일, 결혼식'); }
    row.append(td);
  }
  const now = new Date();
  const left = Math.round((new Date(...DAY) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  $('#dday').replaceChildren(...(left > 0 ? ['준하와 진아의 결혼식이 ', make('b', { textContent: `${left}일` }), ' 남았습니다'] : [left === 0 ? '오늘 결혼합니다' : '함께해 주셔서 감사합니다']));
}

/* 계좌: 번호가 있으면 그 줄 어디를 눌러도 복사된다. 비어 있으면 예정이라고 보여 준다 */
if (typeof ACCOUNTS !== 'undefined' && $('#accounts')) {
  ACCOUNTS.forEach(({ side, people }) => {
    const ul = make('ul');
    people.forEach((p) => {
      const info = make('div', {}, make('b', { textContent: p.name }), make('span', { textContent: p.number ? `${p.bank} ${p.number}` : '계좌번호 입력 예정' }));
      if (p.number) {
        const b = make('button', { type: 'button', className: 'acct' }, info, make('i', { textContent: '복사' }));
        b.dataset.copy = `${p.bank} ${p.number}`;
        b.dataset.done = `${p.name} 계좌번호를 복사했습니다`;
        b.setAttribute('aria-label', `${p.name} ${p.bank} ${p.number} 복사`);
        ul.append(make('li', {}, b));
      } else {
        ul.append(make('li', {}, info));
      }
    });
    $('#accounts').append(make('details', {}, make('summary', { textContent: `${side} 계좌번호` }), ul));
  });
}

/* 방명록: FIREBASE.projectId가 있으면 Firestore에 저장하고 모두에게 보여 준다. 없으면 이 기기에만 저장한다. GUESTBOOK이 false면 통째로 감춘다 */
if (!GUESTBOOK) $('#book').remove();
else {
  const online = Boolean(FIREBASE && FIREBASE.projectId);
  const draw = (list) => $('#book-list').replaceChildren(...list.map((n) => make('li', {}, make('p', { textContent: n.text }), make('b', { textContent: n.name }))));
  $('#hint').textContent = online ? '남긴 글은 청첩장을 보는 모든 분께 보입니다.' : '준비 중입니다. 지금 남긴 글은 이 휴대폰에만 저장됩니다.';
  const form = $('#book-form'), send = form.querySelector('button');
  let save;
  if (online) {
    const base = 'https://www.gstatic.com/firebasejs/10.14.1/';
    const ready = Promise.all([import(`${base}firebase-app.js`), import(`${base}firebase-firestore.js`)]).then(([app, fs]) => {
      const db = fs.getFirestore(app.initializeApp(FIREBASE));
      const col = fs.collection(db, 'guestbook');
      fs.onSnapshot(fs.query(col, fs.orderBy('createdAt', 'desc'), fs.limit(50)), (snap) => draw(snap.docs.map((d) => d.data())), () => toast('방명록을 불러오지 못했습니다'));
      return (name, text) => fs.addDoc(col, { name, text, createdAt: fs.serverTimestamp() });
    });
    ready.catch(() => toast('방명록을 불러오지 못했습니다'));
    save = async (name, text) => (await ready)(name, text);
  } else {
    const KEY = 'wedding-classic-book';
    let notes = [];
    try { notes = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { notes = []; }
    draw(notes);
    save = async (name, text) => {
      notes.unshift({ name, text });
      try { localStorage.setItem(KEY, JSON.stringify(notes)); } catch (err) { /* 저장이 막히면 이번 화면에만 보인다 */ }
      draw(notes);
    };
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const name = f.get('name').trim(), text = f.get('text').trim();
    if (!name || !text) { toast('이름과 메시지를 적어 주세요'); return; }
    send.disabled = true;
    try { await save(name, text); form.reset(); toast('축하 글을 남겼습니다'); }
    catch (err) { toast('글을 남기지 못했습니다. 잠시 뒤 다시 해 주세요'); }
    send.disabled = false;
  });
}

/* 공유 */
$('#share').addEventListener('click', async () => {
  const url = location.href.split('#')[0];
  if (!navigator.share) { copy(url, '청첩장 주소를 복사했습니다'); return; }
  try { await navigator.share({ title: document.title, url }); }
  catch (e) { if (e.name !== 'AbortError') copy(url, '청첩장 주소를 복사했습니다'); }
});

/* 캘린더에 저장: 예식 시작 15:30(한국 시간)부터 한 시간으로 잡는다 */
$('#ics').addEventListener('click', () => {
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//wedding//KO', 'BEGIN:VEVENT', 'UID:wedding-20270320@sigimogi1234.github.io', 'DTSTAMP:20261221T000000Z',
    'DTSTART:20270320T063000Z', 'DTEND:20270320T073000Z', 'SUMMARY:이준하 ♥ 김진아 결혼식', 'LOCATION:명동 라루체 5층 그레이스홀 (서울특별시 중구 퇴계로18길 46)', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = make('a', { href: URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' })), download: 'wedding.ics' });
  document.body.append(a); a.click(); a.remove();
});

/* 스크롤하면 부드럽게 나타난다 */
{
  const items = document.querySelectorAll('section > *, footer > *, .photo:not(.empty), .cover > *');
  items.forEach((el) => el.classList.add('reveal'));
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add('in'));
}
