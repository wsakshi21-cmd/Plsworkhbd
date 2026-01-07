const start = document.getElementById("start");
const scene = document.getElementById("scene");
const bg = document.getElementById("bg");
const text = document.getElementById("titleText");
const music = document.getElementById("music");
const cake = document.getElementById("cake");

const shivW = document.getElementById("shivWrap");
const kushW = document.getElementById("kushWrap");
const cousinW = document.getElementById("cousinWrap");
const catW = document.getElementById("catWrap");

const shiv = document.getElementById("shiv");
const kush = document.getElementById("kush");
const cousin = document.getElementById("cousin");
const cat = document.getElementById("cat");
const jai = document.getElementById("jai");

const shivB = document.getElementById("shivB");
const kushB = document.getElementById("kushB");
const cousinB = document.getElementById("cousinB");
const catB = document.getElementById("catB");

/* IMAGES */
shiv.src = "Shiv.jpg";
kush.src = "Kush.jpg";
cousin.src = "Cousin.jpg";
cat.src = "Cat.jpg";
jai.src = "Jai.jpg";

/* HELPERS */
function show(wrap, left) {
  wrap.style.left = left;
  wrap.classList.add("show");
}

function hide(wrap) {
  wrap.classList.remove("show");
}

function say(bubble, msg) {
  bubble.innerText = msg;
  bubble.style.display = "block";
  setTimeout(() => bubble.style.display = "none", 2000);
}

function type(msg) {
  text.innerText = msg;
  text.style.opacity = 1;
  setTimeout(() => text.style.opacity = 0, 2500);
}

function reset() {
  hide(shivW); hide(kushW); hide(cousinW); hide(catW);
  jai.style.left = "-600px";
  jai.style.opacity = 0;
  cake.style.display = "none";
  text.style.opacity = 0;
}

function changeBg(src) {
  bg.style.opacity = 0;
  setTimeout(() => {
    bg.src = src;
    bg.style.opacity = 1;
  }, 300);
}

/* START */
start.onclick = () => {
  start.style.display = "none";
  scene.classList.remove("hide");
  music.volume = 0.7;
  music.play();
  flow();
};

function flow() {
  reset();
  changeBg("Bg1.jpg");

  setTimeout(() => type("INTRODUCTION"), 800);

  setTimeout(() => { show(shivW, "40%"); say(shivB, "I'M SHIV"); }, 3500);
  setTimeout(() => hide(shivW), 5500);

  setTimeout(() => { show(kushW, "40%"); say(kushB, "I'M GANDUBILLA"); }, 6000);
  setTimeout(() => hide(kushW), 8000);

  setTimeout(() => { show(cousinW, "40%"); say(cousinB, "I'M LIL BROTHER"); }, 8500);
  setTimeout(() => hide(cousinW), 10500);

  setTimeout(() => changeBg("Bg2.jpg"), 12000);

  setTimeout(() => {
    show(catW, "55%");
    show(cousinW, "65%");
    show(kushW, "75%");
    show(shivW, "85%");
  }, 14000);

  setTimeout(() => {
    jai.style.opacity = 1;
    let x = -600;
    const walk = setInterval(() => {
      x += 10;
      jai.style.left = x + "px";
      if (x > window.innerWidth / 2 - 250) clearInterval(walk);
    }, 30);
  }, 15000);

  setTimeout(() => {
    cake.style.display = "block";
    say(catB, "HAPPY BIRTHDAY!");
    say(cousinB, "HAPPY BIRTHDAY!");
    say(kushB, "HAPPY BIRTHDAY!");
    say(shivB, "HAPPY BIRTHDAY!");
    type("HAPPY BIRTHDAY JAI!");
  }, 18000);

  setTimeout(flow, 26000);
}
