const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

router.get('/', async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

router.post('/', async (req, res) => {
  const { name, course, age, city } = req.body;
  if (!name || !course) {
    return res.status(400).json({ error: 'Name and course are required.' });
  }
  const student = new Student({ name, course, age, city });
  await student.save();
  res.status(201).json(student);
});

router.put('/:id', async (req, res) => {
  const { name, course, age, city } = req.body;
  if (!name || !course) {
    return res.status(400).json({ error: 'Name and course are required.' });
  }
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    { name, course, age, city },
    { new: true }
  );
  if (!student) {
    return res.status(404).json({ error: 'Student not found.' });
  }
  res.json(student);
});

router.delete('/:id', async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) {
    return res.status(404).json({ error: 'Student not found.' });
  }
  res.json({ message: 'Student deleted successfully.' });
});

module.exports = router;
