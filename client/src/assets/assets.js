import camera from "./camera.png";
import star from "./star.png";
import user from "./user.png";
import best_seller from "./best-seller.png";
import stars from "./stars.png";
import img1 from "./img1.png";
import img2 from "./img2.png";
import eye from "./eye.png";
import magic from "./magic.png";
import download from "./download.png";
import user1 from "./user1.png";
import user2 from "./user2.png";
import user3 from "./user3.png";
import rating_star from "./rating_star.png"
import twitter from "./twitter.png";
import youtube from "./youtube.png";
import instagram from "./instagram.png";
import lock from "./padlock.png";
import mail from "./mail.png";
import close from "./close.png";



export const assets = {
  camera,
  star,
  user,
  best_seller,
  stars,
  img1,
  img2,
  eye,
  magic,
  download,
  user1,
  user2,
  user3,
  rating_star,
  twitter,
  instagram,
  youtube,
  lock,
  mail,
  close
};

export const stepsData = [
  {
    title: "Describe your vision",
    description: "Type in what you imagine, and let our AI understand your creativity.",
    icon: assets.eye,
  },
  {
    title: "Watch the magic",
    description: "Our AI generates stunning images from your text in seconds.",
    icon: assets.magic,
  },
  {
    title: "Download & Share",
    description: "Save your creations or share them instantly with friends and followers.",
    icon: assets.download,
  },
]

export const testimonialsData = [
  {
    image: assets.user2,
    name: "Sophia Carter",
    role: "Content Creator",
    stars: 5,
    text: "This AI tool is amazing! I can generate unique visuals for my posts in seconds. It saves me so much time.",
  },
  {
    image: assets.user1,
    name: "Liam Johnson",
    role: "UI/UX Designer",
    stars: 4,
    text: "The image quality is fantastic. Sometimes I tweak prompts for better results, but overall it’s a game-changer for my workflow.",
  },
  {
    image: assets.user3,
    name: "Ava Martinez",
    role: "Marketing Specialist",
    stars: 5,
    text: "Super easy to use and the results impress my clients every time. Highly recommended for creative professionals!",
  },
]

export const plans = [
  {
    id: "Basic",
    price: "10",
    credit: "100",
    desc: "Perfect for casual creators.",
  },
  {
    id: "Advanced",
    price: "50",
    credit: "500",
    desc: "Ideal for business users.",
  },
  {
    id: "Business",
    price: "250",
    credit: "5000",
    desc: "Best for professionals and teams.",
  },
]