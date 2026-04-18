const fs = require('fs');
const path = require('path');

const brainDir = 'C:\\Users\\Karthi\\.gemini\\antigravity\\brain\\6cb19be2-d26a-4944-bfd7-5221e6196de3';
const destDir = path.join(__dirname, 'public', 'assets');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Update these filenames based on the actual generated filenames
const filesToCopy = [
  { src: 'hero_cinematic_mall_1776532990983.png', dest: 'hero_bg.png' },
  { src: 'luxury_wing_mall_1776533008877.png', dest: 'luxury_wing.png' },
  { src: 'dining_lifestyle_mall_1776533026348.png', dest: 'dining.png' },
  { src: 'attractions_mall_1776533044777.png', dest: 'attractions.png' },
];

filesToCopy.forEach(({ src, dest }) => {
  const srcPath = path.join(brainDir, src);
  const destPath = path.join(destDir, dest);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied ${src} to ${destPath}`);
  } else {
    console.log(`Warning: Source file ${srcPath} does not exist.`);
  }
});

console.log('Finished copying assets.');
