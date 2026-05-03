// Game details page functionality
document.addEventListener("DOMContentLoaded", () => {
  // Get game ID from URL
  const urlParams = new URLSearchParams(window.location.search)
  const gameId = Number.parseInt(urlParams.get("id")) || 1

  // Sample game data (in a real application, this would come from the server)
  const games = [
    {
      id: 1,
      title: "Cyber Odyssey",
      genres: ["Action", "Adventure"],
      platforms: ["PC", "PlayStation 5", "Xbox Series X/S"],
      rating: 4.2,
      reviewCount: 128,
      developer: "NeoTech Studios",
      publisher: "Digital Frontier Games",
      releaseDate: "October 15, 2024",
      esrbRating: "M (Mature)",
      multiplayer: "Yes (Online, 2-16 players)",
      description: `Cyber Odyssey is an action-packed adventure set in a dystopian future where technology has taken over society. As a skilled hacker named Alex, you must navigate through a complex web of corporate espionage, rogue AI, and digital warfare to uncover the truth behind a global conspiracy.

The game features a rich, immersive world with stunning visuals, a compelling storyline, and a unique blend of stealth, combat, and puzzle-solving gameplay mechanics.`,
      mainImage: "/placeholder.svg?height=400&width=600",
      screenshots: [
        "/placeholder.svg?height=100&width=150",
        "/placeholder.svg?height=100&width=150",
        "/placeholder.svg?height=100&width=150",
        "/placeholder.svg?height=100&width=150",
      ],
      minRequirements: {
        os: "Windows 10 64-bit",
        processor: "Intel Core i5-6600K / AMD Ryzen 5 1600",
        memory: "8 GB RAM",
        graphics: "NVIDIA GTX 1060 6GB / AMD RX 580 8GB",
        directx: "Version 12",
        storage: "60 GB available space",
        network: "Broadband Internet connection",
      },
      recRequirements: {
        os: "Windows 10/11 64-bit",
        processor: "Intel Core i7-8700K / AMD Ryzen 7 3700X",
        memory: "16 GB RAM",
        graphics: "NVIDIA RTX 3060 / AMD RX 6700 XT",
        directx: "Version 12",
        storage: "60 GB SSD",
        network: "Broadband Internet connection",
      },
    },
  ]

  // Find the game by ID
  const game = games.find((g) => g.id === gameId) || games[0]

  // Update page with game details
  document.getElementById("game-title").textContent = game.title
  document.querySelector(".game-genre").textContent = game.genres.join(", ")
  document.querySelector(".rating-value").textContent = game.rating
  document.querySelector(".rating-count").textContent = `(${game.reviewCount} reviews)`
  document.getElementById("game-main-img").src = game.mainImage

  // Update game description
  const descriptionParagraphs = game.description.split("\n\n")
  const descriptionHTML = descriptionParagraphs.map((p) => `<p>${p}</p>`).join("")
  document.querySelector(".game-description").innerHTML = `<h3>About the Game</h3>${descriptionHTML}`

  // Update game details
  document.querySelectorAll(".game-detail-item").forEach((item) => {
    const label = item.querySelector("h4").textContent.toLowerCase()

    if (label.includes("developer")) {
      item.querySelector("p").textContent = game.developer
    } else if (label.includes("publisher")) {
      item.querySelector("p").textContent = game.publisher
    } else if (label.includes("release")) {
      item.querySelector("p").textContent = game.releaseDate
    } else if (label.includes("platforms")) {
      item.querySelector("p").textContent = game.platforms.join(", ")
    } else if (label.includes("esrb")) {
      item.querySelector("p").textContent = game.esrbRating
    } else if (label.includes("multiplayer")) {
      item.querySelector("p").textContent = game.multiplayer
    }
  })

  // Tab switching functionality
  const tabButtons = document.querySelectorAll(".tab-btn")
  const tabContents = document.querySelectorAll(".tab-content")

  tabButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons and contents
      tabButtons.forEach((btn) => btn.classList.remove("active"))
      tabContents.forEach((content) => content.classList.remove("active"))

      // Add active class to clicked button
      this.classList.add("active")

      // Show corresponding content
      const tabId = this.getAttribute("data-tab")
      document.getElementById(tabId).classList.add("active")
    })
  })

  // Image gallery functionality
  const thumbnails = document.querySelectorAll(".thumbnail")
  const mainImage = document.getElementById("game-main-img")

  thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", function () {
      // Update main image
      mainImage.src = this.src.replace("height=100&width=150", "height=400&width=600")

      // Update active thumbnail
      thumbnails.forEach((thumb) => thumb.classList.remove("active"))
      this.classList.add("active")
    })
  })
})
