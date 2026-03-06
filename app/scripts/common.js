(function () {
  const profile = JSON.parse(localStorage.getItem('hq_profile') || '{}');
  const avatar = profile.avatar;

  if (!avatar) return;

  const coach = document.createElement('aside');
  coach.className = 'coach-widget glass';
  coach.innerHTML = `
    <div class="coach-dot" style="background:${avatar.color}"></div>
    <div>
      <p class="coach-name">${avatar.name}</p>
      <p class="coach-text">${avatar.motto}<br>Ежедневный квест ждет тебя ✨</p>
    </div>
  `;
  document.body.appendChild(coach);
})();
