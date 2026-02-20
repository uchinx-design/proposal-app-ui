// js/auth.js
let currentUser = null;

function initGoogleAuth() {
  google.accounts.id.initialize({
    client_id: CONFIG.GOOGLE_CLIENT_ID,
    callback: handleCredentialResponse,
    auto_select: false,
    cancel_on_tap_outside: true,
  });
  google.accounts.id.renderButton(
    document.getElementById('google-signin-btn'),
    { theme: 'outline', size: 'large', text: 'signin_with', width: 300 }
  );
}

function handleCredentialResponse(response) {
  const payload = JSON.parse(atob(response.credential.split('.')[1]));
  const email = payload.email;
  const domain = email.split('@')[1];

  // Cek domain — hanya @morataindonesia.com yang diizinkan
  if (domain !== CONFIG.ALLOWED_DOMAIN) {
    alert('Akses ditolak. Hanya email @' + CONFIG.ALLOWED_DOMAIN + ' yang diizinkan.');
    return;
  }

  currentUser = {
    email: payload.email,
    name: payload.name,
    picture: payload.picture,
    isAdmin: CONFIG.ADMIN_EMAILS.includes(payload.email),
    token: response.credential,
  };

  sessionStorage.setItem('morata_user', JSON.stringify(currentUser));
  window.location.href = 'app.html';
}

function getUser() {
  const stored = sessionStorage.getItem('morata_user');
  return stored ? JSON.parse(stored) : null;
}

function requireAuth() {
  // ⚠️ TEMPORARY BYPASS FOR GITHUB PAGES UI TESTING
  return { 
      email: 'designer@morataindonesia.com', 
      name: 'UI Tester', 
      isAdmin: true // Change to false if you want to test the standard Staff view
  };
  
  /* --- ORIGINAL CODE (Keep this commented out for later) ---
  const user = getUser();
  if (!user) { window.location.href = 'index.html'; return null; }
  return user;
  --------------------------------------------------------- */
}

function logout() {
  sessionStorage.removeItem('morata_user');
  window.location.href = 'index.html';
}