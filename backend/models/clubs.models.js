import mongoose from "mongoose";

const clubSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Club name is required"],
        trim: true
    },
    motto: {
        type: String,
        required: [true, "Motto is required"],
        trim: true
    },
    contact: {
        type: String,
        required: [true, "Contact information is required"],
        trim: true
    },
    tags: [{
        type: String,
        enum: ['Academic', 'Arts', 'Business', 'Cultural', 'Health', 'Leadership Service'],
        trim: true
    }],
    events: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event'
    }],
    memberCount: {
        type: Number,
        default: 0
    },
    whatsappLink: {
        type: String,
        trim: true,
        default: ''
    },
    telegramLink: {
        type: String,
        trim: true,
        default: ''
    },
    priority: {
        type: String,
        enum: ['High', 'Medium', 'Low'],
        default: 'Medium'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Club = mongoose.model('Club', clubSchema);
export default Club;
