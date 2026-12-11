const IMAGE_PATH = './assets/pictures/';
const FIRST_INDEX = 0;
const PHOTOS = [
  { file: 'akropolis.jpg', title: 'Akropolis' },
  { file: 'einblick-von-oben.jpg', title: 'Voidokiloa Strand' },
  { file: 'meteora.jpg', title: 'Meteora' },
  { file: 'katze-beim-sonnen.jpg', title: 'Katze beim Sonnen' },
  { file: 'monemvasia.jpg', title: 'Monemvasia' },
  { file: 'monemvasia-gebaeude.jpg', title: 'Monemvasia Gebäude' },
  { file: 'saturnia-quellen.jpg', title: 'Saturnia Quellen' },
  { file: 'mani-beach.jpg', title: 'Mani Beach' },
  { file: 'budapest.jpg', title: 'Budapest' },
  { file: 'budapest-bruecke.jpg', title: 'Kettenbrücke in Budapest' },
  { file: 'van-am-elia-beach.jpg', title: 'Van am Elia Beach' },
  { file: 'tabernas-wueste.jpg', title: 'Tabernas Wüste' },
];

let currentIndex = FIRST_INDEX;

/**
 * Startet die Seite, sobald sie geladen ist.
 */
function init() {
  renderGallery();
}

/**
 * Schreibt alle Fotos als Kacheln in die Galerie.
 */
function renderGallery() {
  const gallery = document.getElementById('gallery');
  gallery.innerHTML = '';
  for (let i = 0; i < PHOTOS.length; i++) {
    gallery.innerHTML += getTileTemplate(i);
  }
}

/**
 * Gibt den vollständigen Bildpfad eines Fotos zurück.
 * @param {number} index - Position des Fotos im Array PHOTOS
 * @returns {string} Pfad zur Bilddatei
 */
function getPhotoSrc(index) {
  return IMAGE_PATH + PHOTOS[index].file;
}

/**
 * Öffnet den Dialog mit dem angeklickten Foto.
 * @param {number} index - Position des Fotos im Array PHOTOS
 */
function openDialog(index) {
  currentIndex = index;
  showPhoto();
  document.getElementById('photoDialog').showModal();
}

/**
 * Schließt den Dialog.
 */
function closeDialog() {
  document.getElementById('photoDialog').close();
}

/**
 * Zeigt das aktuelle Foto mit Titel und Zähler im Dialog an.
 */
function showPhoto() {
  const photo = PHOTOS[currentIndex];
  const image = document.getElementById('dialogImage');
  image.src = getPhotoSrc(currentIndex);
  image.alt = photo.title;
  document.getElementById('dialogTitle').textContent = photo.title;
  document.getElementById('dialogCounter').textContent = getCounterText();
}

/**
 * Gibt den Zähler-Text zurück, zum Beispiel "3 / 12".
 * @returns {string} Position des Fotos und Gesamtanzahl
 */
function getCounterText() {
  const photoNumber = currentIndex + 1;
  return `${photoNumber} / ${PHOTOS.length}`;
}

/**
 * Zeigt das nächste Foto an. Nach dem letzten geht es wieder zum ersten.
 */
function nextPhoto() {
  currentIndex++;
  const isAfterLastPhoto = currentIndex >= PHOTOS.length;
  if (isAfterLastPhoto) {
    currentIndex = FIRST_INDEX;
  }
  showPhoto();
}

/**
 * Zeigt das vorherige Foto an. Vor dem ersten geht es zum letzten.
 */
function previousPhoto() {
  currentIndex--;
  const isBeforeFirstPhoto = currentIndex < FIRST_INDEX;
  if (isBeforeFirstPhoto) {
    currentIndex = PHOTOS.length - 1;
  }
  showPhoto();
}

/**
 * Schließt den Dialog, wenn auf den dunklen Hintergrund geklickt wurde.
 * @param {MouseEvent} event - Das Klick-Ereignis
 */
function closeOnBackdrop(event) {
  const isBackdropClick = event.target.id === 'photoDialog';
  if (isBackdropClick) {
    closeDialog();
  }
}

/**
 * Öffnet oder schließt das Burger-Menü auf kleinen Bildschirmen.
 */
function toggleMenu() {
  const menu = document.getElementById('navIcons');
  const isOpen = menu.classList.toggle('open');
  document.getElementById('burgerButton').setAttribute('aria-expanded', isOpen);
}