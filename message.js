document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('quickMessageForm');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('userName').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const contactNumber = document.getElementById('contactNumber').value.trim();
    const note = document.getElementById('note').value.trim();
    const number = '923435097981';

    const message = `Hello%20Islamabad%20Parrot%20World,%0A%0AMy%20details%20are:%0A- Name:%20${encodeURIComponent(name)}%0A- Address:%20${encodeURIComponent(address)}%0A- City:%20${encodeURIComponent(city)}%0A- Contact%20Number:%20${encodeURIComponent(contactNumber)}%0A%0AMessage:%20${encodeURIComponent(note)}`;
    const url = `https://wa.me/${number}?text=${message}`;

    window.open(url, '_blank');
  });
});
