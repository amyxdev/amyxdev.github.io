// ==================== مدیریت تم روز و شب (آیکونی) ====================
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('themeIcon');
  if (icon) {
    icon.textContent = theme === 'light' ? '🌙' : '☀️';
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('amyx_theme', next); } catch (e) {}
}

(function initTheme() {
  let saved = 'dark';
  try {
    const t = localStorage.getItem('amyx_theme');
    if (t === 'light' || t === 'dark') saved = t;
  } catch (e) {}
  applyTheme(saved);
})();

// ==================== منوی همبرگری موبایل ====================
function toggleMobileMenu() {
  const drawer = document.getElementById('mobileDrawer');
  const btn = document.getElementById('hamburgerBtn');
  if (drawer) {
    const isOpen = drawer.classList.toggle('open');
    if (btn) btn.textContent = isOpen ? '✕' : '☰';
  }
}

function closeMobileMenu() {
  const drawer = document.getElementById('mobileDrawer');
  const btn = document.getElementById('hamburgerBtn');
  if (drawer) drawer.classList.remove('open');
  if (btn) btn.textContent = '☰';
}

// ==================== باز شدن مشخصات محصولات و حریم خصوصی در تب جدید ====================
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('a[href]').forEach(function(link) {
    const href = link.getAttribute('href') || '';
    if (
      href.includes('business.html') ||
      href.includes('hotel.html') ||
      href.includes('mytankhah.html') ||
      href.includes('/privacy')
    ) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });
});

// ==================== مودال ماشین‌حساب در صفحه اصلی ====================
function openCalcModal() {
  closeMobileMenu();
  const modal = document.getElementById('calcModal');
  if (modal) modal.classList.add('active');
}

function closeCalcModal() {
  const modal = document.getElementById('calcModal');
  if (modal) modal.classList.remove('active');
}

// ==================== پنجره بزرگ‌نمایی تصاویر ====================
function openLightbox(src) {
  const box = document.getElementById('lightboxModal');
  const img = document.getElementById('lightboxImg');
  if (box && img) {
    img.src = src;
    box.classList.add('active');
  }
}

function closeLightbox() {
  const box = document.getElementById('lightboxModal');
  if (box) box.classList.remove('active');
}

// ==================== تعویض عکس در گالری صفحات محصول ====================
function switchGallery(thumbEl, src) {
  const mainImg = document.getElementById('mainGalleryImg');
  if (mainImg) mainImg.src = src;
  document.querySelectorAll('.gallery-thumb').forEach(function(el) {
    el.classList.remove('active');
  });
  if (thumbEl) thumbEl.classList.add('active');
}

// ==================== بستن مودال‌ها و منو با دکمه Esc ====================
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeCalcModal();
    closeLightbox();
    closeMobileMenu();
  }
});

// ==================== محافظت از کپی متن و ذخیره تصاویر ====================
document.addEventListener('contextmenu', function(e) {
  e.preventDefault();
});

document.addEventListener('dragstart', function(e) {
  if (e.target && e.target.tagName === 'IMG') {
    e.preventDefault();
  }
});

document.addEventListener('copy', function(e) {
  e.preventDefault();
});

document.addEventListener('cut', function(e) {
  e.preventDefault();
});

document.addEventListener('keydown', function(e) {
  if (e.ctrlKey || e.metaKey) {
    const key = e.key.toLowerCase();
    if (key === 'c' || key === 'x' || key === 'u' || key === 's') {
      e.preventDefault();
    }
  }
});