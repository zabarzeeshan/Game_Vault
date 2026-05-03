// Games page functionality
document.addEventListener("DOMContentLoaded", () => {
  // Initialize variables
  const gamesContainer = document.getElementById("games-container")
  const genreFilter = document.getElementById("genre-filter")
  const platformFilter = document.getElementById("platform-filter")
  const applyFiltersBtn = document.getElementById("apply-filters")
  const paginationBtns = document.querySelectorAll(".pagination-btn")

  // Sample game data (in a real application, this would come from the server)
  const games = [
    {
      id: 1,
      title: "Cyber Odyssey",
      genres: ["Action", "Adventure"],
      platforms: ["PC", "PlayStation", "Xbox"],
      rating: 4.2,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 2,
      title: "Fantasy Realms",
      genres: ["RPG", "Strategy"],
      platforms: ["PC", "PlayStation", "Xbox", "Nintendo"],
      rating: 4.8,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 3,
      title: "Speed Racers",
      genres: ["Racing", "Sports"],
      platforms: ["PC", "PlayStation", "Xbox", "Mobile"],
      rating: 3.5,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 4,
      title: "Zombie Survival",
      genres: ["Horror", "Action"],
      platforms: ["PC", "PlayStation", "Xbox"],
      rating: 4.1,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 5,
      title: "Space Explorer",
      genres: ["Simulation", "Adventure"],
      platforms: ["PC", "PlayStation"],
      rating: 4.3,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 6,
      title: "Tactical Warfare",
      genres: ["Strategy", "Shooter"],
      platforms: ["PC", "Xbox"],
      rating: 4.7,
      image: "/placeholder.svg?height=200&width=300",
    },
  ]

  // Filter games based on selected criteria
  function filterGames() {
    const selectedGenre = genreFilter.value.toLowerCase()
    const selectedPlatform = platformFilter.value.toLowerCase()

    return games.filter((game) => {
      // Check if game matches genre filter
      const matchesGenre = selectedGenre === "" || game.genres.some((genre) => genre.toLowerCase() === selectedGenre)

      // Check if game matches platform filter
      const matchesPlatform =
        selectedPlatform === "" || game.platforms.some((platform) => platform.toLowerCase() === selectedPlatform)

      // Return true if game matches both filters
      return matchesGenre && matchesPlatform
    })
  }

  // Render games to the container
  function renderGames(gamesToRender) {
    // Clear the container
    gamesContainer.innerHTML = ""

    if (gamesToRender.length === 0) {
      gamesContainer.innerHTML = '<p class="no-results">No games match your filters. Try different criteria.</p>'
      return
    }

    // Add each game to the container
    gamesToRender.forEach((game) => {
      const gameCard = document.createElement("div")
      gameCard.className = "game-card"

      // Generate star rating
      const fullStars = Math.floor(game.rating)
      const hasHalfStar = game.rating % 1 >= 0.5
      const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

      let starsHTML = ""
      for (let i = 0; i < fullStars; i++) {
        starsHTML += "★"
      }
      if (hasHalfStar) {
        starsHTML += "★"
      }
      for (let i = 0; i < emptyStars; i++) {
        starsHTML += "☆"
      }

      gameCard.innerHTML = `
                <div class="game-image">
                    <img src="${game.image}" alt="${game.title}">
                </div>
                <div class="game-info">
                    <h3>${game.title}</h3>
                    <p class="game-genre">${game.genres.join(", ")}</p>
                    <div class="game-rating">
                        <span class="stars">${starsHTML}</span>
                        <span class="rating-value">${game.rating}</span>
                    </div>
                    <a href="game-details.html?id=${game.id}" class="btn">View Details</a>
                </div>
            `

      gamesContainer.appendChild(gameCard)
    })
  }

  // Apply filters when button is clicked
  applyFiltersBtn.addEventListener("click", () => {
    const filteredGames = filterGames()
    renderGames(filteredGames)
  })

  // Initialize with all games
  renderGames(games)
})
