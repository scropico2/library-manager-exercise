// Library Manager
// doing by steps so..

// STEP 1

const library = [
  { id: 1, title: "Dune", author: "Frank Herbert", year: 1965, pages: 412, isRead: true, rating: 5 },
  { id: 2, title: "Dune Messiah", author: "Frank Herbert", year: 1969, pages: 256, isRead: false, rating: null },
  { id: 3, title: "Neuromancer", author: "William Gibson", year: 1984, pages: 271, isRead: true, rating: 4 },
  { id: 4, title: "Foundation", author: "Isaac Asimov", year: 1951, pages: 255, isRead: true, rating: 4 },
  { id: 5, title: "1984", author: "George Orwell", year: 1949, pages: 328, isRead: false, rating: null },
];

// console.log(library.length);
// console.log(library[1].title);
// console.log(library[2].year);

// STEP 2 (function)

function printLibrary() {
  for (let i = 0; i < library.length; i++) {
    const book = library[i];
    let status;
    if (book.isRead) {
      status = "Read";
    } else {
      status = "Unread";
    }
    console.log(`${i + 1}. ${book.title} by ${book.author} (${book.year}) - ${book.pages} pages - ${status}`);
  }
}

printLibrary();

// STEP 3 (function)

function addBook(title, author, year, pages) {
  const newObj = {
    id: library.length + 1,
    title: title,
    author: author,
    year: year,
    pages: pages,
    isRead: false,
    rating: null,
  };

  library.push(newObj);
  return newObj;
}

const newBook = addBook("The Hobbit", "J.R.R. Tolkien", 1937, 310);

console.log(newBook);
console.log(library.length);

// STEP 4  array methods  find / filter

function findByTitle(title) {
  return library.find((book) => book.title === title);
}

function getBooksByAuthor(author) {
  return library.filter((book) => book.author === author);
}

function getUnreadBooks() {
  return library.filter((book) => !book.isRead);
}

// console.log(findByTitle("Dune"));
// console.log(findByTitle("Not a real book"));
// console.log(getBooksByAuthor("Frank Herbert"));
// console.log(getUnreadBooks().length);

// STEP 5 (Changing Objects)

function finishBook(title, rating) {
  const book = findByTitle(title);
  if (!book) {
    return false;
  }
  if (rating < 1 || rating > 5) {
    return false;
  }
  book.isRead = true;
  book.rating = rating;

  return true;
}

// console.log(finishBook("The Hobbit", 4));
// console.log(finishBook("The Hobbit", 9));
// console.log(finishBook("Nope", 3));
// console.log(findByTitle("The Hobbit"));

// STEP 6 MAP/ REDUCE

function getAllTitles() {
  return library.map((book) => book.title);
}

function getTotalPages() {
  return library.reduce((total, book) => total + book.pages, 0);
}

function getAverageRating() {
  const rated = library.filter((book) => book.rating !== null);
  if (rated.length === 0) return 0;

  const sum = rated.reduce((total, book) => total + book.rating, 0);
  return Math.round((sum / rated.length) * 10) / 10;
}

// console.log(getAllTitles());
// console.log(getTotalPages());
// console.log(getAverageRating());

// STEP 7

// SORTING

function sortByYear() {
  return [...library].sort((a, b) => a.year - b.year);
}
function sortByPages() {
  return [...library].sort((a, b) => b.pages - a.pages);
}
// console.log(sortByYear().map((book) => book.year));
// console.log(sortByPages().map((book) => book.pages));
// console.log(library[0].title);

// STEP 8
//REMOVING FROM ARRAY

function removeBook(id) {
  const index = library.findIndex((book) => book.id === id);
  if (index === -1) return false;
  library.splice(index, 1);
  return true;
}
// console.log(removeBook(1)); // EXPECTED: true
// console.log(removeBook(999)); // EXPECTED: false
// console.log(library.length);

// STEP 9
// RETURNING AN OBJECT:

function getStats() {
  const readBooks = library.filter((book) => book.read).length;
  return {
    totalBooks: library.length,
    readBooks: readBooks,
    unreadBooks: library.length - readBooks,
    totalPages: getTotalPages(),
    averageRating: getAverageRating(),
    longestBook: sortByPages()[0].title,
    oldestBook: sortByYear()[0].title,
  };
}

console.log(getStats());

// STEP 10

function printReport() {
  const stats = getStats();

  console.log("===== LIBRARY REPORT =====");
  console.log(`Books: ${stats.totalBooks} (${stats.readBooks} read, ${stats.unreadBooks} unread)`);
  console.log(`Total pages: ${stats.totalPages}`);
  console.log(`Average rating: ${stats.averageRating}`);
  console.log(`Longest: ${stats.longestBook}`);
  console.log(`Oldest: ${stats.oldestBook}`);
  console.log("==========================");
}

// At the very bottom of the file:
printLibrary();
printReport();
