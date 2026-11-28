// One mural's details. In the real product this would come from a database,
// one entry per wall/QR code. Swap the files in /assets to try other art.
export const MURAL = {
  id: "gm-01",
  title: "Ghost Mural 01",
  artist: "Placeholder Artist",
  artistLink: "#",
  location: "Test wall (print the sign and tape it up)",
  description:
    "This is a stand-in mural for testing. Point your camera at the Ghost Mural sign on the wall and the artwork appears on it. Take a photo and share it.",
  target: "assets/sign.mind",     // compiled tracking image (the Ghost Mural sign, same on every wall)
  art: "assets/art.png",          // the artwork shown on the wall (PNG with transparency)
  artScale: 1.6,                  // art width relative to the printed sign's width
};
