// Default Flashcards
let flashcards = JSON.parse(localStorage.getItem("flashcards")) || [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript adds interactivity to websites."
    }
];

let currentCard = 0;
let editIndex = -1;

// Elements
const question = document.getElementById("question");
const answer = document.getElementById("answer");

const showBtn = document.getElementById("showBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");

const addBtn = document.getElementById("addBtn");
const updateBtn = document.getElementById("updateBtn");
const deleteBtn = document.getElementById("deleteBtn");

const cardNumber = document.getElementById("cardNumber");
const totalCards = document.getElementById("totalCards");

// Save data
function saveCards() {
    localStorage.setItem("flashcards", JSON.stringify(flashcards));
}

// Display Card
function displayCard() {

    if (flashcards.length === 0) {
        question.innerText = "No Flashcards Available";
        answer.innerText = "";
        answer.classList.add("hidden");
        cardNumber.innerText = 0;
        totalCards.innerText = 0;
        return;
    }

    question.innerText = flashcards[currentCard].question;
    answer.innerText = flashcards[currentCard].answer;

    answer.classList.add("hidden");
    showBtn.innerText = "Show Answer";

    cardNumber.innerText = currentCard + 1;
    totalCards.innerText = flashcards.length;
}

// Show Answer
showBtn.addEventListener("click", () => {

    if (answer.classList.contains("hidden")) {
        answer.classList.remove("hidden");
        showBtn.innerText = "Hide Answer";
    } else {
        answer.classList.add("hidden");
        showBtn.innerText = "Show Answer";
    }

});

// Next
nextBtn.addEventListener("click", () => {

    if (flashcards.length === 0) return;

    currentCard++;

    if (currentCard >= flashcards.length) {
        currentCard = 0;
    }

    displayCard();

});

// Previous
prevBtn.addEventListener("click", () => {

    if (flashcards.length === 0) return;

    currentCard--;

    if (currentCard < 0) {
        currentCard = flashcards.length - 1;
    }

    displayCard();

});

// Add Flashcard
addBtn.addEventListener("click", () => {

    let q = questionInput.value.trim();
    let a = answerInput.value.trim();

    if (q === "" || a === "") {
        alert("Please enter both Question and Answer.");
        return;
    }

    flashcards.push({
        question: q,
        answer: a
    });

    saveCards();

    currentCard = flashcards.length - 1;

    displayCard();

    questionInput.value = "";
    answerInput.value = "";

});

// Delete Card
deleteBtn.addEventListener("click", () => {

    if (flashcards.length === 0) return;

    if (confirm("Delete this flashcard?")) {

        flashcards.splice(currentCard, 1);

        if (currentCard >= flashcards.length) {
            currentCard = flashcards.length - 1;
        }

        if (currentCard < 0) {
            currentCard = 0;
        }

        saveCards();
        displayCard();

    }

});

// Double Click to Edit
question.addEventListener("dblclick", () => {

    if (flashcards.length === 0) return;

    editIndex = currentCard;

    questionInput.value = flashcards[currentCard].question;
    answerInput.value = flashcards[currentCard].answer;

    addBtn.style.display = "none";
    updateBtn.style.display = "inline-block";

});

// Update Card
updateBtn.addEventListener("click", () => {

    let q = questionInput.value.trim();
    let a = answerInput.value.trim();

    if (q === "" || a === "") {
        alert("Please fill all fields.");
        return;
    }

    flashcards[editIndex] = {
        question: q,
        answer: a
    };

    saveCards();

    displayCard();

    questionInput.value = "";
    answerInput.value = "";

    addBtn.style.display = "inline-block";
    updateBtn.style.display = "none";

});

// Initial Load
displayCard();