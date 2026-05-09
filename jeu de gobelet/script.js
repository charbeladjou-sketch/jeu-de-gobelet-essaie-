let scoreJoueur = 0;
let scoreOrdi = 0;

function choisir(choix) {
  // L'ordi cache la boule
  let boule = Math.floor(Math.random() * 3) + 1;

  if (choix === boule) {
    document.getElementById("message").innerText = "Bravo 🎉 ! La boule était bien sous le gobelet " + boule;
    scoreJoueur++;
  } else {
    document.getElementById("message").innerText = "Raté 😢... La boule était sous le gobelet " + boule;
    scoreOrdi++;
  }

  // Mise à jour des scores
  document.getElementById("scoreJoueur").innerText = scoreJoueur;
  document.getElementById("scoreOrdi").innerText = scoreOrdi;
}
