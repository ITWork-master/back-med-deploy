const express = require('express');
const router = express.Router();
const rendezvousController = require('../controllers/rendezvous.controller');
const authenticate = require('../middlewares/auth.middleware');

router.post('/create', authenticate, rendezvousController.createRendezVous);
router.get('/', authenticate, rendezvousController.getRendezVous);
router.put('/:id', authenticate, rendezvousController.updateRendezVous);
router.delete('/:id', authenticate, rendezvousController.deleteRendezVous);

module.exports = router;