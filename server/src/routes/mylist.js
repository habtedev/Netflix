const express = require('express');
const router = express.Router();
const myListController = require('../controller/myListController');

// Get My List
router.get('/:userId', myListController.getMyList);

// Add to My List
router.post('/', myListController.addToMyList);

// Remove from My List
router.delete('/:userId/:movieId', myListController.removeFromMyList);

module.exports = router;
