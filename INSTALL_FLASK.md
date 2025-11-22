# Guide d'installation de Flask dans Cursor

## 📋 Prérequis : Installer Python et pip

### Option 1 : Installer Python depuis python.org (Recommandé)

1. **Télécharger Python** :
   - Allez sur https://www.python.org/downloads/
   - Téléchargez la dernière version de Python (3.11 ou 3.12)
   - ⚠️ **IMPORTANT** : Cochez la case "Add Python to PATH" lors de l'installation

2. **Vérifier l'installation** :
   ```powershell
   python --version
   pip --version
   ```

### Option 2 : Installer via Microsoft Store

1. Ouvrez le Microsoft Store
2. Recherchez "Python 3.12" ou "Python 3.11"
3. Installez-le
4. Redémarrez votre terminal

### Option 3 : Utiliser py launcher (Windows)

Si vous avez déjà Python installé mais pas dans le PATH :
```powershell
py --version
py -m pip --version
```

## 🚀 Installation de Flask

Une fois Python et pip installés, suivez ces étapes :

### 1. Créer un environnement virtuel (Recommandé)

```powershell
# Créer un environnement virtuel
python -m venv venv

# Activer l'environnement virtuel (Windows PowerShell)
.\venv\Scripts\Activate.ps1

# Si vous avez une erreur d'exécution de script, exécutez d'abord :
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### 2. Installer Flask

```powershell
# Avec l'environnement virtuel activé
pip install flask

# Ou installer plusieurs packages utiles
pip install flask flask-cors python-dotenv
```

### 3. Créer un fichier requirements.txt

```powershell
pip freeze > requirements.txt
```

## 📁 Structure recommandée pour votre projet

```
math-assistant/
├── frontend/          # Votre code React actuel
│   ├── src/
│   └── package.json
├── backend/           # Nouveau dossier pour Flask
│   ├── app.py
│   ├── requirements.txt
│   └── .env
└── README.md
```

## 🔧 Configuration dans Cursor

1. **Ouvrir un terminal intégré** : `Ctrl + `` (backtick)
2. **Naviguer vers le dossier backend** : `cd backend`
3. **Activer l'environnement virtuel** : `.\venv\Scripts\Activate.ps1`
4. **Installer Flask** : `pip install flask`

## ✅ Vérifier l'installation

Créez un fichier `test_flask.py` :

```python
from flask import Flask

app = Flask(__name__)

@app.route('/')
def hello():
    return 'Flask est installé correctement!'

if __name__ == '__main__':
    app.run(debug=True)
```

Exécutez :
```powershell
python test_flask.py
```

Ouvrez http://localhost:5000 dans votre navigateur.

## 🆘 Dépannage

### Problème : "pip n'est pas reconnu"
- Vérifiez que Python est dans votre PATH
- Réinstallez Python en cochant "Add Python to PATH"
- Utilisez `py -m pip` au lieu de `pip`

### Problème : "Python n'est pas reconnu"
- Installez Python depuis python.org
- Redémarrez votre terminal après l'installation
- Vérifiez avec `py --version`

### Problème : Erreur d'exécution de script PowerShell
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```















