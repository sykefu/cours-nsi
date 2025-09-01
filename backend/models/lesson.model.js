const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const lessonSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    type: {
        type: String,
        required: true,
        enum: ['pdf', 'html', 'video']
    },
    description:{
        type: String
    },
    visible: {
        type: Boolean,
        required: true,
        default: true
    },
    filePath: {
        type: String,
        required: true //function() { return this.type === 'pdf' || this.type === 'video';}
    }
},
{
    timestamps: true,
});

const Lesson = mongoose.model('Lesson', lessonSchema);

module.exports = Lesson;