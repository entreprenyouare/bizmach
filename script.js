// SWITCH PAGES
function openPage(pageId) {document.querySelectorAll(".page").forEach(function(section){section.classList.remove("active-page");});document.getElementById(pageId).classList.add("active-page");}
// START-UP SCENARIOS!
const scenarios = [{q: "If a baker wants a 25% profit margin and charges $5 per baked good, how much will a full stock of 100 baked goods cost to make?", choices: ["$25", "$375", "$500", "$125"], correctIndex: 1, hint: "Find 75% of $5, then multiply by 100!"}, {q: "You launch a lawn-care startup: a mower costs $200 upfront, and you earn $25 profit per lawn. How many lawns to break even?", choices: ["4 lawns", "25 lawns", "10 lawns", "8 lawns"], correctIndex: 3, hint: "Divide your $200 startup cost by $25 dollar profit per lawn!"}, {q: "If you start a paid website and plan to include ads for the free tier, what should be your main priority?",choices: ["finding companies to pay for ads on your site", "advertising like crazy for paid customers", "having a few people try the free version"], correctIndex: 2,hint: "You need satisfied customers on both sides to spread you business via word-of-mouth!"},{q: "You want to start a mobile car-detailing business with $150. Which startup expense should you buy FIRST?", choices: ["$5,000 billboard ad", "Soap, microfiber towels & buckets ($95)", "Custom gold business cards ($150)", "A second van"], correctIndex: 1, hint: "Always buy the essential tools needed to serve your very first customer!"}];
let currentIndex = 0;
let score = 0;
let alreadyAnswered = false;
// LOAD UP SCENARIO!!!
function loadScenario() {alreadyAnswered = false; const item = scenarios[currentIndex]; document.getElementById("question").innerText = item.q; document.getElementById("result").innerText = "Pick an answer above!";
const buttonBox = document.getElementById("answer-buttons"); buttonBox.innerHTML = "";
item.choices.forEach(function(choiceText, index) {const btn = document.createElement("button"); btn.innerText = choiceText; btn.onclick = function() {if (alreadyAnswered) return; if (index === item.correctIndex) {alreadyAnswered = true; score = score + 1; document.getElementById("score").innerText = score; document.getElementById("result").innerText = "Correct! " + item.hint;} else {score = score - 1; document.getElementById("score").innerText = score; document.getElementById("result").innerText = "Not quite! Hint: " + item.hint;}};buttonBox.appendChild(btn);});}
// INFINITE LOOP!!!!
function nextScenario() {currentIndex = (currentIndex + 1) % scenarios.length; loadScenario();}
//Load Scenario1 Right Away
loadScenario();
