import React, { useState, useEffect } from "react";
import Layout from "../../components/layout/Layout";
import "./MyList.scss";

const getUserId = () => localStorage.getItem("userId") || "";

const MyList = () => {
  const [myList, setMyList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyList = async () => {
      const userId = getUserId();
      if (!userId) {
        setError("Please log in to see your list.");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`/api/mylist/${userId}`);
        if (!res.ok) {
          const errorText = await res.text();
          console.error('MyList fetch error:', res.status, errorText);
          throw new Error(`Failed to load list. Server responded ${res.status}: ${errorText}`);
        }
        const data = await res.json();
        setMyList(data);
      } catch (err) {
        setError(err.message);
        console.error('MyList error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMyList();
  }, []);

  const removeFromList = async (movieId) => {
    const userId = getUserId();
    if (!userId) return;

    try {
      const res = await fetch(`/api/mylist/${userId}/${movieId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to remove item.");
      setMyList((prev) => prev.filter((m) => m.id !== movieId));
    } catch (err) {
      console.error("Error removing movie:", err);
      alert("Could not remove movie. Please try again.");
    }
  };

  return (
    <Layout>
      <div className="mylist_container">
        <h1>My List</h1>

        {loading && <p className="status">Loading your movies...</p>}
        {error && !loading && <p className="status error">{error}</p>}

        {!loading && !error && (
          <>
            {myList.length === 0 ? (
              <p className="status">You haven’t added anything yet.</p>
            ) : (
              <div className="movie_grid">
                {myList.map((movie) => (
                  <div key={movie.id} className="movie_card">
                    <img src={movie.image} alt={movie.title} loading="lazy" />
                    <div className="info">
                      <h4>{movie.title}</h4>
                      <button
                        className="remove_btn"
                        onClick={() => removeFromList(movie.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
};

export default MyList;
