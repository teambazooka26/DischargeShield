import { Jimp } from 'jimp';

async function processImage() {
  try {
    const image = await Jimp.read('public/logo.jpg');

    // Manually crop to just the shield icon (ignoring bottom text)
    // Image is 1024x1024. Shield is typically dead center.
    // Let's crop out the bottom 30% where the text usually lives, and tighten the sides.
    image.crop({ x: 150, y: 150, w: 724, h: 600 });

    // Sample a clear background pixel from the top left of the cropped area
    const bgR = image.bitmap.data[0];
    const bgG = image.bitmap.data[1];
    const bgB = image.bitmap.data[2];

    const tolerance = 45; // Generous tolerance for background compression artifacts

    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      const red = this.bitmap.data[idx + 0];
      const green = this.bitmap.data[idx + 1];
      const blue = this.bitmap.data[idx + 2];

      const rDiff = Math.abs(red - bgR);
      const gDiff = Math.abs(green - bgG);
      const bDiff = Math.abs(blue - bgB);

      // Also remove pure white
      const isWhite = red > 240 && green > 240 && blue > 240;

      if ((rDiff <= tolerance && gDiff <= tolerance && bDiff <= tolerance) || isWhite) {
        this.bitmap.data[idx + 3] = 0; // Transparent
      } else {
        // If it's not transparent, maybe apply a slight feathering or just leave it
      }
    });

    image.autocrop({
      tolerance: 0.15,
      cropOnlyFrames: false
    });

    await image.write('public/logo.png');
    console.log('Successfully processed logo to logo.png');
  } catch (err) {
    console.error('Error processing image:', err);
  }
}

processImage();
