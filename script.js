const fadeElements = document.querySelectorAll('.fade-in');

function showOnScroll() {

  fadeElements.forEach((element) => {

    const elementTop = element.getBoundingClientRect().top;

    const screenPosition = window.innerHeight / 1.2;

    if (elementTop < screenPosition) {
      element.classList.add('show');
    }

  });

}

window.addEventListener('scroll', showOnScroll);

showOnScroll();