const questions = [
  {
    title: "Avengers",
    prompt: "Which Avenger decided the best way to save the world was to build himself a flying metal suit?",
    answers: ["Tony Stark", "Clint Barton", "Steve Rogers", "Bruce Banner"],
    correct: 0,
    note: "Tony Stark: genius, billionaire, and apparently allergic to a quiet life."
  },
  {
    title: "Avengers",
    prompt: "Thor's hammer is called what? (No, “the heavy one” doesn't count.)",
    answers: ["Stormbreaker", "Mjolnir", "Gungnir", "The Thunder Stick"],
    correct: 1,
    note: "Mjolnir! You may now apply for honorary Asgardian status."
  },
  {
    title: "Twilight",
    prompt: "Bella moves to Forks. What does Forks offer in abundance, besides brooding vampires?",
    answers: ["Sunshine", "Rain", "Desert sand", "Volcanoes"],
    correct: 1,
    note: "Rain, rain, and a suspiciously sparkly forecast."
  },
  {
    title: "Twilight",
    prompt: "Edward's big secret is that he's a…",
    answers: ["Werewolf", "Vampire", "Wizard", "Very pale accountant"],
    correct: 1,
    note: "A vampire. Though the accountant theory does explain the dramatic stare."
  },
  {
    title: "The Remarried Empress",
    prompt: "When Sovieshu asks Navier for a divorce, what does our queen ask for?",
    answers: ["A pony", "A remarriage with Heinrey", "A week off", "His streaming password"],
    correct: 1,
    note: "A remarriage with Heinrey. Navier does not do messy exits."
  },
  {
    title: "The Remarried Empress",
    prompt: "Which title does Navier hold before the palace drama begins?",
    answers: ["Empress", "Royal pastry chef", "Chief dragon tamer", "Queen of the forest"],
    correct: 0,
    note: "Empress Navier: composed, clever, and several steps ahead of the group chat."
  },
  {
    title: "Love in Disguise",
    prompt: "In Love in Disguise, what does pop star Du Minghan do to get close to the music student he likes?",
    answers: ["Disguises himself and enrolls at her school", "Pretends to be a music teacher", "Starts a rival band", "Sends a very formal email"],
    correct: 0,
    note: "A whole disguise for a crush. Subtlety has left the building."
  },
  {
    title: "Love in Disguise",
    prompt: "Before going undercover at the music school, Du Minghan is already famous as a…",
    answers: ["Pop star", "Detective", "Chef", "Royal bodyguard"],
    correct: 0,
    note: "A pop star undercover at a music school — subtle, Minghan."
  },
  {
    title: "Hidden Love",
    prompt: "Sang Zhi has a long-running crush on her brother's friend. His name is…",
    answers: ["Duan Jiaxu", "Sang Yan", "Jiang Ming", "The delivery driver"],
    correct: 0,
    note: "Duan Jiaxu. Sang Yan would like to file a sibling complaint."
  },
  {
    title: "Hidden Love",
    prompt: "Which sibling is Sang Zhi forever trying to keep out of her business?",
    answers: ["Sang Yan", "Duan Jiaxu", "Her future self", "The school principal"],
    correct: 0,
    note: "Sang Yan, the professional older-brother menace."
  },
  {
    title: "Falling Into Your Smile",
    prompt: "Tong Yao makes a name for herself in which very chill, low-pressure field?",
    answers: ["Competitive esports", "Competitive flower arranging", "Competitive tea tasting", "Competitive pigeon racing"],
    correct: 0,
    note: "Competitive esports. Nothing says relaxation like a championship match."
  },
  {
    title: "Falling Into Your Smile",
    prompt: "Which team does Tong Yao join?",
    answers: ["ZGDX", "The Avengers", "Forks High", "Team Extremely Normal People"],
    correct: 0,
    note: "ZGDX! We knew all that gaming knowledge would come in handy."
  },
  {
    title: "Vincenzo",
    prompt: "Vincenzo Cassano returns to Korea after building his life in which country?",
    answers: ["Italy", "Japan", "Thailand", "France"],
    correct: 0,
    note: "Italy — bringing impeccable suits and absolutely no chill."
  },
  {
    title: "Vincenzo — special present",
    prompt: "Final boss question: what was Vincenzo's official role in the Italian mafia?",
    answers: ["Consigliere", "Undercover detective", "Head chef", "Accountant with a side hustle"],
    correct: 0,
    note: "Consigliere! Your highly suspicious present has officially been earned."
  },
  {
    title: "Duang With You",
    prompt: "Duang has a crush and a plan. The plan is mostly…",
    answers: ["Finding increasingly creative ways to get noticed", "Pretending he has never seen his crush", "Moving to the moon", "Starting a detective agency"],
    correct: 0,
    note: "Persistence: romantic, chaotic, and occasionally in need of a supportive friend."
  },
  {
    title: "Duang With You",
    prompt: "When Duang tries to act cool around his crush, what usually wins?",
    answers: ["His feelings", "A chess tournament", "A sudden career in opera", "Complete silence forever"],
    correct: 0,
    note: "The feelings, obviously. Coolness never stood a chance."
  },
  {
    title: "Me and Thee",
    prompt: "Which two tiny words make up this title, and sound like an invitation to get emotionally invested?",
    answers: ["Me and Thee", "You and Them", "He and Maybe", "Us and Snacks"],
    correct: 0,
    note: "Me and Thee. A title that arrives already holding hands."
  },
  {
    title: "Me and Thee",
    prompt: "In a romance called Me and Thee, how many people should you expect to get feelings?",
    answers: ["At least two", "Exactly zero", "A whole football team", "One very confused goldfish"],
    correct: 0,
    note: "At least two — and the audience, if we're being honest."
  },
  {
    title: "KinnPorsche",
    prompt: "What job brings Porsche into Kinn's dangerous orbit?",
    answers: ["Bodyguard", "Pastry chef", "Wedding planner", "Professional karaoke judge"],
    correct: 0,
    note: "Bodyguard. At least the job description did not promise a peaceful workplace."
  },
  {
    title: "KinnPorsche",
    prompt: "Kinn belongs to which kind of family business?",
    answers: ["A powerful mafia family", "A very competitive bakery", "A flower shop", "A family of professional librarians"],
    correct: 0,
    note: "A mafia family. The team-building exercises must be intense."
  },
  {
    title: "2gether",
    prompt: "Why does Tine ask Sarawat to pretend to be his boyfriend?",
    answers: ["To discourage a persistent admirer", "To get a discount on noodles", "To win a dance contest", "To borrow his umbrella"],
    correct: 0,
    note: "To discourage Green. The fake-dating plan has never once caused feelings, right?"
  },
  {
    title: "2gether",
    prompt: "Which duo is at the heart of 2gether?",
    answers: ["Tine and Sarawat", "Kinn and Porsche", "Alex and Henry", "Sang Zhi and Jiaxu"],
    correct: 0,
    note: "Tine and Sarawat — together, as the title very helpfully hints."
  },
  {
    title: "Red, White & Royal Blue",
    prompt: "Which British prince becomes Alex's unexpected rival-turned-romance?",
    answers: ["Prince Henry", "Prince William", "Prince Edward", "Prince Arthur"],
    correct: 0,
    note: "Prince Henry. The international incident was basically a meet-cute in formalwear."
  },
  {
    title: "Red, White & Royal Blue",
    prompt: "Alex and Henry begin their story as…",
    answers: ["Rivals who can't stand each other", "Best friends since kindergarten", "Two rival bakers", "Pen pals who only discuss taxes"],
    correct: 0,
    note: "Rivals! Nothing says romance like a carefully staged cake incident."
  },
  {
    title: "Forever You",
    prompt: "In a drama called Forever You, what is the most dangerous thing to say after one meaningful glance?",
    answers: ["“I'm not getting attached.”", "“Let's order dessert.”", "“I like this song.”", "“We should take a nap.”"],
    correct: 0,
    note: "“I'm not getting attached” — the official opening line of getting attached."
  },
  {
    title: "Forever You",
    prompt: "A Forever You confession is most likely to arrive after how much pretending not to care?",
    answers: ["Several episodes", "One polite wave", "A full calendar year", "A signed permission slip"],
    correct: 0,
    note: "Several episodes. These people deserve medals for dramatic timing."
  },
  {
    title: "Solo Leveling",
    prompt: "At the start, Sung Jinwoo is famously known as the world's…",
    answers: ["Weakest hunter", "Most powerful chef", "Fastest librarian", "Most glamorous vampire"],
    correct: 0,
    note: "The weakest hunter — which makes his glow-up extremely satisfying."
  },
  {
    title: "Solo Leveling",
    prompt: "What does Jinwoo get that lets him grow stronger by completing quests?",
    answers: ["A mysterious System", "A gym membership", "A talking parrot", "A very encouraging planner"],
    correct: 0,
    note: "The System. Finally, a to-do list that actually rewards you with superpowers."
  },
  {
    title: "The Beginning After the End",
    prompt: "King Grey is reborn in a magical world as…",
    answers: ["Arthur Leywin", "Sung Jinwoo", "Prince Henry", "Tony Stark"],
    correct: 0,
    note: "Arthur Leywin — new world, new name, same main-character energy."
  },
  {
    title: "The Beginning After the End",
    prompt: "Arthur's new life gives him a fresh start in a world full of…",
    answers: ["Magic and adventure", "Modern office meetings", "Vampire baseball", "Competitive cake decorating"],
    correct: 0,
    note: "Magic and adventure. Much better than filling out reincarnation paperwork."
  },
  {
    title: "Perfect 10 Liners",
    prompt: "In Perfect 10 Liners, the main friend group studies in which faculty?",
    answers: ["Engineering", "Law", "Fine arts", "Dragon studies"],
    correct: 0,
    note: "Engineering — building projects by day, emotional chaos by night."
  },
  {
    title: "Perfect 10 Liners",
    prompt: "What seems harder for these students than finishing an engineering assignment?",
    answers: ["Admitting they're falling for someone", "Finding a quiet library", "Remembering their student IDs", "Agreeing on a group-project snack"],
    correct: 0,
    note: "Confessing feelings, obviously. Engineering has nothing on a crush."
  }
];

