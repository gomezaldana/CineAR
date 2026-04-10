const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
//https://api.themoviedb.org/3/movie/1523145?api_key=14a11d68318246f3d16c487a3ff64bcf&language=es-ES
export const getPeliculaPorID = async (id) => {
  const res = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=es-ES`
  );

  const data = await res.json();
  return data;
};