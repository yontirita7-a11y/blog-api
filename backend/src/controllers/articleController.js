const db = require('../models/db');

// GET /api/articles (Liste complète + filtres)
exports.getAllArticles = (req, res) => {
  const { categorie, auteur } = req.query;
  let filter = {};

  if (categorie) filter.categorie = categorie;
  if (auteur) filter.auteur = auteur;

  db.find(filter, (err, docs) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json({ articles: docs });
  });
};

// GET /api/articles/search?query=texte
exports.searchArticles = (req, res) => {
  const searchText = req.query.query;
  if (!searchText) return res.status(400).json({ message: "Le paramètre query est obligatoire." });

  // Recherche insensible à la casse (regex)
  const regex = new RegExp(searchText, 'i');
  
  db.find({ $or: [{ titre: regex }, { contenu: regex }] }, (err, docs) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json({ articles: docs });
  });
};

// GET /api/articles/:id
exports.getArticleById = (req, res) => {
  db.findOne({ _id: req.params.id }, (err, doc) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!doc) return res.status(404).json({ message: "Article non trouvé" });
    res.status(200).json(doc);
  });
};

// POST /api/articles
exports.createArticle = (req, res) => {
  const { titre, contenu, auteur, categorie, tags } = req.body;
  if (!titre || !auteur || !contenu) {
    return res.status(400).json({ message: "Le titre, le contenu et l'auteur sont obligatoires." });
  }

  const date = new Date().toISOString().split('T')[0];
  const newArticle = { titre, contenu, auteur, categorie, tags, date };

  db.insert(newArticle, (err, addedDoc) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Article créé avec succès !", id: addedDoc._id });
  });
};

// PUT /api/articles/:id
exports.updateArticle = (req, res) => {
  const { titre, contenu, categorie, tags } = req.body;
  
  let updateData = {};
  if (titre) updateData.titre = titre;
  if (contenu) updateData.contenu = contenu;
  if (categorie) updateData.categorie = categorie;
  if (tags) updateData.tags = tags;

  db.update({ _id: req.params.id }, { $set: updateData }, {}, (err, numReplaced) => {
    if (err) return res.status(500).json({ error: err.message });
    if (numReplaced === 0) return res.status(404).json({ message: "Article non trouvé" });
    res.status(200).json({ message: "Article mis à jour avec succès !" });
  });
};

// DELETE /api/articles/:id
exports.deleteArticle = (req, res) => {
  db.remove({ _id: req.params.id }, {}, (err, numRemoved) => {
    if (err) return res.status(500).json({ error: err.message });
    if (numRemoved === 0) return res.status(404).json({ message: "Article non trouvé" });
    res.status(200).json({ message: "Article supprimé avec succès !" });
  });
};
