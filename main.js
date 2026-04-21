const questions = [
	{
		question: "Какой язык работает в браузере?",
		answers: ["Java", "C", "Python", "JavaScript"],
		correct: 4,
	},
	{
		question: "Что означает CSS?",
		answers: [
			"Central Style Sheets",
			"Cascading Style Sheets",
			"Cascading Simple Sheets",
			"Cars SUVs Sailboats",
		],
		correct: 2,
	},
	{
		question: "Что означает HTML?",
		answers: [
			"Hypertext Markup Language",
			"Hypertext Markdown Language",
			"Hyperloop Machine Language",
			"Helicopters Terminals Motorboats Lamborginis",
		],
		correct: 1,
	},
	{
		question: "В каком году был создан JavaScript?",
		answers: ["1996", "1995", "1994", "все ответы неверные"],
		correct: 2,
	},
];


let score = 0;
let index = 0;


const header = document.querySelector('#header');
const answerList = document.querySelector('#list');
const button = document.querySelector('#submit');

resetThisShit();
showQuestion();
button.onclick = checkAnswer;


function resetThisShit() {
	header.innerHTML = '';
	answerList.innerHTML = '';
};

function showQuestion() {


	// questions
	const headerTemlpate = `<h2 class="title">%title%</h2>`
	const titleTemlpate = headerTemlpate.replace('%title%', questions[index]['question']);
	header.innerHTML = titleTemlpate;


	// answers
	let answerNumber = 1;
	for (item of questions[index]['answers']) {
		const questionTemplate = 
		`<li>
			<label>
				<input value=%number% type="radio" class="answer" name="answer" />
				<span>%answer%</span>
			</label>
		</li>`;

		let answer = questionTemplate
		.replace('%answer%', item)
		.replace('%number%', answerNumber);


		answerList.innerHTML += answer;	
		answerNumber++;
	}
};

// Проверка ответа
function checkAnswer() {
	const checkedRadio = answerList.querySelector('input[type="radio"]:checked');
	
	if (!checkedRadio) {
		button.blur();
		return;	
	}

	const userAnswer = parseInt(checkedRadio.value);

	if (userAnswer === questions[index]['correct']) {
		score++;
	}

	if (index !== questions.length - 1) {
		index++;
		resetThisShit();
		showQuestion(); 
	} else {
		resetThisShit();
		showResult();
		
	}

};

let title, message;

function showResult () {

	const resultTemplate = `
			<h2 class="title">%title%</h2>
			<h3 class="summary">%message%</h3>
			<p class="result">%result%</p>
	`;

	if (score === questions.length) {
		title = 'Поздравляем';
		message = 'Вы верно ответили на все вопросы!';
	} else if ((score * 100) / questions.length >= 50) {
		title = 'Хороший результат!';
		message = 'Вы ответили верно почти на все вопросы!';
	} else {
		title = 'Стоит постараться';
		message = 'Пока у вас меньше половины правельных ответов.';
	}

	let result = `${score} из ${questions.length}`;

	const finalMessage = resultTemplate.replace('%title%', title).replace('%message%', message).replace('%result%', result);
	header.innerHTML = finalMessage;

	button.innerText = 'Начать заново';
	button.onclick = () => { history.go() };
};

