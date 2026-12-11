alert("JavaScript is connected!");

// Correct answers
let answers = [
"hypertext transfer protocol",
"B", "C", "B", "False", "False",
"response", "DELETE,GET,POST", "B", "C"];

let correctAnswers = [
"Hypertext Transfer Protocol",
"Allow browsers and servers to communicate",
"Keyboard",
"Port 80",
"False",
"False - Hypertext Transfer Protocol Secure",
"Response",
"GET, POST, DELETE",
"Page not found",
"HTTPS"
];

let time = 600;
let finished = false;

// 10-minute timer
let timer = setInterval(function() {
if (finished) return;

time--;
let minutes = Math.floor(time / 60);
let seconds = time % 60;

document.getElementById("timer").textContent =
minutes + ":" + String(seconds).padStart(2, "0");

if (time <= 0) checkQuiz();}, 1000);

// Check answers when submitted
document.getElementById("quiz").onsubmit = function(event) {
event.preventDefault();
checkQuiz();};

// Grade the quiz
function checkQuiz() {
if (finished) return;
finished = true;
clearInterval(timer);

let form = document.getElementById("quiz");
let data = new FormData(form);
let score = 0;
let results = "<h2>Question Results</h2>";

for (let i = 1; i <= 10; i++) {let answer = "";

if (i === 8) {answer = data.getAll("q8").sort().join(",");} else {answer = (data.get("q" + i) || "").trim();}

if (i === 1 || i === 7) {
answer = answer.toLowerCase().replace(/\s+/g, " ");}

let correct = answer === answers[i - 1];
if (correct) score++;

let color = correct ? "green" : "red";
let status = correct ? "Correct" : "Incorrect";

results += "<p style='color:" + color + "'>" +
"Question " + i + ": " + status +
" (" + (correct ? 1 : 0) + "/1)<br>" +
"Answer: " + correctAnswers[i - 1] + "</p>";}

let passed = score >= 7;
let used = 600 - time;
let minutes = Math.floor(used / 60);
let seconds = used % 60;

document.getElementById("results").innerHTML =
"<h2 style='color:" + (passed ? "green" : "red") + "'>" +
(passed ? "PASS" : "FAIL") + "</h2>" +
"<h3>Score: " + score + "/10 (" + score * 10 + "%)</h3>" +
"<p>Time Spent: " + minutes + " min " + seconds + " sec</p>" +
results;

form.querySelectorAll("input").forEach(function(input) {
input.disabled = true;});

document.getElementById("results").scrollIntoView();}

// Reset the quiz and timer
function resetQuiz() {
location.reload();}
