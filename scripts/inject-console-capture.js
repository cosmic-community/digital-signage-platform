const fs = require('fs');
const path = require('path');

const scriptContent = fs.readFileSync(
  path.join(__dirname, '../public/dashboard-console-capture.js'),
  'utf8'
);

const scriptTag = `<script>${scriptContent}</script>`;

function injectScript(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      injectScript(filePath);
    } else if (file.endsWith('.html')) {
      let content = fs.readFileSync(filePath, 'utf8');
      
      if (!content.includes('dashboard-console-capture')) {
        content = content.replace('</head>', `${scriptTag}</head>`);
        fs.writeFileSync(filePath, content);
        console.log(`Injected console capture into: ${filePath}`);
      }
    }
  });
}

const buildDir = path.join(__dirname, '../.next');
if (fs.existsSync(buildDir)) {
  injectScript(buildDir);
}