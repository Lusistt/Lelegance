// ==========================================
// 1. ΔΙΑΧΕΙΡΙΣΗ ΧΡΗΣΤΩΝ & ΣΥΝΔΕΣΗΣ (LOCALSTORAGE)
// ==========================================

function getCurrentUser() {
  return JSON.parse(localStorage.getItem('lelegance_current_user'));
}

function logoutUser() {
  localStorage.removeItem('lelegance_current_user');
  window.location.href = 'index.html';
}

// Ενημέρωση του μενού (Navbar) ανάλογα με το αν ο χρήστης είναι συνδεδεμένος
function updateNavbar() {
  const user = getCurrentUser();
  const navRight = document.querySelector('.nav-right');
  if (!navRight) return;

  if (user) {
    navRight.innerHTML = `
      <a href="menu.html">Menu</a>
      <a href="dashboard.html">My Bookings</a>
      <a href="#" onclick="logoutUser(); return false;" style="color: #ff6b6b;">Logout</a>
    `;
  } else {
    navRight.innerHTML = `
      <a href="menu.html">Menu</a>
      <a href="login.html">Login</a>
    `;
  }
}

// ==========================================
// 2. ΕΓΓΡΑΦΗ (SIGNUP) & ΣΥΝΔΕΣΗ (LOGIN)
// ==========================================

function handleSignup(event) {
  event.preventDefault();
  const form = event.target;
  const first_name = form.first_name.value.trim();
  const last_name = form.last_name.value.trim();
  const phone = form.phone.value.trim();
  const email = form.email.value.trim().toLowerCase();
  const password = form.password.value;

  const users = JSON.parse(localStorage.getItem('lelegance_users')) || [];

  if (users.some(u => u.email === email)) {
    const err = document.getElementById('signup-error');
    err.textContent = 'An account with this email already exists.';
    err.style.display = 'block';
    return;
  }

  users.push({ id: Date.now(), first_name, last_name, phone, email, password });
  localStorage.setItem('lelegance_users', JSON.stringify(users));

  window.location.href = 'login.html?signup=success';
}

function handleLogin(event) {
  event.preventDefault();
  const form = event.target;
  const email = form.email.value.trim().toLowerCase();
  const password = form.password.value;

  const users = JSON.parse(localStorage.getItem('lelegance_users')) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    localStorage.setItem('lelegance_current_user', JSON.stringify(user));
    window.location.href = 'reservation.html';
  } else {
    const err = document.getElementById('login-error');
    err.textContent = 'Invalid email or password.';
    err.style.display = 'block';
  }
}

// ==========================================
// 3. ΚΡΑΤΗΣΕΙΣ (RESERVATION) & DASHBOARD
// ==========================================

function handleReservation(event) {
  event.preventDefault();
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  const form = event.target;
  const date = form.date.value;
  const time = form.time.value;
  const guests = form.guests.value;
  const wine = form.wine.value;

  const reservations = JSON.parse(localStorage.getItem('lelegance_reservations')) || [];
  reservations.push({
    id: Date.now(),
    user_id: user.id,
    reservation_date: date,
    reservation_time: time,
    guests: guests,
    wine_selection: wine
  });
  localStorage.setItem('lelegance_reservations', JSON.stringify(reservations));

  // Εμφάνιση του μηνύματος επιβεβαίωσης (αντικαθιστά το reserve.php)
  const resPage = document.querySelector('.reservation-page');
  const formattedDate = new Date(date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const formattedWine = wine.replace(/_/g, ' ');

  resPage.innerHTML = `
    <div class="success-popup" style="margin-top: 50px; text-align: center; font-family: 'Montserrat', sans-serif;">
      <h1 style="font-family: 'Cormorant Garamond', serif; color: #c8a96b; font-size: 2.5rem; margin-bottom: 20px;">
        Reservation Confirmed 🍽️
      </h1>
      <p style="font-size: 1.1rem; color: #ffffff;">Thank you for choosing L'elegance.</p>
      <div style="background: rgba(200, 169, 107, 0.1); border: 1px solid #c8a96b; display: inline-block; padding: 15px 30px; margin: 25px 0; border-radius: 4px;">
        <p style="color: #c8a96b; margin: 0; font-weight: 500; letter-spacing: 1px;">
          Date: ${formattedDate} | Time: ${time} | Guests: ${guests}
        </p>
        <p style="color: #aaaaaa; font-size: 0.9rem; margin-top: 5px; text-transform: capitalize;">
          Wine: ${formattedWine}
        </p>
      </div>
      <p style="color: #aaaaaa; font-size: 0.95rem;">We have received your request successfully.</p>
      <a href="dashboard.html" class="gold-btn" style="display: inline-block; margin-top: 30px; text-decoration: none;">
        View My Bookings
      </a>
    </div>
  `;
}

// Εκτέλεση μόλις φορτώσει η κάθε σελίδα
document.addEventListener('DOMContentLoaded', () => {
  updateNavbar();

  // Έλεγχος αν είμαστε στη σελίδα Login και μόλις έγινε εγγραφή
  if (window.location.search.includes('signup=success')) {
    const msg = document.getElementById('signup-success-msg');
    if (msg) msg.style.display = 'block';
  }
});
