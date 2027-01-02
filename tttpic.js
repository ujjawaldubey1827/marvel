const css = document.createElement("style");
css.textContent = "#grid button.p0,#grid button.p1{border:4px solid #ff1f3d;align-items:flex-end;background-size:cover;background-position:center top;text-shadow:0 0 4px #000,0 0 4px #000}#grid button.p1{border-color:#1e90ff}";
document.head.append(css);
new MutationObserver(() => {
  document.querySelectorAll("#grid button.p0,#grid button.p1").forEach(b => {
    const file = b.textContent.toLowerCase().replace(/ /g, "-");
    const color = b.className.startsWith("p0") ? "#8c0a20" : "#0b3f8f";
    b.style.backgroundImage = `url(boxes/${file}.jpg), url(heroes/${file}.jpg), linear-gradient(${color}, ${color})`;
  });
}).observe(document.getElementById("grid"), { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
