const frame = document.createElement("iframe");
frame.style.cssText = "width:100%;height:320px;border:0;display:block";
frame.onload = () => {
  const page = frame.contentDocument;
  page.querySelector("h1").hidden = true;
  page.querySelector("main > a").hidden = true;
  page.querySelector("main").style.padding = "0";
  page.body.style.cssText = "background:none;min-height:0";
  new ResizeObserver(() => frame.style.height = page.body.scrollHeight + 20 + "px").observe(page.body);
};
frame.src = "imposter-online.html";
document.getElementById("stage").after(frame);
