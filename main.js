const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d");

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 800;

const lineWidth = document.querySelector("#lineWidth");
const color = document.querySelector("#color");

const fill = document.querySelector("#fill");
const downloadPNG = document.querySelector("#downloadPNG");

let painting = false;

function onMouseMove(event) {
  const x = event.offsetX;
  const y = event.offsetY;

  if (!painting) {
    context.beginPath();
    context.moveTo(x, y);
  } else {
    context.lineTo(x, y);
    context.stroke();
  }
}

function startPainting() {
  context.strokeStyle = color.value;
  context.lineWidth = lineWidth.value;

  painting = true;
}

function stopPainting() {
  painting = false;
}

function handleContextMenu(event) {
  event.preventDefault();
}

function downloadImage() {
  let url = canvas.toDataURL();

  var link = document.createElement("a");
  link.download = "drawing.png";
  link.href = url;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function fillCanvas() {
  context.fillStyle = color.value;
  context.fillRect(0, 0, 800, 800);
}

if (canvas) {
  canvas.width = CANVAS_WIDTH;
  canvas.height = CANVAS_HEIGHT;

  context.lineJoin = "round";
  context.lineCap = "round";

  context.fillStyle = "white";
  context.fillRect(0, 0, 800, 800);

  canvas.addEventListener("mousemove", onMouseMove);
  canvas.addEventListener("mousedown", startPainting);
  canvas.addEventListener("mouseup", stopPainting);
  canvas.addEventListener("mouseleave", stopPainting);
  canvas.addEventListener("contextmenu", handleContextMenu);
}

if (downloadPNG) {
  downloadPNG.addEventListener("click", downloadImage);
}

if (fill) {
  fill.addEventListener("click", fillCanvas);
}
