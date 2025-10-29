const mongoose = require('mongoose');

const MyListSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  movies: [
    {
      id: String,
      title: String,
      image: String,
    }
  ]
});

module.exports = mongoose.model('MyList', MyListSchema);