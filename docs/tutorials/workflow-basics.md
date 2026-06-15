---
sidebar_position: 3
---

# Automatiser des tâches avec les workflows

**Public : Utilisateurs non-techniciens** | Temps : ~20 minutes

Un workflow est une séquence d'actions automatisées. Créez des assistants qui travaillent pour vous, 24h/24.

---

## Qu'est-ce qu'un workflow ?

Un workflow est comme une **recette de cuisine** : une série d'étapes que votre agent exécute automatiquement.

**Exemple concret :**
1. 📧 Un email arrive
2. 🤖 L'agent lit l'email
3. 📋 Il crée une tâche dans votre todo-list
4. 📅 Il ajoute un événement au calendrier si nécessaire
5. ✅ Il vous envoie un résumé

---

## Étape 1 : Accéder aux Workflows

1. Ouvrez **Genesis AI**
2. Cliquez sur l'onglet **Workflows** (icône de diagramme)
3. Cliquez sur **Nouveau workflow**

---

## Étape 2 : Créer votre premier workflow

### Choisir un déclencheur (quand ?)

Sélectionnez ce qui démarre votre workflow :

| Déclencheur | Description |
|-------------|-------------|
| 📅 Planification | À heure fixe (ex. tous les jours à 9h) |
| 📧 Événement | Quand quelque chose se produit (ex. nouvel email) |
| 🗣 Commande vocale | Quand vous dites une phrase clé |
| 📱 Manuel | Quand vous appuyez sur un bouton |

### Ajouter des actions (quoi faire ?)

Ajoutez une ou plusieurs actions :

1. Cliquez sur **+ Ajouter une action**
2. Choisissez parmi les actions disponibles
3. Configurez les paramètres

**Exemple : Résumé quotidien**

```
DÉCLENCHEUR : Tous les jours à 8h
ACTIONS :
  1. Lire les emails non lus
  2. Résumer les emails importants
  3. Vérifier le calendrier du jour
  4. Envoyer un résumé par notification
```

---

## Étape 3 : Tester votre workflow

1. Cliquez sur **Tester**
2. Le workflow s'exécute avec des données simulées
3. Vérifiez que chaque étape fonctionne correctement
4. Si une étape échoue, ajustez les paramètres

---

## Étape 4 : Activer le workflow

Quand tout fonctionne :

1. Cliquez sur **Activer**
2. Votre workflow est maintenant en service ! 🎉
3. Vous recevrez une notification à chaque exécution

---

## Exemples de workflows utiles

| Workflow | Déclencheur | Actions |
|----------|-------------|---------|
| 📰 Veille techno | Chaque matin | Analyser les actualités → Résumer → Envoyer |
| 📊 Rapport hebdo | Chaque lundi | Collecter données → Générer graphique → Email |
| 🛒 Liste de courses | "Je dois acheter" | Créer note → Ajouter à la todo-list |
| 💰 Suivi budget | Chaque semaine | Analyser dépenses → Comparer budget → Alerter |

---

## Prochaines étapes

- 📱 **Tutoriel** : [Synchroniser entre vos appareils](/docs/tutorials/cross-device-sync)
- 🌍 **Tutoriel** : [Publier sur le Marketplace](/docs/tutorials/marketplace-publish)
- 📖 Consultez la [documentation avancée](/docs/advanced/workflow-patterns)
