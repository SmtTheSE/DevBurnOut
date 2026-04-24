// Script to create a simple favicon using pure JavaScript
const fs = require('fs');

// This is a minimal valid ICO file with a 16x16 image
// Contains the ICO file header and a minimal BMP-like image
const minimalIco = Buffer.from([
  // ICONDIR structure
  0x00, 0x00,       // Reserved, must be 0
  0x01, 0x00,       // Image type: 1 for icon
  0x01, 0x00,       // Number of images in the file
  
  // ICONDIRENTRY structure for 1st image
  0x10,             // Width (16 pixels)
  0x10,             // Height (16 pixels)
  0x00,             // Colors (0 means no palette)
  0x00,             // Reserved
  0x01, 0x00,       // Color planes
  0x20, 0x00,       // Bits per pixel
  0x68, 0x00, 0x00, 0x00, // Size of image data in bytes
  
  // Image data offset from beginning of file (22 bytes from header + entry)
  0x16, 0x00, 0x00, 0x00,
  
  // Image data begins here
  // XOR mask (32-bit RGBA for each pixel in bottom-to-top order)
  // Creating a simple white square with black border
  ...Array(16).fill().flatMap(() => 
    Array(16).fill().flatMap(() => [
      0xFF, 0xFF, 0xFF, 0xFF  // Opaque white pixel (RGBA)
    ])
  ).slice(0, 1024) // Limit to actual size needed
]);

// Extend with actual XOR and AND masks for a 16x16 icon
const icoBuffer = Buffer.from([
  // ICONDIR structure
  0x00, 0x00,       // Reserved
  0x01, 0x00,       // Type (1 for icon)
  0x01, 0x00,       // Count (1 image)
  
  // ICONDIRENTRY structure
  0x10,             // Width (16)
  0x10,             // Height (16)
  0x00,             // Colors (0 = true color)
  0x00,             // Reserved
  0x01, 0x00,       // Planes
  0x20, 0x00,       // Bit count (32 bits)
  
  // Size of image data (16x16 pixels * 4 bytes per pixel = 1024 bytes for XOR mask)
  // Plus 16x16 bits / 8 = 32 bytes for AND mask = 1056 bytes total
  0xA0, 0x04, 0x00, 0x00,  // Size: 1184 bytes (16x16x4 + AND mask)
  
  // Offset from beginning: 6 (ICONDIR) + 16 (ICONDIRENTRY) = 22 (0x16)
  0x16, 0x00, 0x00, 0x00,
  
  // Image data (XOR mask - RGBA values for 16x16 pixels)
  // A simple abstract design: white circle on transparent background
  ...Array(16).fill().flatMap((_, y) =>
    Array(16).fill().flatMap((_, x) => {
      // Create a circular shape in the middle
      const centerX = 7.5;
      const centerY = 7.5;
      const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
      const radius = 7;
      
      if (distance <= radius) {
        // Inside the circle: white with full opacity
        return [0xFF, 0xFF, 0xFF, 0xFF]; // White opaque
      } else {
        // Outside the circle: transparent
        return [0x00, 0x00, 0x00, 0x00]; // Transparent
      }
    })
  ),
  
  // AND mask (16x16 bits = 32 bytes of 0s for our simple case)
  ...Array(32).fill(0x00)
]);

fs.writeFileSync('./public/favicon.ico', icoBuffer);
console.log('Favicon generated successfully!');