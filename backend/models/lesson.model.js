const mongoos = require('mongoose');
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
        required: function() { return this.type === 'pdf' || this.type === 'video';}
    },
    content: {
      type: String,
      required: function() { return this.type === 'html'; } // Content is required for HTML type
    },
},
{
    timestamps: true,
});

const Lesson = mongoose.model('Lesson', lessonSchema);

module.exports = Lesson;