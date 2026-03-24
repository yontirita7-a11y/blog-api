const Datastore = require('nedb');
const path = require('path');

const db = new Datastore({ 
  filename: path.join(__dirname, '../../data/blog.db'), 
  autoload: true 
});

db.count({}, (err, count) => {
  if (count === 0) {
    db.insert({
      titre: "Mon Parcours d'Apprentissage Web en L2",
      contenu: "Découverte de l'architecture REST et du développement Backend avec Node.js pour l'UE INF222.",
      auteur: "Yonti Tsayem",
      categorie: "Développement Web",
      tags: "api,rest,node",
      date: "2026-03-23"
    });
    console.log("✅ Article initial de Yonti Tsayem créé !");
  }
});

module.exports = db;
