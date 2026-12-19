const button = document.querySelector('#reveal');
const board = document.querySelector('.board');
const title = document.querySelector('#position');
const initial = title.textContent;
button.hidden = false;
button.addEventListener('click', () => {
  const solved = board.classList.toggle('solved');
  title.textContent = solved ? 'White queen g7, protected by the king on f6. Black is checkmated on h8.' : initial;
  document.querySelector('#answer').textContent = solved ? 'Queen to g7. The king protects her. Checkmate!' : 'White to move · Mate in one';
  button.textContent = solved ? 'Reset' : 'Show move';
});
