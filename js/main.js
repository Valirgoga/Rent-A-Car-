function ndryshoMenyne() {
  let menu = document.getElementsByClassName("nav-links")[0];

  if (menu.style.display == "flex") {
    menu.style.display = "none";
  } else {
    menu.style.display = "flex";
  }
}

let numriSlide = 0;

function shfaqSlide(numri) {
  let slides = document.getElementsByClassName("slide");

  if (numri >= slides.length) {
    numriSlide = 0;
  } else if (numri < 0) {
    numriSlide = slides.length - 1;
  } else {
    numriSlide = numri;
  }

  for (let i = 0; i < slides.length; i++) {
    slides[i].className = "slide";
    document.getElementById("pika" + i).className = "";
  }

  slides[numriSlide].className = "slide active";
  document.getElementById("pika" + numriSlide).className = "active";
}

function ndryshoSlide(hapi) {
  shfaqSlide(numriSlide + hapi);
}

let listaMakinave = [
  {
    id: "golf",
    emri: "Volkswagen Golf",
    kategoria: "Sedan",
    motori: "Naftë",
    transmisioni: "Automatik",
    ulset: "5 ulëse",
    cmimi: 55,
    foto: "assets/images/11.jpg",
  },
  {
    id: "golf-gti",
    emri: "Volkswagen Golf GTI",
    kategoria: "Sport",
    motori: "Benzinë",
    transmisioni: "Automatik",
    ulset: "5 ulëse",
    cmimi: 50,
    foto: "assets/images/12.jpg",
  },
  {
    id: "mercedes",
    emri: "Mercedes-Benz C-Class",
    kategoria: "Sedan",
    motori: "Naftë",
    transmisioni: "Automatik",
    ulset: "5 ulëse",
    cmimi: 75,
    foto: "assets/images/13.jpg",
  },
  {
    id: "audi-a5",
    emri: "Audi A5",
    kategoria: "Sport",
    motori: "Naftë",
    transmisioni: "Automatik",
    ulset: "5 ulëse",
    cmimi: 65,
    foto: "assets/images/14.jpg",
  },
  {
    id: "bmw5",
    emri: "BMW Seria 5",
    kategoria: "Sport",
    motori: "Naftë",
    transmisioni: "Automatik",
    ulset: "5 ulëse",
    cmimi: 45,
    foto: "assets/images/15.jpg",
  },
  {
    id: "skoda-octavia",
    emri: "Škoda Octavia",
    kategoria: "Sedan",
    motori: "Naftë",
    transmisioni: "Automatik",
    ulset: "5 ulëse",
    cmimi: 60,
    foto: "assets/images/16.jpeg",
  },
];

function rezervoMakinen(idMakines) {
  localStorage.setItem("veturaZgjedhur", idMakines);
  window.location.href = "rezervimi.html";
}

function filtroMakinat() {
  let kategoria = document.getElementById("car-filter").value;
  let makinat = document.getElementsByClassName("car-card");

  for (let i = 0; i < makinat.length; i++) {
    let kategoriaMakines = makinat[i].getAttribute("data-category");

    if (kategoria == "all") {
      makinat[i].style.display = "block";
    } else if (kategoriaMakines == kategoria) {
      makinat[i].style.display = "block";
    } else {
      makinat[i].style.display = "none";
    }
  }
}

function shfaqDetajetRezervimit() {
  let idMakines = localStorage.getItem("veturaZgjedhur");
  let detajet = document.getElementById("vehicle-details");
  let uGjet = false;

  if (detajet != null) {
    for (let i = 0; i < listaMakinave.length; i++) {
      if (listaMakinave[i].id == idMakines) {
        detajet.innerHTML =
          '<img src="' +
          listaMakinave[i].foto +
          '" alt="' +
          listaMakinave[i].emri +
          '">' +
          '<div class="vehicle-info">' +
          '<p class="eyebrow">VETURA E ZGJEDHUR</p>' +
          "<h2>" +
          listaMakinave[i].emri +
          "</h2>" +
          "<p>" +
          listaMakinave[i].kategoria +
          " · " +
          listaMakinave[i].transmisioni +
          " · " +
          listaMakinave[i].motori +
          "</p>" +
          "<p>" +
          listaMakinave[i].ulset +
          "</p>" +
          "<strong>" +
          listaMakinave[i].cmimi +
          "€ <small>/ ditë</small></strong>" +
          "</div>";

        document.getElementById("booking-car-name").value =
          listaMakinave[i].emri;

        document.getElementById("booking-car-price").value =
          listaMakinave[i].cmimi;

        uGjet = true;
      }
    }

    if (uGjet == false) {
      detajet.innerHTML =
        "<p>Nuk u gjet vetura. Ju lutem kthehuni te lista e makinave.</p>";
    }
  }
}
