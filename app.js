const toast = document.querySelector('#toast');
function announce(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2800);
}
document.querySelector('#briefBtn').addEventListener('click', () => announce('已生成今日 AI 运营简报'));
document.querySelector('#actionBtn').addEventListener('click', () => announce('行动方案已加入待办优先级'));
document.querySelectorAll('.segmented button').forEach((button) => button.addEventListener('click', () => {
  document.querySelector('.segmented .selected').classList.remove('selected');
  button.classList.add('selected');
  announce(`已切换至${button.textContent}视图`);
}));
