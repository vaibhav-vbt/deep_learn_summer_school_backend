import Registration from '../models/Registration.js';

// @desc    Create registration
// @route   POST /api/registrations
// @access  Private (Student)
export const createRegistration = async (req, res, next) => {
  try {
    // Check if user already has a registration
    const existingRegistration = await Registration.findOne({ user: req.user._id });
    if (existingRegistration) {
      return res.status(400).json({
        success: false,
        message: 'You have already submitted a registration'
      });
    }

    // Get file paths from uploaded files
    const paymentProofUrl = req.files?.paymentProof?.[0]?.filename || '';
    const identityProofUrl = req.files?.identityProof?.[0]?.filename || '';

    if (!paymentProofUrl || !identityProofUrl) {
      return res.status(400).json({
        success: false,
        message: 'Both payment proof and identity proof are required'
      });
    }

    // Create registration
    const registration = await Registration.create({
      user: req.user._id,
      ...req.body,
      areasOfInterest: JSON.parse(req.body.areasOfInterest || '[]'),
      hasDeepLearningExperience: req.body.hasDeepLearningExperience === 'true',
      paymentProofUrl,
      identityProofUrl
    });

    res.status(201).json({
      success: true,
      data: registration
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user's registration
// @route   GET /api/registrations/me
// @access  Private (Student)
export const getMyRegistration = async (req, res, next) => {
  try {
    const registration = await Registration.findOne({ user: req.user._id });

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'No registration found'
      });
    }

    res.json({
      success: true,
      data: registration
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all registrations (Admin)
// @route   GET /api/registrations
// @access  Private (Admin)
export const getAllRegistrations = async (req, res, next) => {
  try {
    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    // Filtering
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.designation) {
      filter.designation = req.query.designation;
    }

    // Search by name (from User)
    let registrations;
    let total;

    if (req.query.search) {
      // First find users matching the search
      const User = (await import('../models/User.js')).default;
      const users = await User.find({
        name: { $regex: req.query.search, $options: 'i' }
      }).select('_id');
      
      filter.user = { $in: users.map(u => u._id) };
    }

    total = await Registration.countDocuments(filter);
    registrations = await Registration.find(filter)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      data: registrations,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update registration status (Admin)
// @route   PATCH /api/registrations/:id/status
// @access  Private (Admin)
export const updateRegistrationStatus = async (req, res, next) => {
  try {
    const { status, adminNotes } = req.body;

    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const registration = await Registration.findByIdAndUpdate(
      req.params.id,
      { status, adminNotes },
      { new: true, runValidators: true }
    ).populate('user', 'name email');

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }

    res.json({
      success: true,
      data: registration
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single registration (Admin)
// @route   GET /api/registrations/:id
// @access  Private (Admin)
export const getRegistration = async (req, res, next) => {
  try {
    const registration = await Registration.findById(req.params.id)
      .populate('user', 'name email');

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }

    res.json({
      success: true,
      data: registration
    });
  } catch (error) {
    next(error);
  }
};
