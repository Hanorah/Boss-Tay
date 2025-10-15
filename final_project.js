


function locomotive() {
  gsap.registerPlugin(ScrollTrigger);
  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,
    smartphone: { smooth: true },
    getDirection: true,
    multiplier: 1,
    class: "is-revealed"
  });

  locoScroll.on("scroll", ScrollTrigger.update);

  locoScroll.on("scroll", function(dets){
    if(dets.direction === "up"){
      document.querySelector("#nav").style.top = "0%";
    }
    else if(dets.direction === "down"){
      document.querySelector("#nav").style.top = "-100%";
    }
  })

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight
      };
    },
    pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

  ScrollTrigger.refresh();
};



function slidesHandle() {
  let allSlides = document.querySelectorAll(".sld");
  allSlides = [...allSlides];

  var isPlaying = null;
  allSlides.forEach(function (elm) {
    elm.addEventListener("mouseover", function (dets) {
      isPlaying = "#curtain" + dets.target.dataset.index;
      document.querySelector(isPlaying).style.width = "100%";
      document.querySelector("#curcularImg").style.display = "none";
    })
    elm.addEventListener("mouseleave", function (dets) {
      document.querySelector(isPlaying).style.width = "0%";
      document.querySelector("#curcularImg").style.diplay = "initial";
    })
  });



  const circle = document.querySelector("#circularImg");
  circle.addEventListener("mousemove", function (dets) {
    const bndVal = document.querySelector("#circularImg").getBoundingClientRect();
    const Xval = dets.clientX - bndVal.x;
    const Yval = dets.clientY - bndVal.y;
    document.querySelector("#dot").style.top = Yval + "px";
    document.querySelector("#dot").style.left = Xval + "px";
    document.querySelector("#dot").style.backgroundColor = "rgb(219, 255, 0)";
    document.querySelector("#dot").style.transform = "scale(1.3)";
    document.querySelector("#dot").style.boxShadow = "0 0 12px 1px rgb(219, 255, 0)";
  });

  circle.addEventListener("mouseleave", function (details) {
    document.querySelector("#dot").style.top = "50%";
    document.querySelector("#dot").style.left = "50%";
    document.querySelector("#dot").style.backgroundColor = "white";
    document.querySelector("#dot").style.transform = "scale(1)"
    document.querySelector("#dot").style.boxShadow = "none";

  });
};


// function headingAnimator(){
//   document.querySelectorAll(".allHeadings")
//         .forEach(function (row) {
//             row.innerHTML = `<div class="textwrapper">${row.innerHTML}</div>`;
//         })



//     document.querySelectorAll(".textwrapper")
//         .forEach(txt => {
//             let clutter = "";
//             txt.textContent.split(" ").forEach(wrd => {
//                 clutter += `<span>${wrd}</span>`;
//             })

//             txt.innerHTML = clutter;
//         })

//         gsap.set(".allHeadings span", {y: "200%"})

//         document.querySelectorAll(".allHeadings")
//         .forEach(function(elem){
//             gsap.from(elem, {
//                 scrollTrigger: {
//                     scroller: "#main",
//                     trigger: elem,
//                     start: "top 60%"
//                 },
//                 onStart: function(){
//                     gsap.to(elem.children[0].children, {
//                         y: 0,
//                         ease: Power4,
//                         duration: .3,
//                         stagger: .2
//                     })
//                 }
//             })
//         })

// }



function animationCode() {
  // Simplified animations without problematic scroll triggers
  gsap.fromTo(".final-message-section .main-message", 
    { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1.5,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".final-message-section",
        scroller: "#main",
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    }
  );

  gsap.fromTo(".enhanced-cta-button", 
    { 
      opacity: 0, 
      y: 30,
      scale: 0.8
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: ".enhanced-cta-section",
        scroller: "#main",
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    }
  );
};

