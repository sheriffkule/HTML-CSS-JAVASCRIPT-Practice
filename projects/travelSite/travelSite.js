// Open / close menu
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

// Open menu
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
  });
}

// Close menu
if (navClose) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
}

// Remove mobile menu
const navLink = document.querySelectorAll('.nav__link');

const linkAction = () => {
  const navMenu = document.getElementById('nav-menu');
  // When we click on each nav__link, we remove the show-menu class
  navMenu.classList.remove('show-menu');
};

navLink.forEach((n) => n.addEventListener('click', linkAction));

// Change header styles
const scrollHeader = () => {
  const header = document.getElementById('header');
  window.scrollY >= 50 ? header.classList.add('scroll-header') : header.classList.remove('scroll-header');
};

window.addEventListener('scroll', scrollHeader);

// Swiper tour
const swiperTour = new Swiper('.tour__swiper', {
  grabCursor: true,
  slidesPerView: 'auto',
  loop: true,
  spaceBetween: 16,
  speed: 600,

  breakpoints: {
    1150: {
      slidesPerView: 3,
      spaceBetween: 24,
    },
  },
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
});

// Show scroll up
const scrollUp = () => {
  const scrollUp = document.getElementById('scroll-up');
  // When the scroll is higher than 350 viewport height, add the show-scroll class to the a tag with the scrollup id
  window.scrollY >= 350 ? scrollUp.classList.add('show-scroll') : scrollUp.classList.remove('show-scroll');
};

window.addEventListener('scroll', scrollUp);

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Scroll section active link
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 58;
    const sectionId = section.id;
    const sectionLink = document.querySelector(`.nav__menu a[href="#${sectionId}"]`);
    if (!sectionLink) return;

    scrollY > sectionTop && scrollY <= sectionTop + sectionHeight
      ? sectionLink.classList.add('active-link')
      : sectionLink.classList.remove('active-link');
  });
};

window.addEventListener('scroll', scrollActive);

// Home background change
gsap.registerPlugin(CustomEase);
CustomEase.create('travel', '0.76, 0, 0.24, 1');

const home = document.getElementById('home');
const homeBg = document.getElementById('home-bg');
const homeNew = document.getElementById('home-new');
const homeTitle = document.querySelector('.home__title');
const homeTags = document.querySelectorAll('.home__tag');

let isAnimating = false;

// Preload the images so the first animation doesn't stutter
homeTags.forEach((tag) => (new Image().src = tag.dataset.img));

/// Create a clip-path circle (position relative to the home)
const getCircle = (radius, x, y) => `circle(${radius}px at ${x}px ${y}px)`;

const changeBackground = (tag) => {
  if (isAnimating || tag.classList.contains('active-tag')) return;
  isAnimating = true;

  // Active tag
  homeTags.forEach((t) => t.classList.remove('active-tag'));
  tag.classList.add('active-tag');

  const homeRect = home.getBoundingClientRect();
  const tagRect = tag.getBoundingClientRect();
  const w = home.offsetWidth;
  const h = home.offsetHeight;

  // 1. Small circle on top of the clicked tag
  const tagCircle = getCircle(
    tagRect.height / 2,
    tagRect.left - homeRect.left + tagRect.width / 2,
    tagRect.top - homeRect.top + tagRect.height / 2,
  );

  // 2.Floating circle in the center
  const centerCircle = getCircle(Math.min(w, h) * 0.25, w / 2, h / 2);

  // 3. Circle covers the whole home (distance to the center)
  const fullCircle = getCircle(Math.hypot(w / 2, h / 2), w / 2, h / 2);

  homeNew.src = tag.dataset.img;
  gsap.set(homeNew, { visibility: 'visible', clipPath: tagCircle });

  const tl = gsap.timeline({
    onComplete: () => {
      // The new image becomes the background
      homeBg.src = tag.dataset.img;
      homeBg
        .decode()
        .catch(() => {})
        .then(() => {
          gsap.set(homeBg, { clearProps: 'scale,filter' });
          gsap.set(homeNew, { visibility: 'hidden', clearProps: 'clipPath' });
          isAnimating = false;
        });
    },
  });

  tl.fromTo(
    homeBg,
    { scale: 1, filter: 'brightness(1)' },
    { scale: 1.2, filter: 'brightness(0.5)', duration: 1.15, ease: 'power2.in' },
  )
    .fromTo(
      homeNew,
      { clipPath: tagCircle },
      { clipPath: centerCircle, duration: 0.85, ease: 'power2.in' },
      0,
    )
    .to(homeTitle, { opacity: 0, y: -16, duration: 0.25, ease: 'power2.in' }, 0.3)
    .fromTo(
      homeNew,
      { clipPath: centerCircle },
      { clipPath: fullCircle, duration: 0.85, ease: 'travel' },
      0.85,
    )
    .to(homeTitle, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }, 0.85);
};

