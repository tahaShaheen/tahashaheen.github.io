const robotImageViewer = document.querySelector(".robot-image-viewer");

if (robotImageViewer) {
  const image = robotImageViewer.querySelector("img");
  const closeButton = robotImageViewer.querySelector("button");

  document.querySelectorAll(".robot-card-media a").forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      robotImageViewer.showModal();
    });
  });

  closeButton.addEventListener("click", function () {
    robotImageViewer.close();
  });

  robotImageViewer.addEventListener("click", function (event) {
    if (event.target === robotImageViewer) robotImageViewer.close();
  });

  robotImageViewer.addEventListener("close", function () {
    image.removeAttribute("src");
  });
}
