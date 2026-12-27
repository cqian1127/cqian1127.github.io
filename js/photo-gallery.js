const gallery = document.getElementById("photo-gallery");
const viewer = document.getElementById("photo-viewer");

if (typeof viewer.showModal === "function") {
  const tiles = Array.from(gallery.querySelectorAll(".photo-tile"));
  const image = viewer.querySelector(".viewer-image");
  const caption = viewer.querySelector(".viewer-caption");
  const position = viewer.querySelector(".viewer-position");
  let currentIndex = 0;
  let opener;

  function showPhoto(index) {
    currentIndex = (index + tiles.length) % tiles.length;
    const tile = tiles[currentIndex];
    image.alt = tile.querySelector("img").alt;
    image.src = tile.href;
    caption.textContent = tile.querySelector(".photo-caption").textContent;
    position.textContent = `${currentIndex + 1} / ${tiles.length}`;
  }

  gallery.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const tile = event.target.closest(".photo-tile");
    if (!tile) return;

    event.preventDefault();
    opener = tile;
    showPhoto(tiles.indexOf(tile));
    viewer.showModal();
  });

  document.getElementById("previous-photo").addEventListener("click", () => showPhoto(currentIndex - 1));
  document.getElementById("next-photo").addEventListener("click", () => showPhoto(currentIndex + 1));

  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPhoto(currentIndex - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(currentIndex + 1);
    }
  });

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });

  viewer.addEventListener("close", () => opener.focus({ preventScroll: true }));
}
