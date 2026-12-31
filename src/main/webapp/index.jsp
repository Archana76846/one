<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CinemaSeat | Movie Booking</title>
  <link rel="stylesheet" href="movie_booking.css">
  <script src="movie_booking.js" defer></script>
</head>
<body>
<header><h1>🎬 CinemaSeat</h1><p>Choose your movie, showtime and seats</p></header>
<main>
  <section class="panel">
    <h2>1. Select a movie</h2>
    <div id="movies" class="movie-grid"></div>
  </section>
  <section class="panel">
    <h2>2. Show details</h2>
    <div class="form-grid">
      <label>Your name<input id="customerName" type="text" maxlength="60" placeholder="Enter your name" autocomplete="name"></label>
      <label>Show date<input id="showDate" type="date"></label>
      <label>Show time<select id="showTime"><option>10:00 AM</option><option>1:30 PM</option><option>5:00 PM</option><option>8:30 PM</option></select></label>
    </div>
  </section>
  <section class="panel">
    <h2>3. Choose seats</h2>
    <div class="screen">SCREEN</div>
    <div id="seats" class="seat-grid" aria-label="Cinema seats"></div>
    <p class="legend"><span class="swatch available"></span>Available <span class="swatch selected"></span>Selected <span class="swatch occupied"></span>Unavailable</p>
  </section>
  <section class="panel summary">
    <h2>4. Booking summary</h2>
    <div id="summary" aria-live="polite"></div>
    <button id="confirm" class="confirm" type="button">Confirm demo booking</button>
    <p id="message" role="status" aria-live="polite"></p>
  </section>
</main>
<footer>Demo only: no actual tickets, payments, or server-side reservations.</footer>
</body>
</html>
