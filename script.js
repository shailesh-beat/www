let papers = document.querySelectorAll(".paper");

papers.forEach(paper => {
  let offsetX = 0;
  let offsetY = 0;
  let isDragging = false;

  const startDrag = (x, y) => {
    isDragging = true;
    offsetX = x - paper.offsetLeft;
    offsetY = y - paper.offsetTop;
  };

  const moveDrag = (x, y) => {
    if (!isDragging) return;
    paper.style.left = `${x - offsetX}px`;
    paper.style.top = `${y - offsetY}px`;
  };

  const stopDrag = () => {
    isDragging = false;
  };

  // 🖱️ Mouse events (Laptop)
  paper.addEventListener("mousedown", e => {
    startDrag(e.clientX, e.clientY);
  });

  document.addEventListener("mousemove", e => {
    moveDrag(e.clientX, e.clientY);
  });

  document.addEventListener("mouseup", stopDrag);

  // 📱 Touch events (Mobile)
  paper.addEventListener("touchstart", e => {
    const touch = e.touches[0];
    startDrag(touch.clientX, touch.clientY);
  });

  document.addEventListener("touchmove", e => {
    const touch = e.touches[0];
    moveDrag(touch.clientX, touch.clientY);
  });

  document.addEventListener("touchend", stopDrag);
});
