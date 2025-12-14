const router = require('express').Router();
const ctrl = require('../controllers/task.controller');
const apiKey = require('../middlewares/apiKey.middleware');

router.use(apiKey);

router.post('/', ctrl.createTask);
router.get('/', ctrl.getTasks);
router.put('/:id', ctrl.updateTask);
router.delete('/:id', ctrl.deleteTask);

module.exports = router;
