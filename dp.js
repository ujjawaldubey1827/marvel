const pic = document.getElementById("photo");
const input = document.getElementById("fav");
const dp = new Image();
dp.style.objectFit = "cover";
dp.hidden = true;
pic.before(dp);
dp.onload = () => { dp.hidden = false; pic.hidden = true; };
dp.onerror = () => { dp.hidden = true; pic.hidden = false; };
function showDp() {
  const name = input.value.trim().toLowerCase().replace(/ /g, "-");
  if (name) dp.src = "heroes/" + name + ".jpg";
  else dp.onerror();
}
input.addEventListener("input", showDp);
new MutationObserver(showDp).observe(document.getElementById("name"), { childList: true });
