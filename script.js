const questions = [
    {
        question: "When is Christmas celebrated?",
        options: ["December 24", "December 25", "December 26", "January 1"],
        answer: 1
    },
    {
        question: "Where was Jesus born?",
        options: ["Jerusalem", "Nazareth", "Bethlehem", "Rome"],
        answer: 2
    },
    {
        question: "What colour is Santa's traditional suit?",
        options: ["Blue", "Green", "Red", "Yellow"],
        answer: 2
    },
    {
        question: "What animals pull Santa's sleigh?",
        options: ["Horses", "Reindeer", "Camels", "Dogs"],
        answer: 1
    },
    {
        question: "What do people traditionally put on top of a Christmas tree?",
        options: ["A star", "A bell", "A candle", "A hat"],
        answer: 0
    },
    {
        question: "Which country is often credited with starting the Christmas tree tradition?",
        options: ["France", "Germany", "Italy", "Spain"],
        answer: 1
    },
    {
        question: "What is Santa Claus also known as?",
        options: ["St. Nicholas", "St. Peter", "St. Paul", "St. John"],
        answer: 0
    },
    {
        question: "What is traditionally left out for Santa?",
        options: ["Tea and bread", "Milk and cookies", "Juice and cake", "Coffee and biscuits"],
        answer: 1
    },
    {
        question: "How many reindeer are in the famous team including Rudolph?",
        options: ["Seven", "Eight", "Nine", "Ten"],
        answer: 2
    },
    {
        question: "Which plant is traditionally associated with Christmas kissing?",
        options: ["Rose", "Mistletoe", "Tulip", "Sunflower"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let userAnswers = new Array(questions.length).fill(null);

function loadQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("question-number").textContent =
    "Question " + (currentQuestion + 1) + " of " + questions.length;

document.getElementById("score").textContent =
    "Score: " + score;

    document.getElementById("question").textContent = q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.className = "option";

        if (userAnswers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        button.onclick = () => selectAnswer(index);

        optionsDiv.appendChild(button);
    });

    document.getElementById("prev-btn").disabled =
        currentQuestion === 0;

    document.getElementById("next-btn").textContent =
        currentQuestion === questions.length - 1 ? "Finish" : "Next";
}

function selectAnswer(index) {
    userAnswers[currentQuestion] = index;

    score = userAnswers.reduce((total, answer, i) => {
        return total + (answer === questions[i].answer ? 1 : 0);
    }, 0);

    loadQuestion();
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function nextQuestion() {
    if (userAnswers[currentQuestion] === null) {
        alert("Please select an answer first!");
        return;
    }

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").style.display = "block";

    document.getElementById("final-score").textContent =
        score + " / " + questions.length;

    document.getElementById("message").textContent =
        score >= 8 ? "Excellent! Christmas expert! 🎅" :
        score >= 5 ? "Good job! Keep learning! 🎄" :
        "Nice try! Play again! 🎁";
}


function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswers.fill(null);

    document.getElementById("quiz").style.display = "block";
    document.getElementById("result").style.display = "none";

    loadQuestion();
}

loadQuestion();