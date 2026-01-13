const slides = document.querySelectorAll('.slide');

    document.body.style.backgroundImage = slides[0].style.backgroundImage

  for (let i = 0; i < slides.length; i++) {
    slides[i].addEventListener('click', function () {


      for (let j = 0; j < slides.length; j++) {
        slides[j].classList.remove('active');
      }

      this.classList.add('active');
      document.body.style.backgroundImage = this.style.backgroundImage
    });
  }
