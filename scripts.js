
// ===== Mobile nav toggle =====
const toggle = document.getElementById('menuToggle');
const links = document.getElementById('navLinks');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });
}

// ===== Iceberg tooltip logic (structure.html) =====
function setTip(text) {
  const tip = document.getElementById('tip');
  if (!tip) return;
  tip.style.display = 'block';
  tip.textContent = text;
}

// ===== Quiz logic (quiz.html) =====
function gradeQuiz() {
  const form = document.getElementById('quizForm');
  const results = document.getElementById('results');
  const explanations = document.getElementById('explanations');
  if (!form || !results) return;

  let score = 0;
  const answers = {
    q1: 'b', q2: 'c', q3: 'a', q4: 'c', q5: 'b',
    q6: 'd', q7: 'a', q8: 'c', q9: 'b', q10: 'd', q11: 'a', q12: 'c'
  };

  for (const [name, correct] of Object.entries(answers)) {
    const selected = form.querySelector(`input[name="${name}"]:checked`);
    if (selected && selected.value === correct) score++;
  }

  results.textContent = `You scored ${score} / ${Object.keys(answers).length}`;
  explanations.style.display = 'block';
  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

// Highlight current nav link based on path
(function() {
  const path = location.pathname.split('/').pop() || 'index.html';
  const all = document.querySelectorAll('.nav-links a');
  all.forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) {
      a.style.background = '#E3F2FD';
      a.style.borderColor = '#BBDEFB';
      a.style.fontWeight = '800';
    }
  });
})();