const artworkPairs = {
  "Avengers": [
    "Avengers Classics_ products at Zazzle.jpe",
    "Avengers.jpe"
  ],
  "Twilight": [
    "twilight aesthetic hd wallpaper.jpe",
    "twilight.jpe"
  ],
  "The Remarried Empress": [
    "the Remarried empress.jpe",
    "the remarried empress (1).jpe"
  ],
  "Love in Disguise": [
    "Love in Disguise.jpe",
    "love in disguise 2.jpe"
  ],
  "Hidden Love": [
    "hidden love.jpe",
    "hidden love 2.jpe"
  ],
  "Falling Into Your Smile": [
    "Falling Into Your Smile.jpe",
    "falling into your smile 2.jpe"
  ],
  "Vincenzo": [
    "Vincenzo Kdrama Wallpaper.jpe",
    "Vincenzo.jpe"
  ],
  "Duang With You": [
    "Duang with you.jpe",
    "Duang with you 2.jpe"
  ],
  "Me and Thee": [
    "me and thee.jpe",
    "me and thee 2.jpe"
  ],
  "KinnPorsche": [
    "kinnporche.jpe",
    "kinnporche 2.jpe"
  ],
  "2gether": [
    "2gether.jpe",
    "2gether 2.jpe"
  ],
  "Red, White & Royal Blue": [
    "Red white and royal blue wallpaper.jpe",
    "red white royalblue.jpe"
  ],
  "Forever You": [
    "Forever you.jpe",
    "Forever you 2.jpe"
  ],
  "Solo Leveling": [
    "solo leveling.jpe",
    "solo levelling.jpe"
  ],
  "The Beginning After the End": [
    "The Beginning After the End.jpe",
    "Beginning after the end.jpe"
  ],
  "Perfect 10 Liners": [
    "Perfect 10 Liners icon.jpe",
    "perfect 10 liners.jpe"
  ]
};

