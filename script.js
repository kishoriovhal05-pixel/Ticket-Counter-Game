
// ==================================
// TICKET COUNTER GAME
// DSA: QUEUE + ARRAY
// ==================================

// 1. QUEUE DATA STRUCTURE

class Queue {
    constructor() {
        this.items = [];
    }

    enqueue(customer) {
        this.items.push(customer);
    }

    dequeue() {
        return this.items.shift();
    }

    peek() {
        return this.items[0];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    size() {
        return this.items.length;
    }
}


// 2. QUESTION BANK USING ARRAY

const questions = [
    {
        question: "Which data structure follows FIFO?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        answer: "Queue"
    },
    {
        question: "Which data structure follows LIFO?",
        options: ["Queue", "Array", "Stack", "Graph"],
        answer: "Stack"
    },
    {
        question: "What is the full form of FIFO?",
        options: [
            "First In First Out",
            "First Input First Output",
            "Fast In Fast Out",
            "None"
        ],
        answer: "First In First Out"
    },
    {
        question: "Which operation adds an element to Queue?",
        options: ["Pop", "Push", "Enqueue", "Delete"],
        answer: "Enqueue"
    },
    {
        question: "Which operation removes an element from Stack?",
        options: ["Enqueue", "Dequeue", "Push", "Pop"],
        answer: "Pop"
    },
    {
        question: "Which data structure uses an index?",
        options: ["Array", "Stack", "Queue", "Tree"],
        answer: "Array"
    },
    {
        question: "Which operation removes an element from Queue?",
        options: ["Push", "Pop", "Dequeue", "Insert"],
        answer: "Dequeue"
    },
    {
        question: "What is the top element of Stack?",
        options: ["First element", "Last inserted element", "Middle element", "None"],
        answer: "Last inserted element"
    },
    {
        question: "Which data structure is used in BFS?",
        options: ["Stack", "Queue", "Array", "Tree"],
        answer: "Queue"
    },
    {
        question: "Which data structure is used in DFS?",
        options: ["Queue", "Stack", "Heap", "Array"],
        answer: "Stack"
    }
];


// 3. GAME VARIABLES

let customerQueue;
let score = 0;
let ticketsSold = 0;
let lives = 3;
let time = 0;
let anger = 0;
let timerInterval;
let gameActive = false;
let answerLocked = false;

const totalCustomers = 5;


// 4. START GAME

function startGame() {

    clearInterval(timerInterval);

    customerQueue = new Queue();

    score = 0;
    ticketsSold = 0;
    lives = 3;
    time = 0;
    anger = 0;
    gameActive = true;
    answerLocked = false;

    // Add customers to Queue
    for (let i = 1; i <= totalCustomers; i++) {
        customerQueue.enqueue({
            name: "Customer " + i
        });
    }

    document.getElementById("home-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("hidden");

    updateStats();
    showCustomer();

    // Timer and Anger Meter
    timerInterval = setInterval(function () {

        if (!gameActive) return;

        time++;
        anger += 10;

        updateStats();
        updateAnger();

        if (anger >= 100) {
            customerLeaves();
        }

    }, 1000);
}


// 5. DISPLAY CUSTOMER

function showCustomer() {

    if (!gameActive) return;

    if (customerQueue.isEmpty()) {
        endGame();
        return;
    }

    answerLocked = false;
    anger = 0;

    const customer = customerQueue.peek();

    document.getElementById("customer-name").innerText =
        customer.name;

    document.getElementById("message").innerText =
        "Answer correctly to sell a ticket!";

    displayQueue();
    updateAnger();

    // Select a random question
    const randomIndex = Math.floor(Math.random() * questions.length);

    const selectedQuestion = questions[randomIndex];

    document.getElementById("question").innerText =
        selectedQuestion.question;

    const optionsDiv = document.getElementById("options");

    optionsDiv.innerHTML = "";

    selectedQuestion.options.forEach(function (option) {

        const button = document.createElement("button");

        button.innerText = option;

        button.onclick = function () {
            checkAnswer(option, selectedQuestion.answer);
        };

        optionsDiv.appendChild(button);

    });
}


// 6. CHECK ANSWER

function checkAnswer(selected, correct) {

    if (!gameActive || answerLocked) return;

    if (selected === correct) {

        answerLocked = true;

        score += 10;
        ticketsSold++;

        customerQueue.dequeue();

        document.getElementById("message").innerText =
            "✅ Correct Answer! Ticket Sold!";

        document.getElementById("message").style.color =
            "#4ade80";

        updateStats();
        displayQueue();

        if (customerQueue.isEmpty()) {
            endGame();
        } else {
            setTimeout(showCustomer, 700);
        }

    } else {

        anger += 20;

        document.getElementById("message").innerText =
            "❌ Wrong Answer! Customer is Angry!";

        document.getElementById("message").style.color =
            "#ff5555";

        updateAnger();

        if (anger >= 100) {
            customerLeaves();
        }
    }
}


// 7. CUSTOMER LEAVES

function customerLeaves() {

    if (!gameActive || customerQueue.isEmpty()) return;

    answerLocked = true;

    const customer = customerQueue.dequeue();

    lives--;

    document.getElementById("message").innerText =
        "😡 " + customer.name + " left angrily!";

    document.getElementById("message").style.color =
        "#ff5555";

    updateStats();
    displayQueue();

    if (lives <= 0) {
        endGame();
    } else if (customerQueue.isEmpty()) {
        endGame();
    } else {
        setTimeout(showCustomer, 700);
    }
}


// 8. DISPLAY QUEUE

function displayQueue() {

    const list = document.getElementById("customer-list");

    list.innerHTML = "";

    customerQueue.items.forEach(function (customer, index) {

        const div = document.createElement("div");

        div.className = "customer";

        if (index === 0) {
            div.classList.add("front");
        }

        div.innerText =
            "👤 " + customer.name;

        list.appendChild(div);

    });

    document.getElementById("queue-info").innerText =
        "Waiting Customers: " + customerQueue.size();
}


// 9. UPDATE SCORE, LIVES AND TIMER

function updateStats() {

    document.getElementById("score").innerText = score;

    document.getElementById("sold").innerText = ticketsSold;

    document.getElementById("lives").innerText =
        "❤️ ".repeat(lives) + "🖤 ".repeat(3 - lives);

    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    document.getElementById("timer").innerText =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}


// 10. UPDATE ANGER METER

function updateAnger() {

    const bar = document.getElementById("anger-bar");

    bar.style.width = Math.min(anger, 100) + "%";

}


// 11. GAME OVER AND WIN

function endGame() {

    if (!gameActive) return;

    gameActive = false;

    clearInterval(timerInterval);

    document.getElementById("game-screen").classList.add("hidden");

    document.getElementById("result-screen").classList.remove("hidden");

    const won = ticketsSold === totalCustomers;

    document.getElementById("result-title").innerText =
        won ? "🎉 YOU WIN!" : "😢 GAME OVER!";

    document.getElementById("final-score").innerText =
        "⭐ Final Score: " + score;

    document.getElementById("final-sold").innerText =
        "🎫 Tickets Sold: " + ticketsSold +
        " / " + totalCustomers;
}
