window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  preloader.style.transition = 'opacity 0.5s ease';
  preloader.style.opacity = '0';

  setTimeout(() => {
    preloader.style.display = 'none';
  }, 500); // matches the transition duration
});


//  the smooth scroll 
function smoothScroll(target, duration = 800) {
  const start = window.pageYOffset;
  const targetPosition = target.getBoundingClientRect().top;
  const startTime = performance.now();

  function easeInOutQuad(t) {
    return t < 0.5 
      ? 2 * t * t 
      : -1 + (4 - 2 * t) * t;
  }

  function animation(currentTime) {
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);
    const ease = easeInOutQuad(progress);

    window.scrollTo(0, start + targetPosition * ease);

    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    }
  }

  requestAnimationFrame(animation);
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetID = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetID);
    if (targetSection) {
      smoothScroll(targetSection, 75); // duration in ms (1.2s)
    }
  });
});


// 
function typeText(element, text, speed = 70, callback) {
  let index = 0;

  function type() {
    if (index < text.length) {
      element.innerHTML += text.charAt(index);
      index++;
      setTimeout(type, speed);
    } else if (callback) {
      callback();
    }
  }

  type();
}

window.addEventListener('load', () => {
  const title = document.getElementById('type-title');
  const subtitle = document.getElementById('type-subtitle');

  typeText(title, "Green Space L.A.B", 100, () => {
    setTimeout(() => {
      typeText(subtitle, "Aménagement des espaces verts, travaux divers à Tanger", 30);
    }, 500); // delay before typing subtitle
  });
});

function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  const speed = 150;

  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    let count = 0;

    const updateCount = () => {
      const increment = target / speed;

      if (count < target) {
        count += increment;
        counter.textContent = Math.ceil(count);
        requestAnimationFrame(updateCount);
      } else {
        counter.textContent = "+" + target; 
      }
    };

    updateCount();
  });
}



function checkStatsVisibility() {
  const statsSection = document.querySelector('.stats');
  if (!statsSection) return;

  const statsTop = statsSection.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (statsTop < windowHeight - 100) {
    animateCounters();
    window.removeEventListener('scroll', checkStatsVisibility); // run once
  }
}

window.addEventListener('scroll', checkStatsVisibility);
window.addEventListener('load', checkStatsVisibility); // optional

const yearSpan = document.getElementById('year');
const currentYear = new Date().getFullYear();
yearSpan.textContent = currentYear;


const menuToggle = document.getElementById('menu-toggle');
const closeMenu = document.getElementById('close-menu');
const navList = document.querySelector('#site-nav ul');

// Open menu
menuToggle.addEventListener('click', () => {
  navList.classList.add('open');
  menuToggle.style.display = 'none';
  closeMenu.style.display = 'block';
});

// Close menu
closeMenu.addEventListener('click', () => {
  navList.classList.remove('open');
  closeMenu.style.display = 'none';
  menuToggle.style.display = 'block';
});


document.querySelectorAll('.projets-images img').forEach(image => {
  image.onclick = () => {
      document.querySelector('.popup-image').style.display = 'block';
      document.querySelector('.popup-image img').src = image.getAttribute('src');
  }
});

document.querySelector('.popup-image span').onclick = () => {
    document.querySelector('.popup-image').style.display = 'none';
}


// Popup Images 1
let images = document.querySelectorAll(".isitt-images img");
let popupImage = document.querySelector(".popup-image");
let popupImgElement = popupImage.querySelector("img");
let currentIndex = 0;

function showImage(index) {
  popupImage.style.display = "flex";
  popupImgElement.style.opacity = 0;
  setTimeout(() => {
    popupImgElement.src = images[index].getAttribute("src");
    popupImgElement.onload = () => {
      popupImgElement.style.opacity = 1;
    };
    currentIndex = index;
  }, 200)
}

images.forEach((image, index) => {
  image.onclick = () => {
    showImage(index);
  };
})

document.querySelector(".popup-image span").onclick = () => {
  popupImage.style.display = "none";
};

document.querySelector(".popup-image .next").onclick = () => {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
};

document.querySelector(".popup-image .prev").onclick = () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
};


// Popup Images 2
let images2 = document.querySelectorAll(".gt-ep-images img");
let popupImage2 = document.querySelector(".popup-image");
let popupImgElement2 = popupImage.querySelector("img");
let currentIndex2 = 0;

function showImage(index) {
  popupImage2.style.display = "flex";
  popupImgElement2.style.opacity = 0;
  setTimeout(() => {
    popupImgElement2.src = images2[index].getAttribute("src");
    popupImgElement2.onload = () => {
      popupImgElement2.style.opacity = 1;
    };
    currentIndex2 = index;
  }, 200)
}

images2.forEach((image, index) => {
  image.onclick = () => {
    showImage(index);
  };
})

document.querySelector(".popup-image span").onclick = () => {
  popupImage2.style.display = "none";
};

document.querySelector(".popup-image .next").onclick = () => {
  currentIndex2 = (currentIndex2 + 1) % images2.length;
  showImage(currentIndex2);
};

document.querySelector(".popup-image .prev").onclick = () => {
  currentIndex2 = (currentIndex2 - 1 + images2.length) % images2.length;
  showImage(currentIndex2);
};




