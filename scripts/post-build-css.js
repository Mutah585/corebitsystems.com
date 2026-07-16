const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '../.next/server/app');

function walkDir(dir, callback) {
  if (!fs.existsSync(dir)) return;
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      walkDir(dirPath, callback);
    } else {
      callback(dirPath);
    }
  });
}

console.log('Post-processing CSS links in Next.js HTML files...');

let count = 0;

walkDir(targetDir, (filePath) => {
  if (path.extname(filePath) === '.html') {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Matches any link rel="stylesheet" tags in HTML files
    const linkRegex = /<link\s+([^>]*?)href="([^"]+?)"([^>]*?)>/g;
    
    const newContent = content.replace(linkRegex, (match, p1, p2, p3) => {
      if (!match.includes('rel="stylesheet"') || match.includes('media="print"')) {
        return match;
      }
      modified = true;
      return `<link ${p1}href="${p2}"${p3} media="print" onload="this.media='all'"><noscript><link ${p1}href="${p2}"${p3}></noscript>`;
    });

    if (modified) {
      fs.writeFileSync(filePath, newContent, 'utf8');
      count++;
    }
  }
});

console.log(`Successfully optimized CSS tags in ${count} pre-rendered HTML files!`);