const welcomeScreen = document.querySelector("#welcome-screen");
const quizScreen = document.querySelector("#quiz-screen");
const prankScreen = document.querySelector("#prank-screen");
const parrotScreen = document.querySelector("#parrot-screen");
const birthdayScreen = document.querySelector("#birthday-screen");
const startButton = document.querySelector("#start-button");
const questionCount = document.querySelector("#question-count");
const scoreCount = document.querySelector("#score-count");
const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");
const questionNumber = document.querySelector("#question-number");
const titlePill = document.querySelector("#title-pill");
const questionArt = document.querySelector("#question-art");
const questionText = document.querySelector("#question-text");
const answerList = document.querySelector("#answer-list");
const answerFeedback = document.querySelector("#answer-feedback");
const nextButton = document.querySelector("#next-button");
const backButton = document.querySelector("#back-button");
const prankBackButton = document.querySelector("#prank-back-button");
const presentButton = document.querySelector("#present-button");
const continueButton = document.querySelector("#continue-button");
const finalScore = document.querySelector("#final-score");
const replayButton = document.querySelector("#replay-button");
const musicToggle = document.querySelector("#music-toggle");
const musicLabel = document.querySelector("#music-label");
const musicStatus = document.querySelector("#music-status");

let currentQuestion = 0;
let answers = new Array(questions.length).fill(null);
let audioContext;
let melodyTimer;
let activeOscillators = new Set();

