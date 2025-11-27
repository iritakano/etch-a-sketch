const cont = document.querySelector(".container");
let num = 16;
const contWidth = cont.clientWidth;
const contHeight = cont.clientHeight;

function createGrid(gridNumber){
    cont.innerHTML = "";
    for(let i = 1; i <= gridNumber * gridNumber; i++){
        const newGrid = document.createElement("div");
        newGrid.classList.add("gridbox")
        newGrid.style.width = `${contWidth / num}px`;
        newGrid.style.height = `${contHeight / num}px`
        cont.appendChild(newGrid);
    }

    const grids = document.querySelectorAll(".gridbox");

    grids.forEach(grid => {
        grid.addEventListener("mouseover", () => {
            grid.style.backgroundColor = "black";
    })
})
}

const gridBtn = document.createElement("button");
const page = document.querySelector(".page");

gridBtn.textContent = "Choose grid size";
page.insertBefore(gridBtn, cont);

gridBtn.addEventListener("click", () => {
    const squares = prompt("Enter how many squares you would like per side (Max 100): ");
    num = Number(squares);

    if(isNaN(num) || num < 1){
        alert("Please enter a valid number greater than 0.")
    }

    else if(num > 100){
        alert("Maximum allowed is 100.")
    }
    else{
        createGrid(num);
    }
})

createGrid(num);

const clearBtn = document.createElement("button");
clearBtn.textContent = "Clear";
page.append(clearBtn);

clearBtn.addEventListener("click", () => {
    const grids = document.querySelectorAll(".gridbox");
    grids.forEach(grid => {
        grid.style.backgroundColor = "";
    })
})