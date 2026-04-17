function Genre() {
  const genres = ["Action", "Comedy", "Drama", "Horror"];

  return (
    <div>
      <h2>Select Your Favorite Genres</h2>

      {genres.map((g, index) => (
        <button key={index}>{g}</button>
      ))}
    </div>
  );
}

export default Genre;