# Script d'installation de Flask pour Windows
# Exécutez ce script dans PowerShell : .\setup_flask.ps1

Write-Host "🔍 Vérification de Python..." -ForegroundColor Cyan

# Vérifier Python
$pythonCmd = $null
if (Get-Command python -ErrorAction SilentlyContinue) {
    $pythonCmd = "python"
    Write-Host "✅ Python trouvé via 'python'" -ForegroundColor Green
} elseif (Get-Command py -ErrorAction SilentlyContinue) {
    $pythonCmd = "py"
    Write-Host "✅ Python trouvé via 'py'" -ForegroundColor Green
} else {
    Write-Host "❌ Python n'est pas installé ou n'est pas dans le PATH" -ForegroundColor Red
    Write-Host "📥 Veuillez installer Python depuis https://www.python.org/downloads/" -ForegroundColor Yellow
    Write-Host "⚠️  N'oubliez pas de cocher 'Add Python to PATH' lors de l'installation" -ForegroundColor Yellow
    exit 1
}

# Afficher la version de Python
Write-Host "`n📌 Version de Python :" -ForegroundColor Cyan
& $pythonCmd --version

# Vérifier pip
Write-Host "`n🔍 Vérification de pip..." -ForegroundColor Cyan
$pipVersion = & $pythonCmd -m pip --version 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ pip est disponible" -ForegroundColor Green
    Write-Host $pipVersion
} else {
    Write-Host "❌ pip n'est pas disponible" -ForegroundColor Red
    Write-Host "🔄 Tentative d'installation de pip..." -ForegroundColor Yellow
    & $pythonCmd -m ensurepip --upgrade
}

# Créer le dossier backend s'il n'existe pas
if (-not (Test-Path "backend")) {
    Write-Host "`n📁 Création du dossier backend..." -ForegroundColor Cyan
    New-Item -ItemType Directory -Path "backend" | Out-Null
    Write-Host "✅ Dossier backend créé" -ForegroundColor Green
}

# Créer l'environnement virtuel
Write-Host "`n🔧 Création de l'environnement virtuel..." -ForegroundColor Cyan
Set-Location backend
if (-not (Test-Path "venv")) {
    & $pythonCmd -m venv venv
    Write-Host "✅ Environnement virtuel créé" -ForegroundColor Green
} else {
    Write-Host "ℹ️  L'environnement virtuel existe déjà" -ForegroundColor Yellow
}

# Activer l'environnement virtuel
Write-Host "`n🔌 Activation de l'environnement virtuel..." -ForegroundColor Cyan
& .\venv\Scripts\Activate.ps1

# Mettre à jour pip
Write-Host "`n⬆️  Mise à jour de pip..." -ForegroundColor Cyan
python -m pip install --upgrade pip

# Installer Flask
Write-Host "`n📦 Installation de Flask..." -ForegroundColor Cyan
pip install flask flask-cors python-dotenv

# Créer requirements.txt
Write-Host "`n📝 Création de requirements.txt..." -ForegroundColor Cyan
pip freeze > requirements.txt

# Créer un fichier app.py exemple
if (-not (Test-Path "app.py")) {
    Write-Host "`n📄 Création d'un fichier app.py exemple..." -ForegroundColor Cyan
    @"
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Permet les requêtes depuis votre frontend React

@app.route('/')
def hello():
    return jsonify({'message': 'Flask backend est opérationnel!'})

@app.route('/api/health')
def health():
    return jsonify({'status': 'ok'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
"@ | Out-File -FilePath "app.py" -Encoding UTF8
    Write-Host "✅ Fichier app.py créé" -ForegroundColor Green
}

Write-Host "`n✅ Installation terminée!" -ForegroundColor Green
Write-Host "`n📋 Pour démarrer le serveur Flask :" -ForegroundColor Cyan
Write-Host "   1. cd backend" -ForegroundColor White
Write-Host "   2. .\venv\Scripts\Activate.ps1" -ForegroundColor White
Write-Host "   3. python app.py" -ForegroundColor White
Write-Host "`n🌐 Le serveur sera accessible sur http://localhost:5000" -ForegroundColor Cyan

Set-Location ..















