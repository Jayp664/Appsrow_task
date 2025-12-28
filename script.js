gsap.registerPlugin(ScrollTrigger);

gsap.from(".hero-text h1", {
  y: 60,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
});

gsap.from(".image-wrapper img", {
  scale: 1.1,
  opacity: 0,
  duration: 1.2,
  delay: 0.2,
  ease: "power3.out"
});

gsap.from(".explore-btn", {
  y: 30,
  opacity: 0,
  delay: 0.6,
  duration: 0.8
});

// main banner
gsap.from(".hero-content h1", {
  scrollTrigger: {
    trigger: ".hero-banner",
    start: "top 70%"
  },
  y: 80,
  opacity: 0,
  duration: 1
});

gsap.from(".stats .col-4", {
  scrollTrigger: {
    trigger: ".stats",
    start: "top 80%"
  },
  y: 40,
  opacity: 0,
  stagger: 0.2,
  duration: 0.8
});


gsap.from(".about-text", {
  scrollTrigger: {
    trigger: ".about-section",
    start: "top 75%"
  },
  y: 40,
  opacity: 0,
  duration: 1
});

gsap.from(".about-image", {
  scrollTrigger: {
    trigger: ".about-image",
    start: "top 80%"
  },
  scale: 1.05,
  opacity: 0,
  duration: 1
});

gsap.from(".experience-card1", {
  scrollTrigger: {
    trigger: ".experience-card1",
    start: "top 85%"
  },
  x: -40,
  opacity: 0,
  duration: 0.8
});


gsap.from(".section-title", {
  scrollTrigger: {
    trigger: ".latest-properties",
    start: "top 75%"
  },
  y: 60,
  opacity: 0,
  duration: 1
});

gsap.from(".property-list li", {
  scrollTrigger: {
    trigger: ".property-list",
    start: "top 80%"
  },
  y: 20,
  opacity: 0,
  stagger: 0.15,
  duration: 0.6
});

gsap.from(".image-panel img", {
  scrollTrigger: {
    trigger: ".image-panel",
    start: "top 75%"
  },
  scale: 1.05,
  opacity: 0,
  duration: 1
});

gsap.from(".details-panel", {
  scrollTrigger: {
    trigger: ".details-panel",
    start: "top 80%"
  },
  x: 40,
  opacity: 0,
  duration: 0.8
});


gsap.from(".purpose-title", {
  scrollTrigger: {
    trigger: ".purpose-section",
    start: "top 80%"
  },
  y: 60,
  opacity: 0,
  duration: 1
});

gsap.from(".project-card", {
  scrollTrigger: {
    trigger: ".project-card",
    start: "top 85%"
  },
  y: 40,
  opacity: 0,
  stagger: 0.2,
  duration: 0.8
});

// testimonial section
gsap.from(".testimonial-text", {
  scrollTrigger: {
    trigger: ".testimonial-section",
    start: "top 80%"
  },
  y: 30,
  opacity: 0,
  stagger: 0.2,
  duration: 0.8
});

gsap.from(".testimonial-image img", {
  scrollTrigger: {
    trigger: ".testimonial-image",
    start: "top 80%"
  },
  scale: 0.9,
  opacity: 0,
  duration: 0.8
});

// subscribe section
gsap.from(".subscribe-content h2", {
  scrollTrigger: {
    trigger: ".subscribe-section",
    start: "top 80%"
  },
  y: 40,
  opacity: 0,
  duration: 1
});

gsap.from(".subscribe-form input, .submit-btn", {
  scrollTrigger: {
    trigger: ".subscribe-form",
    start: "top 85%"
  },
  y: 20,
  opacity: 0,
  stagger: 0.15,
  duration: 0.6
});

gsap.from(".experience-card", {
  scrollTrigger: {
    trigger: ".experience-card",
    start: "top 85%"
  },
  scale: 0.9,
  opacity: 0,
  duration: 0.8
});


gsap.from(".cta-title", {
  scrollTrigger: {
    trigger: ".cta-section",
    start: "top 80%"
  },
  y: 60,
  opacity: 0,
  duration: 1
});

gsap.from(".cta-btn", {
  scrollTrigger: {
    trigger: ".cta-btn",
    start: "top 85%"
  },
  y: 20,
  opacity: 0,
  delay: 0.3,
  duration: 0.6
});

// Footer
gsap.from(".footer-section", {
  scrollTrigger: {
    trigger: ".footer-section",
    start: "top 90%"
  },
  opacity: 0,
  duration: 1
});

