// Imports
const router = require('express').Router();
let Lesson = require('../models/lesson.model');
//Routes
// GET ALL LESSONS
router.get('/', async (req, res) => {
    try{
        const lessons = await Lesson.find();
        res.json(lessons)
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
});


// GET ALL LESSONS
router.get('/', async (req, res) => {
    try{
        const lessons = await Lesson.find();
        res.json(lessons)
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
});
// GET VISIBLE LESSONS
router.get('/public', async (req, res) => {
    try{
        const lessons = await Lesson.find({visible: true});
        res.json(lessons)
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
});

router.post('/', async (req, res) => {
    try{
        const newLesson = new Lesson({
            title: req.body.title,
            type: req.body.type,
            description: req.body.description,
            visible: req.body.visible,
            filePath: req.body.filePath,
            content: req.body.content,
        });
        await newLesson.save();
        //201 is 'created' success.
        res.status(201).json('Lesson added successfully!');
    } catch (err){
        res.status(400).json('Error: ' + err);
    }
});


// Don't forget to export
module.exports = router