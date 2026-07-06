/**
 * NathanCodexx Barbers Shop — Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNavbar();
  initScrollAnimations();
  initGallery();
  initBookingForm();
  initBackToTop();
  initActiveNavLinks();
  initGalleryModal();
  initDatePicker();
});

/* ---- Preloader ---- */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hidden'), 600);
  });

  setTimeout(() => preloader.classList.add('hidden'), 3000);
}

/* ---- Navbar Scroll Effect ---- */
function initNavbar() {
  const navbar = document.getElementById('mainNav');
  if (!navbar) return;

  const toggleScrolled = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };

  toggleScrolled();
  window.addEventListener('scroll', toggleScrolled, { passive: true });

  document.querySelectorAll('.navbar-nav .nav-link, .navbar-brand, .btn').forEach(link => {
    link.addEventListener('click', () => {
      const collapse = document.getElementById('navbarNav');
      if (collapse?.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(collapse).hide();
      }
    });
  });
}

/* ---- Active Nav Links on Scroll ---- */
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach(section => observer.observe(section));
}

/* ---- Scroll Animations ---- */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 0.1}s`;
    observer.observe(el);
  });
}

/* ---- Gallery Filter ---- */
function initGallery() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.gallery-item');

  if (!filterBtns.length || !items.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      items.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !match);
        if (match) {
          item.querySelector('.gallery-card')?.classList.remove('visible');
          requestAnimationFrame(() => {
            item.querySelector('.gallery-card')?.classList.add('visible');
          });
        }
      });
    });
  });
}

/* ---- Gallery Modal ---- */
function initGalleryModal() {
  const modal = document.getElementById('galleryModal');
  if (!modal) return;

  modal.addEventListener('show.bs.modal', event => {
    const trigger = event.relatedTarget;
    if (!trigger) return;

    const imgSrc = trigger.dataset.img;
    const title = trigger.dataset.title;

    document.getElementById('galleryModalImg').src = imgSrc;
    document.getElementById('galleryModalImg').alt = title;
    document.getElementById('galleryModalLabel').textContent = title;
  });
}

/* ---- Booking Form ---- */
function initBookingForm() {
  const form = document.getElementById('bookingForm');
  const successAlert = document.getElementById('bookingSuccess');

  if (!form) return;

  form.addEventListener('submit', event => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    const phone = document.getElementById('phone');
    const phonePattern = /^(\+44|0)[\d\s]{10,14}$/;
    if (!phonePattern.test(phone.value.replace(/\s/g, ''))) {
      phone.setCustomValidity('Please enter a valid UK phone number.');
      form.classList.add('was-validated');
      return;
    }
    phone.setCustomValidity('');

    const formData = new FormData(form);
    const booking = Object.fromEntries(formData.entries());

    console.log('Booking submitted:', booking);

    form.classList.remove('was-validated');
    form.reset();
    initDatePicker();

    if (successAlert) {
      successAlert.classList.remove('d-none');
      successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      setTimeout(() => successAlert.classList.add('d-none'), 8000);
    }
  });

  document.getElementById('phone')?.addEventListener('input', function () {
    this.setCustomValidity('');
  });
}

/* ---- Date Picker Constraints ---- */
function initDatePicker() {
  const dateInput = document.getElementById('date');
  if (!dateInput) return;

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');

  dateInput.min = `${yyyy}-${mm}-${dd}`;

  const maxDate = new Date(today);
  maxDate.setMonth(maxDate.getMonth() + 2);
  const maxYyyy = maxDate.getFullYear();
  const maxMm = String(maxDate.getMonth() + 1).padStart(2, '0');
  const maxDd = String(maxDate.getDate()).padStart(2, '0');

  dateInput.max = `${maxYyyy}-${maxMm}-${maxDd}`;
}

/* ---- Back to Top ---- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
