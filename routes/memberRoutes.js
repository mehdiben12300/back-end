const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const memberController = require("../controllers/memberController")
// Route pour l'inscription : POST http://localhost:3005/api/members/signup
router.post('/signup', authController.signup);

// Route pour la connexion : POST http://localhost:3005/api/members/signin
router.post('/signin', authController.signin);
router.get("/", memberController.getMembers);
// Route pour modifier un membre : PATCH /api/members/:id
router.patch('/:id', memberController.updateMember);

// Route pour supprimer un membre : DELETE /api/members/:id
router.delete('/:id', memberController.deleteMember);

module.exports = router;