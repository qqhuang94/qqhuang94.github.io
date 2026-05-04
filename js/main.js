// 移动端导航切换
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // 点击导航链接后关闭菜单
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// 滚动时高亮当前导航项
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-links a');

function onScroll() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 80) current = sec.id;
  });
  links.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--color-text)' : '';
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
