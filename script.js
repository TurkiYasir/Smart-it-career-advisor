let currentQ = 0;
let score = [0, 0, 0, 0];

const fields = [
  "IT Support",
  "Networking",
  "Programming",
  "Cybersecurity"
];

const quiz = [
{
q:"Which IT field interests you most?",
a:["IT Support","Networking","Programming","Cybersecurity"]
},
{
q:"What do you prefer doing?",
a:["Helping users","Managing networks","Writing code","Analyzing security"]
},
{
q:"What task suits you best?",
a:["Fixing issues","Configuring systems","Building apps","Detecting threats"]
},
{
q:"What sounds easier?",
a:["Troubleshooting","Network setup","Coding","Security analysis"]
},
{
q:"Preferred career?",
a:["IT Support","Networking","Programming","Cybersecurity"]
}
];

// =====================
// Start Quiz
// =====================
function startQuiz() {
currentQ = 0;
score = [0, 0, 0, 0];
showQuestion();
}

// =====================
// Progress Bar
// =====================
function updateProgress() {

let percent = Math.round(
(currentQ / quiz.length) * 100
);

document.getElementById("progress-container").innerHTML = `
<div class="progress-wrapper">

<div class="progress-text">
Question ${currentQ + 1} of ${quiz.length}
</div>

<div class="progress-bar-bg">
<div
class="progress-bar-fill"
style="width:${percent}%">
</div>
</div>

</div>
`;
}

// =====================
// Show Question
// =====================
function showQuestion() {

updateProgress();

let q = quiz[currentQ];
let box = document.getElementById("quiz");

box.innerHTML = `
<div class="card">

<h3>
Question ${currentQ + 1}
</h3>

<h2 style="margin-top:15px;">
${q.q}
</h2>

${q.a.map((ans, i) => `
<button onclick="answer(${i})">
${ans}
</button>
`).join("")}

</div>
`;
}

// =====================
// Answer
// =====================
function answer(index) {

score[index]++;

currentQ++;

if (currentQ < quiz.length) {
showQuestion();
}
else {
showResult();
}

}

// =====================
// Result
// =====================
function showResult() {

document.getElementById(
"progress-container"
).innerHTML = "";

let total =
score.reduce((a, b) => a + b, 0);

let percentages =
score.map(s =>
Math.round((s / total) * 100)
);

let maxIndex =
score.indexOf(Math.max(...score));

let html = `
<h2>🏆 Career Analysis Result</h2>
`;

for (let i = 0; i < fields.length; i++) {

let filled =
Math.round(percentages[i] / 10);

let bar =
"█".repeat(filled) +
"░".repeat(10 - filled);

html += `
<p style="margin-top:15px;">
<b>${fields[i]}</b>
: ${percentages[i]}%
<br>
${bar}
</p>
`;
}

html += `
<hr style="margin:20px 0;">

<h3>
Recommended Path:
${fields[maxIndex]}
</h3>
`;

document.getElementById("quiz").innerHTML = `
<div class="card">
${html}
</div>
`;

document.getElementById("field").value =
fields[maxIndex];

generateRoadmap();
}

// =====================
// Select Field
// =====================
function selectField(field) {

document.getElementById("field").value =
field;

generateRoadmap();

}

// =====================
// Roadmaps
// =====================
function generateRoadmap() {

let field =
document.getElementById("field").value;

let result =
document.getElementById("result");

if(field === "Cybersecurity"){

result.innerHTML = `
<div class="card">

<h2>🔐 Cybersecurity</h2>

<h3>Skills</h3>
<ul>
<li>Networking Fundamentals</li>
<li>Linux Basics</li>
<li>Python Basics</li>
<li>Web Security</li>
</ul>

<h3>Certifications</h3>
<ul>
<li>Security+</li>
<li>eJPT</li>
</ul>

<h3>Projects</h3>
<ul>
<li>Password Checker</li>
<li>Port Scanner</li>
<li>Log Analyzer</li>
</ul>

</div>
`;
}

else if(field === "Networking"){

result.innerHTML = `
<div class="card">

<h2>🌐 Networking</h2>

<h3>Skills</h3>
<ul>
<li>Network Fundamentals</li>
<li>Subnetting</li>
<li>Routing & Switching</li>
<li>Troubleshooting</li>
</ul>

<h3>Certifications</h3>
<ul>
<li>CCNA</li>
<li>Network+</li>
</ul>

<h3>Projects</h3>
<ul>
<li>Packet Tracer Labs</li>
<li>Network Design</li>
<li>Monitoring Tool</li>
</ul>

</div>
`;
}

else if(field === "Programming"){

result.innerHTML = `
<div class="card">

<h2>💻 Programming</h2>

<h3>Skills</h3>
<ul>
<li>HTML</li>
<li>CSS</li>
<li>JavaScript</li>
<li>Python</li>
</ul>

<h3>Projects</h3>
<ul>
<li>Portfolio Website</li>
<li>Calculator</li>
<li>Task Manager</li>
</ul>

</div>
`;
}

else {

result.innerHTML = `
<div class="card">

<h2>🖥️ IT Support</h2>

<h3>Skills</h3>
<ul>
<li>Hardware</li>
<li>Windows</li>
<li>Active Directory</li>
<li>Troubleshooting</li>
</ul>

<h3>Certifications</h3>
<ul>
<li>ITIL</li>
<li>CompTIA A+</li>
</ul>

<h3>Projects</h3>
<ul>
<li>Help Desk System</li>
<li>Inventory Management</li>
</ul>

</div>
`;
}

}