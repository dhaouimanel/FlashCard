const Flashcard = require('../models/Flashcard');


exports.create = async (req, res) => {
  try {
    const newCard = new Flashcard(req.body);
    await newCard.save();
    res.status(201).json(newCard);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


exports.getAll = async (req, res) => {
  try {
    const cards = await Flashcard.find().sort({ createdAt: -1 });
    res.status(200).json(cards);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.update = async (req, res) => {
  try {
    const updated = await Flashcard.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Carte introuvable' });
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


exports.delete = async (req, res) => {
  try {
    const deleted = await Flashcard.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Carte introuvable' });
    res.status(200).json({ message: 'Carte supprimée ✅' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
