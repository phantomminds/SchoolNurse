const open = document.getElementById("pullup");
const closed = document.getElementById("close");
const turn = document.getElementById("changepage");
const page = document.getElementById("page")

function openit() {
    page.style.display = "block";
    closed.style.backgroundColor = "#CF9D95";
    turn.style.backgroundColor = "#CF9D95";
    turn.textContent = "Page 2"
    closed.textContent = "X";
}

function closeit() {
    page.style.display = "none";
    closed.style.backgroundColor = "transparent";
    turn.style.backgroundColor = "transparent";
    turn.textContent = "";
    closed.textContent = "";
    page.src = "image/page1.png"
}
function changeit() {
    page.src = "image/page2.png"
}