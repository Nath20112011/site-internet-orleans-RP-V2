# Emergency Hamburg - Site Web Roblox RP

## 🎮 À propos
Ceci est le site web officiel du serveur Emergency Hamburg, un serveur Roblox de roleplay immersif où vous pouvez incarner différents rôles : police, pompiers, ambulances, criminels, etc.

## 📋 Fonctionnalités

✅ **Présentation du serveur** - Découvrez ce qui rend Emergency Hamburg unique
✅ **Règles claires** - Consultez toutes les règles pour un environnement sain
✅ **Formulaire de candidature** - Postulez pour rejoindre le serveur
✅ **Boutique** - Acheter des packs premium pour améliorer votre expérience
✅ **Communauté** - Accédez aux liens Discord, actualités et classements
✅ **Design moderne** - Interface épurée et responsive en thème bleu

## 🛠️ Technologies utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Design moderne avec gradients et animations
- **JavaScript vanilla** - Interactivité sans dépendances externes
- **localStorage** - Stockage local des candidatures

## 📱 Responsive

Le site est entièrement responsive et fonctionne parfaitement sur :
- 📱 Mobiles (320px+)
- 📱 Tablettes (768px+)
- 💻 Ordinateurs de bureau (1200px+)

## 🚀 Déploiement

### Option 1 : GitHub Pages (GRATUIT)
```bash
1. Allez dans Settings > Pages
2. Sélectionnez 'Deploy from a branch'
3. Choisissez la branche 'main'
4. Sauvegardez
```
Votre site sera disponible à : https://Nath20112011.github.io/site-internet-orleans-RP-V2/

### Option 2 : Netlify (GRATUIT)
1. Connectez-vous à [netlify.com](https://netlify.com)
2. Cliquez sur 'New site from Git'
3. Sélectionnez ce repository
4. Déploiement automatique à chaque push

### Option 3 : Vercel (GRATUIT)
1. Allez sur [vercel.com](https://vercel.com)
2. Importez votre repository GitHub
3. Déploiement en un clic

## 📝 Fichiers du projet

- `index.html` - Page principale avec toutes les sections
- `styles.css` - Styles et animations
- `script.js` - Interactivité et gestion des formulaires
- `README.md` - Ce fichier

## 🎨 Personnalisation

### Changer les couleurs
Modifiez les codes couleur dans `styles.css` :
- `#0052CC` - Bleu principal
- `#1976D2` - Bleu secondaire
- `#42A5F5` - Bleu clair

### Changer les textes
Modifiez directement dans `index.html` :
- Titres
- Descriptions
- Textes des règles
- Tarifs de la boutique

### Ajouter un lien Discord
Dans `index.html`, cherchez les liens `#` et remplacez-les par votre URL Discord :
```html
<a href="https://discord.gg/your-server-link" class="btn btn-secondary">Rejoindre Discord</a>
```

## 📊 Gestion des candidatures

Les candidatures sont stockées en localStorage (navigateur local).
Pour les récupérer dans la console :
```javascript
afficheCandidatures()
```

**Pour un vrai système** :
1. Créez un backend (Node.js/Python/PHP)
2. Connectez-le à une base de données (MongoDB/MySQL)
3. Configurez un système d'email pour les notifications

## 🔒 Sécurité

⚠️ **Important** : Ce site ne stocke pas sécurisément les données. Pour la production :
- Utilisez HTTPS
- Validez les données côté serveur
- Hashez les mots de passe
- Protégez les informations personnelles

## 📞 Besoin d'aide ?

Si vous avez des questions ou besoin de modifications :
1. Vérifiez le code d'abord
2. Consultez les commentaires dans le code
3. Contactez le développeur

## 📄 Licence

Ce projet est personnel et destiné à Emergency Hamburg.

---

**Créé avec ❤️ pour la communauté Emergency Hamburg**