import React, { useEffect, useState } from "react";
import axios from "../utils/Axios";
import request from "../utils/Request";
import "./Banner.scss";
import { useTranslation } from "react-i18next";

const Banner = () => {
  const { t } = useTranslation();
  const [movie, setMovie] = useState(null); // default to null for cleaner conditional checks

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(request.fetchScienceFiction);
        const results = res.data.results;
        if (results && results.length > 0) {
          const randomMovie = results[Math.floor(Math.random() * results.length)];
          setMovie(randomMovie);
        }
      } catch (error) {
        console.error("Error fetching banner movie:", error);
      }
    })();
  }, []);

  // Shorten description text
  const truncate = (str, n) =>
    str?.length > n ? str.substring(0, n - 1) + "..." : str;

  return (
    <header
      className="banner"
      style={{
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundImage: movie?.backdrop_path
          ? `linear-gradient(to top, rgba(0,0,0,0.85) 10%, rgba(0,0,0,0.2) 70%, rgba(0,0,0,0.7) 100%), 
            url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
          : "linear-gradient(to top, rgba(0,0,0,0.85) 10%, rgba(0,0,0,0.2) 70%, rgba(0,0,0,0.7) 100%)",
      }}
    >
      <div className="banner_content">
        {/* Title */}
        <h1 className="banner_title">
          {movie?.title || movie?.name || movie?.original_name || t("welcome_message")}
        </h1>

        {/* Buttons */}
        <div className="banner_btns">
          <button className="banner_btn play">{t("play") || "▶ Play"}</button>
          <button className="banner_btn list">{t("add_to_list") || "+ My List"}</button>
        </div>

        {/* Description */}
        <p className="banner_des">
          {truncate(movie?.overview, 150) ||
            t("no_description") ||
            "No description available."}
        </p>

        {/* Error display if no image */}
        {!movie?.backdrop_path && (
          <p style={{ color: "red", fontWeight: 600 }}>
            No backdrop image found for this movie.
          </p>
        )}
      </div>

      {/* Bottom Fade Effect */}
      <div className="banner_fadebottom" />
    </header>
  );
};

export default Banner;
