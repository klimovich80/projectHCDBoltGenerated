import express from 'express';
import Horse from '../models/Horse.js';
const router = express.Router();

// Get all horses
router.get('/', async (req, res) => {
  try {
    const { search, status, experienceLevel } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { breed: { $regex: search, $options: 'i' } }
      ];
    }

    if (status) {
      query.status = status;
    }

    if (experienceLevel) {
      query.experienceLevel = experienceLevel;
    }

    const horses = await Horse.find(query).sort({ createdAt: -1 });
    res.json(horses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single horse
router.get('/:id', async (req, res) => {
  try {
    const horse = await Horse.findById(req.params.id);
    if (!horse) {
      return res.status(404).json({ message: 'Horse not found' });
    }
    res.json(horse);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new horse
router.post('/', async (req, res) => {
  try {
    const horse = new Horse(req.body);
    const savedHorse = await horse.save();
    res.status(201).json(savedHorse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update horse
router.put('/:id', async (req, res) => {
  try {
    const horse = await Horse.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!horse) {
      return res.status(404).json({ message: 'Horse not found' });
    }
    res.json(horse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete horse
router.delete('/:id', async (req, res) => {
  try {
    const horse = await Horse.findByIdAndDelete(req.params.id);
    if (!horse) {
      return res.status(404).json({ message: 'Horse not found' });
    }
    res.json({ message: 'Horse deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;