// アンカーリンクのスムーススクロール。
// CSS の scroll-behavior: smooth で大半は対応済みだが、
// サポートが弱いブラウザのフォールバックとして JS でも明示。
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const targetId = anchor.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
