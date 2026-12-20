const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

// Show menu
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show-menu');
  });
}

// Hide menu
if (navClose) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
}

// Remove menu mobile
const navLink = document.querySelectorAll('.nav__link');

const linkAction = () => {
  const navMenu = document.getElementById('nav-menu');
  navMenu.classList.remove('show-menu');
};

navLink.forEach((n) => n.addEventListener('click', linkAction));

// Change header styles
const scrollHeader = () => {
  const header = document.getElementById('header');
  if (this.scrollY >= 50) {
    header.classList.add('scroll-header');
  } else {
    header.classList.remove('scroll-header');
  }
};

// Swiper & GSAP
const swiperHome = new Swiper('.home__swiper', {
  loop: true,
  speed: 700,
  grabCursor: true,
  parallax: true,
  effect: 'fade',
  fadeEffect: {
    crossFade: true,
  },

  navigation: {
    nextEl: '.home__next',
    prevEl: '.home__prev',
  },
});

// Juice floating
gsap.to('.home__juice', {
  y: -10,
  duration: 2,
  ease: 'sine.inOut',
  yoyo: true,
  repeat: -1,
});

/* Juice jump & jelly bounce */
swiperHome.on('slideChangeTransitionStart', () => {
  const juice = swiperHome.slides[swiperHome.activeIndex].querySelector('.home__juice');

  gsap.killTweensOf(juice, 'yPercent,scaleX,scaleY');
  gsap.set(juice, { transformOrigin: '50% 100%' });

  gsap
    .timeline()
    // Goes up a little higher, slightly stretched
    .fromTo(
      juice,
      { yPercent: 0, scaleX: 1, scaleY: 1 },
      { yPercent: -24, scaleX: 0.96, scaleY: 1.05, duration: 0.4, ease: 'power2.out' },
    )
    // Comes back down
    .to(juice, { yPercent: 0, scaleX: 1, scaleY: 1, duration: 0.28, ease: 'power2.in' })
    // Lands: subtle squash
    .to(juice, { scaleX: 1.1, scaleY: 0.93, duration: 0.1, ease: 'power1.out' })
    // Second bounce: same as the first one but subtle
    .to(juice, { yPercent: -3, scaleX: 0.98, scaleY: 1.02, duration: 0.2, ease: 'power2.out' })
    .to(juice, { yPercent: 0, scaleX: 1, scaleY: 1, duration: 0.15, ease: 'power2.in' })
    .to(juice, { scaleX: 1.04, scaleY: 0.97, duration: 0.08, ease: 'power1.out' })
    // Jelly: settles with a soft wobble
    .to(juice, {
      keyframes: { scaleX: [1.02, 0.99, 1], scaleY: [0.98, 1.01, 1] },
      duration: 0.4,
      ease: 'sine.out',
    });
});

/* Stamps explosion */
swiperHome.on('slideChangeTransitionStart', () => {
  const slide = swiperHome.slides[swiperHome.activeIndex],
    images = slide.querySelector('.home__images'),
    stamps = slide.querySelectorAll('.home__stamp'),
    slideOut = swiperHome.el.querySelector(`[data-swiper-slide-index="${swiperHome.previousRealIndex}"]`);

  gsap.killTweensOf(stamps, 'x,y,scale,rotation');

  // Leaving stamps: shrink back into the can
  if (slideOut) {
    const imagesOut = slideOut.querySelector('.home__images'),
      stampsOut = slideOut.querySelectorAll('.home__stamp');

    gsap.killTweensOf(stampsOut, 'x,y,scale,rotation');

    stampsOut.forEach((stamp, i) => {
      const x = imagesOut.offsetWidth / 2 - (stamp.offsetLeft + stamp.offsetWidth / 2),
        y = imagesOut.offsetHeight / 2 - (stamp.offsetTop + stamp.offsetHeight / 2);

      gsap.to(stamp, {
        x: x,
        y: y,
        scale: 0,
        rotation: gsap.utils.random(-90, 90),
        duration: 0.4,
        delay: i * 0.04,
        ease: 'power2.in',
      });
    });
  }

  stamps.forEach((stamp, i) => {
    // Distance from the stamp to the center of the can
    const x = images.offsetWidth / 2 - (stamp.offsetLeft + stamp.offsetWidth / 2),
      y = images.offsetHeight / 2 - (stamp.offsetTop + stamp.offsetHeight / 2);

    gsap.fromTo(
      stamp,
      { x: x, y: y, scale: 0, rotation: gsap.utils.random(-90, 90) },
      { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.8, delay: 0.55 + i * 0.06, ease: 'back.out(1.7)' },
    );
  });
});

/* Stamps floating */
gsap.utils.toArray('.home__stamp').forEach((stamp) => {
  gsap.to(stamp, {
    xPercent: gsap.utils.random(-8, 8),
    yPercent: gsap.utils.random(-12, -6),
    duration: gsap.utils.random(2.2, 3.8),
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  });
});

