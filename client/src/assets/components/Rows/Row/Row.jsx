
import React, { useEffect, useState, useCallback } from "react";
import movieTrailer from "movie-trailer";
import YouTube from "react-youtube";
import { toast } from "react-hot-toast";
import axios from "../../utils/Axios";
import Loader from "../../Loader/Loader";
import "./Row.scss";
import { useTranslation } from 'react-i18next';

const base_url = "https://image.tmdb.org/t/p/original";
const getUserId = () => localStorage.getItem("userId") || "";

const Row = ({ title, fetchUrl, isLargeRow }) => {
  const { t } = useTranslation();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [myListIds, setMyListIds] = useState([]);
  const [error, setError] = useState("");
  const [trailerUrl, setTrailerUrl] = useState("");
  // Handle poster click to show trailer
  const handlePosterClick = (movie) => {
    if (trailerUrl) {
      setTrailerUrl("");
      return;
    }
    const name = movie?.title || movie?.name || movie?.original_name;
    movieTrailer(name)
      .then((url) => {
        if (!url) {
          toast.error("Trailer not found");
          return;
        }
        const urlParams = new URLSearchParams(new URL(url).search);
        setTrailerUrl(urlParams.get("v"));
      })
      .catch((err) => {
        console.error("Trailer error:", err);
        toast.error("Failed to load trailer");
      });
  };

  // Fetch movies from TMDB
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(fetchUrl);
        setMovies(data.results || []);
      } catch (err) {
        console.error("Error fetching movies:", err);
        setError("Failed to load movies. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [fetchUrl]);

  // Fetch user's My List (movie IDs)
  const fetchMyList = useCallback(async () => {
    const userId = getUserId();
    if (!userId) return;
    try {
      const res = await fetch(`/api/mylist/${userId}`);
      if (!res.ok) {
        const errorText = await res.text();
        console.error('Row fetchMyList error:', res.status, errorText);
        throw new Error(`Failed to load My List. Server responded ${res.status}: ${errorText}`);
      }
      const data = await res.json();
      setMyListIds(Array.isArray(data) ? data.map((m) => m.id) : []);
    } catch (err) {
      console.error("Error loading My List:", err);
    }
  }, []);

  useEffect(() => {
    fetchMyList();
  }, [fetchMyList]);

  const isInMyList = (movie) => myListIds.includes(movie.id);

  // Add/Remove movies from My List with instant UI update
  const toggleMyList = async (movie) => {
    const userId = getUserId();
    if (!userId) return alert("Please log in to manage your list.");

    try {
      const inList = isInMyList(movie);
      if (inList) {
        await fetch(`/api/mylist/${userId}/${movie.id}`, { method: "DELETE" });
        setMyListIds((prev) => prev.filter((id) => id !== movie.id));
        toast.success("Removed from My List");
      } else {
        await fetch("/api/mylist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId,
            movie: {
              id: movie.id,
              title: movie.title || movie.name,
              image: movie.poster_path
                ? `${base_url}${isLargeRow ? movie.poster_path : movie.backdrop_path}`
                : "/netflix.png",
            },
          }),
        });
        setMyListIds((prev) => [...prev, movie.id]);
        toast.success("Added to My List");
      }
    } catch (err) {
      console.error("Failed to toggle My List:", err);
      toast.error("Failed to update My List");
    }
  };

  // Login guard
  const userId = getUserId();
  if (!userId) {
    return <p className="error_message">{t('login_to_manage_list') || 'Please log in to manage your list.'}</p>;
  }

  return (
    <div className="row">
      <h2 className="row_title">{t(title) || title}</h2>
      {loading ? (
        <Loader small message={t('loading') || "Loading..."} />
      ) : error ? (
        <p className="error_message">{t('failed_to_load_movies') || error}</p>
      ) : (
        <>
          <div className="row_posters">
            {movies.map((movie) => {
              const imagePath = movie.poster_path
                ? `${base_url}${isLargeRow ? movie.poster_path : movie.backdrop_path}`
                : "/netflix.png";
              return (
                <div key={movie.id} className="row_movie_card">
                  <img
                    className={`row_poster${isLargeRow ? " row_posterLarge" : ""}`}
                    src={imagePath}
                    alt={movie.title || movie.name}
                    loading="lazy"
                    onClick={() => handlePosterClick(movie)}
                    style={{ cursor: "pointer" }}
                  />
                  <div className="movie_overlay">
                    <button
                      className={`mylist_btn${isInMyList(movie) ? " added" : ""}`}
                      onClick={() => toggleMyList(movie)}
                    >
                      {isInMyList(movie) ? t('added_to_list') || "✓ Added" : t('add_to_list') || "+ My List"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          {trailerUrl && (
            <div className="trailer_container">
              <YouTube videoId={trailerUrl} opts={{ width: "100%", height: "390", playerVars: { autoplay: 1 } }} />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Row;
