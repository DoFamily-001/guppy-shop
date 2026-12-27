// THIS IS THE ONLY FILE YOU NEED TO EDIT.
// Change the words between the "quotes". Keep the quotes and commas.
// A " inside your text must be written as \"

const SITE = {
  name: "Guppy shop",
  title: "Fancy guppies for sale",
  intro: "Pick a pair or a trio, send me your order, and I'll get them ready.",

  // The strip across the top. Good for holiday dates or posting days. "" hides it.
  notice: "Pickup by appointment, or ask about Express Post",

  // Shows a "sample" note on the page. Change true to false once everything here is real.
  sample: true,

  // How orders reach you. Leave phone, email or instagram as "" to hide it.
  // Everyone on the internet can see what you put here.
  phone: "0400 000 000",
  email: "you@example.com",
  instagram: "",

  // Your Facebook name, the part after facebook.com/ . Adds a Messenger button. "" hides it.
  messenger: "your-page-name",

  // Only if you have a public Facebook PAGE (not a normal profile or a group):
  // put its full address here and your newest posts show up on the site by themselves.
  facebookPage: "",
  area: "Your suburb",

  // Which of these do you offer? true or false
  pickup: true,
  post: true,

  // Short tips for new owners
  care: [
    ["Keep them warm", "Use a heater and aim for about 24 to 26 °C."],
    ["Expect babies", "Males and females kept together will breed. Keep only males if you don't want fry."],
    ["Settle them in slowly", "Float the closed bag in your tank for about 15 minutes before letting them out."]
  ],

  // Questions buyers ask. Write your own rules here before the site goes live.
  questions: [
    ["How do I pay?", "Nothing is charged on this site. Send your order and I'll confirm the total and how to pay."],
    ["Can I pick up?", "Yes, by appointment. I'll send the address once we've agreed on a time."],
    ["Do you post fish?", "Write your answer here: which days you post, where to, and what it costs."],
    ["What if a fish arrives dead?", "Write your rule here: how soon they must tell you, whether you need a photo, and what you'll do."]
  ]
};

// YOUR FACEBOOK VIDEOS. Each day, copy the top line, paste it above, and change the three parts.
// link:  the video's full Facebook address. The post must be set to Public.
// guppy: the name exactly as written in the FISH list below, so buyers see the right price
// date:  year-month-day
// The newest six are shown. Old lines can stay or be deleted.

const VIDEOS = [
  { date: "2026-12-27", guppy: "Red mosaic",      link: "" },
  { date: "2026-12-26", guppy: "Blue Moscow",     link: "" },
  { date: "2026-12-25", guppy: "Yellow cobra",    link: "" },
  { date: "2026-12-24", guppy: "Platinum dumbo",  link: "" }
];

// One { ... } block per type of guppy. Copy a block to add one, delete a block to remove one.
//
// options: what people can buy. price is a number with no $ sign.
//          male and female say how many of each are in it.
// was:     an old price to cross out when something is on sale. Leave it out normally.
// stock:   how many lots you can sell. 0 shows "Sold out".
// photo:   put the picture in the "photos" folder and write its exact name, such as "blue.jpg".
//          Leave it as "" to show the moving drawing instead.
//
// The drawing (six-digit colour codes, such as "#c81e4a"):
// pattern: "plain", "spots", "grass" (tiny specks), "cobra" (snakeskin) or "half" (dark back half)
// ears:    true gives it big "dumbo" side fins

const FISH = [
  {
    name: "Blue Moscow",
    about: "Deep, solid blue from head to tail.",
    options: [
      { label: "Pair", male: 1, female: 1, price: 25 },
      { label: "Trio", male: 1, female: 2, price: 35 }
    ],
    stock: 4,
    photo: "",
    pattern: "plain", ears: false,
    body: "#2f56d8", tail: "#2447e0", marks: "#0a1660"
  },
  {
    name: "Full red",
    about: "Red body, red fins, red tail.",
    options: [
      { label: "Pair", male: 1, female: 1, price: 20 },
      { label: "Trio", male: 1, female: 2, price: 28 }
    ],
    stock: 6,
    photo: "",
    pattern: "plain", ears: false,
    body: "#f0412f", tail: "#ea1d1d", marks: "#74060f"
  },
  {
    name: "Yellow cobra",
    about: "Snakeskin lines across the body and tail.",
    options: [
      { label: "Pair", male: 1, female: 1, price: 22 },
      { label: "Trio", male: 1, female: 2, price: 30 }
    ],
    stock: 5,
    photo: "",
    pattern: "cobra", ears: false,
    body: "#e9c94f", tail: "#ffc21f", marks: "#2c1f0c"
  },
  {
    name: "Red mosaic",
    about: "Pale blue body with a bold spotted tail.",
    options: [
      { label: "Pair", male: 1, female: 1, price: 18 },
      { label: "Trio", male: 1, female: 2, price: 26 }
    ],
    stock: 2,
    photo: "",
    pattern: "spots", ears: false,
    body: "#9fd4e8", tail: "#ff5a33", marks: "#4a0d22"
  },
  {
    name: "Blue grass",
    about: "Light blue tail covered in fine dark specks.",
    options: [
      { label: "Pair", male: 1, female: 1, price: 24 },
      { label: "Trio", male: 1, female: 2, price: 34 }
    ],
    stock: 3,
    photo: "",
    pattern: "grass", ears: false,
    body: "#c7d3d6", tail: "#62b9f5", marks: "#10264f"
  },
  {
    name: "Platinum dumbo",
    about: "Pearly white body, red tail and oversized side fins.",
    options: [
      { label: "Pair", male: 1, female: 1, price: 40 }
    ],
    stock: 2,
    photo: "",
    pattern: "plain", ears: true,
    body: "#eef3f5", tail: "#f4433a", marks: "#8d1020"
  },
  {
    name: "Half black pink",
    about: "Dark back half and a soft pink tail.",
    options: [
      { label: "Pair", male: 1, female: 1, price: 22 }
    ],
    stock: 0,
    photo: "",
    pattern: "half", ears: false,
    body: "#ecd3cf", tail: "#ff9dc0", marks: "#17121f"
  },
  {
    name: "Mixed females",
    about: "Three females in mixed colours, bigger and calmer than the males.",
    options: [
      { label: "Three females", male: 0, female: 3, price: 12 }
    ],
    stock: 5,
    photo: "",
    pattern: "plain", ears: false,
    body: "#d9c98f", tail: "#ffa64d", marks: "#8a5a22"
  }
];
