/* Made-up boards for ?demo. Saved only in this browser. */
(() => {
  const K = 'pmdemo-pinwall-local', q = new URLSearchParams(location.search);
  if (localStorage.getItem(K) && q.get('demo') !== 'reset') return;
  if (q.get('demo') === 'reset') for (const k of Object.keys(localStorage)) if (k.startsWith('pmdemo-')) localStorage.removeItem(k);
  const boards = {}, items = {}; let n = 0;
  const B = (id, title, color, icon, parent = 'home') => { boards[id] = { title, color, icon, parent }; items[id] = {}; };
  const I = (b, type, x, y, o = {}) => { const id = 'd' + (++n); items[b][id] = { type, x, y, z: n, at: n, by: 'demo', ...o }; return id; };
  const col = (b, title, x, y, color, kids, w = 300) => { const c = I(b, 'column', x, y, { title, w, ...(color ? { color } : {}) }); kids.forEach(([t, o], i) => I(b, t, 0, 0, { ...o, col: c, order: i + 1 })); return c; };
  const pic = (a, b, w = 640, h = 360) => 'data:image/svg+xml;base64,' + btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/></svg>`);
  const monday = (() => { const d = new Date(); d.setDate(d.getDate() + (d.getDay() === 0 ? 1 : d.getDay() === 6 ? 2 : 1 - d.getDay())); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();
  const day = k => { const d = new Date(Date.now() + k * 864e5); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

  boards.home = { title: 'Home', people: Object.fromEntries(['Sam', 'Riley', 'Alex', 'Jo', 'Casey', 'Morgan'].map((x, i) => ['p' + i, { n: x, k: i }])) }; items.home = {};
  B('b1', 'Night Shift', '#808080', 'clapperboard'); B('b2', 'Locations', '#92dbdb', 'map-pin'); B('b3', 'Casting', '#ff6ad5', 'users'); B('b4', 'Budget', '#ffd24d', 'hand-coins');
  B('b5', 'Storyboard', '#5285ff', 'layout-grid'); B('b6', 'Post', '#a970ff', 'aperture'); B('b7', 'Music Video', '#ff5757', 'txt:MV'); B('b8', 'Outreach', '#7ed957', 'mail'); B('b9', 'Festival plan 2027', '#bc843c', 'ticket'); B('b10', 'Props and wardrobe', '#d4bccc', 'package', 'b1'); B('b11', 'Empty board', '#808080', '');
  I('home', 'heading', 120, 60, { title: 'Productions', w: 420 });
  ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9', 'b11'].forEach((r, i) => I('home', 'board', 120 + (i % 5) * 160, 140 + Math.floor(i / 5) * 170, { ref: r }));
  col('home', 'This week', 960, 60, '', [['todo', { title: 'Before Friday', todos: [{ t: 'Lock the shot list', done: true }, { t: 'Confirm the diner for two nights', done: true }, { t: 'Rent the dolly and track', done: false, o: 'Riley', d: day(2) }, { t: 'Send call times', done: false, o: 'Alex', d: day(-1) }] }], ['board', { ref: 'b10' }], ['board', { ref: 'b4' }], ['note', { text: 'Rain cover is the <b>warehouse</b>, not the diner.' }]]);
  col('home', 'Pick a poster', 1290, 60, 'yellow', [['image', { src: pic('#1b2d4a', '#e39aa5'), caption: 'Navy to pink' }], ['image', { src: pic('#edb137', '#b5383a') }], ['note', { text: 'Print both at 24 x 36 and look at them from across the room.', color: 'yellow' }]]);
  col('home', 'Waiting on', 1620, 60, 'pink', [['link', { url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ', title: 'Reference: slow push in', desc: 'Watch from 1:20 for the camera move.' }], ['note', { text: 'Insurance certificate from the rental house' }]]);
  I('home', 'note', 120, 500, { w: 338, text: '<h1>Shoot rules</h1><div>Phones on silent. Nobody calls cut but the director.</div><h2>Every morning</h2><ul><li>Safety talk at the truck</li><li>Slate the <mark>scene and take</mark></li><li>Back up cards at lunch, see the <a href="https://example.com">checklist</a></li></ul><h3>Notes</h3><blockquote>If it moves and it shouldn\u2019t, use gaff tape.</blockquote>' });
  const td = I('home', 'tadas', 490, 500, { w: 440, wk: monday, p: { p0: 'Budget top sheet\nCall the diner', p1: 'Dolly and track, lens test on Thursday', p2: 'Call sheet v2', p3: '', p4: 'Wardrobe pulls for both leads', p5: '' } }); boards.home.tadas = { wk: monday, b: 'home', i: td };

  const a = I('b1', 'note', 120, 80, { w: 260, text: '<h2>Act one</h2><div>Maya takes the late shift. The jukebox plays a song nobody picked.</div>' }), b = I('b1', 'note', 470, 90, { w: 260, color: 'yellow', text: '<h2>Act two</h2><div>The same customer comes in twice.</div>' }), c = I('b1', 'note', 820, 80, { w: 260, color: 'pink', text: '<h2>Act three</h2><div>She locks the door from the outside.</div>' });
  I('b1', 'line', 0, 0, { from: a, to: b, label: 'midnight' }); I('b1', 'line', 0, 0, { from: b, to: c, color: 'red', dash: true });
  [['orange', 'Practical lights'], ['red', 'Do not cut'], ['purple', 'Dream'], ['blue', 'Exterior'], ['teal', 'Sound first'], ['green', 'Cleared'], ['dark', 'Black frame']].forEach(([k, t], i) => I('b1', 'note', 120 + i * 190, 270, { w: 168, color: k, text: t }));
  I('b1', 'db', 120, 370, { w: 700, title: 'Shot list', view: 'table', cols: {}, rows: { r1: { n: 'Wide of the diner', s: 2, o: 'Riley', d: day(-2), k: 1 }, r2: { n: 'Push in on the jukebox', s: 1, o: 'Riley', d: day(1), k: 2 }, r3: { n: 'Maya at the door', s: 0, o: 'Alex', d: day(3), k: 3 } } });
  I('b1', 'image', 860, 370, { w: 338, src: pic('#4f7d8f', '#1b2d4a'), caption: 'Diner, blue hour' });
  I('b1', 'file', 1230, 370, { w: 260, name: 'Diner still.jpg', mime: 'image/jpeg', src: pic('#edb137', '#b5383a', 1280, 720) });
  I('b1', 'toggle', 1230, 470, { w: 260, title: 'Backup plan', text: '<div>Move scene 4 to the warehouse.</div>' });
  I('b1', 'callout', 1230, 550, { w: 260, emoji: '\u26a0\ufe0f', color: 'blue', text: 'The owner needs the room back by 6 AM.' });
  I('b1', 'swatch', 860, 640, { w: 130, hex: '#b5383a' }); I('b1', 'swatch', 1010, 640, { w: 130, hex: '#4f7d8f' });
  I('b1', 'board', 1240, 680, { ref: 'b10' });
  for (let i = 0; i < 180; i++) I('b5', i % 3 ? 'note' : 'image', 60 + (i % 18) * 190, 60 + Math.floor(i / 18) * 190, i % 3 ? { w: 168, text: 'Shot ' + (i + 1) + '<div>Over the shoulder, slow push in, hold for the look.</div>', ...(i % 7 ? {} : { color: 'yellow' }) } : { w: 168, src: pic(['#1b2d4a', '#b5383a', '#edb137', '#4f7d8f'][i % 4], '#e39aa5', 320, 180) });
  localStorage.setItem(K, JSON.stringify({ boards, items })); localStorage.setItem('pmdemo-pinwall-me', JSON.stringify({ id: 'demo', name: 'Sam', color: '#b5383a' }));
})();