/* Juice sizes */
const homeSizes = document.querySelectorAll('.home__size'),
  home = document.querySelector('.home');

homeSizes.forEach((button) => {
  button.addEventListener('click', () => {
    // Active button
    homeSizes.forEach((size) => size.classList.remove('active-size'));
    button.classList.add('active-size');

    // Button pop
    gsap.fromTo(button, { scale: 0.8 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });

    // Stop any size animation that is still running
    gsap.killTweensOf(home);

    // Juice jump: jumps, changes its size in the air and squashes a little when it lands
    gsap
      .timeline()
      // Jump
      .to(home, { '--juice-y': '-40px', duration: 0.25, ease: 'power2.out' })
      // Size change in the air
      .to(home, { '--juice-scale': button.dataset.scale, duration: 0.3, ease: 'power2.inOut' }, 0.05)
      // Falls
      .to(home, { '--juice-y': '0px', duration: 0.2, ease: 'power2.in' }, 0.25)
      // Lands: squash
      .to(home, { '--juice-scale-x': 1.08, '--juice-scale-y': 0.93, duration: 0.1, ease: 'power1.out' }, '>')
      // Back to its shape
      .to(
        home,
        { '--juice-scale-x': 1, '--juice-scale-y': 1, duration: 0.5, ease: 'elastic.out(1, 0.4)' },
        '>',
      );
  });
});

/* GSAP Animations */
gsap.registerPlugin(SplitText);

/* Elements of the visible slide */
const slideIntro = swiperHome.slides[swiperHome.activeIndex],
  glowIntro = slideIntro.querySelector('.home__glow'),
  titleIntro = slideIntro.querySelector('.home__title'),
  dataIntro = slideIntro.querySelectorAll('.home__data > *'),
  juiceIntro = slideIntro.querySelector('.home__juice'),
  imagesIntro = slideIntro.querySelector('.home__images'),
  stampsIntro = slideIntro.querySelectorAll('.home__stamp'),
  sizesIntro = document.querySelector('.home__sizes');

/* Lock the slider and the sizes during the intro */
swiperHome.allowSlideNext = false;
swiperHome.allowSlidePrev = false;
swiperHome.allowTouchMove = false;
sizesIntro.style.pointerEvents = 'none';

/* Turn off the CSS transition of the social links (it blocks the opacity animation) */
gsap.set('.home__social-link', { transition: 'none' });

/* Split the title into letters */
const splitIntro = SplitText.create(titleIntro, { type: 'chars', mask: 'chars' });

const introTl = gsap.timeline({
  onComplete: () => {
    // Unlock the slider and the sizes
    swiperHome.allowSlideNext = true;
    swiperHome.allowSlidePrev = true;
    swiperHome.allowTouchMove = true;
    sizesIntro.style.pointerEvents = '';

    // Social links: back to their CSS hover transition
    gsap.set('.home__social-link', { clearProps: 'transition' });

    // Restore the title text
    splitIntro.revert();
  },
});

introTl
  // 1. Header
  .from('.nav > *', { y: -30, opacity: 0, duration: 0.6, ease: 'power2.out', stagger: 0.1 })
  // 2. Glow grows
  .from(glowIntro, { scale: 0, duration: 0.8, ease: 'power2.out' }, '-=0.2')
  // 3. Title: wave reveal from the letter J
  .from(
    splitIntro.chars,
    { yPercent: 100, duration: 0.8, ease: 'power4.out', stagger: { each: 0.1, from: 'start' } },
    '-=0.4',
  )
  .from(dataIntro, { y: 40, opacity: 0, duration: 0.6, ease: 'power2.out', stagger: 0.1 }, '-=0.3')
  .from(
    '.home__social-link',
    { opacity: 0, duration: 0.4, ease: 'power2.out', stagger: 0.03 },
    '>-0.6',
  )
  // 4. At the same time, the juice falls from above with a bounce
  .from(juiceIntro, { yPercent: -150, duration: 1.2, ease: 'bounce.out' }, '-=0.6')
  // 5. Stamps: explosion from the center of the juice
  .from(
    stampsIntro,
    {
      x: (i, stamp) => imagesIntro.offsetWidth / 2 - (stamp.offsetLeft + stamp.offsetWidth / 2),
      y: (i, stamp) => imagesIntro.offsetHeight / 2 - (stamp.offsetTop + stamp.offsetHeight / 2),
      scale: 0,
      rotation: () => gsap.utils.random(-90, 90),
      duration: 0.8,
      ease: 'back.out(1.7)',
      stagger: 0.1,
    },
    '>-0.5',
  )
  // 6. Sizes come from the right
  .from('.home__size', { x: 40, opacity: 0, duration: 0.5, ease: 'back.out(2)', stagger: 0.1 }, '>-0.6');
