Hero photo for the home page. The home page now shows ONE full-width photo (no carousel). Which file it uses is set in src/data/home.ts (heroPhoto.name, currently hero-3).
The other photos in this folder are kept but are not used on the home page. Pick a wide shot with the whole vehicle on the right half of the picture, so the headline on the left does not cover it.
JPG or PNG is fine. The site makes the web-sized WebP copies automatically. To change where the photo is cropped, edit posY (wide screens) and posMobile (phones) in src/data/home.ts.
