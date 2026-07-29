const mongoose = require('mongoose');

const globalNotificationSchema = new mongoose.Schema({
    message: { 
        type: String, 
        required: true 
    },
    isActive: { 
        type: Boolean, 
        default: true 
    },
    type: { 
        type: String, 
        enum: ['info', 'warning', 'success', 'error'], 
        default: 'info' 
    },
    createdBy: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User' 
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('GlobalNotification', globalNotificationSchema);
