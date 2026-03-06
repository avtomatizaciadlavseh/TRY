const avatarGrid = document.getElementById('avatarGrid');
const form = document.getElementById('registerForm');
let selectedAvatar = null;

function avatarSvg(seedColor) {
  return `
  <svg viewBox="0 0 160 140" class="avatar-svg" aria-hidden="true">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${seedColor}"/><stop offset="100%" stop-color="#1f2937"/></linearGradient></defs>
    <ellipse cx="80" cy="75" rx="46" ry="42" fill="url(#g)"/>
    <circle cx="64" cy="70" r="8" fill="#fff"/><circle cx="96" cy="70" r="8" fill="#fff"/>
    <circle cx="64" cy="70" r="3" fill="#111"/><circle cx="96" cy="70" r="3" fill="#111"/>
    <path d="M75 85 Q80 92 85 85" stroke="#111" stroke-width="3" fill="none"/>
    <polygon points="42,48 58,25 65,52" fill="${seedColor}"/><polygon points="118,48 102,25 95,52" fill="${seedColor}"/>
    <circle cx="50" cy="88" r="5" fill="#fca5a5"/><circle cx="110" cy="88" r="5" fill="#fca5a5"/>
  </svg>`;
}

window.HQ_DATA.avatars.forEach((avatar) => {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'avatar-card';
  card.innerHTML = `${avatarSvg(avatar.color)}<h4>${avatar.name}</h4><p>${avatar.animal}</p>`;
  card.addEventListener('click', () => {
    document.querySelectorAll('.avatar-card').forEach((el) => el.classList.remove('selected'));
    card.classList.add('selected');
    selectedAvatar = avatar;
  });
  avatarGrid.appendChild(card);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!selectedAvatar) {
    alert('Сначала выбери аватара 🐾');
    return;
  }

  const profile = {
    nickname: document.getElementById('nickname').value,
    goal: document.getElementById('goal').value,
    avatar: selectedAvatar,
    xp: 0
  };

  localStorage.setItem('hq_profile', JSON.stringify(profile));
  window.location.href = 'lessons.html';
});
