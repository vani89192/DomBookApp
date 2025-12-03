let books = [];

const imageUrl = "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg";

const form = document.getElementById("bookForm");
const booksContainer = document.getElementById("booksContainer");
const filterCategory = document.getElementById("filterCategory");

// Handle Book Submission
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const category = document.getElementById("category").value;

  const newBook = {
    title,
    author,
    category,
    imageUrl
  };

  books.push(newBook);
  renderBooks(books);

  form.reset();
});

// Render books to UI
function renderBooks(bookList) {
  booksContainer.innerHTML = "";

  bookList.forEach((book, index) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${book.imageUrl}" alt="Book">
      <h3>${book.title}</h3>
      <p>Author: ${book.author}</p>
      <p>Category: ${book.category}</p>
      <button class="delete-btn" onclick="deleteBook(${index})">Delete</button>
    `;

    booksContainer.appendChild(card);
  });
}

// Delete book
function deleteBook(index) {
  books.splice(index, 1);
  applyFilter();
}

// Sorting
document.getElementById("sortAZ").addEventListener("click", () => {
  books.sort((a, b) => a.title.localeCompare(b.title));
  applyFilter();
});

document.getElementById("sortZA").addEventListener("click", () => {
  books.sort((a, b) => b.title.localeCompare(a.title));
  applyFilter();
});

// Filtering
filterCategory.addEventListener("change", applyFilter);

function applyFilter() {
  const value = filterCategory.value;

  if (value === "All") {
    renderBooks(books);
  } else {
    const filtered = books.filter(book => book.category === value);
    renderBooks(filtered);
  }
}
