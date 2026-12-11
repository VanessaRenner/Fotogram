/**
 * Gibt das HTML für eine Foto-Kachel in der Galerie zurück.
 * @param {number} index - Position des Fotos im Array PHOTOS
 * @returns {string} HTML der Kachel
 */
function getTileTemplate(index) {
  const photo = PHOTOS[index];
  return `
    <button class="tile" onclick="openDialog(${index})" aria-label="Foto öffnen: ${photo.title}">
      <img src="${getPhotoSrc(index)}" alt="${photo.title}">
      <span>${photo.title}</span>
    </button>
  `;
}