const { createTask, fetchAllTask, updateTaskById, deleteTaskById } = require('../Controllers/TaskController');

const router = require('express').Router();

// to get all tasks
 router.get('/',fetchAllTask)

 router.post('/',createTask);

 router.put('/:id',updateTaskById);
 
 router.delete('/:id',deleteTaskById);


module.exports = router;