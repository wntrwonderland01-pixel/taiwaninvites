var cover = document.getElementById("cover");
var card = document.getElementById("card");
var decor = document.getElementById("decor");

cover.addEventListener("click", function () {
  cover.classList.add("hide");
  card.classList.add("show");
  decor.classList.add("show");
});

function flip() {
  card.classList.toggle("flipped");
}

card.addEventListener("click", flip);
card.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    flip();
  }
});

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

// Tiny gold sparkles
for (var i = 0; i < 28; i++) {
  var dot = document.createElement("span");
  var size = rand(2, 5);
  dot.className = "sparkle";
  dot.style.width = size + "px";
  dot.style.height = size + "px";
  dot.style.left = rand(2, 98) + "%";
  dot.style.top = rand(2, 98) + "%";
  dot.style.animationDuration = rand(3, 7) + "s";
  dot.style.animationDelay = rand(0, 6) + "s";
  decor.appendChild(dot);
}

// A few soft blue petals drifting down
for (var k = 0; k < 9; k++) {
  var petal = document.createElement("span");
  var w = rand(10, 18);
  petal.className = "petal";
  petal.style.width = w + "px";
  petal.style.height = w + "px";
  petal.style.left = rand(0, 100) + "%";
  petal.style.animationDuration = rand(14, 24) + "s";
  petal.style.animationDelay = rand(0, 14) + "s";
  decor.appendChild(petal);
}