function showScreen(screenToShow) {
  [welcomeScreen, quizScreen, prankScreen, parrotScreen, birthdayScreen].forEach((screen) => {
    const isCurrent = screen === screenToShow;
    screen.hidden = !isCurrent;
    screen.classList.toggle("is-visible", isCurrent);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getScore() {
  return answers.reduce(
    (total, answer, index) => total + (answer === questions[index].correct ? 1 : 0),
    0
  );
}

function updateProgress() {
  questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  scoreCount.textContent = `♡ ${getScore()} ${getScore() === 1 ? "point" : "points"}`;
  progressTrack.setAttribute("aria-valuenow", String(currentQuestion));
  progressTrack.setAttribute("aria-valuemax", String(questions.length));
  progressFill.style.width = `${(currentQuestion / questions.length) * 100}%`;
}

function renderQuestion() {
  const question = questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];
  updateProgress();
  questionNumber.textContent = String(currentQuestion + 1).padStart(2, "0");
  titlePill.textContent = question.title;
  const artworkTitle = question.title.replace(" — special present", "");
  const images = artworkPairs[artworkTitle];
  const imageIndex = questions
    .slice(0, currentQuestion)
    .filter((previousQuestion) =>
      previousQuestion.title.replace(" — special present", "") === artworkTitle
    ).length;
  questionArt.src = `./${images[imageIndex]}`;
  questionArt.alt = `${artworkTitle} image ${imageIndex + 1} of ${images.length}`;
  questionText.textContent = question.prompt;
  answerFeedback.textContent = "";
  backButton.hidden = currentQuestion === 0;
  nextButton.querySelector("span:first-child").textContent =
    currentQuestion === questions.length - 1 ? "Reveal your birthday wish" : "Next question";
  answerList.replaceChildren();

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.type = "button";
    button.textContent = answer;
    if (selectedAnswer !== null) {
      if (index === question.correct) button.classList.add("is-correct");
      if (index === selectedAnswer && selectedAnswer !== question.correct) {
        button.classList.add("is-wrong");
      }
    }
    button.addEventListener("click", () => selectAnswer(index));
    answerList.append(button);
  });

  if (selectedAnswer !== null) {
    answerFeedback.textContent = selectedAnswer === question.correct
      ? `You got it! ${question.note}`
      : `The answer is ${question.answers[question.correct]}. ${question.note}`;
  }
}

function selectAnswer(selectedIndex) {
  answers[currentQuestion] = selectedIndex;
  renderQuestion();
  nextButton.focus();
}

function goBack() {
  if (currentQuestion === 12) {
    showScreen(prankScreen);
    return;
  }
  currentQuestion -= 1;
  renderQuestion();
  questionText.focus();
}

function advanceQuestion() {
  if (currentQuestion === 11) {
    showScreen(prankScreen);
    return;
  }
  if (currentQuestion === 13) {
    showScreen(parrotScreen);
    return;
  }
  if (currentQuestion === questions.length - 1) {
    progressTrack.setAttribute("aria-valuenow", String(questions.length));
    progressFill.style.width = "100%";
    finalScore.textContent = `You got ${getScore()} out of ${questions.length} — every answer brought us one step closer to celebrating you.`;
    showScreen(birthdayScreen);
    return;
  }

  currentQuestion += 1;
  renderQuestion();
  questionText.focus();
}

