const sharp = require('sharp');
const path = require('path');

const input = path.join(__dirname, 'public/images/insta.webp');
const output = path.join(__dirname, 'public/images/insta.png');

async function removeWhiteBackground() {
  try {
    const { data, info } = await sharp(input)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const { width, height, channels } = info;
    const pixelData = Buffer.from(data);

    const TOLERANCE = 25;

    for (let i = 0; i < pixelData.length; i += channels) {
      const r = pixelData[i];
      const g = pixelData[i + 1];
      const b = pixelData[i + 2];

      if (r >= (255 - TOLERANCE) && g >= (255 - TOLERANCE) && b >= (255 - TOLERANCE)) {
        pixelData[i + 3] = 0; // Set alpha to 0 (transparent)
      }
    }

    await sharp(pixelData, {
      raw: { width, height, channels }
    })
      .png()
      .toFile(output);

    console.log(`Done! Transparent Instagram icon saved at: ${output}`);
  } catch (err) {
    console.error('Error:', err.message);
  }
}

removeWhiteBackground();
