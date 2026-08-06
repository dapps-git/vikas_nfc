const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function processImages() {
  const inputPhoto = path.join(__dirname, 'public/images/PHOTO.webp');
  const outputPhoto = path.join(__dirname, 'public/images/profile.webp');
  
  if (fs.existsSync(inputPhoto)) {
    console.log('Optimizing PHOTO.webp...');
    await sharp(inputPhoto)
      .resize({ width: 800, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(outputPhoto);
    
    const oldSize = fs.statSync(inputPhoto).size / (1024 * 1024);
    const newSize = fs.statSync(outputPhoto).size / 1024;
    console.log(`PHOTO.webp reduced to profile.webp (${newSize.toFixed(2)} KB)! Original was ${oldSize.toFixed(2)} MB`);
    
    // Copy profile.webp to photo.webp after removing original PHOTO.webp
    fs.unlinkSync(inputPhoto);
    fs.copyFileSync(outputPhoto, path.join(__dirname, 'public/images/photo.webp'));
  }
}

processImages().catch(err => {
  console.error('Error optimizing image:', err);
});
