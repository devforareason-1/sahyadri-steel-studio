import type { Img } from "./images";

// Instagram reels/posts for the homepage carousel. Supports either link-only
// embeds or saved local cover images under /public/images/instagram/ with a link.
export type InstagramPost = {
  url: string;
  image?: Img;
  caption?: string;
};

// Enabled to display the studio's Instagram reels carousel on the homepage.
export const showInstagram = true;

export const instagramPosts: InstagramPost[] = [
  { url: "https://www.instagram.com/sahyadristeelstudio/reel/De_vFUWsHoe/" },
  { url: "https://www.instagram.com/sahyadristeelstudio/reel/DeCBtRDB2a6/" },
  { url: "https://www.instagram.com/sahyadristeelstudio/reel/DdwBDMsRIky/" },
  { url: "https://www.instagram.com/sahyadristeelstudio/reel/Dc5_AAwtHhW/" },
  { url: "https://www.instagram.com/sahyadristeelstudio/reel/DcD3nXsg6U9/" },
];