(function () {
  "use strict";

  var HERO_SELECTORS = [
    ".rewards-rating-wrapper",
    ".social-links > div[data-animation-type='lottie']",
    ".upwork.first-social-link",
    ".upwork.second-social-link",
    ".upwork.third-social-link",
    ".upwork.fourth-social-link",
    ".upwork.fifth-social-link",
    ".image-101",
    ".image-102",
    ".head-h1-component",
    ".text-span-140",
    ".btn-hero.repear",
    ".para-text-md.description-light.text-medium",
  ];

  function getHeroElements() {
    var wrapper = document.getElementById("hero-text-wrapper");
    if (!wrapper) return [];

    return HERO_SELECTORS.map(function (selector) {
      return wrapper.querySelector(selector);
    }).filter(Boolean);
  }

  function revealWithoutAnimation() {
    document.documentElement.classList.add("w-mod-ix3");
    document.documentElement.classList.remove("hero-loading");
  }

  function initHeroAnimation() {
    if (typeof gsap === "undefined") {
      revealWithoutAnimation();
      return;
    }

    var elements = getHeroElements();
    if (!elements.length) {
      revealWithoutAnimation();
      return;
    }

    document.documentElement.classList.add("w-mod-ix3");
    document.documentElement.classList.remove("hero-loading");

    gsap.set(elements, {
      visibility: "visible",
      opacity: 0,
      y: 18,
      force3D: true,
    });

    var headline = document.querySelector(
      "#hero-text-wrapper .head-h1-component",
    );
    var split = null;
    var headlineTargets = headline;

    if (headline && typeof SplitText !== "undefined") {
      split = new SplitText(headline, {
        type: "words",
        wordsClass: "hero-word",
      });
      gsap.set(split.words, {
        visibility: "visible",
        opacity: 0,
        y: 16,
        display: "inline-block",
        force3D: true,
      });
      headlineTargets = split.words;
    }

    var rating = document.querySelector(
      "#hero-text-wrapper .rewards-rating-wrapper",
    );
    var social = document.querySelectorAll(
      "#hero-text-wrapper .social-links > div[data-animation-type='lottie'], #hero-text-wrapper .upwork, #hero-text-wrapper .image-101, #hero-text-wrapper .image-102",
    );
    var button = document.querySelector("#hero-text-wrapper .btn-hero.repear");
    var description = document.querySelector(
      "#hero-text-wrapper .para-text-md.description-light.text-medium",
    );

    var tl = gsap.timeline({
      defaults: {
        ease: "power2.out",
        duration: 0.45,
      },
    });

    if (rating) {
      tl.to(rating, { opacity: 1, y: 0, duration: 0.4 });
    }

    if (social.length) {
      tl.to(
        social,
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.03 },
        rating ? "-=0.2" : 0,
      );
    }

    if (headlineTargets) {
      tl.to(
        headlineTargets,
        { opacity: 1, y: 0, duration: 0.38, stagger: 0.02 },
        "-=0.12",
      );
    }

    if (button) {
      tl.to(button, { opacity: 1, y: 0, duration: 0.4 }, "-=0.18");
    }

    if (description) {
      tl.to(description, { opacity: 1, y: 0, duration: 0.42 }, "-=0.22");
    }

    tl.eventCallback("onComplete", function () {
      if (split && split.revert) split.revert();
      gsap.set(elements, { clearProps: "transform,opacity" });
    });
  }

  function boot() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealWithoutAnimation();
      return;
    }

    if (typeof gsap !== "undefined") {
      initHeroAnimation();
      return;
    }

    window.addEventListener("gsapReady", initHeroAnimation, { once: true });

    setTimeout(function () {
      if (typeof gsap !== "undefined") {
        initHeroAnimation();
      } else {
        revealWithoutAnimation();
      }
    }, 1500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
