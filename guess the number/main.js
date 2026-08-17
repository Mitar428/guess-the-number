let randomNumber; 
let attempts; 
let totalGames = localStorage.getItem("totalGames") ? parseInt(localStorage.getItem("totalGames")) : 0; 
let successfulGames = localStorage.getItem("successfulGames") ? parseInt(localStorage.getItem("successfulGames")) : 0; 
 
const grid = document.getElementById("grid"); 
const input = document.getElementById("guessnumberinput"); 
const tablebody = document.querySelector("#TableResult tbody");  
const successRateDisplay = document.getElementById("successRate"); 
 
function startGame() { 
    grid.innerHTML = ""; 
    tablebody.innerHTML = ""; 
    attempts = 0; 
    randomNumber = Math.floor(Math.random() * 100) + 1; 
 
    updateSuccessRate(); 

    for (let i = 1; i <= 100; i++) { 
        const cell = document.createElement("div"); 
        cell.textContent = i; 
        cell.addEventListener("click", () => makeGuess(i, cell)); 
        grid.appendChild(cell); 
    } 
} 
 
function makeGuess(number, cell = null) { 
    if (cell) { 
        cell.classList.add("clicked"); 
    } 
 
    attempts++; 
    const remaining = 8 - attempts; 
    let instruction = ""; 
 
    if (number === randomNumber) { 
        instruction = "You guessed the number!"; 
        successfulGames++; 
        totalGames++; 
        saveStats(); 
        updateSuccessRate(); 
        alert(`Congratulations! You guessed the number ${randomNumber}!`); 
        startGame(); 
        return; 
    } else if (number < randomNumber) { 
        instruction = "The number is HIGHER."; 
    } else { 
        instruction = "The number is LOWER."; 
    } 
 
    const row = document.createElement("tr"); 
    row.innerHTML = `<td>${attempts}</td><td>${instruction}</td><td>${remaining}</td>`; 
    tablebody.appendChild(row); 
 
    if (remaining === 0) { 
        totalGames++; 
        saveStats(); 
        updateSuccessRate(); 
        alert(`Game over! The number was ${randomNumber}!`); 
        startGame(); 
    } 
} 
 
function saveStats() { 
    localStorage.setItem("totalGames", totalGames); 
    localStorage.setItem("successfulGames", successfulGames); 
} 
 
function updateSuccessRate() { 
    const rate = totalGames > 0 ? ((successfulGames / totalGames) * 100).toFixed(0) : 0; 
    successRateDisplay.textContent = `${rate}%`; 
} 
 
input.addEventListener("keydown", (e) => { 
    if (e.keyCode === 13) { 
        const val = parseInt(input.value); 

        if (val >= 1 && val <= 100) { 
            const cell = [...grid.children][val - 1]; 
            makeGuess(val, cell); 
        } else { 
            alert("The entered value must be between 1 and 100!"); 
        } 

        input.value = ""; 
    } 
}); 
 
startGame();