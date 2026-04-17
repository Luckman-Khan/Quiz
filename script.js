const quizData = {
    html: [
        {
            question: "Which HTML tag is used to create a hyperlink?",
            options: ["<link>", "<a>", "<href>", "<url>"],
            answer: "<a>"
        },
        {
            question: "What is the purpose of the alt attribute in an image tag?",
            options: ["To add image size", "To add alternate text", "To add a border", "To change image color"],
            answer: "To add alternate text"
        },
        {
            question: "Which tag is used for the largest heading in HTML?",
            options: ["<heading>", "<h6>", "<h1>", "<head>"],
            answer: "<h1>"
        },
        {
            question: "Identify the HTML element shown in the picture.",
            image: "images/anchorTag.png",
            options: ["Button", "Paragraph", "Anchor link", "Table"],
            answer: "Anchor link"
        },
        {
            question: "Which HTML tag is used to create an ordered list?",
            options: ["<ul>", "<ol>", "<li>", "<list>"],
            answer: "<ol>"
        },
        {
            question: "Which element contains the visible page content?",
            options: ["<head>", "<title>", "<body>", "<meta>"],
            answer: "<body>"
        },
        {
            question: "Which input type is used to select only one option from a group?",
            options: ["checkbox", "radio", "text", "button"],
            answer: "radio"
        }
    ],
    css: [
        {
            question: "Which CSS property is used to change text color?",
            options: ["font-color", "text-style", "color", "background-color"],
            answer: "color"
        },
        {
            question: "Which selector targets an element with id='main'?",
            options: [".main", "#main", "main", "*main"],
            answer: "#main"
        },
        {
            question: "Which CSS property controls the space inside an element border?",
            options: ["margin", "padding", "border-spacing", "gap"],
            answer: "padding"
        },
        {
            question: "Which part of the CSS box model is shown between content and border?",
            image: "images/padding.png",
            options: ["Margin", "Padding", "Outline", "Display"],
            answer: "Padding"
        },
        {
            question: "Which CSS value makes an element a flex container?",
            options: ["display: block", "position: flex", "display: flex", "float: flex"],
            answer: "display: flex"
        },
        {
            question: "Which property is used to make text bold?",
            options: ["font-weight", "text-bold", "font-style", "weight"],
            answer: "font-weight"
        },
        {
            question: "Which CSS unit is relative to the root element font size?",
            options: ["px", "rem", "vh", "%"],
            answer: "rem"
        }
    ],
    javascript: [
        {
            question: "Which keyword declares a variable that can be reassigned?",
            options: ["const", "let", "fixed", "static"],
            answer: "let"
        },
        {
            question: "What is the result of typeof [] in JavaScript?",
            options: ["array", "object", "list", "undefined"],
            answer: "object"
        },
        {
            question: "Which method is used to select an element by id?",
            options: ["document.query()", "document.getElementById()", "document.getByClass()", "document.findId()"],
            answer: "document.getElementById()"
        },
        {
            question: "Which browser object is shown in the picture?",
            image: "images/dom.png",
            options: ["DOM", "API", "JSON", "CSSOM"],
            answer: "DOM"
        },
        {
            question: "Which symbol is used for strict equality comparison?",
            options: ["=", "==", "===", "!="],
            answer: "==="
        },
        {
            question: "Which array method adds an item to the end of an array?",
            options: ["push()", "pop()", "shift()", "slice()"],
            answer: "push()"
        },
        {
            question: "Which event runs when a user clicks an element?",
            options: ["submit", "change", "click", "load"],
            answer: "click"
        }
    ]
};

