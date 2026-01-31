const svg = document.getElementById("drawBox");
let drawing = false;
let path;

svg.addEventListener("mousedown", (e) => {
  drawing = true;
  const { offsetX, offsetY } = e;

  path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", `M ${offsetX} ${offsetY}`);
  path.setAttribute("stroke", "black");
  path.setAttribute("fill", "none");
  path.setAttribute("stroke-width", "2");

  svg.appendChild(path);
});

svg.addEventListener("mousemove", (e) => {
  if (!drawing) return;
  const { offsetX, offsetY } = e;

  path.setAttribute(
    "d",
    path.getAttribute("d") + ` L ${offsetX} ${offsetY}`
  );
});

svg.addEventListener("mouseup", () => drawing = false);
svg.addEventListener("mouseleave", () => drawing = false);
