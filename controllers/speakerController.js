import Speaker from '../models/Speaker.js';

// @desc    Get all speakers
// @route   GET /api/speakers
// @access  Public
export const getSpeakers = async (req, res, next) => {
  try {
    const speakers = await Speaker.find({ isActive: true })
      .sort({ order: 1, createdAt: 1 });

    res.json({
      success: true,
      count: speakers.length,
      data: speakers
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all speakers (Admin - includes inactive)
// @route   GET /api/speakers/admin
// @access  Private (Admin)
export const getAllSpeakersAdmin = async (req, res, next) => {
  try {
    const speakers = await Speaker.find()
      .sort({ order: 1, createdAt: 1 });

    res.json({
      success: true,
      count: speakers.length,
      data: speakers
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single speaker
// @route   GET /api/speakers/:id
// @access  Public
export const getSpeaker = async (req, res, next) => {
  try {
    const speaker = await Speaker.findById(req.params.id);

    if (!speaker) {
      return res.status(404).json({
        success: false,
        message: 'Speaker not found'
      });
    }

    res.json({
      success: true,
      data: speaker
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create speaker
// @route   POST /api/speakers
// @access  Private (Admin)
export const createSpeaker = async (req, res, next) => {
  try {
    // Handle image upload if present
    if (req.file) {
      req.body.imageUrl = `/uploads/${req.file.filename}`;
    }

    const speaker = await Speaker.create(req.body);

    res.status(201).json({
      success: true,
      data: speaker
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update speaker
// @route   PUT /api/speakers/:id
// @access  Private (Admin)
export const updateSpeaker = async (req, res, next) => {
  try {
    // Handle image upload if present
    if (req.file) {
      req.body.imageUrl = `/uploads/${req.file.filename}`;
    }

    const speaker = await Speaker.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!speaker) {
      return res.status(404).json({
        success: false,
        message: 'Speaker not found'
      });
    }

    res.json({
      success: true,
      data: speaker
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete speaker
// @route   DELETE /api/speakers/:id
// @access  Private (Admin)
export const deleteSpeaker = async (req, res, next) => {
  try {
    const speaker = await Speaker.findByIdAndDelete(req.params.id);

    if (!speaker) {
      return res.status(404).json({
        success: false,
        message: 'Speaker not found'
      });
    }

    res.json({
      success: true,
      message: 'Speaker deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
