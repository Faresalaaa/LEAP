


const style = document.createElement('style');
style.textContent = `
                .bg-purple { background-color: var(--purple-light); }
                .text-purple { color: var(--purple); }
                .btn-purple { 
                    background-color: var(--purple); 
                    border-color: var(--purple); 
                    color: white; 
                }
                .btn-purple:hover { 
                    background-color: #5a32a3; 
                    border-color: #5a32a3; 
                    color: white; 
                }
                .bg-gradient-primary {
                    background: linear-gradient(135deg, #6f42c1 0%, #8a63d2 100%);
                }
                .hover-opacity-100:hover {
                    opacity: 1 !important;
                }
            `;
document.head.appendChild(style);

// Add click event for mobile touch support
document.addEventListener('DOMContentLoaded', function () {
  const flashcards = document.querySelectorAll('.flashcard-container');

  flashcards.forEach(card => {
    card.addEventListener('click', function () {
      const innerCard = this.querySelector('.flashcard');
      innerCard.style.transform = innerCard.style.transform === 'rotateY(180deg)' ?
        'rotateY(0deg)' : 'rotateY(180deg)';
    });
  });
});

// AVATAR AND USERNAME SHOW
document.addEventListener('DOMContentLoaded', () => {
  const authArea = document.getElementById('authArea');
  const pointsSection = document.getElementById('pointsSection');
  const signInPrompt = document.getElementById('signInPrompt');


  function checkAuthStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');

    if (pointsSection && signInPrompt) {
      if (isLoggedIn) {
        pointsSection.classList.remove('d-none');
        signInPrompt.classList.add('d-none');
      } else {
        pointsSection.classList.add('d-none');
        signInPrompt.classList.remove('d-none');
      }
    }
  }

  const isLoggedIn = localStorage.getItem('isLoggedIn');
  const userEmail = localStorage.getItem('userEmail');
  const userAvatar = localStorage.getItem('userAvatar');
  const username = localStorage.getItem('username');

  if (isLoggedIn && userEmail) {
    const dropdown = document.createElement('div');
    dropdown.className = 'dropdown position-relative';

    dropdown.innerHTML = `
      <a href="#" class="d-flex text-white align-items-center text-decoration-none dropdown-toggle" id="userMenu">
        <img src="${userAvatar || 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png'}" class="avatar-nav" alt="Avatar">
        <span>${username || 'User'}</span>
      </a>
      <ul class="dropdown-menu dropdown-menu-end position-absolute" aria-labelledby="userMenu">
        <li>
          <label class="dropdown-item" for="avatarUpload" style="cursor: pointer;">Change Avatar</label>
          <input type="file" id="avatarUpload" accept="image/*" style="display: none;">
        </li>
        <li><a class="dropdown-item text-danger" href="#" id="logOutBtn">Log Out</a></li>
      </ul>
    `;

    authArea.appendChild(dropdown);

    // 💥 Logout button
    const logoutBtn = dropdown.querySelector('#logOutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function (e) {
        e.preventDefault();
        localStorage.clear();
        checkAuthStatus();
        setTimeout(() => {
          window.location.href = './index.html';
        }, 300);
      });
    }

    // 🎭 Dropdown logic
    const toggle = dropdown.querySelector('.dropdown-toggle');
    const menu = dropdown.querySelector('.dropdown-menu');
    let isOpen = false;

    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      isOpen = !isOpen;
      dropdown.classList.toggle('show', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove('show');
        isOpen = false;
      }
    });

    // 🖼️ Avatar change
    const avatarInput = dropdown.querySelector('#avatarUpload');
    avatarInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function (event) {
        const base64Image = event.target.result;
        localStorage.setItem('userAvatar', base64Image);
        const allAvatars = document.querySelectorAll('.avatar-nav');
        allAvatars.forEach(img => img.src = base64Image);
      };
      reader.readAsDataURL(file);
    });

  } else {
    authArea.innerHTML = `
      <a href="./login.html" class="btn btn-light">Sign In</a>
    `;
  }

  checkAuthStatus();
});

//POINTS SECTION AND SIGN IN


document.addEventListener('DOMContentLoaded', function () {

  const signInBtn = document.getElementById('signInBtn');

  const pointsSection = document.getElementById('pointsSection');
  const signInPrompt = document.getElementById('signInPrompt');
  const loginForm = document.getElementById('loginForm');
  const successToast = new bootstrap.Toast(document.getElementById('successToast'));
  function checkAuthStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');

    if (pointsSection && signInPrompt) {
      if (isLoggedIn) {
        pointsSection.classList.remove('d-none');
        signInPrompt.classList.add('d-none');
      } else {
        pointsSection.classList.add('d-none');
        signInPrompt.classList.remove('d-none');
      }
    }
  }
  const swiper = new Swiper(".mySwiper", {
  loop: true,
  autoplay: {
    delay: 1500,
    disableOnInteraction: false,
  },
});


  checkAuthStatus();
});