homeTags.forEach((tag) => tag.addEventListener('click', () => changeBackground(tag)));

// Gsap animation
gsap.registerPlugin(ScrollTrigger, SplitText);

// Reusable reveal: element goes up and appears when it enters the screen
const revealUp = (target, trigger, vars = {}) => {
  const targets = gsap.utils.toArray(target);
  const triggerElement = trigger ? document.querySelector(trigger) : targets[0];

  if (!targets.length || !triggerElement) {
    console.warn('Skipped scroll reveal: target or trigger was not found.', { target, trigger });
    return;
  }

  gsap.from(target, {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    ...vars,
    scrollTrigger: {
      trigger: triggerElement,
      start: 'top 85%',
      end: 'bottom top',
      ...vars.scrollTrigger,
    },
  });
};

const mm = gsap.matchMedia();

// Animations only if the user doesn't prefer reduced motion
mm.add('(prefers-reduced-motion: no-preference)', () => {
    /* Home (on load) */
    isAnimating = true;

    const homeSplit = homeTitle
      ? SplitText.create(homeTitle, { type: 'lines, chars', mask: 'lines' })
      : null;

    // Pulse on the second tag to show that the tags are clickable
    const pulseTag = homeTags[1];

    const tagPulse = gsap
      .timeline({ repeat: -1, repeatDelay: 2.8, paused: true })
      .fromTo(
        pulseTag,
        { boxShadow: '0 0 0 0 hsla(0, 0%, 100%, 0.6)' },
        { boxShadow: '0 0 0 12px hsla(0, 0%, 100%, 0)', duration: 1.2, ease: 'power2.out' },
      )
      .to(pulseTag, { scale: 1.05, duration: 0.3, ease: 'power2.out', yoyo: true, repeat: 1 }, 0);

    // With the first click on any tag to pulse ends and doesn't come back
    const stopPulse = () => {
      tagPulse.kill();
      gsap.set(pulseTag, { clearProps: 'scale,boxShadow' });
    };

    homeTags.forEach((tag) => tag.addEventListener('click', stopPulse, { once: true }));

    gsap
      .timeline({
        onComplete: () => {
          isAnimating = false;
          tagPulse.play();
        },
      })
      .from(homeBg, { scale: 1.2, duration: 1.8, ease: 'power2.out' }, 0)
      .from('.header', { y: -40, opacity: 0, duration: 0.8, ease: 'power3.out' }, 0.3);

    if (homeSplit) {
      gsap
        .timeline({ repeat: 0 })
        .from(homeSplit.chars, { yPercent: -100, duration: 0.8, ease: 'power3.out' }, 0.9);
    }

    gsap
      .timeline()
      .from('.home__button', { y: -40, opacity: 0, duration: 0.6, ease: 'power3.out' }, 0.9)
      .from('.home__profile', { y: -40, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'back.out' }, 1)
      .from('.home__booked', { y: -40, opacity: 0, duration: 0.5, ease: 'power3.out' }, 1.2)
      .from('.home__tag', { y: -40, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'back.out' }, 1.4);

    // Section subtitles and titles (lines with mask)
    // Experience is excluded: its texts enter after the image reveal
    const notExperience = (element) => !element.closest('.experience');

    gsap.utils
      .toArray('.section__subtitle')
      .filter(notExperience)
      .forEach((subtitle) => revealUp(subtitle));

    gsap.utils
      .toArray('.section__title')
      .filter(notExperience)
      .forEach((title) => {
        SplitText.create(title, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 100,
              duration: 1,
              stagger: 0.12,
              ease: 'travel',
              scrollTrigger: { trigger: title, start: 'top 85%' },
            }),
        });
      });

    // Tour
    revealUp('.tour__data .button', '.tour__data');

    const tourImages = gsap.utils
      .toArray('.tour__img')
      .sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);

    gsap
      .timeline({ scrollTrigger: { trigger: '.tour__swiper', start: 'top 80%' } })
      .from(tourImages, {
        x: 120,
        opacity: 0,
        filter: 'blur(12px)',
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.out',
        clearProps: 'filter',
      })
      .from('.tour__info', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, 0.4);

    /* Explore */
    revealUp('.explore__description', '.explore__data');

    gsap.utils.toArray('.explore__card').forEach((card) => {
      const img = card.querySelector('.explore__img');
      const info = card.querySelectorAll('.explore__name, .explore__button');

      gsap.set(card, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(img, { scale: 1.4, transition: 'none' });

      gsap
        .timeline({
          scrollTrigger: { trigger: card, start: 'top 85%', once: true },
        })
        .to(card, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.out' })
        .to(img, { scale: 1, duration: 1.4, ease: 'power3.out', clearProps: 'transition' }, 0)
        .from(info, { y: 20, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' }, 0.4);
    });

    // Destination
      revealUp('.destination__description', '.destination__data');

      // Gallery reveal: each card opens like a curtain from the top
      const destinationCards = gsap.utils.toArray('.destination__card');

      // Initial state (hidden until they enter the screen)
      gsap.set(destinationCards, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set('.destination__img', { scale: 1.3 });
      gsap.set('.destination__content > *', { y: 20, opacity: 0 });

      const revealCard = (card, delay) => {
        const price = card.querySelector('.destination__price').firstChild;
        const value = parseInt(price.textContent.replace(/\D/g, ''));
        const counter = { value: 0 };

        price.textContent = price.textContent.replace(/\d+/, 0);

        gsap
          .timeline({ delay: delay })
          .to(card, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'travel', clearProps: 'clipPath' })
          .to(
            card.querySelector('.destination__img'),
            { scale: 1, duration: 1.4, ease: 'power3.out', clearProps: 'transform' },
            0,
          )
          .to(
            card.querySelectorAll('.destination__content > *'),
            { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out' },
            0.4,
          )
          .from(
            card.querySelectorAll('.destination__stars i'),
            { scale: 0, opacity: 0, duration: 0.4, stagger: 0.04, ease: 'back.out' },
            0.4,
          )

          // The price counts from 0 to its value
          .to(
            counter,
            {
              value: value,
              duration: 1.5,
              ease: 'power2.out',
              onUpdate: () => {
                price.textContent = price.textContent.replace(/\d+/, Math.floor(counter.value));
              },
            },
            0.7,
          );
      };

      // Cards that enter the screen together are revealed in cascade (left to right)
      ScrollTrigger.batch(destinationCards, {
        start: 'top 85%',
        once: true,
        onEnter: (batch) => {
          batch.forEach((card, index) => revealCard(card, index * 0.15));
        },
      });

      // Steps
      gsap.fromTo(
        '.steps__img',
        { clipPath: 'inset(0% 100% 0% 0% round 16px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 16px)',
          duration: 1.2,
          ease: 'travel',
          scrollTrigger: { trigger: '.steps__img', start: 'top 85%' },
        },
      );

      gsap.fromTo(
        '.steps__img',
        { y: 40 },
        {
          y: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: '.steps__img',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      revealUp('.steps__card', '.steps__cards', { stagger: 0.12 });

      // Experience
      const experienceBg = document.querySelector('.experience__bg');
      const experienceCircle = document.querySelector('.experience__button div');

      // Parallax of the image with the scroll
      gsap.fromTo(
        experienceBg,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.experience',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );

      // First the image is revealed (arch window), then the texts enter
      SplitText.create('.experience .section__title', {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) => {
          gsap.set(experienceCircle, { transition: 'none' });

          return gsap
            .timeline({
              scrollTrigger: { trigger: '.experience', start: 'top 70%' },
              onComplete: () => gsap.set(experienceCircle, { clearProps: 'transform,transition' }),
            })
            .fromTo(
              experienceBg,
              { clipPath: 'inset(30% 35% 30% 35% round 200px)', scale: 1.4 },
              { clipPath: 'inset(0% 0% 0% 0% round 0px)', scale: 1.2, duration: 1.4, ease: 'travel' },
            )
            .from(
              '.experience .section__subtitle',
              { y: -20, opacity: 0, duration: 0.6, ease: 'power3.out' },
              0.4,
            )
            .from(self.lines, { yPercent: 100, duration: 0.9, stagger: 0.12, ease: 'travel' }, 0.6)
            .from('.experience__description', { y: 30, opacity: 0, duration: 0.6, ease: 'power3.out' }, 0.9)
            .from('.experience__button', { scale: 0.6, opacity: 0, duration: 0.6, ease: 'back.out' }, 0.9)
            .from(experienceCircle, { rotation: -360, duration: 0.8, ease: 'power3.out' }, 1.5);
        },
      });

      // Footer
      revealUp('.footer__info > *', '.footer', { stagger: 0.1 });
      revealUp('.footer__content > div', '.footer__content', { stagger: 0.15 });
      revealUp('.footer__link', '.footer__links', { y: 20, stagger: 0.06 });

      // The line and the copyright are revealed from left to right
      gsap.fromTo(
        '.footer__group',
        { clipPath: 'inset(0% 100% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.2,
          ease: 'travel',
          scrollTrigger: { trigger: '.footer__group', start: 'top 95%' },
        },
      );
  });

  // Recalculates the positions when the images finish loading
  window.addEventListener('load', () => ScrollTrigger.refresh());
