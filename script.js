let photos = [
    {src: './assets/pictures/12Pic/Akropolis-12 Kopie.JPG', title: 'Akropolis'},
    {src: './assets/pictures/12Pic/dji_fly_20250205_140422_495_1738918918689_photo.JPG', title: 'Einblick von oben'},
    {src: './assets/pictures/12Pic/dji_fly_20250209_091954_525_1739085672394_photo.JPG', title: 'Meteora'},
    {src: './assets/pictures/12Pic/Monemvasia-13.JPG', title: 'Katze am Sonnen'},
    {src: './assets/pictures/12Pic/Monemvasia-14.JPG', title: 'Monemvasia'}, 
    {src: './assets/pictures/12Pic/Monemvasia-15.JPG', title: 'Monemvasia Gebäude'},
    {src: './assets/pictures/12Pic/Saturnia.JPG', title: 'Saturnia Quellen'},
    {src: './assets/pictures/12Pic/Sonnenuntergang-181 2.JPG', title: 'Mani Beach'},
    {src: './assets/pictures/12Pic/Sonnenuntergang-47.JPG', title: 'Budapest'},
    {src: './assets/pictures/12Pic/Sonnenuntergang-49.JPG', title: 'Budapest Brücke'},
    {src: './assets/pictures/12Pic/Sonnenuntergang-79.JPG', title: 'Van am Elia Beach'},
    {src: './assets/pictures/12Pic/Wüsten Landschaft.JPG', title: 'Tabernas Wüste'},
];


function renderGallery() {
  let gallery = document.getElementById('gallery');
  gallery.innerHTML = '';                      // erst leeren

  for (let i = 0; i < photos.length; i++) {
    gallery.innerHTML += getTileTemplate(i);   // eine Kachel pro Foto anhängen
  }
}

function getTileTemplate(i) {
  return `
    <button class="tile" onclick="openDialog(${i})">
      <img src="${photos[i].src}" alt="${photos[i].title}">
      <span>${photos[i].title}</span>
    </button>
  `;
}