function startQuiz() {
  currentQuestion = 0;
  answers = new Array(questions.length).fill(null);
  showScreen(quizScreen);
  renderQuestion();
  questionText.focus();
}

function playPianoNote(frequency, startTime, duration, volume) {
  const context = audioContext;
  const noteGain = context.createGain();
  const fundamental = context.createOscillator();
  const overtone = context.createOscillator();
  const overtoneGain = context.createGain();

  fundamental.type = "sine";
  fundamental.frequency.value = frequency;
  overtone.type = "sine";
  overtone.frequency.value = frequency * 2;
  overtoneGain.gain.value = 0.15;
  noteGain.gain.setValueAtTime(0.0001, startTime);
  noteGain.gain.exponentialRampToValueAtTime(volume, startTime + 0.018);
  noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  fundamental.connect(noteGain);
  overtone.connect(overtoneGain);
  overtoneGain.connect(noteGain);
  noteGain.connect(context.destination);
  fundamental.start(startTime);
  overtone.start(startTime);
  fundamental.stop(startTime + duration + 0.02);
  overtone.stop(startTime + duration + 0.02);
  activeOscillators.add(fundamental);
  activeOscillators.add(overtone);
  fundamental.addEventListener("ended", () => activeOscillators.delete(fundamental), { once: true });
  overtone.addEventListener("ended", () => activeOscillators.delete(overtone), { once: true });
}

function playMelodyPhrase() {
  const melody = [
    [659.25, 0.34], [783.99, 0.34], [880, 0.52], [783.99, 0.34],
    [659.25, 0.34], [587.33, 0.52], [523.25, 0.38], [587.33, 0.68],
    [659.25, 0.34], [783.99, 0.34], [1046.5, 0.62], [880, 0.4],
    [783.99, 0.34], [659.25, 0.72]
  ];
  const phraseLength = melody.reduce((total, note) => total + note[1], 0);
  const phraseStart = audioContext.currentTime + 0.06;
  let offset = 0;

  melody.forEach(([frequency, length], index) => {
    const start = phraseStart + offset;
    playPianoNote(frequency, start, length * 1.55, index % 4 === 2 ? 0.075 : 0.055);
    if (index === 0 || index === 4 || index === 8 || index === 12) {
      playPianoNote(frequency / 2, start, length * 2.4, 0.025);
    }
    offset += length;
  });
  return phraseLength;
}

async function toggleMusic() {
  if (!audioContext) {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      musicStatus.textContent = "Piano music is not supported in this browser.";
      return;
    }
    audioContext = new AudioContextConstructor();
  }

  if (audioContext.state === "running") {
    window.clearTimeout(melodyTimer);
    activeOscillators.forEach((oscillator) => oscillator.stop(audioContext.currentTime + 0.02));
    activeOscillators.clear();
    await audioContext.suspend();
    musicToggle.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "Play piano";
    musicStatus.textContent = "Piano music paused.";
    return;
  }

  await audioContext.resume();
  musicToggle.setAttribute("aria-pressed", "true");
  musicLabel.textContent = "Pause piano";
  musicStatus.textContent = "Piano music playing.";

  const schedulePhrase = () => {
    if (audioContext.state !== "running") return;
    const phraseLength = playMelodyPhrase();
    melodyTimer = window.setTimeout(schedulePhrase, phraseLength * 1000);
  };
  schedulePhrase();
}

startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", advanceQuestion);
backButton.addEventListener("click", goBack);
prankBackButton.addEventListener("click", () => {
  currentQuestion = 11;
  renderQuestion();
  showScreen(quizScreen);
});
presentButton.addEventListener("click", () => {
  currentQuestion = 12;
  showScreen(quizScreen);
  renderQuestion();
  questionText.focus();
});
continueButton.addEventListener("click", () => {
  currentQuestion = 14;
  showScreen(quizScreen);
  renderQuestion();
  questionText.focus();
});
replayButton.addEventListener("click", startQuiz);
musicToggle.addEventListener("click", () => {
  toggleMusic().catch((error) => {
    musicStatus.textContent = `Piano music could not start: ${error.message}`;
  });
});
