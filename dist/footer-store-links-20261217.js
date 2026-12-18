// Footer store badges will receive their official URLs when supplied.
document.addEventListener('click', event => {
  if (event.target.closest('.ref-footer-download .download')) {
    event.preventDefault();
    event.stopPropagation();
  }
}, true);
