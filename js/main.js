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
    if (
      kategoria == "all" ||
      makinat[i].getAttribute("data-category") == kategoria
    ) {
      makinat[i].style.display = "block";
    } else {
      makinat[i].style.display = "none";
    }
  }
}

function shfaqFjalekalimin(id, butoni) {
    let fusha = document.getElementById(id);

    if (fusha.type == "password") {
        fusha.type = "text";
        butoni.innerHTML = "Fshih";
    } else {
        fusha.type = "password";
        butoni.innerHTML = "Shfaq";
    }
}


function regjistrohu() {
    let emri = document.getElementById("register-name").value;
    let email = document.getElementById("register-email").value.toLowerCase();
    let telefoni = document.getElementById("register-phone").value;
    let fjalekalimi = document.getElementById("register-password").value;
    let mesazhi = document.getElementById("register-message");
    let perdoruesit = JSON.parse(localStorage.getItem("rentdrive-users"));

    if (perdoruesit == null) {
        perdoruesit = [];
    }

    for (let i = 0; i < perdoruesit.length; i++) {
        if (perdoruesit[i].email == email) {
            mesazhi.innerHTML = "Ky email eshte regjistruar me heret.";
            return false;
        }
    }

    let perdoruesi = {
        name: emri,
        email: email,
        phone: telefoni,
        password: fjalekalimi
    } 

    perdoruesit.push(perdoruesi);
    localStorage.setItem("rentdrive-users", JSON.stringify(perdoruesit));

    mesazhi.innerHTML = "Llogaria demo u krijua me sukses. Tani mund te kyqeni.";
    document.getElementById("register-form").reset();

    return false;
}


function kycu() {
    let email = document.getElementById("login-email").value.toLowerCase();
    let fjalekalimi = document.getElementById("login-password").value;
    let mesazhi = document.getElementById("login-message");
    let perdoruesit = JSON.parse(localStorage.getItem("rentdrive-users"));
    let uGjet = false;

    if (perdoruesit == null) {
        perdoruesit = [];
    }

    for (let i = 0; i < perdoruesit.length; i++) {
        if (perdoruesit[i].email == email && perdoruesit[i].password == fjalekalimi) {
            uGjet = true;
            mesazhi.innerHTML = "Mire se erdhe, " + perdoruesit[i].name + "! Kyqja u krye me sukses.";
        }
    }

    if (uGjet == false) {
        mesazhi.innerHTML = "Email ose fjalekalim i pasakte. Kontrolloni te dhenat.";
    }

    return false;
}



function dergoMesazhin() {
    let emri = document.getElementById("contact-name").value;
    let email = document.getElementById("contact-email").value;
    let teksti = document.getElementById("contact-text").value;
    let mesazhi = document.getElementById("contact-message");

    if (emri == "" || email == "" || teksti == "") {
        mesazhi.innerHTML = "Ju lutem plotesoni te gjitha fushat.";
    } else {
        mesazhi.innerHTML = "Mesazhi u pranua ne demonstrim. Nuk u dergua ne email.";
        document.getElementById("contact-form").reset();
    }

    return false;
}