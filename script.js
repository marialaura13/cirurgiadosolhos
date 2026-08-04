const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
const modal = document.querySelector('.info-modal');

window.addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 20));
toggle.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  mobileNav.setAttribute('aria-hidden', !open);
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mobileNav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

const details = {
  catarata: ['Catarata', 'A catarata acontece quando o cristalino, a lente natural do olho, perde transparência. A avaliação oftalmológica define o momento adequado e a melhor estratégia para recuperar a qualidade da visão.'],
  refrativa: ['Cirurgia Refrativa', 'A cirurgia refrativa utiliza laser para corrigir miopia, hipermetropia e astigmatismo. Exames detalhados são essenciais para confirmar se o procedimento é indicado e seguro para cada paciente.'],
  ceratocone: ['Ceratocone', 'O ceratocone altera a curvatura e a espessura da córnea. O diagnóstico precoce permite acompanhar a evolução e escolher entre correção óptica e tratamentos para estabilização.'],
  transplante: ['Transplante de Córnea', 'Quando a córnea perde transparência ou regularidade de forma importante, o transplante pode ser indicado. Existem diferentes técnicas, definidas conforme a camada comprometida.'],
  pterigio: ['Pterígio', 'O pterígio é um crescimento da conjuntiva sobre a córnea. Quando causa desconforto, inflamações recorrentes, alteração visual ou incômodo estético, pode haver indicação cirúrgica.'],
  geral: ['Oftalmologia Geral', 'Consultas periódicas ajudam a detectar alterações silenciosas e cuidar de miopia, astigmatismo, hipermetropia, presbiopia, alergias e adaptação de lentes de contato.']
};
document.querySelectorAll('[data-modal]').forEach(button => button.addEventListener('click', () => {
  const [title, text] = details[button.dataset.modal];
  modal.querySelector('h2').textContent = title;
  modal.querySelector('p').textContent = text;
  modal.showModal();
}));
modal.querySelector('.modal-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => {
  const box = modal.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) modal.close();
});

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
document.getElementById('year').textContent = new Date().getFullYear();

/*
 * Reels customizados
 * Para publicar novos itens, substitua thumbnail, video e instagramUrl.
 * O campo video é opcional; quando vazio, o card utiliza somente a capa.
 */
const reels = [
  {
    title: 'Primeiro transplante de córnea de Guaratinguetá',
    thumbnail: 'images/reels/01-DIZLL_augm3.jpg',
    video: 'images/reels/01-DIZLL_augm3.mp4',
    instagramUrl: 'https://www.instagram.com/reel/DIZLL_augm3/'
  },
  {
    title: 'Catarata operada pode voltar?',
    thumbnail: 'images/reels/02-DQ65g7uDXbU.jpg',
    video: 'images/reels/02-DQ65g7uDXbU.mp4',
    instagramUrl: 'https://www.instagram.com/reel/DQ65g7uDXbU/'
  },
  {
    title: '5 minutos que podem transformar sua visão',
    thumbnail: 'images/reels/03-DUqQfLQjddQ.jpg',
    video: 'images/reels/03-DUqQfLQjddQ.mp4',
    instagramUrl: 'https://www.instagram.com/reel/DUqQfLQjddQ/'
  },
  {
    title: 'Um dia dedicado ao cuidado da visão',
    thumbnail: 'images/reels/04-DaQfDHTu9NT.jpg',
    video: 'images/reels/04-DaQfDHTu9NT.mp4',
    instagramUrl: 'https://www.instagram.com/reel/DaQfDHTu9NT/'
  },
  {
    title: 'Visão e concursos militares: o que você precisa saber',
    thumbnail: 'images/reels/05-DaRL0TAphVC.jpg',
    video: 'images/reels/05-DaRL0TAphVC.mp4',
    instagramUrl: 'https://www.instagram.com/reel/DaRL0TAphVC/'
  },
  {
    title: 'Doenças da visão que hoje podem ser tratadas',
    thumbnail: 'images/reels/06-Da26ajfhMM5.jpg',
    video: 'images/reels/06-Da26ajfhMM5.mp4',
    instagramUrl: 'https://www.instagram.com/reel/Da26ajfhMM5/'
  }
];

const reelsComponent = document.querySelector('[data-reels-carousel]');

