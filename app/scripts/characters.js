const canvas = document.getElementById('hanziCanvas');
const ctx = canvas.getContext('2d');
const select = document.getElementById('charSelect');
const hint = document.getElementById('charHint');
const scoreText = document.getElementById('scoreText');
let drawing = false;
let userInk = 0;

window.HQ_DATA.hanzi.forEach((item, i) => {
  const option = document.createElement('option');
  option.value = i;
  option.textContent = `${item.char} — ${item.pinyin}`;
  select.appendChild(option);
});

function drawTemplate() {
  const item = window.HQ_DATA.hanzi[Number(select.value) || 0];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#0b1020';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = '260px sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(item.char, 210, 220);

  ctx.strokeStyle = '#60a5fa';
  ctx.lineWidth = 4;
  hint.textContent = `Иероглиф: ${item.char} (${item.pinyin}) — ${item.meaning}`;
  scoreText.textContent = '';
  userInk = 0;
}

canvas.addEventListener('mousedown', () => {
  drawing = true;
  ctx.beginPath();
});

canvas.addEventListener('mousemove', (e) => {
  if (!drawing) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  ctx.lineTo(x, y);
  ctx.stroke();
  userInk++;
});

['mouseup', 'mouseleave'].forEach((ev) => {
  canvas.addEventListener(ev, () => drawing = false);
});

document.getElementById('clearBtn').addEventListener('click', drawTemplate);
select.addEventListener('change', drawTemplate);

document.getElementById('checkBtn').addEventListener('click', () => {
  const score = Math.max(20, Math.min(100, Math.round(userInk / 9)));
  scoreText.textContent = `Твоя аккуратность: ${score}/100. ${score > 70 ? 'Классный контроль штриха!' : 'Попробуй вести штрихи плавнее.'}`;
});

drawTemplate();
