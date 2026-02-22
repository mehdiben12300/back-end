const Member = require('../models/Member');

// Récupérer tous les membres
exports.getMembers = async (req, res) => {
    try {
        const members = await Member.find();
        return res.status(200).json(members);
    } catch (error) {
        return res.status(500).json({ message: "Erreur serveur lors de la récupération" });
    }
};

// Supprimer un membre
exports.deleteMember = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedMember = await Member.findByIdAndDelete(id);

        if (!deletedMember) {
            return res.status(404).json({ message: "Membre non trouvé" });
        }

        return res.status(200).json({ message: "Membre supprimé avec succès" });
    } catch (error) {
        return res.status(500).json({ message: "Erreur lors de la suppression" });
    }
};

// Modifier un membre
exports.updateMember = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;

        // { new: true } permet de renvoyer l'objet modifié et non l'ancien
        const updatedMember = await Member.findByIdAndUpdate(id, updatedData, { new: true });

        if (!updatedMember) {
            return res.status(404).json({ message: "Membre non trouvé" });
        }

        return res.status(200).json(updatedMember);
    } catch (error) {
        return res.status(500).json({ message: "Erreur lors de la mise à jour" });
    }
};

// Inscription (Signup) - Si vous ne l'avez pas déjà
exports.signup = async (req, res) => {
    try {
        const newMember = new Member(req.body);
        await newMember.save();
        return res.status(201).json(newMember);
    } catch (error) {
        return res.status(400).json({ message: "Erreur lors de la création du membre" });
    }
};