## Cryptage — César, Vernam & Vigenère

Application web Flask permettant de chiffrer et déchiffrer des messages en utilisant les algorithmes classiques **César**, **Vernam** et **Vigenère**.

L’interface web moderne permet de :
- **Choisir l’algorithme** (César, Vernam, Vigenère)
- **Sélectionner l’action** (chiffrement ou déchiffrement)
- **Saisir le texte clair ou chiffré**
- **Saisir la clé** adaptée à l’algorithme
- **Obtenir instantanément le résultat** via le serveur Flask

---

## 1. Technologies utilisées

- **Python 3**
- **Flask**
- **HTML / CSS / JavaScript**

---

## 2. Installation

1. Cloner le dépôt :

```bash
git clone https://github.com/assouamine/Cryptage.git
cd Cryptage
```

2. (Optionnel) Créer un environnement virtuel :

```bash
python -m venv .venv
.venv\Scripts\activate  # sous Windows
```

3. Installer les dépendances :

```bash
pip install flask
```

---

## 3. Lancer l’application

Dans un terminal ouvert à la racine du projet :

```bash
python app.py
```

Par défaut, l’application tourne en local sur :

```text
http://127.0.0.1:5000
```

Ouvrez cette URL dans votre navigateur.

---

## 4. Utilisation de l’interface

- **Algorithme**
  - **César** : décalage sur l’alphabet (A–Z)
  - **Vernam** : chiffrement par XOR sur clé de même longueur
  - **Vigenère** : clé alphabétique répétée pour couvrir tout le texte

- **Action**
  - **Chiffrement** : texte clair → texte chiffré
  - **Déchiffrement** : texte chiffré → texte clair

- **Contraintes de saisie**
  - Texte : lettres majuscules **A–Z** uniquement (pas d’accents, chiffres ou symboles)
  - Clé :
    - **César** : nombre entier (ex. `3`)
    - **Vernam** : lettres A–Z, **même longueur** que le texte
    - **Vigenère** : lettres A–Z, répétées automatiquement si nécessaire

- Cliquer sur **« Exécuter »** pour lancer le calcul.  
  Le résultat s’affiche dans le panneau de droite, avec un bouton pour **copier** le texte chiffré/déchiffré.

---

## 5. Structure du projet

```text
app.py              # Application Flask (routes et API)
crypto_logic.py     # Implémentation des algorithmes de chiffrement
templates/
  └── index.html    # Interface web principale
static/
  ├── style.css     # Styles de l’interface
  └── script.js     # Logique côté client (fetch vers /process)
firstProject_cesar_vernam.ipynb  # Notebook exploratoire (optionnel)
README.md
```

---

## 6. API (JSON)

L’interface web communique avec le backend via l’endpoint :

- **POST** `/process`

Corps JSON attendu :

```json
{
  "algorithm": "cesar" | "vernam" | "vigenere",
  "action": "chiffrement" | "dechiffrement",
  "texte": "TEXTEENMAJUSCULES",
  "cle": "CLE"
}
```

Réponse en cas de succès :

```json
{
  "resultat": "TEXTECHIFFREOUDECHIFFRE"
}
```

En cas d’erreur de validation, une réponse JSON contenant un champ `error` et un code HTTP 400 est renvoyée.

---

## 7. Licence & contributions

Ce projet est destiné à des fins **pédagogiques** en cryptographie classique.  
Les contributions (issues, pull requests) sont les bienvenues pour améliorer l’interface, ajouter des tests ou de nouveaux algorithmes.
