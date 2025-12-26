const express = require('express');
const router = express.Router();
const controller = require('../controllers/flashcardController');

router.post('/', controller.create);         // Créer une carte
router.get('/', controller.getAll);          // Lire toutes les cartes
router.put('/:id', controller.update);       // Mettre à jour
router.delete('/:id', controller.delete);    // Supprimer

module.exports = router;
