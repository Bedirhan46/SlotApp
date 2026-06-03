const fs = require('fs');
const path = require('path');

const mdPath = path.join(__dirname, 'BellLink_Tablet_v11_Kademeli_Kazanc_Efekt.md');
const htmlPath = path.join(__dirname, 'index.html');

try {
  const content = fs.readFileSync(mdPath, 'utf8');
  // Find code between ```html and ```
  const match = content.match(/```html\r?\n([\s\S]*?)\r?\n```/);
  
  if (match && match[1]) {
    fs.writeFileSync(htmlPath, match[1], 'utf8');
    console.log('Successfully extracted index.html!');
  } else {
    console.error('Could not find the HTML code block in the markdown file.');
  }
} catch (err) {
  console.error('Error processing file:', err);
}
