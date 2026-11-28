GHOST MURAL - WEB PROTOTYPE (one mural)

What it does
  index.html   Mural info page (what the QR code opens)
  ar.html      Camera view: art appears on the printed sign, take a photo, share it
  target.html  Printable test sign (tracking picture + QR code that points to this site)

Try it on a phone (needs HTTPS, so it has to be hosted, not opened as a file)
  1. Go to https://app.netlify.com/drop and drag this whole folder onto the page.
     You get an https://....netlify.app link in a few seconds (free; sign in to keep it).
  2. On a computer, open <your link>/target.html and print it at 100%. Tape it to a wall.
  3. Scan the QR code on the sign with your phone camera. Tap "View it on the wall", allow the camera.

Swap in other art
  Replace assets/art.png (square PNG with transparency works best) and edit mural.js.
  A new wall sign needs a new assets/target.mind file, made from the sign picture with
  MindAR's free image compiler (https://hiukim.github.io/mind-ar-js-doc/tools/compile).

Tech: MindAR 1.2.5 image tracking + three.js 0.160, all files local, no paid services.
