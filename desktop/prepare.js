// Kopiert die App (../index.html) und die PDF-Bibliothek in den Ordner app/,
// damit die Desktop-App ohne Internet PDFs erzeugen kann.
const fs = require('fs'), path = require('path');
const out = path.join(__dirname, 'app');
fs.mkdirSync(out, { recursive: true });
fs.copyFileSync(path.join(__dirname, '..', 'index.html'), path.join(out, 'index.html'));
fs.copyFileSync(require.resolve('html2pdf.js/dist/html2pdf.bundle.min.js'), path.join(out, 'html2pdf.bundle.min.js'));
console.log('app/ vorbereitet');
