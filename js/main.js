function ndryshoMenyne() {
  var menu = document.getElementsByClassName("nav-links")[0];

  if (menu.style.display == "flex") {
    menu.style.display = "none";
  } else {
    menu.style.display = "flex";
  }
}

var numriSlide = 0;

function shfaqSlide(numri) {
  var slides = document.getElementsByClassName("slide");

  if (numri >= slides.length) {
    numriSlide = 0;
  } else if (numri < 0) {
    numriSlide = slides.length - 1;
  } else {
    numriSlide = numri;
  }

  for (var i = 0; i < slides.length; i++) {
    slides[i].className = "slide";
    document.getElementById("pika" + i).className = "";
  }

  slides[numriSlide].className = "slide active";
  document.getElementById("pika" + numriSlide).className = "active";
}

function ndryshoSlide(hapi) {
  shfaqSlide(numriSlide + hapi);
}
