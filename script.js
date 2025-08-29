const questions = [
    {
        question: "Which planet is known as the Red Planet?",
        options:   ["Saturn", "Venus", "Mars", "Jupiter"],
        answer: "Mars"
    },
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: "JavaScript"
      },
       {
        question: "What does CSS stand for?",
        options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Cars SUVs Sailboats"],
        answer: "Cascading Style Sheets"
      },
      {
        question: "What does HTML stand for?",
        options: ["Hyper Trainer Marking Language", "HyperText Markup Language", "HyperText Marketing Language", "HyperText Markup Leveler"],
        answer: "HyperText Markup Language"
      },
      {
        question: "Which year was JavaScript launched?",
        options: ["1996", "1995", "1994", "None of the above"],
        answer: "1995"
      },
      {
        question: "Inside which HTML element do we put the JavaScript?",
        options: ["<javascript>", "<js>", "<scripting>", "<script>"],
        answer: "<script>"
      },
      {
        question: "Which company developed JavaScript?",
        options: ["Netscape", "Google", "Microsoft", "Apple"],
        answer: "Netscape"
      },
      {
        question: "Which HTML attribute is used to define inline styles?",
        options: ["font", "styles", "style", "class"],
        answer: "style"
      },
      {
        question: "How do you write 'Hello World' in an alert box?",
        options: ["msg('Hello World')", "alert('Hello World')", "msgBox('Hello World')", "alertBox('Hello World')"],
        answer: "alert('Hello World')"
      },
      {
        question: "Which property is used to change background color in CSS?",
        options: ["color", "background-color", "bgColor", "background"],
        answer: "background-color"
      }  
]
    const questionElement = document.getElementById("question");
    const optionsElement = document.getElementById("options");
    const nextBtn = document.getElementById("next-btn");
    const resultBox = document.getElementById("result");
    const quizBox = document.getElementById("quiz-box");
    const scoreElement = document.getElementById("score");
 
    let currentQuestionIndex = 0;
    let score = 0;


    function showQuestion() {
      resetState();
      let currentQuestion = questions[currentQuestionIndex];
      questionElement.innerText = (currentQuestionIndex+1) + ". " + currentQuestion.question;

      currentQuestion.options.forEach(option => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option");
        button.addEventListener("click", () => selectAnswer(button, currentQuestion.answer));
        optionsElement.appendChild(button);
      });
    }

    function resetState() {
      nextBtn.style.display = "none";
      optionsElement.innerHTML = "";
    }

    function selectAnswer(selectedBtn, correctAnswer) {
      const allBtns = document.querySelectorAll(".option");
      allBtns.forEach(btn => {
        btn.disabled = true;
        if (btn.innerText === correctAnswer) {
          btn.classList.add("correct");
        }
      });

      if (selectedBtn.innerText === correctAnswer) {
        score++;
      } else {
        selectedBtn.classList.add("wrong");
      }
      nextBtn.style.display = "block";
    }

    function showResult() {
      quizBox.style.display = "none";
      resultBox.style.display = "block";
      scoreElement.innerText = `You scored ${score} out of ${questions.length}`;
    }

    nextBtn.addEventListener("click", () => {
      currentQuestionIndex++;
      if (currentQuestionIndex < questions.length) {
        showQuestion();
      } else {
        showResult();
      }
    });

    // Start quiz
    showQuestion();