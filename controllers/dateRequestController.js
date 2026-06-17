const DateRequest = require('../models/DateRequest');

// Create a new date request
exports.createDateRequest = async (req, res) => {
  try {
    const { girlfriend_name, selected_date, selected_time, food_preference, date_type, mood, special_message } = req.body;
    
    const image_url = req.file ? `/uploads/${req.file.filename}` : '';
    
    const newDateRequest = new DateRequest({
      girlfriend_name,
      selected_date,
      selected_time,
      food_preference,
      date_type,
      mood,
      special_message,
      image_url
    });
    
    await newDateRequest.save();
    
    res.status(201).json({
      success: true,
      message: 'Date request created successfully!',
      data: newDateRequest
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error creating date request',
      error: error.message
    });
  }
};

// Get all date requests
exports.getAllDateRequests = async (req, res) => {
  try {
    const dateRequests = await DateRequest.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: dateRequests
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error fetching date requests',
      error: error.message
    });
  }
};

// Get a single date request by ID
exports.getDateRequestById = async (req, res) => {
  try {
    const { id } = req.params;
    const dateRequest = await DateRequest.findById(id);
    
    if (!dateRequest) {
      return res.status(404).json({
        success: false,
        message: 'Date request not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: dateRequest
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error fetching date request',
      error: error.message
    });
  }
};

// Update date request status
exports.updateDateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const updatedDateRequest = await DateRequest.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    
    if (!updatedDateRequest) {
      return res.status(404).json({
        success: false,
        message: 'Date request not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Date request status updated successfully!',
      data: updatedDateRequest
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error updating date request',
      error: error.message
    });
  }
};

// Delete a date request
exports.deleteDateRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedDateRequest = await DateRequest.findByIdAndDelete(id);
    
    if (!deletedDateRequest) {
      return res.status(404).json({
        success: false,
        message: 'Date request not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Date request deleted successfully!'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error deleting date request',
      error: error.message
    });
  }
};
