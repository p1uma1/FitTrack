const express = require('express');
const { getWorkouts, createWorkout, getWorkoutsbyType, createBatchWorkouts } = require('../controllers/workoutController');
const router = express.Router();

// Define your routes here
router.get('/', getWorkouts);
router.post('/', createWorkout);
router.post('/batch', createBatchWorkouts);
router.get('/:type', getWorkoutsbyType);

module.exports = router;
