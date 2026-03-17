import { Jimp } from 'jimp';

async function processImage() {
  try {
    const image = await Jimp.read('public/logo.png');

    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      const red = this.bitmap.data[idx + 0];
      const green = this.bitmap.data[idx + 1];
      const blue = this.bitmap.data[idx + 2];
      const alpha = this.bitmap.data[idx + 3];

      // If it's a dark pixel (black/dark gray lines)
      if (alpha > 50 && red < 80 && green < 80 && blue < 80) {
        // Change to white
        this.bitmap.data[idx + 0] = 255;
        this.bitmap.data[idx + 1] = 255;
        this.bitmap.data[idx + 2] = 255;
      }
    });

    await image.write('public/logo-darkmode.png');
    console.log('Successfully processed logo to logo-darkmode.png');
  } catch (err) {
    console.error('Error processing image:', err);
  }
}

processImage();
