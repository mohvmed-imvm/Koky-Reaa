"use strict";

/* ===== غيّر القيم دي بس ===== */
const PASSWORD = "1432025";                 // الباسوورد
const HINT = "Hint: 😉تاريخ أول مرة اتكلمنا"; // تلميح للباسوورد (سيبه "" لو مش عايزه)
const NAME = "Koky";                 // اسم صاحب الجواب
const SENDER = "Reaa";                    // اسم المرسل
const MESSAGE = "Happy birthday to my favorite person. ❤️ I hope you know how much I love you and how incredibly special you are to me. You’re not just someone in my life, you’re someone so close to my heart, someone I never want to lose. You’re genuinely one of the sweetest and most beautiful things life has ever brought me, and I’m so lucky to have you.I can’t even put into words how much you mean to me, but I hope you always feel how loved and appreciated you are. I wish I could give you all the happiness in the world, because you deserve every little bit of it. I love you so, so much. More than I say, more than I show, and probably more than you’ll ever realize. I’m beyond grateful that out of all the people in this world, I got to know you and have you this close to my heart ya at3am w agmal w a8la kokiiiii♥️";
/* ============================ */

const $ = (id) => document.getElementById(id);
const lock = $("lock"), lockCard = $("lockCard"), pass = $("pass");
const err = $("err"), stage = $("stage"), envelope = $("envelope"), page = $("page");

$("name").textContent = NAME;
$("sign").textContent = "" + SENDER;
$("hintText").textContent = HINT;

/* ---------- قلوب طايرة في الخلفية ---------- */
const ICONS = ["♡"];
function spawnFloater() {
  const el = document.createElement("span");
  el.className = "floater";
  el.textContent = ICONS[Math.floor(Math.random() * ICONS.length)];
  el.style.left = Math.random() * 100 + "%";
  el.style.fontSize = 14 + Math.random() * 22 + "px";
  el.style.setProperty("--d", 7 + Math.random() * 6 + "s");
  el.style.setProperty("--x", (Math.random() * 120 - 60) + "px");
  el.style.setProperty("--r", (Math.random() * 120 - 60) + "deg");
  $("floaters").appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}
setInterval(spawnFloater, 700);

/* ---------- انفجار كونفيتي ---------- */
const BURST = ["♡"];
function burst(x, y, count = 28) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "fx";
    el.textContent = BURST[Math.floor(Math.random() * BURST.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 90 + Math.random() * 230;
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.fontSize = 16 + Math.random() * 20 + "px";
    el.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    el.style.setProperty("--dy", Math.sin(angle) * dist + "px");
    el.style.setProperty("--rot", Math.random() * 720 - 360 + "deg");
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}
function burstFrom(element, count) {
  const r = element.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, count);
}

/* ---------- الباسوورد ---------- */
function checkPassword() {
  if (pass.value.trim() === PASSWORD) {
    burstFrom($("passBtn"), 24);
    stage.hidden = false;
    setTimeout(() => {
      lock.classList.add("fade-out");
      setTimeout(() => { lock.hidden = true; }, 900);
    }, 500);
  } else {
    err.textContent = "انت نسيت اول مره اتكلمنا كانت امتي ولا ايه🤨";
    lockCard.classList.remove("shake");
    void lockCard.offsetWidth;
    lockCard.classList.add("shake");
    pass.select();
  }
}
$("passBtn").addEventListener("click", checkPassword);
pass.addEventListener("keydown", (e) => { if (e.key === "Enter") checkPassword(); });

/* ---------- فتح الجواب ---------- */
let opened = false;
envelope.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");

  const song = $("song");
  song.volume = 0.7;
  song.play().catch(() => {});
  burstFrom(envelope, 34);

  setTimeout(() => {
    burstFrom(envelope, 40);
    stage.classList.add("fade-out");
    page.classList.add("show");
    setTimeout(() => { stage.hidden = true; startTyping(); }, 900);
  }, 1900);
});

/* ---------- كتابة الرسالة ---------- */
function startTyping() {
  const p = $("msg");
  p.classList.add("typing");
  let i = 0;
  const timer = setInterval(() => {
    p.textContent = MESSAGE.slice(0, ++i);
    if (i >= MESSAGE.length) {
      clearInterval(timer);
      p.classList.remove("typing");
    }
  }, 45);
}

/* ---------- ظهور مع الاسكرول ---------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add("in"), idx * 150);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ---------- زرار المفاجأة ---------- */
$("surpriseBtn").addEventListener("click", (e) => {
  burstFrom(e.currentTarget, 60);
  setTimeout(() => burst(window.innerWidth * 0.2, window.innerHeight * 0.4, 30), 250);
  setTimeout(() => burst(window.innerWidth * 0.8, window.innerHeight * 0.4, 30), 450);
});

/* ---------- صور ناقصة تتخبي ---------- */
document.querySelectorAll(".photos img").forEach((img) => {
  img.addEventListener("error", () => { img.closest("figure").style.display = "none"; });
});
