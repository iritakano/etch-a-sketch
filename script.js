const cont = document.querySelector(".container");
const num = 16;
const gridNumber = num * num;
const contWidth = cont.clientWidth;
const contHeight = cont.clientHeight;

for(let i = 1; i <= gridNumber; i++){
    const newGrid = document.createElement("div");
    newGrid.classList.add("gridbox")
    newGrid.style.width = `${contWidth / num}px`;
    newGrid.style.height = `${contHeight / num}px`
    cont.appendChild(newGrid);
}

