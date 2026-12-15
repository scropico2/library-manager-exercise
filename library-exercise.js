============================================================
 LIBRARY MANAGER - JavaScript practice project
 Covers: variables, arrays, objects, functions, loops,
 conditionals, array methods (filter, map, find, sort, reduce)

 HOW TO USE
 1. Do the steps in order. Write your code under each TODO.
 2. Run the file in the terminal:  node library-exercise.js
 3. After each step, uncomment the console.log lines
    marked "CHECK" and compare with "EXPECTED".
 4. Try to solve it yourself before googling. Check MDN last.
============================================================


------------------------------------------------------------
STEP 1 - Data: an array of objects
------------------------------------------------------------
TODO: Create a variable `library` (use const) that is an array
with at least 5 book objects. Each book has:
  id (number), title (string), author (string),
  year (number), pages (number), isRead (boolean), rating (number 1-5 or null)

Example of one book:
{ id: 1, title: "Dune", author: "Frank Herbert", year: 1965, pages: 412, isRead: true, rating: 5 }

Make sure: at least 2 books are read, at least 1 author appears twice.


CHECK:
console.log(library.length);   // EXPECTED: 5 (or however many you made)
console.log(library[0].title); // EXPECTED: the title of your first book


------------------------------------------------------------
STEP 2 - Loops: printing the data
------------------------------------------------------------
TODO: Write a function `printLibrary()` that loops through `library`
and prints each book on one line, like:
  1. Dune by Frank Herbert (1965) - 412 pages - read
  2. Neuromancer by William Gibson (1984) - 271 pages - not read

Hints: use a for loop (or for...of), template literals,
and a conditional to print "read" / "not read".


CHECK:
printLibrary();


------------------------------------------------------------
STEP 3 - Functions with parameters: adding a book
------------------------------------------------------------
TODO: Write a function `addBook(title, author, year, pages)` that:
  - creates a new book object (isRead: false, rating: null)
  - gives it an id (one higher than the biggest existing id,
    or library.length + 1 if you want it simpler)
  - pushes it into `library`
  - returns the new book


CHECK:
const newBook = addBook("The Hobbit", "J.R.R. Tolkien", 1937, 310);
console.log(newBook);          // EXPECTED: the new book object
console.log(library.length);   // EXPECTED: previous length + 1


------------------------------------------------------------
STEP 4 - Searching: find and filter
------------------------------------------------------------
TODO: Write these functions:

a) findByTitle(title)
   Returns the book object with that title, or undefined if none.
   (use .find)

b) getBooksByAuthor(author)
   Returns an ARRAY of all books by that author. (use .filter)

c) getUnreadBooks()
   Returns an array of all books where isRead is false.


CHECK:
console.log(findByTitle("Dune"));
console.log(findByTitle("Not a real book"));  // EXPECTED: undefined
console.log(getBooksByAuthor("Frank Herbert"));
console.log(getUnreadBooks().length);


------------------------------------------------------------
STEP 5 - Changing objects: mark as read + rate
------------------------------------------------------------
TODO: Write a function `finishBook(title, rating)` that:
  - finds the book by title (reuse findByTitle!)
  - if the book does not exist, return false
  - if rating is not between 1 and 5, return false
  - otherwise set isRead = true, set the rating, return true


CHECK:
console.log(finishBook("The Hobbit", 4));   // EXPECTED: true
console.log(finishBook("The Hobbit", 9));   // EXPECTED: false
console.log(finishBook("Nope", 3));         // EXPECTED: false
console.log(findByTitle("The Hobbit"));     // isRead: true, rating: 4


------------------------------------------------------------
STEP 6 - Array methods: map and reduce
------------------------------------------------------------
TODO:
a) getAllTitles()
   Returns an array of just the titles, e.g. ["Dune", "Neuromancer", ...]
   (use .map)

b) getTotalPages()
   Returns the total number of pages of ALL books. (use .reduce)

c) getAverageRating()
   Returns the average rating of books that HAVE a rating
   (ignore null ones). Round to 1 decimal.
   Hint: filter first, then reduce, then divide.
   Return 0 if there are no rated books.


CHECK:
console.log(getAllTitles());
console.log(getTotalPages());
console.log(getAverageRating());


------------------------------------------------------------
STEP 7 - Sorting
------------------------------------------------------------
TODO: Write these functions. They must NOT change the original
`library` array (hint: copy it first with [...library]).

a) sortByYear()  - returns books sorted oldest -> newest
b) sortByPages() - returns books sorted longest -> shortest

Hint: .sort((a, b) => a.year - b.year)


CHECK:
console.log(sortByYear().map(book => book.year));
console.log(sortByPages().map(book => book.pages));
console.log(library[0].title);  // should still be your ORIGINAL first book


------------------------------------------------------------
STEP 8 - Removing from an array
------------------------------------------------------------
TODO: Write `removeBook(id)` that removes the book with that id
from `library`. Return true if removed, false if no such id.
Hint: findIndex + splice (or rebuild the array with filter,
but then you'll need `let` instead of `const`).


CHECK:
console.log(removeBook(1));    // EXPECTED: true
console.log(removeBook(999));  // EXPECTED: false
console.log(library.length);


------------------------------------------------------------
STEP 9 - Returning an object: library stats
------------------------------------------------------------
TODO: Write `getStats()` that returns ONE object like:
{
  totalBooks: 6,
  readBooks: 3,
  unreadBooks: 3,
  totalPages: 1850,
  averageRating: 4.3,
  longestBook: "Dune",       // title of the book with most pages
  oldestBook: "The Hobbit"   // title of the oldest book
}
Reuse the functions you already wrote wherever you can.


CHECK:
console.log(getStats());


------------------------------------------------------------
STEP 10 - Putting it together
------------------------------------------------------------
TODO: Write `printReport()` that prints a nice summary to the
console using getStats(), for example:

  ===== LIBRARY REPORT =====
  Books: 6 (3 read, 3 unread)
  Total pages: 1850
  Average rating: 4.3
  Longest: Dune
  Oldest: The Hobbit
  ==========================

Then call printLibrary() and printReport() at the very bottom.


------------------------------------------------------------
BONUS (if you want more)
------------------------------------------------------------
1. groupByAuthor() - returns an object like
   { "Frank Herbert": ["Dune", "Dune Messiah"], "William Gibson": ["Neuromancer"] }
   (use a loop and check if the key already exists)

2. searchBooks(text) - returns books whose title OR author includes the
   text, case-insensitive (.toLowerCase(), .includes())

3. getTopRated(n) - returns the n highest-rated books

4. Add validation to addBook: no empty title, year must be a number,
   pages must be greater than 0. Return null if invalid.
