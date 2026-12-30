const router = require('express').Router();
const Student = require('../models/student');

// POST - Add Student
router.post('/', async (req, res) => {
    try {
        res.status(201).json(await Student.create(req.body));
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// GET - Display Students
router.get('/', async (req, res) => {
    try {
        res.json(await Student.find());
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;