const sharp = require('sharp');
const path = require('path');

const input = path.join(__dirname, 'public/images/logo.webp');
const output = path.join(__dirname, 'public/images/logo.png');

async function removeWhiteBackground() {
  try {
    // Get the raw pixel data as RGBA
    const { data, info } = await sharp(input)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const { width, height, channels } = info;
    const pixelData = Buffer.from(data);

    // Tolerance for "white-ish" pixel detection
    const TOLERANCE = 30;

    for (let i = 0; i < pixelData.length; i += channels) {
      const r = pixelData[i];
      const g = pixelData[i + 1];
      const b = pixelData[i + 2];

      // If pixel is close to white/light-gray, make it fully transparent
      if (r >= (255 - TOLERANCE) && g >= (255 - TOLERANCE) && b >= (255 - TOLERANCE)) {
        pixelData[i + 3] = 0; // Set alpha to 0 (transparent)
      }
    }

    await sharp(pixelData, {
      raw: { width, height, channels }
    })
      .png()
      .toFile(output);

    console.log(`✅ Done! Transparent logo saved at: ${output}`);
  } catch (err) {
    console.error('Error:', err.message);
  }
}

removeWhiteBackground();
