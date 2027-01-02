if (window === window.top) {
  const link = document.querySelector('a[href="play.html"]');
  link.textContent = "Leave game";
  link.style.cssText = "display:block;margin:16px auto;padding:12px;max-width:240px;text-align:center;background:#c8102e;color:#fff;border-radius:8px;text-decoration:none";
  link.onclick = e => {
    e.preventDefault();
    if (!confirm("Leave this game?")) return;
    if (document.referrer.includes("play.html")) history.back();
    else location.replace("play.html");
  };
}
