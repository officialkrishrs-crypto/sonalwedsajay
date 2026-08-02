const cover = document.querySelector('#cover');
const invitation = document.querySelector('#invitation');
const reception = document.querySelector('#reception');

function show(next, previous) {
  previous.classList.add('is-leaving');
  window.setTimeout(() => {
    previous.hidden = true;
    previous.classList.remove('is-leaving');
    next.hidden = false;
    next.classList.add('is-entering');
    next.setAttribute('tabindex', '-1');
    next.focus();
    window.setTimeout(() => next.classList.remove('is-entering'), 750);
  }, 550);
}

document.querySelector('#open-invitation').addEventListener('click', () => show(invitation, cover));
document.querySelector('#open-reception').addEventListener('click', () => show(reception, invitation));
document.querySelector('#back-to-invitation').addEventListener('click', () => show(invitation, reception));
