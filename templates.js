
function getTileTemplate(index) {
  const photo = PHOTOS[index];
  return `
    <button class="tile" onclick="openDialog(${index})" aria-label="Foto öffnen: ${photo.title}">
      <img src="${getPhotoSrc(index)}" alt="${photo.title}" loading="lazy">
      <span>${photo.title}</span>
    </button>
  `;
}