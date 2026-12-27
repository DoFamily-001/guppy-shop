// THIS IS THE ONLY FILE YOU NEED TO EDIT.
// Change the words between the "quotes". Keep the quotes and commas.
// A " inside your text must be written as \"

const SITE = {
  name: "DoFamily GuppyLab",
  title: "Fancy guppies for sale",
  intro: "Pick your pairs and send me your order on Messenger. Pick up in Huntingdale, or ask me about postage.",

  // The strip across the top. Good for holiday dates or posting days. "" hides it.
  notice: "Pickup in Huntingdale, Melbourne. Postage available with Australia Post.",

  // true shows a "these are samples" note on the page
  sample: false,

  // How orders reach you. Leave any of these as "" to hide it.
  // Everyone on the internet can see what you put here.
  phone: "",
  email: "",
  instagram: "",
  messenger: "61586118583698",
  facebook: "https://www.facebook.com/profile.php?id=61586118583698",
  area: "Huntingdale, Melbourne",

  // Which of these do you offer? true or false
  pickup: true,
  post: true,

  // Short tips for new owners
  care: [
    ["Keep them warm", "Use a heater and aim for about 24 to 26 °C."],
    ["Expect babies", "Males and females kept together will breed, so have a plan for the fry."],
    ["Settle them in slowly", "Float the closed bag in your tank for about 15 minutes before letting them out."]
  ],

  // Questions buyers ask
  questions: [
    ["How do I order?", "Add your pairs to the order, then press the Messenger button. It copies your order, so you just paste it and send. Nothing is charged on this site."],
    ["Can I pick up?", "Yes, and I prefer it. Pickup is in Huntingdale, Melbourne. Message me to agree on a time."],
    ["Do you post fish?", "Yes, with Australia Post. The cost and timing depend on them, so message me with your postcode first."],
    ["What if a fish arrives dead?", "Film yourself opening the box. If a fish arrives dead, send me the video and I'll ship you a new one free, at our cost."]
  ]
};

// YOUR VIDEOS. For a new video, copy the whole { ... }, part, paste it above, and change it.
// guppy: the name exactly as written in the FISH list below
// date:  year-month-day, such as "2026-12-28". Newest goes first. "" shows no date.
// file:  put the video in the "videos" folder and write its name, such as "koi.mp4".
//        The newest one plays at the top of the site. Older ones move to "Latest videos".
//        Sound is off at the top. Don't use clips with other people's music.
// cover: a picture from the "photos" folder to show while the video loads. "" is fine.
// link:  OR leave file as "" and put a Facebook video address here. It opens on Facebook.

const VIDEOS = [
  { date: "", guppy: "Platinum Dumbo Koi Big Ear Red Tail", file: "koi.mp4", cover: "koi-cover.jpg", link: "" }
];

// One { ... } block per type of guppy. Copy a block to add one, delete a block to remove one.
//
// options: what people can buy. male and female say how many of each are in it.
//          price is a number with no $ sign, such as 40. Write null to show "Ask for price".
// was:     an old price to cross out when something is on sale. Leave it out normally.
// stock:   how many lots you can sell. 0 shows "Sold out".
// photo:   put the picture in the "photos" folder and write its exact name, such as "koi.jpg".
//          Leave it as "" to show the moving drawing instead.
//
// The drawing (six-digit colour codes, such as "#c81e4a"):
// pattern: "plain", "spots", "grass" (tiny specks), "cobra" (snakeskin) or "half" (dark back half)
// ears:    true gives it big "dumbo" side fins
// short:   true gives it a short body
// koi:     true gives it a coloured face

const FISH = [
  {
    name: "Platinum Dumbo Koi Big Ear Red Tail",
    about: "Super short body. Platinum white with a red face, big ears and a red tail.",
    options: [
      { label: "Pair", male: 1, female: 1, price: 80 }
    ],
    stock: 6,
    photo: "koi.jpg",
    pattern: "plain", ears: true, short: true, koi: true,
    body: "#e9f0f6", tail: "#f0261c", marks: "#8d0d14"
  }
];
