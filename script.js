// Quote data
let quotes = [
    { text: "The only way to do great work is to love what you do.", category: "Motivation" },
    { text: "Innovation distinguishes between a leader and a follower.", category: "Leadership" },
    { text: "Life is what happens when you're busy making other plans.", category: "Life" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", category: "Inspiration" },
    { text: "Success is not final, failure is not fatal.", category: "Motivation" },
    { text: "Believe you can and you're halfway there.", category: "Inspiration" }
];

// Get DOM elements
const quoteText = document.getElementById('quoteText');
const quoteCategory = document.getElementById('quoteCategory');
const categoryFilter = document.getElementById('categoryFilter');
const newQuoteBtn = document.getElementById('newQuoteButton');
const addQuoteBtn = document.getElementById('addQuoteButton');
const formContainer = document.getElementById('formContainer');

// Show random quote
function showRandomQuote() {
    const category = categoryFilter.value;
    const filtered = category === 'all' ? quotes : quotes.filter(q => q.category === category);
    
    if (filtered.length === 0) {
        quoteText.textContent = 'No quotes in this category.';
        quoteCategory.textContent = '';
        return;
    }
    
    const random = filtered[Math.floor(Math.random() * filtered.length)];
    quoteText.textContent = `"${random.text}"`;
    quoteCategory.textContent = `— Category: ${random.category}`;
}

// Update category dropdown
function updateCategories() {
    const categories = [...new Set(quotes.map(q => q.category))];
    categoryFilter.innerHTML = '<option value="all">All Categories</option>';
    categories.forEach(cat => {
        categoryFilter.innerHTML += `<option value="${cat}">${cat}</option>`;
    });
}

// Create add quote form
function createAddQuoteForm() {
    formContainer.innerHTML = `
        <h3>Add New Quote</h3>
        <form id="addQuoteForm">
            <div class="form-group">
                <label>Quote Text:</label>
                <textarea id="newQuoteText" required placeholder="Enter quote..."></textarea>
            </div>
            <div class="form-group">
                <label>Category:</label>
                <input type="text" id="newQuoteCategory" required placeholder="e.g., Motivation">
            </div>
            <div class="form-buttons">
                <button type="submit">Add Quote</button>
                <button type="button" id="cancelButton">Cancel</button>
            </div>
        </form>
    `;
    formContainer.classList.remove('hidden');
    
    // Handle form submit
    document.getElementById('addQuoteForm').onsubmit = (e) => {
        e.preventDefault();
        const text = document.getElementById('newQuoteText').value.trim();
        const category = document.getElementById('newQuoteCategory').value.trim();
        
        if (text && category) {
            quotes.push({ text, category });
            updateCategories();
            formContainer.classList.add('hidden');
            alert('Quote added!');
            categoryFilter.value = category;
            showRandomQuote();
        }
    };
    
    // Handle cancel
    document.getElementById('cancelButton').onclick = () => {
        formContainer.classList.add('hidden');
    };
}

// Initialize
updateCategories();
showRandomQuote();
newQuoteBtn.onclick = showRandomQuote;
addQuoteBtn.onclick = createAddQuoteForm;
categoryFilter.onchange = showRandomQuote;