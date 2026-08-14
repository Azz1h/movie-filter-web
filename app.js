const movies = [
  { title: "Inception", year: 2010, rating: 8.8, genre: "Sci-Fi" },
  { title: "Titanic", year: 1997, rating: 7.9, genre: "Romance" },
  { title: "Avatar", year: 2009, rating: 7.8, genre: "Sci-Fi" },
  { title: "The Dark Knight", year: 2008, rating: 9.0, genre: "Action" },
  { title: "Avengers: Endgame", year: 2019, rating: 8.4, genre: "Action" },
  { title: "Frozen", year: 2013, rating: 7.4, genre: "Animation" },
  { title: "Toy Story", year: 1995, rating: 8.3, genre: "Animation" },
  { title: "Joker", year: 2019, rating: 8.4, genre: "Drama" },
  { title: "Interstellar", year: 2014, rating: 8.7, genre: "Sci-Fi" },
  { title: "The Lion King", year: 1994, rating: 8.5, genre: "Animation" },
  { title: "Black Panther", year: 2018, rating: 7.3, genre: "Action" },
  { title: "Spider-Man", year: 2021, rating: 8.2, genre: "Action" },
  { title: "Coco", year: 2017, rating: 8.4, genre: "Animation" },
  { title: "The Notebook", year: 2004, rating: 7.8, genre: "Romance" },
  { title: "Gladiator", year: 2000, rating: 8.5, genre: "Action" },
  {
    title: "The Shawshank Redemption",
    year: 1994,
    rating: 9.3,
    genre: "Drama"
  },
  { title: "Forrest Gump", year: 1994, rating: 8.8, genre: "Drama" },
  { title: "Finding Nemo", year: 2003, rating: 8.2, genre: "Animation" },
  { title: "The Matrix", year: 1999, rating: 8.7, genre: "Sci-Fi" },
  { title: "Up", year: 2009, rating: 8.3, genre: "Animation" }
];

const movieList = document.getElementById("movieList");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const topRatedBtn = document.getElementById("topRatedBtn");
const movieCount = document.getElementById("movieCount");
const averageRating = document.getElementById("averageRating");
const resultsText = document.getElementById("resultsText");

let topRated = false;

function displayMovies() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedGenre = genreFilter.value;

  // filter() - filter movies by search and genre
  let filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchTerm);

    const matchesGenre =
      selectedGenre === "All" ||
      movie.genre === selectedGenre;

    return matchesSearch && matchesGenre;
  });

  // Copy the array before sorting
  if (topRated) {
    filteredMovies = [...filteredMovies].sort(
      (a, b) => b.rating - a.rating
    );
  }

  // map() + join() - render movies
  movieList.innerHTML = filteredMovies
    .map(
      (movie) => `
        <article class="movie-card">

          <div class="movie-top">
            <span class="genre">${movie.genre}</span>
            <span class="rating">⭐ ${movie.rating}</span>
          </div>

          <h3>${movie.title}</h3>

          <div class="movie-info">
            <span>📅 ${movie.year}</span>
            <span>⭐ ${movie.rating}/10</span>
          </div>

        </article>
      `
    )
    .join("");

  // Update movie count
  movieCount.textContent = filteredMovies.length;
  resultsText.textContent = `${filteredMovies.length} results`;

  // reduce() - calculate average rating
  if (filteredMovies.length > 0) {
    const totalRating = filteredMovies.reduce(
      (sum, movie) => sum + movie.rating,
      0
    );

    averageRating.textContent = (
      totalRating / filteredMovies.length
    ).toFixed(1);
  } else {
    averageRating.textContent = "0.0";

    movieList.innerHTML = `
      <div class="no-results">
        <h3>🎥 No movies found</h3>
        <p>Try another search or genre.</p>
      </div>
    `;
  }
}

// Search as user types
searchInput.addEventListener("input", displayMovies);

// Genre filter
genreFilter.addEventListener("change", displayMovies);

// Top Rated button
topRatedBtn.addEventListener("click", () => {
  topRated = !topRated;

  topRatedBtn.textContent = topRated
    ? "↕ Show All"
    : "⭐ Top Rated";

  displayMovies();
});

// Initial render
displayMovies();