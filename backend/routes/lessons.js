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

router.patch('/:id', async(req, res) => {
    try{
        const updatedLesson = await Lesson.findByIdAndUpdate(req.params.id,req.body,{new: true, runValidators: true})
        if(!updatedLesson) {
            return res.status(404).json('Error: Lesson not found.');
        } 
        res.json({ message: 'Lesson updated successfully!', lesson: updatedLesson });
    }catch(err){
        res.status(400).json('Error: '+ err);
    }
    

});

router.delete('/:id', async(req,res) => {
    try{
        const deletedLesson = await Lesson.findByIdAndDelete(req.params.id);
        if(!deletedLesson) {
            return res.status(404).json('Error: Lesson not found.');
        } 
        res.json({ message: 'Lesson deleted successfully!', lesson: deletedLesson });
    }catch(err){
        res.status(400).json('Error: '+ err);
    }
});

// Don't forget to export
module.exports = router