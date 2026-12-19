// ==========================================
// 1. CHOIX FIXES POUR CHAQUE QUESTION DE SCORE
// ==========================================
const FIXED_CHOICES = [
  "LIDIA",
  "CHAIMA",
  "ROSS",
  "DANIL",
  "SID",
  "AMIRA",
  "AMINE"
];

function makeScoreOptions(correctPerson) {
  return FIXED_CHOICES.map(person => ({
    text: person,
    isCorrect: person === correctPerson
  }));
}

// ==========================================
// 2. LES 7 PROFILS DE PERSONNALITÉ
// ==========================================
const PROFILES = {
  LIDIA: {
    title: "LIDIA",
    description: "si tu as eu lidia ( aka la bonnasse sublime qui sent la rose) fais gaffe a pas tomber dans le lac, tié intelligente et chargee en bas, des gouts en mecs et nourritures douteux mais nempeche un gros coeur autant que ses bzez...jamais dans lexcée( aka la reine de l'exagération). seul point faible : La teube de vous savez qui."
  },
  CHAIMA: {
    title: "CHAIMA",
    description: "Si tu as eu chaima sache que t'es la/le goat ( cest elle qui m'oblige a écrire send help ) tu es probablement fatiguée d'écouter les situationships fatiguée de tes potes, ta capacité a créé des refs surpasse celle de TK78  mais ta maturité et ta franchise font que tu restes l'element clé de nos vies ( je t'aime ma couille ). seul point faible: la photo de profil de bach le blanc (elle meme elle sait )  .",
    image: "Chaima.jpg"
  },
  ROSS: {
    title: "ROSS",
    description: "Parle plus vite qu'un vocal en x2 , toujours la pour remonter le moral du groupe et faire du iced coffee et hate serine , toujours hors théme et pret a vous couper le paroles mais sans vous le groupe c'est juste des zgegs prime on taime roro ( ps: t'as pas un gros fiak mais un gros paff ).  seul point faible : son fiak .",
    image: "Ross.jpg"
  },
  DANIL: {
    title: "DANIL",
    description: "WHO IS BRO.... la taille de ces biceps n'est pas representatif de la taille de ces neurones ,ta capacité d'adaptation fais que tu peux parler de br collectif et la minutte suivante avoir un debat structuré sur la politique du renoncement de Schopenhauer et la démission politique face à l’injustice , ta poliyvalence et comprehension emotionelle sont des Qualités qui valent tes biceps.  seul point faible:la maizena dans le Q de sid ( continue a nous laisser croquer tes biceps).",
    image: "Danil.jpg"
  },
  SID: {
    title: "SID",
    description: "les remis font parties de votre quotidien , ayant autant de screentime que de biceps ( c'est a dire pas grand chose ) votre empathie et votre loyalty font de vous le suceure préférée et le plus attachant du groupe , pas seul point faible : la maizena .",
    image: "Sid.jpg"
  },
  AMIRA: {
    title: "AMIRA",
    description: "Profil associe a AMIRA."
  },
  AMINE: {
    title: "AMINE",
    description: "notre VITAMINE préféres ( sauf chaima ) si tu as eu amine sache tu es probablement l'effrayé du slip du groupe t'as autant d'energie que jack sous cocaine mais ta gentillese et ta bonne humeur fais de toi l'humain préféré de tout le monde et si j'avais un gosse j'espere qu'il sera aussi cocaine que toi . seul point faible : Chaima et la fameuse petite bite .",
    image: "Amine.jpg"
  }
};