if (reelsComponent) {
  const viewport = reelsComponent.querySelector('.reels-viewport');
  const track = reelsComponent.querySelector('.reels-track');
  const pagination = reelsComponent.querySelector('.reels-pagination');
  const previousButton = reelsComponent.querySelector('.reels-prev');
  const nextButton = reelsComponent.querySelector('.reels-next');
  const status = reelsComponent.querySelector('.reels-status');
  const playIcon = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 7 8 5-8 5V7Z" fill="currentColor"/></svg>';

  track.innerHTML = reels.map((reel, index) => {
    const media = reel.video
      ? `<video muted loop playsinline preload="metadata" poster="${reel.thumbnail}" src="${reel.video}"></video>`
      : reel.thumbnail
        ? `<img src="${reel.thumbnail}" alt="" loading="lazy">`
        : '';

    return `
      <a class="reel-card" href="${reel.instagramUrl}" target="_blank" rel="noopener" aria-label="${reel.title}. Assistir no Instagram">
        <div class="reel-media">
          <div class="reel-placeholder"><img src="images/logoicon.png" alt=""></div>
          ${media}
        </div>
        <div class="reel-shade"></div>
        <div class="reel-top"><span class="reel-label">Reels</span><span class="reel-number">${String(index + 1).padStart(2, '0')}</span></div>
        <span class="reel-play">${playIcon}</span>
        <div class="reel-info"><h3>${reel.title}</h3><span class="reel-watch">Assistir no Instagram <i class="icon-arrow icon-arrow-ne" aria-hidden="true"></i></span></div>
      </a>`;
  }).join('');

  const cards = [...track.querySelectorAll('.reel-card')];
  const videos = [...track.querySelectorAll('video')];
  let activePage = 0;
  let pageCount = 1;
  let itemsPerPage = 3;

  const getItemsPerPage = () => window.innerWidth <= 600 ? 1 : window.innerWidth <= 900 ? 2 : 3;
  const cardStep = () => cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap || 0);

  const renderPagination = () => {
    itemsPerPage = getItemsPerPage();
    pageCount = Math.ceil(cards.length / itemsPerPage);
    activePage = Math.min(activePage, pageCount - 1);
    pagination.innerHTML = Array.from({ length: pageCount }, (_, index) =>
      `<button class="reels-dot" type="button" aria-label="Ir para a página ${index + 1}" aria-current="${index === activePage}"></button>`
    ).join('');
    pagination.querySelectorAll('.reels-dot').forEach((dot, index) => {
      dot.addEventListener('click', () => goToPage(index));
    });
    updateControls();
  };

  const updateControls = () => {
    pagination.querySelectorAll('.reels-dot').forEach((dot, index) => {
      dot.setAttribute('aria-current', index === activePage);
    });
    previousButton.disabled = activePage === 0;
    nextButton.disabled = activePage === pageCount - 1;
    status.textContent = `Página ${activePage + 1} de ${pageCount}`;
  };

  const goToPage = page => {
    activePage = Math.max(0, Math.min(page, pageCount - 1));
    viewport.scrollTo({ left: cardStep() * itemsPerPage * activePage, behavior: 'smooth' });
    updateControls();
  };

  previousButton.addEventListener('click', () => goToPage(activePage - 1));
  nextButton.addEventListener('click', () => goToPage(activePage + 1));
  viewport.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); goToPage(activePage - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); goToPage(activePage + 1); }
  });

  let scrollTimer;
  viewport.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      activePage = Math.max(0, Math.min(Math.round(viewport.scrollLeft / (cardStep() * itemsPerPage)), pageCount - 1));
      updateControls();
    }, 80);
  }, { passive: true });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderPagination, 160);
  });

  if (videos.length) {
    const videoObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      const video = entry.target;
      if (entry.isIntersecting && entry.intersectionRatio >= .65) video.play().catch(() => {});
      else video.pause();
    }), { threshold: [.25, .65, 1] });

    videos.forEach(video => {
      videoObserver.observe(video);
      const card = video.closest('.reel-card');
      card.addEventListener('mouseenter', () => video.play().catch(() => {}));
      card.addEventListener('mouseleave', () => {
        if (video.getBoundingClientRect().left < 0 || video.getBoundingClientRect().right > innerWidth) video.pause();
      });
    });
  }

  const instagramSection = document.querySelector('.instagram-section');
  let parallaxTicking = false;
  const updateParallax = () => {
    const bounds = instagramSection.getBoundingClientRect();
    if (bounds.top < innerHeight && bounds.bottom > 0) {
      const offset = Math.max(-30, Math.min(30, (innerHeight / 2 - bounds.top) * .035));
      instagramSection.style.setProperty('--reels-parallax', `${offset}px`);
    }
    parallaxTicking = false;
  };
  window.addEventListener('scroll', () => {
    if (!parallaxTicking && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      requestAnimationFrame(updateParallax);
      parallaxTicking = true;
    }
  }, { passive: true });

  renderPagination();
  updateParallax();
}
