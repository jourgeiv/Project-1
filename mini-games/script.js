
const questions = [
    {
        questions: "What is the highest law of a country?",
        choices: ["Constitution", "Executive Order", "Local Ordinance"],
        answer: 0
    },
    {
        questions: "Which branch of government makes laws?",
        choices: ["Executive", "Legislative", "Judicial"],
        answer: 1
    },
    {
        questions: "Which branch of government interprets laws?",
        choices: ["Legislative", "Executive", "Judicial"],
        answer: 2
    },
    {
        questions: "Which branch of government enforces laws?",
        choices: ["Executive", "Legislative", "Judicial"],
        answer: 0
    },
    {
        questions: "What is the primary function of the police?",
        choices: ["Create laws", "Interpret laws", "Maintain peace and enforce laws"],
        answer: 2
    },
    {
        questions: "Who signs a bill into law in a presidential system?",
        choices: ["Chief Justice", "President", "Governor"],
        answer: 1
    },
    {
        questions: "What document guarantees the rights of citizens?",
        choices: ["Constitution", "Birth Certificate", "Passport"],
        answer: 0
    },
    {
        questions: "What is the purpose of a court?",
        choices: ["Make laws", "Resolve disputes and apply laws", "Collect taxes"],
        answer: 1
    },
    {
        questions: "What is a law passed by a local government called?",
        choices: ["Treaty", "Ordinance", "Decree"],
        answer: 1
    },
    {
        questions: "What is the main purpose of taxation?",
        choices: ["Punish citizens", "Fund government services", "Increase population"],
        answer: 1
    },
    {
        questions: "Which government agency is responsible for national defense?",
        choices: ["Department of Education", "Department of Defense", "Department of Tourism"],
        answer: 1
    },
    {
        questions: "What principle divides government power among branches?",
        choices: ["Federalism", "Separation of Powers", "Monarchy"],
        answer: 1
    },
    {
        questions: "What is the right to vote called?",
        choices: ["Citizenship", "Suffrage", "Legislation"],
        answer: 1
    },
    {
        questions: "Which government function protects citizens from crime?",
        choices: ["Public Safety", "Foreign Affairs", "Trade Regulation"],
        answer: 0
    },
    {
        questions: "What is the purpose of checks and balances?",
        choices: ["Increase taxes", "Prevent abuse of power", "Create more laws"],
        answer: 1
    },
    {
        questions: "Who serves as the head of state in a republic?",
        choices: ["King", "President", "Prime Minister"],
        answer: 1
    },
    {
        questions: "What is a citizen's legal duty to follow laws called?",
        choices: ["Compliance", "Freedom", "Representation"],
        answer: 0
    },
    {
        questions: "Which government function manages relationships with other countries?",
        choices: ["Foreign Affairs", "Education", "Transportation"],
        answer: 0
    },
    {
        questions: "What is the purpose of public education provided by the government?",
        choices: ["Increase exports", "Provide learning opportunities", "Control businesses"],
        answer: 1
    },
    {
        questions: "What is the role of lawmakers in government?",
        choices: ["Interpret laws", "Create and amend laws", "Enforce laws"],
        answer: 1
    }
];

// STUDENT INFORMATION

let studentName = sessionStorage.getItem("studentName");
let studentSection = sessionStorage.getItem("studentSection");
let gradeLevel = sessionStorage.getItem("gradeLevel");

const loginContainer = document.getElementById("login-container");
const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(loginForm);
        studentName = String(formData.get("studentName") || "").trim();
        studentSection = String(formData.get("studentSection") || "").trim();
        gradeLevel = String(formData.get("gradeLevel") || "").trim();

        if (!studentName || !studentSection || !gradeLevel) return;

        sessionStorage.setItem("studentName", studentName);
        sessionStorage.setItem("studentSection", studentSection);
        sessionStorage.setItem("gradeLevel", gradeLevel);

        loginContainer.style.display = "none";
        updateStudentInfo();
    });
}

if (!studentName || !studentSection || !gradeLevel) {
    loginContainer.style.display = "flex";
}
else {
    loginContainer.style.display = "none";
}

// DISPLAY STUDENT INFORMATION

const studentInfo = document.getElementById("student-info");

function updateStudentInfo() {
    if (!studentInfo) return;

    if (studentName && studentSection && gradeLevel) {
        studentInfo.textContent =
            `Student: ${studentName} | Section: ${studentSection} | ${gradeLevel}`;
    }
}

updateStudentInfo();

// HTML ELEMENTS

const questionText = document.getElementById("questions");
const answerOptions = Array.from(document.querySelectorAll(".box1"));

const nextButton = document.getElementById("nxt");
const tryAgainButton = document.getElementById("try-again");

const quizBox = document.querySelector(".box");
const quizHeading = document.querySelector(".hiding");
const resultPanel = document.querySelector(".win");

const progress = document.getElementById("progress");
const scoreDisplay = document.getElementById("score");

const scoreboard = document.getElementById("scoreboard");
const resultTitle = document.getElementById("result-title");

let currentQuestion = 0;
let score = 0;
let answered = false;

// DISPLAY QUESTION

function renderQuestion() {

    const item = questions[currentQuestion];

    questionText.textContent = item.questions;

    progress.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    nextButton.style.display = "none";

    answered = false;

    answerOptions.forEach((option, index) => {

        option.classList.remove("correct", "wrong");

        option.setAttribute("aria-pressed", "false");

        option.style.display =
            index < item.choices.length ? "flex" : "none";

        if (index < item.choices.length) {
            option.querySelector(".box2").textContent =
                item.choices[index];
        }
    });
}

// SELECT ANSWER

function selectAnswer(selectedIndex) {

    if (answered) return;

    answered = true;

    const correctIndex = questions[currentQuestion].answer;

    answerOptions.forEach((option, index) => {

        option.setAttribute(
            "aria-pressed",
            String(index === selectedIndex)
        );

        if (index === correctIndex) {
            option.classList.add("correct");
        }
        else if (index === selectedIndex) {
            option.classList.add("wrong");
        }
    });

    if (selectedIndex === correctIndex) {
        score++;
    }

    scoreDisplay.textContent = `Score: ${score}`;

    nextButton.style.display = "flex";

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "See Results"
            : "Next Question";
}

// SHOW RESULTS

function showResults() {

    const incorrect = questions.length - score;

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    resultTitle.textContent =
        `${studentName}, Quiz Complete!`;

    document.getElementById("correct-total").textContent = score;

    document.getElementById("incorrect-total").textContent = incorrect;

    document.getElementById("final-score").textContent =
        `${score} / ${questions.length}`;

    document.getElementById("score-percentage").textContent =
        `${percentage}%`;

    quizBox.style.display = "none";

    quizHeading.style.display = "none";

    nextButton.style.display = "none";

    resultPanel.style.display = "block";

    scoreboard.hidden = false;

    tryAgainButton.style.display = "flex";
}

// ANSWER EVENTS

answerOptions.forEach((option, index) => {

    option.addEventListener("click", () => {
        selectAnswer(index);
    });

    option.addEventListener("keydown", (event) => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            selectAnswer(index);
        }
    });
});

// NEXT QUESTION

nextButton.addEventListener("click", () => {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion >= questions.length) {
        showResults();
    }
    else {
        renderQuestion();
    }
});

// TRY AGAIN

tryAgainButton.addEventListener("click", () => {

    currentQuestion = 0;
    score = 0;
    answered = false;

    resultPanel.style.display = "none";

    scoreboard.hidden = true;

    quizBox.style.display = "";

    quizHeading.style.display = "";

    renderQuestion();

});

// START QUIZ

renderQuestion();
