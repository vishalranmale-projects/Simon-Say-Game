let isstarted = false;
let gameseq = [];
let userbtn = [];
let h2 = document.querySelector("h2");
let btns = document.querySelectorAll("button");
let level = 0;
let Max = 0;
document.addEventListener("keypress", function () {
  if (isstarted == false) {
    console.log("Game Is Started!!");
    isstarted = true;
    levelup();
  }
});
function levelup() {
  userbtn = [];
  level++;
  h2.innerText = `Level-${level}`;
  buttonflashrandom();
}
function buttonflashrandom() {
  let random = Math.floor(Math.random() * btns.length);
  let prevcolor = btns[random].style.backgroundColor;
  btns[random].style.backgroundColor = "White";
  setTimeout(() => {
    btns[random].style.backgroundColor = prevcolor;
  }, 350);

  gameseq.push(random);
  console.log(gameseq);
}
for (let i = 0; i < btns.length; i++) {
  btns[i].addEventListener("click", function () {
    let prevcolor = this.style.backgroundColor;
    this.style.backgroundColor = "Green";
    setTimeout(() => {
      this.style.backgroundColor = prevcolor;
    }, 350);
    userbtn.push(i);
    check(userbtn.length - 1);
  });
}
function check(idx) {
  if (userbtn[idx] == gameseq[idx]) {
    if (userbtn.length == gameseq.length) {
      setTimeout(levelup, 1000);
    }
  } else {
    h2.innerText = `Game Over `;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function () {
      document.querySelector("body").style.backgroundColor = "white";
    }, 1000);
    setTimeout(Reset, 150);
  }
}
function Reset() {
  isstarted = false;
  userbtn = [];
  gameseq = [];
  Max = Math.max(Max, level);
  h2.innerText = `Score :${level} & Max Score:${Max} press Any Key To Start Again!`;
  level = 0;
}
