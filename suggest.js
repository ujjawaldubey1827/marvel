const fav = document.getElementById("fav");
fav.removeAttribute("list");
fav.autocomplete = "off";
const box = document.createElement("div");
fav.parentNode.after(box);
const heroes = ["Iron Man","Spider-Man","Captain America","Thor","Hulk","Black Widow","Doctor Strange","Black Panther","Wolverine","Deadpool","Loki","Wanda"];
fav.addEventListener("input", () => {
  const q = fav.value.trim().toLowerCase();
  box.innerHTML = "";
  if (!q) return;
  heroes.filter(h => h.toLowerCase().includes(q) && h.toLowerCase() !== q).forEach(h => {
    const b = document.createElement("button");
    b.textContent = h;
    b.style.cssText = "display:block;width:100%;text-align:left;padding:8px;background:#000a;border:1px solid #fff3";
    b.onclick = () => { fav.value = h; fav.dispatchEvent(new Event
cd ~/marvel
cat > suggest.js <<'EOF'
const fav = document.getElementById("fav");
fav.removeAttribute("list");
fav.autocomplete = "off";
const box = document.createElement("div");
fav.parentNode.after(box);
const heroes = ["Iron Man","Spider-Man","Captain America","Thor","Hulk","Black Widow","Doctor Strange","Black Panther","Wolverine","Deadpool","Loki","Wanda"];
fav.addEventListener("input", () => {
  const q = fav.value.trim().toLowerCase();
  box.innerHTML = "";
  if (!q) return;
  heroes.filter(h => h.toLowerCase().includes(q) && h.toLowerCase() !== q).forEach(h => {
    const b = document.createElement("button");
    b.textContent = h;
    b.style.cssText = "display:block;width:100%;text-align:left;padding:8px;background:#000a;border:1px solid #fff3";
    b.onclick = () => { fav.value = h; fav.dispatchEvent(new Event("input")); };
    box.append(b);
  });
});
