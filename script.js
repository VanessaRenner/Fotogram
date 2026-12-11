const IMAGE_PATH = './assets/pictures/12Pic/';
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

function init() {
  renderGallery();
}


function renderGallery() {
  const gallery = document.getElementById('gallery');
  gallery.innerHTML = '';
  for (let i = 0; i < PHOTOS.length; i++) {
    gallery.innerHTML += getTileTemplate(i);
  }
}


function getPhotoSrc(index) {
  return IMAGE_PATH + PHOTOS[index].file;
}


function openDialog(index) {
  currentIndex = index;
  showPhoto();
  document.getElementById('photoDialog').showModal();
}

function closeDialog() {
  document.getElementById('photoDialog').close();
}

function showPhoto() {
  const photo = PHOTOS[currentIndex];
  const image = document.getElementById('dialogImage');
  image.src = getPhotoSrc(currentIndex);
  image.alt = photo.title;
  document.getElementById('dialogTitle').textContent = photo.title;
  document.getElementById('dialogCounter').textContent = getCounterText();
}

function getCounterText() {
  const photoNumber = currentIndex + 1;
  return `${photoNumber} / ${PHOTOS.length}`;
}

function nextPhoto() {
  currentIndex++;
  const isAfterLastPhoto = currentIndex >= PHOTOS.length;
  if (isAfterLastPhoto) {
    currentIndex = FIRST_INDEX;
  }
  showPhoto();
}

function previousPhoto() {
  currentIndex--;
  const isBeforeFirstPhoto = currentIndex < FIRST_INDEX;
  if (isBeforeFirstPhoto) {
    currentIndex = PHOTOS.length - 1;
  }
  showPhoto();
}

function closeOnBackdrop(event) {
  const isBackdropClick = event.target.id === 'photoDialog';
  if (isBackdropClick) {
    closeDialog();
  }
}

function toggleMenu() {
  const menu = document.getElementById('navIcons');
  const isOpen = menu.classList.toggle('open');
  document.getElementById('burgerButton').setAttribute('aria-expanded', isOpen);
}