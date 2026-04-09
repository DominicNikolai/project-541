document.body.addEventListener('click', () => {
  const INNER = document.body.innerHTML;
  document.body.innerHTML = '';
  requestAnimationFrame(() => {
    document.body.innerHTML = INNER;
  });
});
