const Workout = require('../models/Workout');
const requireAuth = require('../Middleware/auth');

const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find();
    if (!workouts || workouts.length === 0) {
      return res.status(404).json({ message: 'No workouts found' });
    }
    res.status(200).json(workouts);
  } catch (error) {
    console.error('Error fetching workouts:', error);
    res.status(500).json({ message: 'Something went wrong', error });
  }
};

const createWorkout = async (req, res) => {
  try {
    const { workoutType, name, description, imageURL } = req.body;
    if (!workoutType || !name || !description || !imageURL) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const newWorkout = new Workout({ workoutType, name, description, imageURL });
    await newWorkout.save();
    res.status(201).json(newWorkout);
  } catch (error) {
    console.error('Error creating workout:', error);
    res.status(500).json({ message: 'Something went wrong', error });
  }
};

const createBatchWorkouts = async (req, res) => {
  try {
    const workouts = req.body;

    // 1. Basic Validation: Ensure input is an array
    if (!Array.isArray(workouts) || workouts.length === 0) {
      return res.status(400).json({ message: 'Input must be a non-empty array of workouts' });
    }

    // 2. Data Validation: Check all fields (optional, Mongoose schema handles this too)
    for (const workout of workouts) {
      const { workoutType, name, description, imageURL } = workout;
      if (!workoutType || !name || !description || !imageURL) {
        return res.status(400).json({ message: 'All fields are required for every workout' });
      }
    }

    // 3. Batch Insert
    const createdWorkouts = await Workout.insertMany(workouts);

    // 4. Send ONE response after everything is done
    res.status(201).json(createdWorkouts);

  } catch (error) {
    console.error('Error creating workouts:', error);
    res.status(500).json({ message: 'Something went wrong', error });
  }
};

const getWorkoutsbyType = async (req, res) => {
  let { type } = req.params;

  // Safety check: ensure type exists before trimming
  if (!type) {
    return res.status(400).json({ message: 'Type parameter is required' });
  }

  type = type.trim();

  console.log('Searching for workout type:', type);

  try {
    // FIX: Use $regex with 'i' flag for case-insensitive matching
    // ^ and $ anchor the search to ensure "chest" doesn't match "chest press" if you want exact word only
    const workouts = await Workout.find({
      workoutType: { $regex: new RegExp(`^${type}$`, 'i') }
    });

    console.log(`Found ${workouts.length} workouts`);

    if (!workouts || workouts.length === 0) {
      return res.status(404).json({ message: `No workouts found for type: ${type}` });
    }

    res.status(200).json(workouts);
  } catch (error) {
    console.error('Error fetching workouts by type:', error);
    res.status(500).json({ message: 'Something went wrong', error });
  }
};


module.exports = { getWorkouts, createWorkout, getWorkoutsbyType, createBatchWorkouts };
