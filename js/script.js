document.addEventListener("DOMContentLoaded", () => {
  setupHeroGreeting();
  setupClock();
  setupContactForm();
});

/**
 * Welcoming speech "Hi Name"
 * - Tanya nama sekali, simpan di localStorage, lalu tampilkan di hero.
 */
function setupHeroGreeting() {
  const heroNameSpan = document.getElementById("hero-name");
  if (!heroNameSpan) return;

  let storedName = localStorage.getItem("visitorName");

  if (!storedName) {
    storedName = prompt("Hi, boleh tahu nama Anda?");
    if (storedName) {
      storedName = storedName.trim();
      if (storedName.length > 0) {
        localStorage.setItem("visitorName", storedName);
      }
    }
  }

  if (storedName && storedName.trim().length > 0) {
    heroNameSpan.textContent = storedName;
  }
}

/**
 * Menampilkan waktu saat ini di summary card
 */
function setupClock() {
  const timeEl = document.getElementById("current-time");
  if (!timeEl) return;

  const updateTime = () => {
    const now = new Date();
    timeEl.textContent = now.toLocaleString();
  };

  updateTime();
  setInterval(updateTime, 1000);
}

/**
 * Validasi form Message Us dan tampilkan summary
 */
function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const errorsBox = document.getElementById("form-errors");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const message = form.messageText.value.trim();

    const errors = [];

    if (!name) errors.push("Nama wajib diisi.");
    if (!email) {
      errors.push("Email wajib diisi.");
    } else if (!isValidEmail(email)) {
      errors.push("Format email tidak valid.");
    }

    if (!phone) {
      errors.push("Nomor telepon wajib diisi.");
    } else if (!/^[0-9+ ]{8,}$/.test(phone)) {
      errors.push("Nomor telepon minimal 8 digit dan hanya boleh angka, spasi, atau +.");
    }

    if (!message) {
      errors.push("Pesan wajib diisi.");
    } else if (message.length < 5) {
      errors.push("Pesan minimal 5 karakter.");
    }

    if (errors.length > 0) {
      errorsBox.innerHTML = "<ul><li>" + errors.join("</li><li>") + "</li></ul>";
      return;
    }

    errorsBox.textContent = "";

    // Tampilkan ringkasan
    document.getElementById("summary-name").textContent = name;
    document.getElementById("summary-email").textContent = email;
    document.getElementById("summary-phone").textContent = phone;
    document.getElementById("summary-message").textContent = message;

    form.reset();

    alert("Terima kasih, pesan Anda sudah dikirim!");
  });
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}
