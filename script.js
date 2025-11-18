// Shelf Builder Logic

const MAX_SHELVES = 5;
let shelfCount = 0;

// DOM Elements
const shelfStack = document.getElementById('shelf-stack');
const addButton = document.getElementById('add-shelf');
const removeButton = document.getElementById('remove-shelf');
const shelfCountDisplay = document.getElementById('shelf-count');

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

