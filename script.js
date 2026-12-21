let scor = 0;
let indexIntrebare = 0;
let aRaspuns = false;

const butonStart = document.getElementById("start");
const zonaScor = document.getElementById("scor");
const zonaIntrebare = document.getElementById("intrebare");
const zonaRaspunsuri = document.getElementById("raspunsuri");
const zonaMesaj = document.getElementById("mesaj");
const zonaRecord = document.getElementById("record");
let celMaiBunScor = Number(localStorage.getItem("ourchat_record")) || 0;
zonaRecord.textContent = "Cel mai bun scor: " + celMaiBunScor;

const intrebari = [
  {
    text: "1. Ce ar trebui să faci atunci când întâlnești o persoană nouă?",
    variante: ["Să o ignori.", "Să o saluți și să te prezinți.", "Să pleci fără să vorbești cu ea."],
    corect: 1
  },
  {
    text: "2. Cum poți menține o conversație atunci când nu știi ce să mai spui?",
    variante: ["Pui o întrebare deschisă despre pasiunile celuilalt.", "Te uiți în telefon fără să spui nimic.", "Schimbi brusc subiectul vorbind doar despre tine."],
    corect: 0
  },
  {
    text: "3. Ce limbaj al corpului arată că ești deschis și prietenos?",
    variante: ["Brațele încrucișate și privirea în pământ.", "Zâmbetul și contactul vizual moderat.", "Întoarcerea cu spatele la interlocutor."],
    corect: 1
  },
  {
    text: "4. Cum reacționezi sănătos dacă ai emoții înainte să vorbești într-un grup?",
    variante: ["Eviți complet grupul și pleci acasă.", "Respiri adânc și începi cu o întrebare simplă.", "Vorbești foarte repede ca să scapi."],
    corect: 1
  }
];

butonStart.addEventListener("click", function () {
  scor = 0;
  indexIntrebare = 0;
  zonaScor.textContent = "Scor: " + scor;
  zonaRecord.classList.remove("record-nou");
  
  butonStart.style.display = "none";
  afiseazaIntrebare();
});

function afiseazaIntrebare() {
  aRaspuns = false;
  zonaMesaj.textContent = "";
  zonaRaspunsuri.innerHTML = "";

  const intrebareCurenta = intrebari[indexIntrebare];
  zonaIntrebare.textContent = intrebareCurenta.text;

  for (let i = 0; i < intrebareCurenta.variante.length; i++) {
    const buton = document.createElement("button");
    buton.textContent = intrebareCurenta.variante[i];
    buton.addEventListener("click", function () {
      verifica(i);
    });
    zonaRaspunsuri.appendChild(buton);
  }
}

function verifica(alegere) {
  if (aRaspuns) return; // Previne apăsarea multiplă (rezolvă Testul 3)
  aRaspuns = true;

  const intrebareCurenta = intrebari[indexIntrebare];
  const butoane = zonaRaspunsuri.querySelectorAll("button");
  butoane.forEach(btn => btn.disabled = true);

  if (alegere === intrebareCurenta.corect) {
    scor = scor + 10;
    zonaMesaj.textContent = "Corect! +10 puncte";
    zonaMesaj.style.color = "green";
  } else {
    zonaMesaj.textContent = "Nu chiar. Răspunsul corect era: " + intrebareCurenta.variante[intrebareCurenta.corect];
    zonaMesaj.style.color = "#b91c1c";
  }

  zonaScor.textContent = "Scor: " + scor;

  setTimeout(function () {
    indexIntrebare++;
    if (indexIntrebare < intrebari.length) {
      afiseazaIntrebare();
    } else {
      finalizeazaQuiz();
    }
  }, 1500);
}

function finalizeazaQuiz() {
  zonaIntrebare.textContent = "Felicitări! Ai terminat quiz-ul de sociabilitate!";
  zonaRaspunsuri.innerHTML = "";
  zonaMesaj.style.color = "#1e3a8a";
  zonaMesaj.textContent = "Scorul tău final este: " + scor + " / " + (intrebari.length * 10) + " puncte.";
  if (scor > celMaiBunScor) {
    celMaiBunScor = scor;
    localStorage.setItem("ourchat_record", celMaiBunScor);
    zonaRecord.textContent = "Cel mai bun scor: " + celMaiBunScor + " (Record nou!)";
    zonaRecord.classList.add("record-nou");
  }
  butonStart.textContent = "Reia Quiz-ul";
  butonStart.style.display = "inline-block";
}