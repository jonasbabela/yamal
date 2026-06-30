//----------BUTTONS------------
const stats = document.getElementById("stats");
const buttons = stats.querySelector(".buttons");

const btn_laliga = buttons.querySelector(".laliga");
const btn_ucl = buttons.querySelector(".ucl");
const btn_spain = buttons.querySelector(".spain");

const box_laliga = stats.querySelector(".box.laliga");
const box_ucl = stats.querySelector(".box.ucl");
const box_spain = stats.querySelector(".box.spain");

btn_laliga.addEventListener("click", showLaliga);
btn_ucl.addEventListener("click", showUcl);
btn_spain.addEventListener("click", showSpain);

function showLaliga() {
    box_laliga.style.display="grid";
    box_ucl.style.display="none";
    box_spain.style.display="none";
}

function showUcl() {
    box_laliga.style.display="none";
    box_ucl.style.display="grid";
    box_spain.style.display="none";
}

function showSpain() {
    box_laliga.style.display="none";
    box_ucl.style.display="none";
    box_spain.style.display="grid";
}


//------------VIDEOS-------------
const goals = document.getElementById("goals");

const goals_laliga = goals.querySelector(".videos .laliga");
const video_laliga = goals_laliga.querySelector("video");

const goals_ucl = goals.querySelector(".videos .ucl");
const video_ucl = goals_ucl.querySelector("video");

const goals_spain = goals.querySelector(".videos .spain");
const video_spain = goals_spain.querySelector("video");

goals_laliga.addEventListener("mouseover", playLaliga);
goals_laliga.addEventListener("mouseout", stopLaliga);

function playLaliga() {
    video_laliga.play();
}

function stopLaliga() {
    video_laliga.pause();
}

goals_ucl.addEventListener("mouseover", playUcl);
goals_ucl.addEventListener("mouseout", stopUcl);

function playUcl() {
    video_ucl.play();
}

function stopUcl() {
    video_ucl.pause();
}

goals_spain.addEventListener("mouseover", playSpain);
goals_spain.addEventListener("mouseout", stopSpain);

function playSpain() {
    video_spain.play();
}

function stopSpain() {
    video_spain.pause();
}