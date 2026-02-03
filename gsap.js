//gsap animation

//first page
const tl1 = gsap.timeline();

tl1.from(".navbar", {
  y: -50,
  opacity: 0,
});

tl1.from(".navlist li", {
  y: -50,
  opacity: 0,
  stagger: 0.3,
});

tl1.from(".desktop-action", {
  y: -50,
  opacity: 0,
  stagger: 0.3,
});

tl1.from(".hero-header", {
  x: -100,
  opacity: 0,
});

tl1.from(".hero-sec", {
  x: 100,
  opacity: 0,
});

// second page
let tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: "#services",
    start: "top 70%",
    end: "bottom 50%",
    scrub: true,
    // markers:true
  },
});

tl2.from(".service", {
  y: -100,
  opacity: 0,
  duration: 0.8,
});

tl2.from(".service-card", {
  y: 100,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
});

// third page
let tl3 = gsap.timeline({
  scrollTrigger: {
    trigger: "#menu",
    start: "top 50%",
    end: "top -90%",
    scrub: true,
    // markers: true,
  },
});

tl3.from('.menu-bar',{
  y:-100,
  opacity:0,
  duration:1
})

tl3.from('.card-list',{
  x:100,
  opacity:0,
  duration:1,
  stagger:0.1
})


// FOURTH PAGE 
let tl4 = gsap.timeline({
  scrollTrigger: {
    trigger: "#review",
    start: "top 30%",
    end: "top -90%",
    scrub: true,
    // markers: true,
    toggleActions: "play none none none"
  }
});

tl4.from(".review-header", {
  x: -50,
  opacity: 0,
  duration:1.2
});

tl4.from(".review-sec", {
  x: 50,
  opacity: 0,
  duration:1.2
});


//Fifth page
let tl5 = gsap.timeline({
  scrollTrigger:{
    trigger:"#application",
    start:"top 35%",
    end:"top -90%",
    scrub:true,
    // markers:true,
  }
})

tl5.from(".app-header",{
  scale: 0,
  opacity: 0,
  duration: 1.4,
  ease: "back.out(1.7)"
})


//Sixth page
let tl6 = gsap.timeline({
  scrollTrigger:{
    trigger:"#subscribe",
    start:"top 70%",
    // markers:true,
    scrub:false
  }
});


tl6.from(".review-taking h5", {
  y: 40,
  opacity: 0,
  scale: 0.9,
  duration: 0.5,
  ease: "back.out(1.7)"
});


tl6.from(".review-taking h2", {
  y: 40,
  opacity: 0,
  scale: 0.9,
  duration: 0.6,
  ease: "back.out(1.7)"
});


tl6.from(".review-taking p", {
  y: 40,
  opacity: 0,
  scale: 0.9,
  duration: 0.6,
  ease: "back.out(1.7)"
});


tl6.from(".review-taking .input-container", {
  y: 40,
  opacity: 0,
  scale: 0.9,
  duration: 0.7,
  ease: "back.out(1.7)"
});


//Footer 
let tlFooter = gsap.timeline({
  scrollTrigger: {
    trigger: "#footer",
    start: "top 70%",   
    end: "top 10%",
    scrub: false,
    // markers: true,
  }
});

tlFooter.from(".footer-wrapper:first-child .logo", {
  y: 40,
  opacity: 0,
  duration: 0.5,
  ease: "power3.out"
});

tlFooter.from(".footer-wrapper:first-child p", {
  y: 40,
  opacity: 0,
  duration: 0.5,
  ease: "power3.out"
});

tlFooter.from(".footer-wrapper:first-child .social-icons a", {
  y: 30,
  opacity: 0,
  stagger: 0.2,
  duration: 0.4,
  ease: "power3.out"
});


tlFooter.from("#footer .footer-wrapper h4", {
  y: 30,
  opacity: 0,
  stagger: 0.2,
  duration: 0.5,
  ease: "power3.out"
});

tlFooter.from("#footer .footer-wrapper .footer-link", {
  y: 20,
  opacity: 0,
  stagger: 0.1,
  duration: 0.4,
  ease: "power3.out"
});

