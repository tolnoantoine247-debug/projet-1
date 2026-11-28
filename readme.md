# Classification des maladies cardiaques

Ce projet apprend à un ordinateur à reconnaître si une personne est susceptible d’avoir une maladie cardiaque à partir de ses informations médicales.

Le travail utilise deux méthodes :

- **Arbre de décision** : le modèle prend une décision en suivant une suite de questions.
- **Forêt aléatoire** : plusieurs arbres donnent chacun un avis, puis les résultats sont regroupés.

Le projet est présenté dans le notebook `02_Heart_Arbre_Decision_Foret_Aleatoire_Classification.ipynb`.

## Objectif

Comparer un arbre de décision et une forêt aléatoire afin de trouver le modèle qui prédit le mieux la présence d’une maladie cardiaque.

Le notebook suit ces étapes :

1. charger les données ;
2. vérifier les informations disponibles ;
3. préparer les données ;
4. entraîner les modèles ;
5. mesurer leurs résultats ;
6. comparer les modèles.

## Les données

Le fichier utilisé doit être placé ici :

```text
data/Base_Maladie_Cardiaque.csv
```

Chaque ligne représente une personne. Chaque colonne contient une information médicale.

La colonne `target` indique le résultat à prédire :

- `0` : pas de maladie cardiaque ;
- `1` : présence d’une maladie cardiaque.

Exemples d’informations utilisées :

| Colonne | Signification |
|---|---|
| `age` | Âge de la personne |
| `sex` | Sexe |
| `cp` | Type de douleur dans la poitrine |
| `trestbps` | Pression artérielle au repos |
| `chol` | Taux de cholestérol |
| `thalach` | Fréquence cardiaque maximale |
| `exang` | Douleur pendant un exercice |
| `oldpeak` | Modification du cœur après effort |
| `target` | Résultat à prédire |

## Préparation des données

Les données sont séparées en deux parties :

- 80 % pour l’apprentissage ;
- 20 % pour le test.

Les modèles n’ont pas accès aux réponses pendant le test. Cela permet de vérifier s’ils savent prédire correctement sur des données qu’ils n’ont jamais vues.

Les variables contenant du texte ou des catégories sont transformées en valeurs numériques grâce à `OneHotEncoder`.

## Les modèles

### Arbre de décision

Un arbre de décision prend des décisions comme une suite de questions.

Exemple simplifié :

```text
L’âge est-il supérieur à 55 ans ?
├── Oui : le risque peut être plus élevé
└── Non : le risque peut être plus faible
```

Ce modèle est facile à comprendre et son arbre peut être affiché sous forme graphique.

### Forêt aléatoire

Une forêt aléatoire utilise plusieurs arbres de décision. Chaque arbre propose une réponse, puis la réponse la plus fréquente est retenue.

Cette méthode est généralement plus stable qu’un seul arbre.

Le notebook a testé les principaux réglages suivants :

- `n_estimators` : nombre d’arbres ;
- `max_depth` : profondeur maximale des arbres ;
- `max_features` : nombre de variables utilisées à chaque séparation ;
- `min_samples_split` : nombre minimum d’exemples nécessaire pour créer une séparation.

Dans l’exécution enregistrée, `GridSearchCV` a trouvé comme meilleurs réglages :

- `n_estimators` : 300 ;
- `max_depth` : 2.

## Comment les résultats sont mesurés

- **Accuracy** : pourcentage de bonnes prédictions ;
- **Precision** : sur les personnes prédites malades, combien le sont réellement ;
- **Recall** : sur les personnes réellement malades, combien ont été détectées ;
- **F1-score** : équilibre entre la précision et le rappel ;
- **Matrice de confusion** : détails des prédictions correctes et incorrectes ;
- **Courbe ROC** : capacité du modèle à distinguer les deux résultats.

## Structure du projet

```text
projet1/
├── 02_Heart_Arbre_Decision_Foret_Aleatoire_Classification.ipynb
├── readme.md
└── data/
    └── Base_Maladie_Cardiaque.csv
```

## Installation

Python doit être installé sur l’ordinateur.

Ouvrez un terminal dans le dossier du projet et tapez :

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install pandas numpy matplotlib seaborn scikit-learn jupyter
```

## Exécuter le projet

Dans le terminal, tapez :

```powershell
jupyter notebook
```

Ouvrez ensuite :

```text
02_Heart_Arbre_Decision_Foret_Aleatoire_Classification.ipynb
```

Exécutez les cellules une par une, de haut en bas.
