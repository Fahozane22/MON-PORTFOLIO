var toggle = document.getElementById('nav-toggle');
var menu = document.getElementById('menu-principal');

toggle.addEventListener('click', function () {
  var estOuvert = menu.classList.toggle('ouvert');
  toggle.setAttribute('aria-expanded', estOuvert ? 'true' : 'false');
});

var formulaire = document.getElementById('formulaire-contact');
var statut = document.getElementById('statut-formulaire');

function afficherErreur(champId, erreurId, texte) {
  document.getElementById(champId).classList.add('champ-erreur');
  document.getElementById(erreurId).textContent = texte;
}

function reinitialiserChamp(champId, erreurId) {
  document.getElementById(champId).classList.remove('champ-erreur');
  document.getElementById(erreurId).textContent = '';
}

function emailValide(valeur) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valeur);
}

formulaire.addEventListener('submit', function (e) {
  e.preventDefault();

  var nom = document.getElementById('nom').value.trim();
  var email = document.getElementById('email').value.trim();
  var message = document.getElementById('message').value.trim();
  var ok = true;

  reinitialiserChamp('nom', 'erreur-nom');
  reinitialiserChamp('email', 'erreur-email');
  reinitialiserChamp('message', 'erreur-message');

  if (nom === '') {
    afficherErreur('nom', 'erreur-nom', 'Merci d\'indiquer votre nom.');
    ok = false;
  }

  if (email === '') {
    afficherErreur('email', 'erreur-email', 'Merci d\'indiquer votre e-mail.');
    ok = false;
  } else if (!emailValide(email)) {
    afficherErreur('email', 'erreur-email', 'Cette adresse e-mail ne semble pas valide.');
    ok = false;
  }

  if (message === '') {
    afficherErreur('message', 'erreur-message', 'Le message ne peut pas être vide.');
    ok = false;
  }

  statut.className = '';
  if (ok) {
    statut.textContent = 'Message envoyé, merci ! Je vous répondrai rapidement.';
    statut.className = 'succes';
    formulaire.reset();
  } else {
    statut.textContent = 'Certains champs doivent être corrigés avant l\'envoi.';
    statut.className = 'erreur';
  }
});
.placeholder-photo,
.placeholder-visuel {
  object-fit: cover;
}