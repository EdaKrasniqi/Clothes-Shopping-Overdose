var loginButtons = document.querySelectorAll('.login');
var signupButtons = document.querySelectorAll('.signup');
var ctaButtons = document.querySelectorAll('.cta-btn');
var bannerButtons = document.querySelectorAll('.bannerbtn');
var inspoButtons = document.querySelectorAll('.inspobtn');
var contactForm = document.querySelector('form');
var siteModal = document.getElementById('site-modal');
var modalClose = document.querySelector('.modal-close');
var i;

function showMessage(text){
  alert(text);
}

for (i = 0; i < loginButtons.length; i++) {
  loginButtons[i].onclick = function () {
    showMessage('buton per tu kyqur');
  };
}

for (i = 0; i < signupButtons.length; i++) {
  signupButtons[i].onclick = function () {
    showMessage('buton per mu regjistru');
  };
}

for (i = 0; i < bannerButtons.length; i++) {
  bannerButtons[i].onclick = function () {
    showMessage('ndodhi klikim');
  };
}

for (i = 0; i < inspoButtons.length; i++) {
  inspoButtons[i].onclick = function () {
    showMessage('ndodhi klikim');
  };
}

for (i = 0; i < ctaButtons.length; i++) {
  ctaButtons[i].onclick = function () {
    if (siteModal) {
      siteModal.style.display = 'flex';
    }
  };
}

if (modalClose) {
  modalClose.onclick = function () {
    siteModal.style.display = 'none';
  };
}

if (siteModal) {
  siteModal.onclick = function (event) {
    if (event.target === siteModal) {
      siteModal.style.display = 'none';
    }
  };
}

if (contactForm) {
  contactForm.onsubmit = function (event) {
    var nameInput = contactForm.querySelector('input[type="text"]');

    event.preventDefault();
    showMessage('forma u dergua');
    contactForm.reset();
  };
}
