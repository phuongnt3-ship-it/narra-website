// Replace the first learning-philosophy phone with the approved source asset.
const swapPracticePhone = () => {
  const phone = document.querySelector('.about-philosophy-card:first-child img');
  if (phone && !phone.src.includes('about-phone-practice-20261217.png')) {
    phone.src = 'assets/about-phone-practice-20261217.png';
  }
};
swapPracticePhone();
new MutationObserver(swapPracticePhone).observe(document.body, { childList: true, subtree: true });
