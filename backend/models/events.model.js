import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"],
        trim: true
    },
    description: {
        type: String,
        required: [true, "Description is required"],
        trim: true
    },
    date: {
        type: Date,
        required: [true, "Date is required"]
    },
    time: {
        type: String,
        required: [true, "Time is required"],
        trim: true
    },
    venue: {
        type: String,
        required: [true, "Venue is required"],
        trim: true
    },
    regLink: {
        type: String,
        required: [true, "Registration link is required"],
        trim: true
    },
    joinCount: {
        type: Number,
        default: 0
    },
    tags: [{
        type: String,
        enum: ['workshop', 'seminar', 'competition', 'social', 'cultural', 'sports'],
        trim: true
    }],
    contact: {
        type: String,
        required: [true, "Contact information is required"],
        trim: true
    },
    club: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Club',
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    expectedAudienceSize: {
        type: Number,
        default: 0
    },
    manualPriority: {
        type: Number,
        min: 1,
        max: 10,
        default: 5
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Event = mongoose.model('Event', eventSchema);

export default Event;