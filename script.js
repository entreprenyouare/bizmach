<link rel="stylesheet" href="style.css">
<nav class="navbar">
  <div class="brand">EntreprenYouAre!</div>
  <div class="nav-links">
    <button onclick="openPage('home')">HOME</button>
    <button onclick="openPage('workspace')">WORKSPACE</button>
    <button onclick="openPage('games')">GAMES</button>
  </div>
</nav>
<header class="hero">
  <h1><span class="emerald">Entrepren</span>YouAre!</h1>
  <p class="marker-text">Make business EntreprenYours.</p>
</header>
<!--HOME PAGE-->
<section id="home" class="page active-page home-mint">
  <h2 style= "text-align:center;">Welcome to EntreprenYouAre!</h2>
  <p style= "text-algin:center;">Click <strong>GAMES</strong> in the top bar to play Start-Up Scenarios, Price It Right, or Highs and Lows; or <strong>WORKSPACE</strong> to build!</p>
</section>
<!--GAMES (HIDDEN UNTIL CLICKED ON NAV BAR-->
<section id="games" class="page">
  <div class="game-box">
  <h2>START-UP SCENARIOS - Score: <span id="score">0</span></h2>
  <p id="question"></p>
    <div id="answer-buttons"></div>
  <p id="result">Pick an answer above!</p>
    <button id="next-btn" onclick="nextScenario()">Next Scenario &rarr;</button>
  </div>
</section>
<section id="workspace" class="page">
</section>
<script src="script.js"></script>
