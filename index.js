const container = document.querySelector('.container');
const button = document.querySelector('button');

function getInput(){
      let gridSize = 0
      gridSize = document.getElementById('grid-size').value;
      console.log(gridSize)
      return gridSize;
}

function createGrid(size){
    container.innerHTML = '';
    for(let i = 1; i <= size * size; i++){
        const grid = document.createElement("div");
        grid.classList.add("grid");
        grid.style.flex = `0 0 calc(100% / ${size}`;
        grid.style.height = `calc(100% / ${size}`;
        container.appendChild(grid);
    }
}






