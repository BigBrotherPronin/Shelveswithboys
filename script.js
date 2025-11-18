// Shelf Builder Logic

const MAX_SHELVES = 5;
const BASE_PRICE = 350;
const SHELF_PRICE = 200;
let shelfCount = 0;

// DOM Elements
const shelfStack = document.getElementById('shelf-stack');
const addButton = document.getElementById('add-shelf');
const removeButton = document.getElementById('remove-shelf');
const shelfCountDisplay = document.getElementById('shelf-count');
const priceDisplay = document.getElementById('price');
const wallSwatches = document.querySelectorAll('.wall-swatch');
const container = document.querySelector('.container');

// Wall Color Selector
wallSwatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
        const color = swatch.getAttribute('data-color');
        // Change the container background (the "wall" behind the shelf)
        container.style.backgroundColor = color;
        
        // Update active state
        wallSwatches.forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
    });
});

// Initialize
updateUI();

// Event Listeners
addButton.addEventListener('click', addShelf);
removeButton.addEventListener('click', removeShelf);

// Functions
function addShelf() {
    if (shelfCount >= MAX_SHELVES) return;

    // Create new shelf unit
    const shelfUnit = document.createElement('div');
    shelfUnit.className = 'shelf-unit';
    shelfUnit.innerHTML = '<img src="assets/shelfunit.png" alt="Shelf Unit">';
    
    // Add to stack
    shelfStack.appendChild(shelfUnit);
    
    // Trigger animation after a brief delay
    setTimeout(() => {
        shelfUnit.classList.add('visible');
    }, 50);
    
    // Update count
    shelfCount++;
    updateUI();
}

function removeShelf() {
    if (shelfCount <= 0) return;

    // Get the last shelf unit
    const lastShelf = shelfStack.lastElementChild;
    
    if (lastShelf) {
        // Add removing animation
        lastShelf.classList.add('removing');
        
        // Remove after animation completes
        setTimeout(() => {
            shelfStack.removeChild(lastShelf);
            shelfCount--;
            updateUI();
        }, 400); // Match animation duration
    }
}

function updateUI() {
    // Update counter
    shelfCountDisplay.textContent = shelfCount;
    
    // Update price
    updatePrice();
    
    // Update button states
    addButton.disabled = shelfCount >= MAX_SHELVES;
    removeButton.disabled = shelfCount <= 0;
    
    // Add visual feedback
    if (shelfCount >= MAX_SHELVES) {
        addButton.setAttribute('title', 'Maximum shelves reached');
    } else {
        addButton.removeAttribute('title');
    }
}

function updatePrice() {
    const totalPrice = BASE_PRICE + (shelfCount * SHELF_PRICE);
    
    // Add animation class
    priceDisplay.classList.add('updating');
    
    // Update price
    priceDisplay.textContent = totalPrice;
    
    // Remove animation class after it completes
    setTimeout(() => {
        priceDisplay.classList.remove('updating');
    }, 300);
}

