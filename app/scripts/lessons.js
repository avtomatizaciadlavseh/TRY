const lessonGrid = document.getElementById('lessonGrid');
const xpBar = document.getElementById('xpBar');
const xpLabel = document.getElementById('xpLabel');
const quiz = document.getElementById('toneQuiz');
const feedback = document.getElementById('quizFeedback');

const profile = JSON.parse(localStorage.getItem('hq_profile') || '{"xp":0}');
let xp = profile.xp || 0;

function renderXP() {
  const cap = 300;
  const percent = Math.min((xp / cap) * 100, 100);
  xpBar.style.width = `${percent}%`;
  xpLabel.textContent = `XP: ${xp} / ${cap}`;
}

window.HQ_DATA.lessons.forEach((lesson) => {
  const card = document.createElement('article');
  card.className = 'card glass';
  card.innerHTML = `
    <h3>${lesson.title}</h3>
    <p class="pill">${lesson.level}</p>
    <p>${lesson.description}</p>
    <button class="btn btn-small">Пройти (+${lesson.xp} XP)</button>
  `;
  card.querySelector('button').addEventListener('click', () => {
    xp += lesson.xp;
    profile.xp = xp;
    localStorage.setItem('hq_profile', JSON.stringify(profile));
    renderXP();
  });
  lessonGrid.appendChild(card);
});

[
  { text: 'мама', ok: false },
  { text: 'лошадь', ok: true },
  { text: 'ругать', ok: false },
  { text: 'конопля', ok: false }
].forEach((option) => {
  const btn = document.createElement('button');
  btn.className = 'btn btn-ghost btn-small';
  btn.textContent = option.text;
  btn.addEventListener('click', () => {
    if (option.ok) {
      feedback.textContent = 'Верно! mǎ (3-й тон) = «лошадь».';
      feedback.classList.add('good');
      xp += 20;
    } else {
      feedback.textContent = 'Почти! Подумай о ma с нисходяще-восходящей интонацией.';
      feedback.classList.remove('good');
    }
    profile.xp = xp;
    localStorage.setItem('hq_profile', JSON.stringify(profile));
    renderXP();
  });
  quiz.appendChild(btn);
});

renderXP();
