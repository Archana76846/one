'use strict';
// All movie names, prices, and unavailable seats are demonstration data.
const movies = [
  { title: 'Galaxy Quest', genre: 'Sci-Fi', icon: '🚀', price: 250 },
  { title: 'Midnight Mystery', genre: 'Thriller', icon: '🕵️', price: 220 },
  { title: 'The Last Kingdom', genre: 'Action', icon: '🏰', price: 280 },
  { title: 'Love in Paris', genre: 'Romance', icon: '💖', price: 200 }
];
const unavailableSeats = new Set(['A3', 'B6', 'C2', 'D7', 'E4']);
const selectedSeats = new Set();
let selectedMovie = 0;
const get = id => document.getElementById(id);
const dateInput = get('showDate');
const now = new Date();
const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = today;
dateInput.value = today;

function renderMovies() {
  const container = get('movies');
  container.replaceChildren();
  movies.forEach((movie, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'movie-card' + (index === selectedMovie ? ' active' : '');
    button.setAttribute('aria-pressed', String(index === selectedMovie));
    const icon = document.createElement('div');
    icon.className = 'emoji';
    icon.textContent = movie.icon;
    const title = document.createElement('strong');
    title.textContent = movie.title;
    const details = document.createElement('small');
    details.textContent = `${movie.genre} | ₹${movie.price} per seat`;
    button.append(icon, title, details);
    button.addEventListener('click', () => {
      selectedMovie = index;
      selectedSeats.clear();
      renderMovies();
      renderSeats();
      updateSummary();
    });
    container.append(button);
  });
}

function renderSeats() {
  const container = get('seats');
  container.replaceChildren();
  for (const row of 'ABCDE') {
    for (let number = 1; number <= 8; number++) {
      const seatId = row + number;
      const occupied = unavailableSeats.has(seatId);
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = seatId;
      button.className = 'seat' + (occupied ? ' occupied' : '') + (selectedSeats.has(seatId) ? ' selected' : '');
      button.disabled = occupied;
      button.setAttribute('aria-label', `Seat ${seatId}${occupied ? ', unavailable' : ''}`);
      button.setAttribute('aria-pressed', String(selectedSeats.has(seatId)));
      button.addEventListener('click', () => {
        if (selectedSeats.has(seatId)) selectedSeats.delete(seatId);
        else selectedSeats.add(seatId);
        renderSeats();
        updateSummary();
      });
      container.append(button);
    }
  }
}

function updateSummary() {
  const seats = [...selectedSeats].sort();
  const total = seats.length * movies[selectedMovie].price;
  get('summary').textContent = `Movie: ${movies[selectedMovie].title} | Date: ${dateInput.value || 'Not selected'} | Time: ${get('showTime').value} | Seats: ${seats.join(', ') || 'None'} | Total: ₹${total}`;
  get('message').textContent = '';
}

get('confirm').addEventListener('click', () => {
  const name = get('customerName').value.trim();
  if (!name) { get('message').textContent = 'Please enter your name.'; return; }
  if (!dateInput.value || dateInput.value < today) { get('message').textContent = 'Please select today or a future date.'; return; }
  if (!selectedSeats.size) { get('message').textContent = 'Please select at least one seat.'; return; }
  get('message').textContent = `Demo booking confirmed for ${name}: ${selectedSeats.size} seat(s), ₹${selectedSeats.size * movies[selectedMovie].price}. No real ticket was issued.`;
});
dateInput.addEventListener('change', updateSummary);
get('showTime').addEventListener('change', updateSummary);
renderMovies();
renderSeats();
updateSummary();

