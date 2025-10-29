const MyList = require('../model/MyList');

exports.getMyList = async (req, res) => {
  try {
    const list = await MyList.findOne({ userId: req.params.userId });
    res.json(list ? list.movies : []);
  } catch (err) {
    console.error('getMyList error:', err);
    res.status(500).json({ error: err.message || 'Unknown error' });
  }
};

exports.addToMyList = async (req, res) => {
  const { userId, movie } = req.body;
  try {
    let list = await MyList.findOne({ userId });
    if (!list) {
      list = new MyList({ userId, movies: [movie] });
    } else {
      if (!list.movies.some(m => m.id === movie.id)) {
        list.movies.push(movie);
      }
    }
    await list.save();
    res.json(list.movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.removeFromMyList = async (req, res) => {
  try {
    const list = await MyList.findOne({ userId: req.params.userId });
    if (list) {
      list.movies = list.movies.filter(m => m.id !== req.params.movieId);
      await list.save();
      res.json(list.movies);
    } else {
      res.status(404).json({ error: 'List not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
