const IMAGES = [
    { cat: "Landscape",    title: "Ridge Line at Dusk",      seed: "landscape-1" },
    { cat: "Portrait",     title: "Quiet Study, No. 3",      seed: "portrait-1" },
    { cat: "Street",       title: "Crossing, 5:40pm",        seed: "street-1" },
    { cat: "Architecture", title: "Concrete Interval",       seed: "architecture-1" },
    { cat: "Landscape",    title: "Low Tide",                seed: "landscape-2" },
    { cat: "Street",       title: "Vendor's Corner",         seed: "street-2" },
    { cat: "Portrait",     title: "Half Light",              seed: "portrait-2" },
    { cat: "Architecture", title: "Stairwell, East Wing",    seed: "architecture-2" },
    { cat: "Landscape",    title: "Fog Bank",                seed: "landscape-3" },
    { cat: "Portrait",     title: "Held Still",               seed: "portrait-3" },
    { cat: "Street",       title: "Rain, Unplanned",         seed: "street-3" },
    { cat: "Architecture", title: "Glass Repetition",        seed: "architecture-3" },
  ];

  const gallery = document.getElementById('gallery');
  const filtersNav = document.getElementById('filters');
  const categories = ["All", ...new Set(IMAGES.map(i => i.cat))];

  function imgUrl(seed, w, h){
    return `https://picsum.photos/seed/${seed}/${w}/${h}`;
  }

 
  categories.forEach((cat, i) => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn' + (i === 0 ? ' active' : '');
    btn.textContent = cat;
    btn.dataset.cat = cat;
    btn.addEventListener('click', () => setFilter(cat, btn));
    filtersNav.appendChild(btn);
  });

  function setFilter(cat, btnEl){
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
    document.querySelectorAll('.card').forEach(card => {
      const match = cat === 'All' || card.dataset.cat === cat;
      card.classList.toggle('hidden', !match);
    });
  }

  
  const heights = [420, 520, 380, 460, 500, 400, 540, 430];
  IMAGES.forEach((item, i) => {
    const h = heights[i % heights.length];
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.cat = item.cat;
    card.dataset.index = i;
    card.style.animationDelay = (i * 0.05) + 's';
    card.innerHTML = `
      <div class="card-media">
        <img src="${imgUrl(item.seed, 500, h)}" alt="${item.title}" loading="lazy">
        <div class="zoom-hint">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/><path d="M11 8v6M8 11h6"/>
          </svg>
        </div>
      </div>
      <div class="card-label">
        <span class="card-index">No. ${String(i + 1).padStart(2, '0')}</span>
        <p class="card-title">${item.title}</p>
        <p class="card-cat">${item.cat}</p>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(i));
    gallery.appendChild(card);
  });


  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbCat = document.getElementById('lbCat');
  const lbIndexLabel = document.getElementById('lbIndexLabel');
  const lbCounter = document.getElementById('lbCounter');
  let currentIndex = 0;

  function openLightbox(i){
    currentIndex = i;
    renderLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox(){
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderLightbox(){
    const item = IMAGES[currentIndex];
    lbImg.src = imgUrl(item.seed, 1200, 800);
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbCat.textContent = item.cat;
    lbIndexLabel.textContent = `No. ${String(currentIndex + 1).padStart(2, '0')}`;
    lbCounter.textContent = `${currentIndex + 1} / ${IMAGES.length}`;
  }

  function nextImage(){
    currentIndex = (currentIndex + 1) % IMAGES.length;
    renderLightbox();
  }

  function prevImage(){
    currentIndex = (currentIndex - 1 + IMAGES.length) % IMAGES.length;
    renderLightbox();
  }

  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbNext').addEventListener('click', nextImage);
  document.getElementById('lbPrev').addEventListener('click', prevImage);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  });
