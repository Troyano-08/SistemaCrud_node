const express = require('express');
const controller = require('../controllers/serviciosController');

const router = express.Router();

router.get('/', controller.index);
router.get('/create', controller.createForm);
router.post('/', controller.create);
router.get('/edit/:id', controller.editForm);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
