let isOpened = false;

const arrowUp = document.querySelector('.arrow-up');
const arrowDown = document.querySelector('.arrow-down');
const featuresIcon = document.querySelector('.features-icon');
const companyIcon = document.querySelector('.company-icon');
const featuresButton = document.querySelector('.features-button');
const companyButton = document.querySelector('.company-button');
const closeMenu = document.querySelector(".close-menu");
const menuIcon = document.querySelector(".menu-icon");
const dropdownMenu = document.querySelector('.dropdown-menu');
const featuresButton2 = document.querySelector('.features-button2');
const companyButton2 = document.querySelector('.company-button2');
const featuresIcon2 = document.querySelector('.features-icon2');
const companyIcon2 = document.querySelector('.company-icon2');
const arrowUp2 = document.querySelector('.arrow-up2');
const arrowDown2 = document.querySelector('.arrow-down2');


menuIcon.addEventListener('click', () => {
    dropdownMenu.style.display = "block"
})

closeMenu.addEventListener('click', () => {
    dropdownMenu.style.display = "none"
}) 


featuresButton.addEventListener("click", () => {
    
    isOpened = !isOpened;
    if (isOpened) {
        arrowUp.style.display = "block";
        arrowDown.style.display = "none";
        featuresIcon.style.display = "block";
    } else {
        arrowUp.style.display = "none";
        arrowDown.style.display = "block";
        featuresIcon.style.display = "none";
    }       
})

companyButton.addEventListener("click",() => {
  isOpened = !isOpened;
  if (isOpened) {
    arrowUp.style.display = "block";
    arrowDown.style.display = "none";
    companyIcon.style.display = "block";
  }  else {
    arrowUp.style.display = "none";
    arrowDown.style.display = "block";
    companyIcon.style.display = "none"
  }
})

featuresButton2.addEventListener("click", () => {
    
    isOpened = !isOpened;
    if (isOpened) {
        arrowUp2.style.display = "block";
        arrowDown2.style.display = "none";
        featuresIcon2.style.display = "block";
    } else {
        arrowUp2.style.display = "none";
        arrowDown2.style.display = "block";
        featuresIcon2.style.display = "none";
    }       
})

companyButton2.addEventListener("click",() => {
  isOpened = !isOpened;
  if (isOpened) {
    arrowUp2.style.display = "block";
    arrowDown2.style.display = "none";
    companyIcon2.style.display = "block";
  }  else {
    arrowUp2.style.display = "none";
    arrowDown2.style.display = "block";
    companyIcon2.style.display = "none"
  }
})

