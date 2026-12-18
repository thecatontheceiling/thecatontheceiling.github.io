export function initProjects() {
  // hacky hack for weird mouse hover bug
  const release = (e) => {
    if (e.detail > 0) e.currentTarget.blur();
  };
  for (const link of document.querySelectorAll('.project a')) {
    link.addEventListener('click', release);
    link.addEventListener('auxclick', release);
  }
}
