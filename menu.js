const hamburger = document.getElementById('hamburger-btn-centered');

// Skapa mobilmeny med kryss
const mobileMenu = document.createElement('div');
mobileMenu.classList.add('mobile-menu');
mobileMenu.innerHTML = `
  <button class="close-btn" aria-label="Stäng meny">&times;</button>
  <a href="index.html">Hem</a>
  <a href="logotype.html">Logotype</a>
  <a href="grafisk-profil.html">Grafisk profil</a>
  <a href="hemsida.html">Hemsida</a>
  <a href="portfolio.html">Portfolio</a>
  <a href="om-oss.html">Om oss</a>
  <a href="kontakt.html">Kontakt</a>
`;

document.body.appendChild(mobileMenu);

// Öppna mobilmeny
hamburger.addEventListener('click', () => {
  mobileMenu.style.display = 'flex';
});

// Stäng mobilmeny med kryssknappen
const closeBtn = mobileMenu.querySelector('.close-btn');
closeBtn.addEventListener('click', () => {
  mobileMenu.style.display = 'none';
});

// WORDFEUD

document.addEventListener('DOMContentLoaded', () => {
  const tiles = document.querySelectorAll('.tile');

  tiles.forEach(tile => {
    tile.addEventListener('mouseenter', () => {
      const words = tile.dataset.words?.split(' ') || [];

      tiles.forEach(t => {
        const tWords = t.dataset.words?.split(' ') || [];

        if (words.some(w => tWords.includes(w))) {
          t.classList.add('active');
        }
      });
    });

    tile.addEventListener('mouseleave', () => {
      tiles.forEach(t => t.classList.remove('active'));
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const tiles = document.querySelectorAll('.tile');
  const preview = document.querySelector('.wordfeud-preview');
  const img = document.getElementById('preview-img');
  const text = document.getElementById('preview-text');

  const projects = {
    choklad: {
      img: "Assets/Images/chokladskolan-phone.jpg",
      text: "Chokladskolan – hemsida & branding"
    },
    chance2: {
      img: "Assets/Images/chance2-screen.png",
      text: "Chance2 – webbdesign"
    },
    exo: {
      img: "Assets/Images/mockup-exo.png",
      text: "EXO – konceptdesign"
    }
  };
  });
