//get references to to our HTML elements
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");
const questions = [
    {
        question: "What is the capital of France?",
        answers: [
            { text: "berlin", correct: false},
            { text: "madrid", correct: false},
            { text: "paris", correct: true},
            { text: "rome", correct: false},
        ]
    },

    {
        question: "what is the largest planet in our solar system?",
        answers:[
            { text: "earth", correct: false},
            { text: "jupiter", correct: true},
            { text: "mars", correct: false},
            { text: "saturn", correct: false},
        ]
    },

    {
        question: "What is the smallest country in the world?",
        answers: [
            { text: "Monaco", correct: false },
            { text: "Vatican City", correct: true },
            { text: "Maldives", correct: false },
            { text: "Nauru", correct: false },
        ]
    }
];
//game start
//game start
let currentQuestionIndex = 0;
let score = 0;
function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next"; //reset button
    nextButton.style.display = "none";
    showQuestion();
}
 

//show question
//show question
function showQuestion(){
    //first clear and reset state
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
    //get the current question and update text
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". "+ currentQuestion.question;
    // button for each answer

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);

        //attributes to store correct answer
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        //add an event listener to check the answerwhen clicked
        button.addEventListener("click", selectAnswer);
        
    });
}


function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    } else{
        selectedBtn.classList.add("incorrect");
    }
    //after answer is chosen, highlight the correct one
    Array.from(answerButtons.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    // show the next button
    nextButton.style.display = "block";
}
//function call
startQuiz();
// You'll need these two functions to handle the "Next" button click
function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else {
        showScore();
    }
}

function showScore(){
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

// Add an event listener to the next button
nextButton.addEventListener("click", () => {
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    } else {
        startQuiz();
    }
});