// ==========================================
// 3. TOUTES LES QUESTIONS (36 SCORE + 17 PERSONNALITÉ)
// ==========================================
const QUESTIONS = [
  // --- QUESTIONS DE SCORE ---
  {
    type: "score",
    question: "QUI A DEJA FAIS UN 67 AVEC DES EINS ?( ON CONNAIS LE BLAZ)",
    options: makeScoreOptions("DANIL")
  },
  {
    type: "score",
    question: "QUI A DEJA VU LE ZGEG DE QUELQUN DE SA CLASSE ( 17.2cm Mashallah)",
    options: makeScoreOptions("LIDIA")
  },
  {
    type: "score",
    question: "QUI DEJA DEJA ASSISTER A UN SPECTACLE DE STRIPTEASE ( magic mike )",
    options: makeScoreOptions("LIDIA")
  },
  {
    type: "score",
    question: "QUI A OUVERT UNE FLAMME D'UNE MEUF EN 2 PIECES ALORS QUE KAN EN PARTAGE D'ECRAN",
    options: makeScoreOptions("DANIL")
  },
  {
    type: "score",
    question: 'LA PHRASE " ramene ton argents pour les sushis " CA UNLOCK QUELQUE CHOSE ?',
    options: makeScoreOptions("CHAIMA")
  },
  {
    type: "score",
    question: "QUI EST DEJA TOMBEE DANS LE LAC DE USTHB ?( FAITES GENRE VOUS SAVEZ PAS)",
    options: makeScoreOptions("LIDIA")
  },
  {
    type: "score",
    question: "QUI A DEJA MIS DE LA MAIZENA DANS SON FIAK (il sniff avec son trdq)",
    options: makeScoreOptions("SID")
  },
  {
    type: "score",
    question: "QUI A DEJA ECRIT UN PDF DE 2500 MOTS BOURREE A SON EX ET L'A BLOQUE APRES ( reviens stp )",
    options: makeScoreOptions("LIDIA")
  },
  {
    type: "score",
    question: "QUI SE VOILE LA FACE EN PENSANT QUE SA CRUSH EST PLUS FRAICHE DE TOUTES ALORS QUE CEST UNE 6/10",
    options: makeScoreOptions("SID")
  },
  {
    type: "score",
    question: "QUI A DEJA BANDER COMME UN PONEY PSQ UNE MEUF S'EST ASSISE SUR LUI ( askip il l'a bien caché)",
    options: makeScoreOptions("DANIL")
  },
  {
    type: "score",
    question: "QUI A DEJA FAIT UN MELANGE VODKA 11 TAFF DE PUFF D'UN COUP",
    options: makeScoreOptions("DANIL")
  },
  {
    type: "score",
    question: "QUI SEST PRIS DES REMIS DE LA MORT PAR UNE MEUF AU NOM DE FILLE DE JOIE",
    options: makeScoreOptions("SID")
  },
  {
    type: "score",
    question: "QUI A DEJA PRIS DE LA DROGUE EN PENSANT QUE C'ETAIT DES GUMMIES",
    options: makeScoreOptions("LIDIA")
  },
  {
    type: "score",
    question: "QUI A DEJA INITIER QUELQUUN A LA DROGUE SANS FAIRE EXPRES",
    options: makeScoreOptions("DANIL")
  },
  {
    type: "score",
    question: "QUI A ETE LE DEXUIEMME BUREAU PENDANT PLUS DE 9 MOIS ( le temps davoir un gosse )",
    options: makeScoreOptions("LIDIA")
  },
  {
    type: "score",
    question: "QUI A DEJA VOMIS SUR SON PAIN ET L'A QUAND MEME TEJ APRES",
    options: makeScoreOptions("LIDIA")
  },
  {
    type: "score",
    question: "QUI A COMME FANTASME D'ATTACHER SON PARTENAIRE ( zeama saucisson )",
    options: makeScoreOptions("LIDIA")
  },
  {
    type: "score",
    question: "QUI A DEJA FAIS DES BAILS DANS LA BIB DE BBZ ( ps:il était plus de 21h )",
    options: makeScoreOptions("LIDIA")
  },
  {
    type: "score",
    question: "QUI EST POTE AVEC L'EX DE SON EX",
    options: makeScoreOptions("DANIL")
  },
  {
    type: "score",
    question: "QUI ETAIT ACCRO A LA BR ( j'espere il fait pas le test a une main le batard )",
    options: makeScoreOptions("SID")
  },
  {
    type: "score",
    question: "CETTE PERSONNE A CASSE LE CONTOIRE DE LA CUISINE ET A ACCUSE UN ENFANT BIGLEUX INNOCENT",
    options: makeScoreOptions("CHAIMA")
  },
  {
    type: "score",
    question: "CETTE PERSONNE A UN TEL AVEC LA QUALITE IMAGE D'UN MICRO-ONDES ( faut faire une invocation pour passer un appel zebi)",
    options: makeScoreOptions("CHAIMA")
  },
  {
    type: "score",
    question: "CETTE PERSONNE ELLE ETAIT DANS LE SHORT LOVE ( elle a kiffé un gars de moins D1m75 et qui pue )",
    options: makeScoreOptions("CHAIMA")
  },
  {
    type: "score",
    question: "SI TU BOIS PAS DE 9AHBA 7LIB TU FAIS PAS CACA PENDANT 3 ANS ….TU ES DONC:",
    options: makeScoreOptions("CHAIMA")
  },
  {
    type: "score",
    question: "HAD LE VOYEUR(euse) A DEJA VU LES PARTIES INTIMES DU GROUPE",
    options: makeScoreOptions("AMINE")
  },
  {
    type: "score",
    question: "CE ZGEG PASSE SA VIE AU CHIOTTE BR,PUFF,CACA ( dans cette ordre )",
    options: makeScoreOptions("AMINE")
  },
  {
    type: "score",
    question: "DEDIKASSE AU SEXY BG MIAMBLE SMASHBLE GRRRRR REUF DE CETTE PERSONNE ( donne lui mon num )",
    options: makeScoreOptions("ROSS")
  },
  {
    type: "score",
    question: "QUI A UN EX MOCHE….",
    options: makeScoreOptions("CHAIMA")
  },
  {
    type: "score",
    question: "IL S'EST FAIT NIQUER PAR SON DARON PSQ IL A DECOUVERT SA PUFF SOUS SON LIT ( BWAGAGAGAGA LE ZGEG )",
    options: makeScoreOptions("AMINE")
  },
  {
    type: "score",
    question: "SON REVE DE COUCHER AVEC UNE MOMIE FOSSILISE ( il aime les tatas )",
    options: makeScoreOptions("SID")
  },
  {
    type: "score",
    question: "C'EST UN/UNE DOMINE QUI VEUT SE FAIRE FOUETER",
    options: makeScoreOptions("SID")
  },
  {
    type: "score",
    question: "QUI A PAS EU LE CODE PSQ MONGOL ( la honte wlh lache la vie )",
    options: makeScoreOptions("ROSS")
  },
  {
    type: "score",
    question: "CET HUMAIN CHELOU AIME LE FROMAGE MIMOLETTE",
    options: makeScoreOptions("SID")
  },
  {
    type: "score",
    question: "SON REVE CEST UN PLAN A PLUSIERS ( il va finir avec 7 gars bien musclés )",
    options: makeScoreOptions("ROSS")
  },
  {
    type: "score",
    question: "LIDIA A DEJA FAIT UNE REVE PORNO AVEC( plusieurs reves yaeni ):",
    options: makeScoreOptions("CHAIMA")
  },
  {
    type: "score",
    question: "QUI A DU PARTIR EN TUNISIE POUR UN AVORTEMENT",
    options: makeScoreOptions("ROSS")
  },

  // --- QUESTIONS DE PERSONNALITÉ ---
  {
    type: "personality",
    question: "DEJA DEJA ES CE QUE LIDIA CHIKOURET DENYA",
    options: [
      {
        text: "oui cest la goat des goats je lui fais des bébés tout les matins bulot bulot",
        points: { LIDIA: 1, DANIL: 1, ROSS: 1 }
      },
      {
        text: "non c'est une zgeg qui ressemble a un pakistanais au cheveux long",
        points: { CHAIMA: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "tu m'as suceé jespere dans la question davant……",
    options: [
      {
        text: "bayna zin je te suce",
        points: { ROSS: 1, LIDIA: 1, DANIL: 1 }
      },
      {
        text: "oui mon amour la plus belle des belles",
        points: { SID: 1, AMINE: 1, CHAIMA: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "Avez-vous déjà ri du malheur de quelqu'un ? (oui javais pas dinspi cest la premier question du test de pureté)",
    options: [
      {
        text: "surtout des handicapés et des trisomiques et les biologistes",
        points: { SID: 1 }
      },
      {
        text: "non jamais je rigole que quand ya un paff ( le gros paff a ross )",
        points: { CHAIMA: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "paff gout puff ou puff gout paff",
    options: [
      {
        text: "paff gout puff ( petite tana va )",
        points: { LIDIA: 1, CHAIMA: 1, AMINE: 1 }
      },
      {
        text: "puff gout paff ( a ce point t'aime les paffs slp ?)",
        points: { DANIL: 1, ROSS: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "puff ou clope ?",
    options: [
      {
        text: "PUFF GOUT MYRTYLLES MULTICOLORSSSS ( suceur de robots va )",
        points: { DANIL: 1 }
      },
      {
        text: "clopes on est des zhommes nous ( il choppa un cancer des pumons 2 semaines plus tard )",
        points: { LIDIA: 1 }
      },
      {
        text: "aucun des deux je suis 7lal moi (branleurs va )",
        points: { SID: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "brownie gout caca ou caca gout brownie",
    options: [
      {
        text: "caca gout brownie ( ntr ross on sait cest toi t'aime manger les trucs qui sortent des fesses des gens )",
        points: { ROSS: 1 }
      },
      {
        text: "brownie gout caca( choix de goat qui va pas finir en carriere de pute a dubai )",
        points: { LIDIA: 1, CHAIMA: 1, DANIL: 1 }
      },
      {
        text: "caca gout caca",
        points: { AMINE: 1, SID: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "la mosseba a lunettes de lidia ou le zgeg de Radia",
    options: [
      {
        text: "le bigleux prime batard de lidia qui envoie son zgeg",
        points: { LIDIA: 1 }
      },
      {
        text: "le mechant de bismillah de radia qui a le visage de la mosseba prime",
        points: { SID: 1 }
      },
      {
        text: "ntm lidia changes de reves wlh les deux ils puent",
        points: { CHAIMA: 1 }
      },
      {
        text: "le gros paff a ross",
        points: { ROSS: 1, AMINE: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "Tu préféres mourir dans l'eau de mer ou……",
    options: [
      {
        text: "j'ai pas la ref cest quoi cette merde",
        points: { SID: 1, AMINE: 1 }
      },
      {
        text: "je prefere un paff",
        points: { LIDIA: 1 }
      },
      {
        text: "je prefere mourir dans l'eau de mer et un poison passe a coté de moi",
        points: { CHAIMA: 1 }
      },
      {
        text: "TOIIIIIIIIIII ( ayez la ref svp)",
        points: { DANIL: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "Nutella ou El mordjene sur les ieps de la 9/10 ?",
    options: [
      {
        text: "Mrida nti El mordjene a la vie a la mort ( humain de culture )",
        points: { LIDIA: 1 }
      },
      {
        text: "Nutelle comme ca ca combine ieps et subtance ressemblent a du caca mes deux fétiches",
        points: { SID: 1 }
      },
      {
        text: "pieds nature",
        points: { DANIL: 1 }
      },
      {
        text: "pourquoi je fais ce test…",
        points: { AMINE: 1, ROSS: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "Si tu devais choisir un univers",
    options: [
      {
        text: "Harry potter ( j'aurais été un moldu qui travaille a mcdo )",
        points: { LIDIA: 1 }
      },
      {
        text: "DC (nel3abha diféranté zaema ana khir man s7ab marvel )",
        points: { DANIL: 1 }
      },
      {
        text: "MARVEL ( basic bitch qui adore la surconsommation et qui bande sur tom holland )",
        points: { ROSS: 1, SID: 1 }
      },
      {
        text: "PASSION ( et non je vais toujours la lire passion )",
        points: { CHAIMA: 1 }
      },
      {
        text: "ONE PIECE ( oui jai mis ce choix que pour moi ya quoi )",
        points: { AMINE: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "Tu es chez kiffan entre deux TD et tu dois vite commander tu prends :",
    options: [
      {
        text: "Un Fajitas avec supplement cornichons ( im hard juste en y pensant )",
        points: { LIDIA: 1 }
      },
      {
        text: "un panini poulet ( prépare toi a avoir la chiasse prime digne des cookies vanille de chaima )",
        points: { ROSS: 1 }
      },
      {
        text: "une poutine et je parle pas du president ( rigolez svp )",
        points: { SID: 1, LIDIA: 1 }
      },
      {
        text: "une petite shawarma des familles (t'es basic mais c'est pour ca qu'on t'aime bébé )",
        points: { CHAIMA: 1 }
      },
      {
        text: "je mange chez pizza bnina ( pigeon )",
        points: { AMINE: 1 }
      },
      {
        text: "je bouffe tout moi meme le bouzelouf et le skyr ( suicide toi )",
        points: { DANIL: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "si tu devais choisir un éléments :",
    options: [
      {
        text: "Eau",
        points: { DANIL: 1 }
      },
      {
        text: "Terre",
        points: { CHAIMA: 1 }
      },
      {
        text: "Feu ( psq t'es en chaleur heinnnn)",
        points: { AMINE: 1, ROSS: 1 }
      },
      {
        text: "Vent ( psq tu te prends beaucoup de vents hein )",
        points: { LIDIA: 1, SID: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "A tu déjà pecho quelquun ( rien a voir avec le test je suis juste curieuse )",
    options: [
      {
        text: "Oui",
        points: { DANIL: 1, ROSS: 1 }
      },
      {
        text: "Non",
        points: { LIDIA: 1, SID: 1 }
      },
      {
        text: "je veux te pécho toi",
        points: { CHAIMA: 1, AMINE: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "Choisi ton Handicap",
    options: [
      {
        text: "autisme",
        points: { DANIL: 1 }
      },
      {
        text: "trisomie",
        points: { AMINE: 1 }
      },
      {
        text: "homoséxualité",
        points: { LIDIA: 1 }
      },
      {
        text: "etudiant a usthb",
        points: { ROSS: 1, CHAIMA: 1 }
      },
      {
        text: "Sid",
        points: { SID: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "On doit se meet et lidia et en retard :",
    options: [
      {
        text: "Je l'appel tout en sachant qu'elle va me dire je suis là dans 5 min ( elle vient de sortir de chez elle cette pouf )",
        points: { CHAIMA: 1 }
      },
      {
        text: "chill psq chaima va prendre 18 ans a descendre de chez elle ( a croire elle vit dans le mont evreste )",
        points: { ROSS: 1 }
      },
      {
        text: "blc je pars sans elle elle clc a toujours etre en retard ( tahane nta enculé de te morts )",
        points: { SID: 1 }
      },
      {
        text: "je l'attends psq flemme le cous wahdi ( elle va me payer un fajitas après cette tchoin )",
        points: { DANIL: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "Ta destination de Reves :",
    options: [
      {
        text: "Tiaret jai économisé toute ma vie pour y'aller",
        points: { LIDIA: 1 }
      },
      {
        text: "Tizi ( j'ai envie de me bourer la gueule et draguer des kabyles et manger du t3am )",
        points: { CHAIMA: 1, DANIL: 1 }
      },
      {
        text: "La chine juste pour pas laisser lidia toute seule mskna",
        points: { AMINE: 1, SID: 1 }
      },
      {
        text: "France ( 9ahba suceuse de France )",
        points: { ROSS: 1 }
      },
      {
        text: "Kalitous ( prendre le cous par erreur et se faire voler son tel )",
        points: { LIDIA: 1, DANIL: 1 }
      }
    ]
  },
  {
    type: "personality",
    question: "votre avis sur bache le blanc:",
    options: [
      {
        text: "ya rabek mon le pc il a crash out",
        points: { LIDIA: 1 }
      },
      {
        text: "je vais me bruler les yeux",
        points: { ROSS: 1 }
      },
      {
        text: "hada il a dit j'ai pas d'aura ?!",
        points: { DANIL: 1 }
      },
      {
        text: "cringe ta race carrément je veux etre avorté",
        points: { SID: 1 }
      },
      {
        text: "SMASHHHH ( chaima change de réves stp )",
        points: { CHAIMA: 1 }
      }
    ]
  }
];

// ==========================================
// 4. VARIABLES D'ÉTAT DU JEU & AUDIO
// ==========================================
let currentQuestionIndex = 0;
let exactScore = 0;
let totalScoreQuestions = 0;
let personalityScores = {};
let scoreReviewHistory = [];

const resultMusic = document.getElementById("result-music");

function playResultMusic() {
  if (!resultMusic) return;
  resultMusic.volume = 0.5;
  resultMusic.currentTime = 0;
  resultMusic.play().catch(() => {});
}

function stopResultMusic() {
  if (!resultMusic) return;
  resultMusic.pause();
  resultMusic.currentTime = 0;
}

function resetGame() {
  stopResultMusic();
  currentQuestionIndex = 0;
  exactScore = 0;
  totalScoreQuestions = QUESTIONS.filter(q => q.type === "score").length;
  personalityScores = {};
  scoreReviewHistory = [];

  for (let key in PROFILES) {
    personalityScores[key] = 0;
  }

  const ring = document.getElementById("ring-progress");
  if (ring) {
    const radius = 64;
    const circumference = 2 * Math.PI * radius;
    ring.style.strokeDasharray = circumference;
    ring.style.strokeDashoffset = circumference;
  }
}

// ==========================================
// 5. MOTEUR D'AFFICHAGE & NAVIGATION
// ==========================================
const screenStart = document.getElementById("screen-start");
const screenQuiz = document.getElementById("screen-quiz");
const screenResult = document.getElementById("screen-result");

document.getElementById("btn-start").addEventListener("click", () => {
  resetGame();
  screenStart.classList.add("hidden");
  screenQuiz.classList.remove("hidden");
  showQuestion();
});

document.getElementById("btn-restart").addEventListener("click", () => {
  stopResultMusic();
  screenResult.classList.add("hidden");
  screenStart.classList.remove("hidden");
});

function showQuestion() {
  const q = QUESTIONS[currentQuestionIndex];

  const progressPercent = (currentQuestionIndex / QUESTIONS.length) * 100;
  document.getElementById("progress-fill").style.width = `${progressPercent}%`;
  document.getElementById("question-counter").textContent = `Question ${currentQuestionIndex + 1} / ${QUESTIONS.length}`;

  const typeBadge = document.getElementById("question-type-badge");
  if (q.type === "personality") {
    typeBadge.textContent = "Personnalite";
    typeBadge.className = "type-badge type-personality";
  } else {
    typeBadge.textContent = "Score exact";
    typeBadge.className = "type-badge type-score";
  }

  document.getElementById("question-text").textContent = q.question;

  const optionsContainer = document.getElementById("options-container");
  optionsContainer.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = option.text;
    btn.addEventListener("click", () => handleAnswer(q, option));
    optionsContainer.appendChild(btn);
  });
}

// ==========================================
// 6. ALGORITHME DE TRAITEMENT DES RÉPONSES
// ==========================================
function handleAnswer(questionObj, selectedOption) {
  if (questionObj.type === "personality") {
    for (let profileKey in selectedOption.points) {
      if (personalityScores[profileKey] !== undefined) {
        personalityScores[profileKey] += selectedOption.points[profileKey];
      }
    }
  } else if (questionObj.type === "score") {
    const correctOption = questionObj.options.find(opt => opt.isCorrect === true);
    const isRight = selectedOption.isCorrect === true;

    if (isRight) {
      exactScore++;
    }

    scoreReviewHistory.push({
      question: questionObj.question,
      userAnswer: selectedOption.text,
      correctAnswer: correctOption ? correctOption.text : "",
      isCorrect: isRight
    });
  }

  currentQuestionIndex++;
  if (currentQuestionIndex < QUESTIONS.length) {
    showQuestion();
  } else {
    showResults();
  }
}

// ==========================================
// 7. ALGORITHME DU VERDICT FINAL + CERCLE + CORRECTION
// ==========================================
function showResults() {
  screenQuiz.classList.add("hidden");
  screenResult.classList.remove("hidden");

  let winningKey = Object.keys(PROFILES)[0];
  let maxPoints = -1;
  let totalPersonalityPoints = 0;

  for (let key in personalityScores) {
    totalPersonalityPoints += personalityScores[key];
    if (personalityScores[key] > maxPoints) {
      maxPoints = personalityScores[key];
      winningKey = key;
    }
  }

  const winner = PROFILES[winningKey];
  document.getElementById("result-title").textContent = winner.title;
  document.getElementById("result-desc").textContent = winner.description;

  const profileImgEl = document.getElementById("result-profile-image");
  if (winner.image) {
    profileImgEl.src = winner.image;
    profileImgEl.classList.remove("hidden");
  } else {
    profileImgEl.removeAttribute("src");
    profileImgEl.classList.add("hidden");
  }

  const ratio = totalScoreQuestions > 0 ? exactScore / totalScoreQuestions : 0;
  const percentScore = Math.round(ratio * 100);

  document.getElementById("score-value").textContent = exactScore;
  document.getElementById("score-total").textContent = totalScoreQuestions;
  document.getElementById("score-percent").textContent = `${percentScore} %`;

  const ring = document.getElementById("ring-progress");
  if (ring) {
    const radius = 64;
    const circumference = 2 * Math.PI * radius;
    const targetOffset = circumference * (1 - ratio);

    requestAnimationFrame(() => {
      setTimeout(() => {
        ring.style.strokeDashoffset = targetOffset;
      }, 60);
    });
  }

  const commentEl = document.getElementById("score-comment");
  if (ratio === 1) commentEl.textContent = "Ya RABEK t'aime trop la fitna tu nous connais trop zebi .";
  else if (ratio >= 0.5) commentEl.textContent = "azy chikour t'as presque eu ton premier 20/20 fi la fac.";
  else commentEl.textContent = "t'es sur tu fais partie des notres petite pute (mabiyantlich  c'est quoi ce scores de tahane).";

  const barsContainer = document.getElementById("personality-bars");
  barsContainer.innerHTML = "";
  for (let key in PROFILES) {
    const score = personalityScores[key];
    const percent = totalPersonalityPoints > 0 ? Math.round((score / totalPersonalityPoints) * 100) : 0;

    barsContainer.innerHTML += `
      <div class="bar-item">
        <div class="bar-label">
          <span>${PROFILES[key].title}</span>
          <span>${percent} %</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width: ${percent}%"></div>
        </div>
      </div>
    `;
  }

  const reviewContainer = document.getElementById("review-list");
  reviewContainer.innerHTML = "";

  scoreReviewHistory.forEach((item, index) => {
    const statusClass = item.isCorrect ? "correct" : "wrong";
    const statusLabel = item.isCorrect
      ? `<span class="tag-status-ok">Correct</span>`
      : `<span class="tag-status-ko">Incorrect</span>`;

    reviewContainer.innerHTML += `
      <div class="review-item ${statusClass}">
        <div class="review-q">${index + 1}. ${item.question}</div>
        <div class="review-meta">
          ${statusLabel}
          <span class="tag-user">Ta reponse : ${item.userAnswer}</span>
          <span class="tag-answer">Bonne reponse : ${item.correctAnswer}</span>
        </div>
      </div>
    `;
  });

  playResultMusic();
}
