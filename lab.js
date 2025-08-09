// lab.js - Starter Code

// Helper function to display output in the HTML - NO NEED TO EDIT THIS
function displayOutput(task, content) {
    const outputArea = document.getElementById('output-area');
    if (!outputArea) {
        console.error("Output area not found in HTML. Ensure index.html is set up correctly.");
        console.log(`Output for ${task}:\n`, content);
        return;
    }
    const outputDiv = document.createElement('div');
    outputDiv.classList.add('output');
    outputDiv.innerHTML = `<h3>${task}</h3><pre>${content}</pre>`;
    outputArea.appendChild(outputDiv);
    console.log(`Output for ${task}:\n`, content);
}

// --- Task 1: Refactoring to Arrow Functions ---
console.log("--- Task 1: Arrow Functions ---");

// Original function 1: Combine two strings (e.g., title and author)
function combineStrings(str1, str2) {
  return str1 + " by " + str2;
}
// Example usage (uncomment to test):
// displayOutput("Task 1 - Combine Strings", `Traditional combine("The Great Gatsby", "F. Scott Fitzgerald"): ${combineStrings("The Great Gatsby", "F. Scott Fitzgerald")}`);


// Original function 2: Capitalize a string
function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
// Example usage (uncomment to test):
// displayOutput("Task 1 - Capitalize", `Traditional capitalize("adventure"): ${capitalize("adventure")}`);


// Original function 3: Check if a year is in the 21st century
function is21stCentury(year) {
  if (year >= 2001 && year <= 2100) {
    return true;
  } else {
    return false;
  }
}
// Example usage() (uncomment to test):
// displayOutput("Task 1 - Is 21st Century", `Traditional is21stCentury(2023): ${is21stCentury(2023)}\nTraditional is21stCentury(1998): ${is21stCentury(1998)}`);


// YOUR ARROW FUNCTION REFACTORS WILL GO HERE
const combineStringsArrow = (str1, str2)=>{
  return str1+" by "+ str2;
}
const capitalizeArrow = (word)=>{
  return word.charAt(0).toUpperCase()+word.slice(1);
}
 const is21stCenturyArrow = (year)=>{
  if (year >= 2001 && year <= 2100) {
    return true;
  } else {
    return false;
  }
}

 

// After refactoring, uncomment these lines to test your arrow functions:
 displayOutput("Task 1 - Combine Strings Arrow", `Arrow combine("The Great Gatsby", "F. Scott Fitzgerald"): ${combineStringsArrow("The Great Gatsby", "F. Scott Fitzgerald")}`);
displayOutput("Task 1 - Capitalize Arrow", `Arrow capitalize("adventure"): ${capitalizeArrow("adventure")}`);
displayOutput("Task 1 - Is 21st Century Arrow", `Arrow is21stCentury(2023): ${is21stCenturyArrow(2023)}\nArrow is21stCentury(1998): ${is21stCenturyArrow(1998)}`);


// --- Task 2: Data Extraction with Destructuring ---
console.log("\n--- Task 2: Destructuring ---");

const bookRecord = {
  id: "B001",
  details: {
    title: "Journey to the Center of the Earth",
    author: "Jules Verne",
    publicationYear: 1864
  },
  genres: ["Science Fiction", "Adventure", "Classic"],
  availableFormats: ["ebook", "paperback", "audiobook"],
  pageCount: 352
};

const popularAuthors = ["Jane Austen", "George Orwell", "Mark Twain", "Agatha Christie"];

// YOUR DESTRUCTURING ASSIGNMENTS WILL GO HERE
// Example for bookRecord:
// const { id, pageCount } = ...

// Example for book details (nested destructuring):
// const { title: bookTitle, author: bookAuthor } = ...

// Example for popularAuthors array:
// const [ firstAuthor, secondAuthor ] = ...


// After destructuring, uncomment these lines to test:
// let task2BookOutput = `Book ID: ${id}\nPage Count: ${pageCount}`;
// displayOutput("Task 2 - Book Details", task2BookOutput);

// let task2AuthorOutput = `Title: ${bookTitle}\nAuthor: ${bookAuthor}`;
// displayOutput("Task 2 - Extracted Title & Author", task2AuthorOutput);

// let task2GenreOutput = `Popular Authors:\n1. ${firstAuthor}\n2. ${secondAuthor}`;
// displayOutput("Task 2 - Popular Authors", task2GenreOutput);


// --- Task 3: Dynamic String Creation with Template Literals ---
console.log("\n--- Task 3: Template Literals ---");

const bookTitleForTask3 = "Moby Dick";
const authorNameForTask3 = "Herman Melville";
const readingProgress = 65; // Percentage
const chapters = 135;

// YOUR TEMPLATE LITERALS WILL GO HERE
// let bookUpdate = `...`;
// let detailedBookInfo = `...`;

// After creating your template literals, uncomment these lines to test:
// displayOutput("Task 3 - Book Update", bookUpdate);
// displayOutput("Task 3 - Detailed Book Info", detailedBookInfo);
