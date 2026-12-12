$(document).ready(function () {
  // Init Masonry
  var $grid = $(".grid").masonry({
    gutter: 10,
    horizontalOrder: true,
    itemSelector: ".grid-item",
  });
  // Layout Masonry after each image loads
  $grid.imagesLoaded().progress(function () {
    $grid.masonry("layout");
  });

  // Fonts and late-loading content can change card heights after image layout.
  if (typeof ResizeObserver !== "undefined") {
    var layoutFrame;
    var cardResizeObserver = new ResizeObserver(function () {
      cancelAnimationFrame(layoutFrame);
      layoutFrame = requestAnimationFrame(function () {
        $grid.masonry("layout");
      });
    });
    $grid.find(".grid-item").each(function () {
      cardResizeObserver.observe(this);
    });
  }
});
