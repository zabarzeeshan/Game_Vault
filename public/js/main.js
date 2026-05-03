$(document).ready(function() {
  // Initialize tooltips and popovers
  var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
  var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl)
  })

  var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'))
  var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
    return new bootstrap.Popover(popoverTriggerEl)
  })

  // Navbar scroll effect
  $(window).scroll(function() {
    if ($(window).scrollTop() > 50) {
      $('.navbar').addClass('scrolled');
    } else {
      $('.navbar').removeClass('scrolled');
    }
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });

  // Newsletter form submission
  $('#newsletterForm').submit(function(e) {
    e.preventDefault();
    
    const email = $(this).find('input[type="email"]').val();
    
    // Show notification
    showNotification({
      title: 'Success',
      message: 'You have successfully subscribed to our newsletter.',
      type: 'success'
    });
    
    // Clear form
    $(this).trigger('reset');
  });

  // Load featured games
  loadFeaturedGames();

  // Check for authentication
  checkAuthentication();
});

// Show notification function
function showNotification({ title, message, type = 'info' }) {
  const id = 'toast-' + Date.now();
  const html = `
    <div id="${id}" class="toast toast-${type}" role="alert" aria-live="assertive" aria-atomic="true" data-bs-autohide="true" data-bs-delay="5000">
      <div class="toast-header">
        <i class="fas ${getIconForToastType(type)} me-2"></i>
        <strong class="me-auto">${title}</strong>
        <small>Just now</small>
        <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
      <div class="toast-body">
        ${message}
      </div>
    </div>
  `;
  
  $('.toast-container').append(html);
  const toastEl = document.getElementById(id);
  const toast = new bootstrap.Toast(toastEl);
  toast.show();
  
  // Remove toast from DOM after it's hidden
  toastEl.addEventListener('hidden.bs.toast', function () {
    toastEl.remove();
  });
}

function getIconForToastType(type) {
  switch (type) {
    case 'success':
      return 'fa-check-circle';
    case 'warning':
      return 'fa-exclamation-triangle';
    case 'error':
      return 'fa-times-circle';
    default:
      return 'fa-info-circle';
  }
}

// Load featured games
function loadFeaturedGames() {
  // Simulate API call with sample data
  setTimeout(() => {
    const featuredGames = [
      {
        id: 1,
        title: 'Cyberpunk 2077',
        description: 'An open-world, action-adventure RPG set in the megalopolis of Night City.',
        image: 'https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg',
        genre: 'RPG',
        rating: 4.2,
        price: 59.99,
        badge: 'Popular'
      },
      {
        id: 2,
        title: 'Elden Ring',
        description: 'An action RPG developed by FromSoftware and published by Bandai Namco Entertainment.',
        image: 'https://images.pexels.com/photos/7915589/pexels-photo-7915589.jpeg',
        genre: 'Action RPG',
        rating: 4.8,
        price: 69.99,
        badge: 'New'
      },
      {
        id: 3,
        title: 'Call of Duty: Modern Warfare',
        description: 'A first-person shooter game developed by Infinity Ward and published by Activision.',
        image: 'https://images.pexels.com/photos/4009401/pexels-photo-4009401.jpeg',
        genre: 'FPS',
        rating: 4.5,
        price: 49.99,
        badge: 'Sale'
      }
    ];
    
    displayFeaturedGames(featuredGames);
  }, 1000);
}

// Display featured games
function displayFeaturedGames(games) {
  const container = $('#featuredGames');
  container.empty();
  
  games.forEach(game => {
    const gameHtml = `
      <div class="col-lg-4 col-md-6 mb-4">
        <div class="game-card">
          <div class="game-image">
            <img src="${game.image}" alt="${game.title}">
            ${game.badge ? `<span class="game-badge">${game.badge}</span>` : ''}
          </div>
          <div class="game-info">
            <h3 class="game-title">${game.title}</h3>
            <div class="game-genre">${game.genre}</div>
            <p class="game-description">${game.description}</p>
            <div class="game-meta">
              <div class="game-rating">
                <i class="fas fa-star"></i>
                <span>${game.rating}</span>
              </div>
              <div class="game-price">$${game.price.toFixed(2)}</div>
            </div>
            <div class="mt-3">
              <a href="/games/${game.id}" class="btn btn-primary btn-sm w-100">View Details</a>
            </div>
          </div>
        </div>
      </div>
    `;
    
    container.append(gameHtml);
  });
}

// Check if content requires authentication
function checkProtectedContent() {
  document.querySelectorAll('.protected-content').forEach(element => {
    element.addEventListener('click', function(e) {
      if (!isAuthenticated()) {
        e.preventDefault();
        
        // Show login modal
        const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
        loginModal.show();
      }
    });
  });
}

// Function to show elements with animation
function showWithAnimation(elements, animation = 'fadeIn', delay = 0) {
  elements.forEach((element, index) => {
    setTimeout(() => {
      element.classList.add(animation);
      element.style.opacity = 1;
    }, delay * index);
  });
}