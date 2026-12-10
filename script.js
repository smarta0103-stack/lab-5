const info = {
  platform: navigator.platform,
  userAgent: navigator.userAgent,
  language: navigator.language
};
localStorage.setItem('systemInfo', JSON.stringify(info));
const saved = JSON.parse(localStorage.getItem('systemInfo'));
document.getElementById('sys_info').textContent = `${saved.platform} | ${saved.language} | ${saved.userAgent}`;

const commentsBox = document.getElementById('comments');
fetch('https://jsonplaceholder.typicode.com/posts/20/comments')
  .then(res => res.json())
  .then(comments => {
    comments.forEach(comment => {
      const card = document.createElement('article');
      card.className = 'review-item';
      card.innerHTML = `
        <h3>${comment.name}</h3>
        <small>${comment.email}</small>
        <p>${comment.body}</p>
      `;
      commentsBox.appendChild(card);
    });
  });

const modal = document.getElementById('feedback-modal');
const closeBtn = document.getElementById('close-modal');
setTimeout(() => modal.classList.add('show'), 60000);
closeBtn.addEventListener('click', () => modal.classList.remove('show'));

const themeBtn = document.getElementById('theme-toggle');
function updateThemeButton() {
  themeBtn.textContent = document.body.classList.contains('night-theme') ? '☀️ Денна тема' : '🌙 Нічна тема';
}

const hour = new Date().getHours();
if (hour < 7 || hour >= 21) {
  document.body.classList.add('night-theme');
}
updateThemeButton();

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('night-theme');
  updateThemeButton();
});
