const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const problemController = require('../controllers/problemController');

// All problem routes require auth
router.use(auth);

router.get('/', problemController.list);
router.get('/:id', problemController.getOne);
router.post('/', problemController.create);
router.put('/:id', problemController.update);
router.delete('/:id', problemController.delete);

module.exports = router;