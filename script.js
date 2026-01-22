function searchMovie() {
    let movie = document.getElementById("movie").value;
    let apiKey = "13f5df6c";

    fetch(`https://www.omdbapi.com/?t=${movie}&apikey=${apiKey}`)
        .then(res => res.json())
        .then(data => {
            if (data.Response === "True") {
                document.getElementById("result").innerHTML = `
                    <h3>${data.Title}</h3>
                    <p>${data.Year}</p>
                    <img src="${data.Poster}">
                `;

                saveMovie(data.Title, data.Year, data.Poster);
            } else {
                document.getElementById("result").innerHTML = "Movie not found";
            }
        });
}

function saveMovie(title, year, poster) {
    fetch("save_movie.php", {
        method: "POST",
        headers: {"Content-Type": "application/x-www-form-urlencoded"},
        body: `title=${title}&year=${year}&poster=${poster}`
    });
}