const setupScreen = document.getElementById("setup-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const topicSelect = document.getElementById("topic");
const questionCountSelect = document.getElementById("question-count");
const timeLimitSelect = document.getElementById("time-limit");
const startBtn = document.getElementById("start-btn");
const quizInfo = document.getElementById("quiz-info");
const timer = document.getElementById("timer");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionImage = document.getElementById("question-image");
const optionsBox = document.getElementById("options");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const scoreText = document.getElementById("score");
const reviewBox = document.getElementById("review");
const restartBtn = document.getElementById("restart-btn");

let selectedQuestions = [];
let userAnswers = [];
let currentQuestion = 0;
let secondsLeft = 0;
let timerId = null;

startBtn.addEventListener("click", startQuiz);
prevBtn.addEventListener("click", showPreviousQuestion);
nextBtn.addEventListener("click", showNextQuestion);
submitBtn.addEventListener("click", submitQuiz);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {
    const topic = topicSelect.value;
    const count = Number(questionCountSelect.value);
    const minutes = Number(timeLimitSelect.value);

    selectedQuestions = quizData[topic].slice(0, count);
    userAnswers = new Array(selectedQuestions.length).fill(null);
    currentQuestion = 0;
    secondsLeft = minutes * 60;

    setupScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    quizInfo.textContent = `Topic: ${topicSelect.options[topicSelect.selectedIndex].text} | Questions: ${count}`;
    showQuestion();
    startTimer();
}

function startTimer() {
    clearInterval(timerId);
    updateTimerText();

    timerId = setInterval(() => {
        secondsLeft--;
        updateTimerText();

        if (secondsLeft <= 0) {
            submitQuiz();
        }
    }, 1000);
}

function updateTimerText() {
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;
    timer.textContent = `Time: ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function showQuestion() {
    const question = selectedQuestions[currentQuestion];

    questionNumber.textContent = `Question ${currentQuestion + 1} of ${selectedQuestions.length}`;
    questionText.textContent = question.question;
    optionsBox.innerHTML = "";

    if (question.image) {
        questionImage.src = question.image;
        questionImage.classList.remove("hidden");
    } else {
        questionImage.removeAttribute("src");
        questionImage.classList.add("hidden");
    }

    question.options.forEach((option) => {
        const label = document.createElement("label");
        label.className = "option";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "answer";
        input.value = option;
        input.checked = userAnswers[currentQuestion] === option;

        input.addEventListener("change", () => {
            userAnswers[currentQuestion] = option;
        });

        label.appendChild(input);
        label.append(option);
        optionsBox.appendChild(label);
    });

    prevBtn.disabled = currentQuestion === 0;
    nextBtn.disabled = currentQuestion === selectedQuestions.length - 1;
}

function showPreviousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}

function showNextQuestion() {
    if (currentQuestion < selectedQuestions.length - 1) {
        currentQuestion++;
        showQuestion();
    }
}

function submitQuiz() {
    clearInterval(timerId);

    const score = selectedQuestions.reduce((total, question, index) => {
        return userAnswers[index] === question.answer ? total + 1 : total;
    }, 0);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    scoreText.textContent = `You scored ${score} out of ${selectedQuestions.length}.`;
    reviewBox.innerHTML = "";

    selectedQuestions.forEach((question, index) => {
        const item = document.createElement("div");
        const isCorrect = userAnswers[index] === question.answer;

        item.className = "review-item";

        const questionLine = document.createElement("p");
        const questionLabel = document.createElement("strong");
        questionLabel.textContent = `Q${index + 1}. `;
        questionLine.appendChild(questionLabel);
        questionLine.append(question.question);

        const userAnswerLine = document.createElement("p");
        userAnswerLine.textContent = `Your answer: ${userAnswers[index] || "Not answered"}`;

        const correctAnswerLine = document.createElement("p");
        correctAnswerLine.textContent = `Correct answer: ${question.answer}`;

        const statusLine = document.createElement("p");
        statusLine.className = isCorrect ? "correct" : "wrong";
        statusLine.textContent = isCorrect ? "Correct" : "Wrong";

        item.appendChild(questionLine);
        item.appendChild(userAnswerLine);
        item.appendChild(correctAnswerLine);
        item.appendChild(statusLine);

        reviewBox.appendChild(item);
    });
}

function restartQuiz() {
    clearInterval(timerId);
    resultScreen.classList.add("hidden");
    setupScreen.classList.remove("hidden");
}
