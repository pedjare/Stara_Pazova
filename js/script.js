
    /*Carousel */
    let currentSlide = 0;

function showSlide(index) {
    const container = document.querySelector('.carousel-container');
    const slides = document.querySelectorAll('.carousel-slide');
    const slideWidth = slides[0].offsetWidth;

    currentSlide = index;
    container.style.transform = `translateX(${-currentSlide * slideWidth}px)`;
}

function nextSlide() {
    const totalSlides = document.querySelectorAll('.carousel-slide').length;
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function prevSlide() {
    const totalSlides = document.querySelectorAll('.carousel-slide').length;
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
}
// ----------------------------------------------GALERIJA
let slideIndex = 1;

function openModal() {
  document.getElementById('myModal').style.display = 'block';
}

function closeModal() {
  document.getElementById('myModal').style.display = 'none';
}

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function setCurrentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  const slides = document.getElementsByClassName('mojslajd');
  
  if (n > slides.length) {
    slideIndex = 1;
  }

  if (n < 1) {
    slideIndex = slides.length;
  }

  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = 'none';
  }

  slides[slideIndex - 1].style.display = 'block';
}
//-------------------------------------------------------FORMA
function slanje() {
  var email = document.getElementById("email").value.trim();
  var lozinka = document.getElementById("password").value;
  var potvrdaLozinke = document.getElementById("password2").value;
  var proveraMejla = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  var proveraLozinke = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/.test(lozinka);

  if (!proveraMejla) {
      document.getElementById("er-mail").innerText = "E-mejl adresa nije ispravna!";
      return false;
  } else {
      document.getElementById("er-mail").innerText = "";
  }

  if (!proveraLozinke) {
      document.getElementById("er-lozinka").innerText = "Lozinka nije ispravno uneta!";
      return false;
  } else {
      document.getElementById("er-lozinka").innerText = "";
  }

  if (lozinka !== potvrdaLozinke) {
      document.getElementById("potvrda").innerText = "Lozinke se ne podudaraju!";
      return false;
  } else {
      document.getElementById("potvrda").innerText = "";
  }

  return true;
}
/*---------------------------------BRZI LINKOVI */
document.addEventListener("DOMContentLoaded", function () {
  var currentPage = window.location.pathname.split('/').pop();
  console.log(currentPage);

  if (sessionStorage.getItem(currentPage) === null) {
      sessionStorage.setItem(currentPage, 1);
  } else {
      let pageCounter = parseInt(sessionStorage.getItem(currentPage), 10);
      sessionStorage.setItem(currentPage, pageCounter + 1);
  }

  updatePopularLinks();
});

function updatePopularLinks() {
  let pageTitles = {
      "index.html": "Početna stranica",
      "destinacije.html": "Destinacije",
      "galerija.html": "Galerija",
      "privreda.html": " Lokalna privreda",
      "kontakt.html": "Kontakt"
  };

  let allPages = Object.keys(sessionStorage);
  allPages.sort(function (a, b) {
      return sessionStorage[b] - sessionStorage[a];
  });

  let popularLinksList = document.getElementById("popularLinksList");
  popularLinksList.innerHTML = ""; // Očisti sadržaj liste

  for (let i = 0; i < Math.min(3, allPages.length); i++) {
      let page = allPages[i];
      let pageCounter = sessionStorage.getItem(page);

      // Prikazivanje naslova stranice umesto putanje
      let pageTitle = pageTitles[page] || "Nepoznato";

      let listItem = document.createElement("li");
      listItem.innerHTML = `<a href="${page}">${pageTitle}</a>`; /*(${pageCounter} poseta) za vidljiv broj poseta*/
      popularLinksList.appendChild(listItem);
  }
}





    



    

