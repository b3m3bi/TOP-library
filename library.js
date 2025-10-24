const myLibrary = [];

function Book(id, title, author, year, pages, read){
    this.title = title,
    this.id = id,
    this.author = author,
    this.year = year,
    this.pages = pages,
    this.read = read
}

function addBookToLibrary(title, author, year, pages, read) {
    const id = crypto.randomUUID();

    const book = new Book(id, title, author, year, pages, read);

    myLibrary.push(book)
}


addBookToLibrary('Temporada de huracanes', 'Fernanda Melchor', 2019, 120, true);
addBookToLibrary('Growth Mindset', 'Carol Dwelk', 2012, 302, true)


function createBookCard(book, container){
    const div = document.createElement('div');
    div.classList = 'book-card';
    const readTag = book.read ? 'leido' : 'no leido';

    div.innerHTML = `
    <div class="info-col"><span class="label">Título:</span> <span class="book-title">${book.title}</span></div>
    <div class="info-col"><span class="label">Año:</span> <span class="year">${book.year}</span></div>
    <div class="info-col"><span class="label">Autor:</span> <span class="book-author">${book.author}</span></div>
    <div class="info-col"><span class="label">Número de páginas:</span> <span class="book-pages">${book.pages}</span></div>
    <div class="info-col"><span class="label">Estado:</span> <button class="btn-book-read" data-book-id=${book.id}><span class="book-read">${readTag}</span> </button> </div>
    <div class="info-col"><button class="btn-book-delete" data-book-id=${book.id}>Delete</buton>
    `
    container.appendChild(div);

}


function displayLibrary(library, container){
    container.innerHTML = '';
    library.forEach(book => {
        createBookCard(book, container);
    });

    addEventsToBookCards()
}

const booksContainer = document.querySelector('#container');

displayLibrary(myLibrary, booksContainer);


function addEventsToBookCards(){

    let readBtns = document.querySelectorAll('button.btn-book-read');

    readBtns.forEach(btn => {
        btn.addEventListener('click', function(){
            const bookId = this.dataset.bookId;
            const book = myLibrary.find(book => book.id === bookId);
            book.read = !book.read;
            displayLibrary(myLibrary, booksContainer);  
        });
    });

    let deleteBtns = document.querySelectorAll('button.btn-book-delete');

    deleteBtns.forEach(btn => {
        btn.addEventListener('click', function(){
            const bookId = this.dataset.bookId;
            const bookIndex = myLibrary.findIndex(book => book.id === bookId);
            myLibrary.splice(bookIndex, 1);
            displayLibrary(myLibrary, booksContainer);  
        })
    })
}


const addBtn = document.querySelector('.add-btn');
const addModal = document.querySelector('dialog.add-modal');
const saveBtn = document.querySelector('button.save-book-btn')

addBtn.addEventListener('click', () => {
    addModal.showModal();
});

saveBtn.addEventListener("click", (event) =>{
    event.preventDefault();

    const titleInput = document.querySelector('input#title');
    const yearInput = document.querySelector('input#year');
    const authorInput = document.querySelector('input#author');
    const pagesInput = document.querySelector('input#pages');

    addBookToLibrary(titleInput.value, yearInput.value, authorInput.value, pagesInput.value, false);
    displayLibrary(myLibrary, booksContainer);

    const addBookForm = document.querySelector('.add-book-form');
    addBookForm.reset();

    addModal.close();
})
