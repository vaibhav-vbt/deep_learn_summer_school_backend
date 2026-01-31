import Schedule from '../models/Schedule.js';

// @desc    Get active schedule
// @route   GET /api/schedule
// @access  Public
export const getSchedule = async (req, res, next) => {
  try {
    const schedule = await Schedule.findOne({ isActive: true });
    
    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'No active schedule found'
      });
    }

    res.json({
      success: true,
      data: schedule
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all schedules (Admin)
// @route   GET /api/schedule/admin
// @access  Private (Admin)
export const getAllSchedules = async (req, res, next) => {
  try {
    const schedules = await Schedule.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: schedules
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create schedule
// @route   POST /api/schedule
// @access  Private (Admin)
export const createSchedule = async (req, res, next) => {
  try {
    // Deactivate other schedules if this one is active
    if (req.body.isActive) {
      await Schedule.updateMany({}, { isActive: false });
    }

    const schedule = await Schedule.create(req.body);

    res.status(201).json({
      success: true,
      data: schedule
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update schedule
// @route   PUT /api/schedule/:id
// @access  Private (Admin)
export const updateSchedule = async (req, res, next) => {
  try {
    // Deactivate other schedules if this one is being set active
    if (req.body.isActive) {
      await Schedule.updateMany({ _id: { $ne: req.params.id } }, { isActive: false });
    }

    const schedule = await Schedule.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'Schedule not found'
      });
    }

    res.json({
      success: true,
      data: schedule
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete schedule
// @route   DELETE /api/schedule/:id
// @access  Private (Admin)
export const deleteSchedule = async (req, res, next) => {
  try {
    const schedule = await Schedule.findByIdAndDelete(req.params.id);

    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'Schedule not found'
      });
    }

    res.json({
      success: true,
      message: 'Schedule deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add week to schedule
// @route   POST /api/schedule/:id/weeks
// @access  Private (Admin)
export const addWeek = async (req, res, next) => {
  try {
    const schedule = await Schedule.findById(req.params.id);

    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'Schedule not found'
      });
    }

    schedule.weeks.push(req.body);
    await schedule.save();

    res.status(201).json({
      success: true,
      data: schedule
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update week in schedule
// @route   PUT /api/schedule/:id/weeks/:weekIndex
// @access  Private (Admin)
export const updateWeek = async (req, res, next) => {
  try {
    const schedule = await Schedule.findById(req.params.id);

    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'Schedule not found'
      });
    }

    const weekIndex = parseInt(req.params.weekIndex);
    if (weekIndex < 0 || weekIndex >= schedule.weeks.length) {
      return res.status(400).json({
        success: false,
        message: 'Invalid week index'
      });
    }

    schedule.weeks[weekIndex] = { ...schedule.weeks[weekIndex].toObject(), ...req.body };
    await schedule.save();

    res.json({
      success: true,
      data: schedule
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete week from schedule
// @route   DELETE /api/schedule/:id/weeks/:weekIndex
// @access  Private (Admin)
export const deleteWeek = async (req, res, next) => {
  try {
    const schedule = await Schedule.findById(req.params.id);

    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: 'Schedule not found'
      });
    }

    const weekIndex = parseInt(req.params.weekIndex);
    if (weekIndex < 0 || weekIndex >= schedule.weeks.length) {
      return res.status(400).json({
        success: false,
        message: 'Invalid week index'
      });
    }

    schedule.weeks.splice(weekIndex, 1);
    await schedule.save();

    res.json({
      success: true,
      data: schedule
    });
  } catch (error) {
    next(error);
  }
};
