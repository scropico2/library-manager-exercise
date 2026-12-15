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