// Enhanced animations for new sections
function enhancedAnimations() {
  // Image-text sections animations
  gsap.utils.toArray('.image-text-section').forEach((section, index) => {
    const textContent = section.querySelector('.text-content');
    const imageContent = section.querySelector('.image-content');
    
    gsap.fromTo(textContent, 
      { 
        opacity: 0, 
        x: index % 2 === 0 ? -100 : 100,
        y: 50 
      },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          scroller: "#main",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    gsap.fromTo(imageContent,
      {
        opacity: 0,
        scale: 0.8,
        rotation: index % 2 === 0 ? -10 : 10
      },
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          scroller: "#main",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // Quote highlights animation
  gsap.utils.toArray('.quote-highlight').forEach(quote => {
    gsap.fromTo(quote,
      { 
        opacity: 0, 
        scale: 0.9,
        y: 30 
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: quote,
          scroller: "#main",
          start: "top 90%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // Floating balloons animation
  gsap.utils.toArray('.floating-balloon').forEach((balloon, index) => {
    gsap.fromTo(balloon,
      { 
        opacity: 0, 
        y: 100,
        rotation: -45 
      },
      {
        opacity: 1,
        y: 0,
        rotation: 0,
        duration: 1.5,
        delay: index * 0.3,
        ease: "bounce.out",
        scrollTrigger: {
          trigger: '.floating-elements',
          scroller: "#main",
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // Bulb grid animations
  gsap.utils.toArray('.bulb-item').forEach((item, index) => {
    gsap.fromTo(item,
      { 
        opacity: 0, 
        scale: 0,
        rotation: 180 
      },
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 0.8,
        delay: index * 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: '.bulb-grid',
          scroller: "#main",
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // CTA button animation
  gsap.fromTo('.cta-button',
    { 
      opacity: 0, 
      scale: 0.8,
      y: 50 
    },
    {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: '#twoSlides',
        scroller: "#main",
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    }
  );

  // Section numbers animation
  gsap.utils.toArray('.section-number').forEach((number, index) => {
    gsap.fromTo(number,
      { 
        opacity: 0, 
        x: -50,
        scale: 0 
      },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.8,
        delay: index * 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: number.closest('.image-text-section'),
          scroller: "#main",
          start: "top 90%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });
}

// Interactive hover effects
function interactiveEffects() {
  // Bulb items hover effects
  gsap.utils.toArray('.bulb-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      gsap.to(item, {
        scale: 1.1,
        rotation: 5,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    item.addEventListener('mouseleave', () => {
      gsap.to(item, {
        scale: 1,
        rotation: 0,
        duration: 0.3,
        ease: "power2.out"
      });
    });
  });

  // Image hover effects
  gsap.utils.toArray('.image-content').forEach(imageContent => {
    const image = imageContent.querySelector('.section-image');
    const overlay = imageContent.querySelector('.image-overlay');

    imageContent.addEventListener('mouseenter', () => {
      gsap.to(image, {
        scale: 1.1,
        duration: 0.6,
        ease: "power2.out"
      });
      gsap.to(overlay, {
        opacity: 1,
        duration: 0.4,
        ease: "power2.out"
      });
    });

    imageContent.addEventListener('mouseleave', () => {
      gsap.to(image, {
        scale: 1,
        duration: 0.6,
        ease: "power2.out"
      });
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.out"
      });
    });
  });

  // CTA button hover effects
  const ctaButton = document.querySelector('.cta-button');
  if (ctaButton) {
    ctaButton.addEventListener('mouseenter', () => {
      gsap.to(ctaButton.querySelector('.button-content'), {
        scale: 1.05,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    ctaButton.addEventListener('mouseleave', () => {
      gsap.to(ctaButton.querySelector('.button-content'), {
        scale: 1,
        duration: 0.3,
        ease: "power2.out"
      });
    });
  }
}




locomotive();
slidesHandle();
// headingAnimator();
animationCode();
enhancedAnimations();
interactiveEffects();