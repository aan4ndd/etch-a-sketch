const container = document.querySelector('.container');
const button = document.querySelector('button');
const input = document.getElementById("grid-size");
const inputSection = document.querySelector('.inputSection');
const errorMessage = document.querySelector('.errorMessage')

function getInput(){
    errorMessage.textContent = '';
    if(input.value < 2 || input.value > 100 || isNaN(input.value)){
        errorMessage.textContent = "Invalid value, Choose a number from 2 to 100";
        
    }
    else{ 
        let gridSize = 0
        gridSize = input.value;
        return gridSize;
    }

}

function createGrid(size){
    container.innerHTML = '';
    for(let i = 1; i <= size * size; i++){
        const grid = document.createElement("div");
        grid.classList.add("grid");
        grid.style.flex = `0 0 calc(100% / ${size}`;
        grid.style.height = `calc(100% / ${size}`;
        container.appendChild(grid);

        grid.addEventListener('mouseleave', function(){
            grid.style.backgroundColor = "black";
            grid.style.transition = "0.2s";
        })
    }
}






