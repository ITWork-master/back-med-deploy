const express = require('express');
const router = express.Router();
const gardeController = require('../controllers/garde.controller');
const authenticate = require("../middlewares/auth.middleware.js");

router.post('/create', authenticate, gardeController.createGarde);
router.get('/', authenticate, gardeController.getGardes);
router.put('/:id', authenticate, gardeController.updateGarde);
router.delete('/:id', authenticate, gardeController.deleteGarde);

module.exports = router;