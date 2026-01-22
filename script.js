//Exercice 1 et 1-bis
let compteur = 0

function clFooter() {
  console.log(`Vous avez cliqué ${compteur} fois`) //fonction d'affichage
}
const clickFooter = document.querySelector('footer')
clickFooter.addEventListener("click", function () { //à chaque clic, on ajoute au compteur
  compteur = compteur + 1
  clFooter()
});

// Exercice 2

const btnMenu = document.querySelector('.navbar-toggler')
const navMenu = document.querySelector('#navbarHeader')

btnMenu.addEventListener("click", function () {
  navMenu.classList.toggle('collapse')
});

//Exercice 3
const fstCard = document.querySelector('.col-md-4')
const editBtn = document.querySelector('.btn.btn-sm.btn-outline-secondary')

editBtn.addEventListener("click", function () {
  fstCard.style.color = "red";
});

//Exercice 4
const divCard = document.querySelectorAll('.col-md-4') // Sélectionne la <div> avec toutes les cards
const sndCard = divCard[1]; // Sélectionne la 2nde card 
const newBtn = sndCard.querySelector('.btn.btn-sm.btn-outline-secondary') // On peut mettre le querySelector sur autre chose que document pour sélectionner

newBtn.addEventListener("click", function () {
  if (sndCard.style.color === 'green') { // Si le bouton est vert...
    sndCard.style.color = 'black'; // Le click rend le texte noir
  } else { 
    sndCard.style.color = 'green' 
  }
});

//Exercice 5
const magicNav = document.querySelector('.navbar.navbar-dark.bg-dark.box-shadow')
const stylesheet = document.querySelector('link[rel="stylesheet"]')
const allPage = document.querySelector('main')

magicNav.addEventListener("dblclick", function(){
  stylesheet.disabled = !stylesheet.disabled;
})

//Exercice 6
const card = document.querySelectorAll('.col-md-4');

for (let i = 0; i < card.length; i++){
  const viewBtn = card[i].querySelector(`.btn.btn-sm.btn-success`); //Pour le bouton "View", aller dans card pour sélectionner
  const cardText = card[i].querySelector(`.card-text`);
  const cardImg = card[i].querySelector(`.card-img-top`);

viewBtn.addEventListener("mouseenter", function(){
  cardText.style.transform = "scale(0)";
  cardImg.style.transform = "scale(0.2)"; // 20 % de la taille
  cardText.style.transition = "transform 0.2s"; // Ces lignes 
  cardImg.style.transition = "transform 0.2s"; // ajoutent un effet visuel mais elles ne sont pas obligatoires
})  

viewBtn.addEventListener("mouseleave", function(){
  cardText.style.transform = "scale(1)"
  cardImg.style.transform = "scale(1)"
  cardText.style.transition = "transform 0.2s"; // Ces lignes 
  cardImg.style.transition = "transform 0.2s"; // ajoutent un effet visuel mais elles ne sont pas obligatoires
})
}

//Exercice 7
const nextBtn = document.querySelector('.btn.btn-secondary') // Sélectionne le bouton ==>
const cardsContainer = document.querySelector('.album .row') // Sélectionne la <div> avec les cards

nextBtn.addEventListener("click", function(){
  const cards = document.querySelectorAll('.col-md-4') // Sélectionne les cards - Placée ici et pas avant pour qu'à chaque clic cette fonction 
  const lastCard = cards[cards.length - 1] // Sélectionne la dernière carte - Et celle-ci soient recalculées et que ce soit une card différente à chaque fois

  cardsContainer.insertBefore(lastCard, cardsContainer.firstElementChild) // firstElementChild pour retrouver le 1er
})

//  Exercice 8
const beforeBtn = document.querySelector('.btn.btn-primary')
const newCardsContainer = document.querySelector('.album .row') // C'est la même variable qu'à l'exercice d'avant, mais je la remets là pour plus de clarté

beforeBtn.addEventListener("click", function(linkbtn){
  linkbtn.preventDefault()
  const newCards = document.querySelectorAll('.col-md-4') // Pareil pour cette variable
  const firstCard = newCards[0]

  newCardsContainer.insertBefore(firstCard, null) // Pour placer à la fin

})

//Exercice 9
const logo = document.querySelector('strong')
const body = document.querySelector('body')
logo.tabIndex = 0; // Rend le logo focusable pour que les événements clavier (keypress) puissent être détectés

logo.addEventListener("keypress", function(event){
  const keyPress = event.key
  if (keyPress == "a"){
    body.classList.add('col-4');
  }else if (keyPress == "y"){
    body.classList.add('col-4', 'offset-md-4');
  }else if (keyPress == "p"){
    body.classList.add('col-4', 'offset-md-8');
  }else if (keyPress == "b"){
    body.classList.remove('col-4', 'offset-md-4', 'offset-md-8')
  }
})