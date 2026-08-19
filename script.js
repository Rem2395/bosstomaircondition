const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const readableFont = document.createElement('link');
readableFont.rel = 'stylesheet';
readableFont.href = 'https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;500;600;700;800&display=swap';
document.head.appendChild(readableFont);
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    siteNav.classList.toggle('open');
    menuToggle.classList.toggle('open');
  });
}

document.querySelectorAll('.year').forEach((year) => { year.textContent = new Date().getFullYear(); });

const additionalGalleryAssets = [
  '731137829_122281595594149562_5256267994701799538_n.jpg',
  '732654865_122281595576149562_3057434556367017164_n.jpg',
  '740286397_122283474140149562_4367836425600735710_n.jpg',
  '740698739_122283474182149562_6254969541848517412_n.jpg',
  '741081592_122283333302149562_3764440259669249291_n.jpg',
  '747988434_122285094464149562_5932468710747414655_n.jpg',
  '754758300_122286631346149562_8270268760630015209_n.jpg',
  '758427179_122286631274149562_3778030441073556287_n.jpg',
  '759809916_122287297862149562_1985444535148125226_n.jpg',
  '760819798_122287297814149562_1520021541597037029_n.jpg',
  '762998292_122288046572149562_4589610515595420257_n.jpg',
  '764036704_122288046554149562_6407700467417628789_n.jpg',
  '767068671_122288398760149562_4872280405227012770_n.jpg',
  '767161507_122288046746149562_8334367723342569775_n.jpg',
  '767222333_122288398820149562_7999548024556308865_n.jpg',
  '767300938_122288045612149562_524818772304945998_n.jpg',
  '767388545_122288046518149562_8848198798349510745_n.jpg',
  '768205686_122288045978149562_4765892360665194750_n.jpg',
  '772664477_122288779484149562_5696878384754784775_n.jpg',
  '773416767_122288779514149562_6427784702981650607_n.jpg'
];
const galleryGrid = document.querySelector('.gallery-grid');
if (galleryGrid) {
  additionalGalleryAssets.forEach((asset, index) => {
    const figure = document.createElement('figure');
    figure.className = `gallery-item reveal${index % 6 === 0 ? ' wide' : ''}`;
    figure.dataset.type = index % 2 === 0 ? 'installation' : 'repair';
    figure.innerHTML = `<img src="Boss tom image assets/${asset}" alt="Boss Tom air-conditioning service project"><figcaption><span>${figure.dataset.type} / service visit</span><strong>Comfort, carefully looked after</strong></figcaption>`;
    galleryGrid.appendChild(figure);
  });
  const galleryCount = galleryGrid.querySelectorAll('.gallery-item').length;
  const galleryStat = document.querySelector('.gallery-stat strong');
  if (galleryStat) galleryStat.textContent = `01—${String(galleryCount).padStart(2, '0')}`;
}

const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach((item) => observer.observe(item));

const filterButtons = document.querySelectorAll('.filter');
const galleryItems = document.querySelectorAll('.gallery-item');
filterButtons.forEach((button) => button.addEventListener('click', () => {
  filterButtons.forEach((item) => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  galleryItems.forEach((item) => { item.hidden = filter !== 'all' && item.dataset.type !== filter; });
}));

const hiddenTestimonials = [...document.querySelectorAll('.hidden-testimonials article')];
const sliderButtons = document.querySelectorAll('.slider-btn');
const featuredTestimonial = document.querySelector('.featured-testimonial');
let testimonialIndex = 0;
sliderButtons.forEach((button) => button.addEventListener('click', () => {
  if (!featuredTestimonial || !hiddenTestimonials.length) return;
  testimonialIndex = button.dataset.direction === 'next' ? (testimonialIndex + 1) % hiddenTestimonials.length : (testimonialIndex - 1 + hiddenTestimonials.length) % hiddenTestimonials.length;
  const item = hiddenTestimonials[testimonialIndex];
  featuredTestimonial.querySelector('p').textContent = item.dataset.quote;
  featuredTestimonial.querySelector('.client-avatar').textContent = item.dataset.initials;
  featuredTestimonial.querySelector('strong').textContent = item.dataset.name;
  featuredTestimonial.querySelector('small').textContent = item.dataset.role;
}));

function submitForm(event) {
  event.preventDefault();
  const note = document.querySelector('#form-note');
  note.textContent = 'Thanks — your enquiry is ready to send. Tom will be in touch shortly.';
  event.target.reset();
  return false;
}
