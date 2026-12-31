// THIS IS THE ONLY FILE YOU NEED TO EDIT.
// Change the words between the "quotes". Keep the quotes and commas.
// A " inside your text must be written as \"

const SITE = {
  name: "DoFamily GuppyLab",
  title: "Fancy guppies for sale",
  intro: "Pick your pairs and send me your order on Messenger. Pick up in Huntingdale, or ask me about postage.",

  // The strip across the top. Good for holiday dates or posting days. "" hides it.
  notice: "Pickup in Huntingdale, Melbourne. Postage available, except to Tasmania and the NT.",

  // A note above the guppies. "" hides it.
  note: "",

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

  // Places you don't post to: name, first postcode, last postcode.
  // A buyer who types one of these postcodes is told before they can send the order.
  noPost: [
    ["Tasmania", 7000, 7999],
    ["the Northern Territory", 800, 999]
  ],

  // Questions buyers ask
  questions: [
    ["How do I order?", "Add your pairs to the order, then press the Messenger button. It copies your order, so you just paste it and send. Nothing is charged on this site."],
    ["Can I pick up?", "Yes, and I prefer it. Pickup is in Huntingdale, Melbourne. Message me to agree on a time."],
    ["Do you post fish?", "Yes, with Australia Post, but not to Tasmania or the Northern Territory. The cost and timing depend on them, so message me with your postcode first."],
    ["What if a fish arrives dead?", "Before opening anything, film the unopened parcel and the sealed fish bags. If a fish arrived dead, send me the video and I'll replace it one for one, free, with your next order. You pay the shipping on that order. The full policy is on the Shipping page."]
  ],

  // Shipping policy, on the Shipping page. Each block is a heading, then its points.
  // Delete everything from "policy" to its closing } to hide the section.
  policy: {
    title: "Live Fish Shipping & DOA Policy",
    intro: [
      "We take great care in selecting, packing and shipping our fish to ensure they arrive in the best possible condition.",
      "To keep the process fair and transparent, please read our shipping policy before placing an order."
    ],
    parts: [
      ["1. Where We Ship", [
        "We ship with Australia Post.",
        "No shipping to Tasmania and the Northern Territory."
      ]],
      ["2. How We Pack", [
        "Your fish travel in a seafood-approved polystyrene box.",
        "Every box has a tag with the order details, so we can make sure the right fish reach you."
      ]],
      ["3. Unboxing Video – Required for DOA Claims", [
        "Customers must record a continuous, unedited video of the unopened parcel before opening it.",
        "The video must clearly show the parcel, sealed fish bags and the condition of the fish before any bag is opened.",
        "Please do not open the fish bags before completing the video."
      ]],
      ["4. Dead on Arrival (DOA)", [
        "This DOA policy applies to every purchase.",
        "If any fish arrive dead, DoFamily GuppyLab will provide a 1-for-1 replacement with the next order.",
        "Replacement fish will be provided free of charge.",
        "Shipping fees for the replacement order are the customer’s responsibility.",
        "Valid unboxing video evidence is required for all DOA claims."
      ]],
      ["5. After Opening the Fish Bags", [
        "Once the fish bags have been opened, DoFamily GuppyLab will not accept DOA claims or take responsibility for fish losses.",
        "Customers are responsible for acclimating the fish and providing suitable water conditions after opening the bags."
      ]],
      ["6. Important Notice", [
        "Please inspect your parcel and record the unboxing video before opening any fish bags. This helps protect both our customers and DoFamily GuppyLab.",
        "Nothing in this policy limits your rights under Australian Consumer Law."
      ]]
    ],
    thanks: "Thank you for your understanding and support.",
    signoff: "Real people. Real fish. Real stories."
  },

  // Shown in the order panel when someone picks postage
  postNote: "Film the unopened parcel and sealed fish bags before you open anything. Claims for fish that arrive dead need that video."
};

// FISH OF THE WEEK. Change this once a week.
// guppy:   the name exactly as written in the FISH list below. Its price and order button follow by themselves.
// petName: the fun name you give it. Leave it as "" for no name.
// why:     one sentence on why you picked it. Only say it is the best seller if it really is.
// care:    special care for this kind of guppy.
// videos:  the words on the button, then a file in the "videos" folder. The first one shows first.
// Set guppy to "" to hide the whole section.
const WEEK = {
  guppy: "Platinum Dumbo Koi Big Ear Red Tail",
  petName: "Ruby",
  why: "A super short platinum body, big ears and a bright red tail.",
  care: [
    ["Keep the water gentle", "Big ears and a short body make swimming harder work, so turn the filter flow down."],
    ["Feed small pieces", "Give tiny amounts it can finish easily, and check that faster fish aren't taking it all."],
    ["Pick calm tankmates", "Avoid fish that nip. Those ears and that tail are easy targets."]
  ],
  videos: [
    ["Close up", "koi-close.mp4"],
    ["The whole group", "koi.mp4"]
  ]
};

// WHAT BUYERS GET, shown under the guppies. To add another benefit, copy a whole { ... } block.
// ways: each one is a heading, a sentence and the words on its Messenger button.
// Set BENEFITS to [] to hide the section.
const BENEFITS_TITLE = "When you buy from us";
const BENEFITS = [
  {
    title: "Lifetime consultation",
    text: "Buy your guppies from us and our help comes with them, for as long as you keep fish.",
    ways: [
      ["In person", "Make an appointment with us on Messenger, then bring your fish in, even a sick one, and we'll take a look together.", "Book an appointment"],
      ["Online", "Send us photos on Messenger and ask us anything about your fish, including which fish medication to use.", "Ask on Messenger"]
    ]
  }
];

// DOFAMILY STORY. The first paragraph shows on the main page, and all of it on the Story page.
// Each line in "text" is its own paragraph. Add as many as you like.
// photo: a picture in the "photos" folder. A photo of the family or the fish room is best.
// photoText: says what is in the photo, for people who can't see it.
// why: the points under the story, each with a heading and a sentence. Set it to [] to hide them.
// Set text to [] to hide the whole section.
const STORY = {
  title: "DoFamily Story",
  photo: "koi-cover.jpg",
  photoText: "Platinum Dumbo Koi guppies in one of our tanks",
  text: [
    "DoFamily GuppyLab started with two simple wishes: to keep the fish we love close, and to keep our family together.",
    "We wished there was a place that taught people to look after their fish the way they look after their family. To us, that is happiness, so that is what we want this place to be.",
    "Now we want to send that happiness to families all over Australia."
  ],
  whyTitle: "Why we stand out",
  why: [
    ["Vietnamese roots", "As far as we know, we're the first people from a Vietnamese background to import good quality guppies into Australia."],
    ["Helping fish farms in Vietnam", "We work with many fish farms in Vietnam. It supports their income, and the happiness of the families behind them."],
    ["Quality that's hard to find", "We couldn't find many good quality guppies in Australia, so we bring them in for you."],
    ["Imported the right way", "Our imported guppies come in under an import permit and go through quarantine in Australia before we sell them."]
  ],
  signoff: "Real people. Real fish. Real stories."
};

// CARE POSTS, in "Looking after them". They look like Facebook posts: a picture with a caption.
// To add one, copy a block, paste it at the top of the list and change the words. The top one shows first.
// The three at the top show on the main page. The "See more posts" button opens the page with all of them.
// photo:   the picture's exact name in the "photos" folder. Square pictures fit best.
// title:   the bold first line.
// caption: the rest. Write \n where you want a new line.
// date:    optional, such as "2 Jan 2027". Leave it out to show no date.
// video:   optional clip in the "videos" folder, shown in place of the picture on the all-posts page.

const POSTS = [
  {
    photo: "post-settle.jpg",
    title: "Just got your guppies?",
    date: "31 Dec 2026",
    caption: "If they came by post, film the parcel and sealed bags before you open anything. Then float the closed bag in your tank for about 15 minutes, so the water inside warms up slowly before you let them out."
  },
  {
    photo: "post-warm.jpg",
    title: "Keep them warm",
    date: "31 Dec 2026",
    caption: "Use a heater and aim for about 24 to 26 °C. A cheap thermometer makes it easy to check."
  },
  {
    photo: "post-feed.jpg",
    title: "Small meals are best",
    date: "31 Dec 2026",
    caption: "Feed a small pinch once or twice a day, only what they finish in a minute or two. Leftover food makes the water dirty."
  },
  {
    photo: "post-water.jpg",
    title: "Fresh water every week",
    date: "31 Dec 2026",
    caption: "Change about a quarter of the water each week. Treat tap water with conditioner first, and match the temperature of the tank."
  },
  {
    photo: "post-babies.jpg",
    title: "Expect babies",
    date: "31 Dec 2026",
    caption: "Males and females kept together will breed, so have a plan for the fry. Plants give the little ones somewhere to hide."
  },
  {
    photo: "post-tankmates.jpg",
    title: "Look after those fins",
    date: "31 Dec 2026",
    caption: "Big tails are easy to nip and hard to swim with. Choose peaceful tankmates and keep the filter flow gentle."
  }
];

// PRODUCTS YOU RECOMMEND, on the Products page. Four groups, each with a list of items.
// name and why: what it is and why it helps.
// pick:  optional. The exact brand or product you use, such as "Brand X 100 ml". Shown as "Our pick".
// link:  optional. A web address for the pick.
// photo: optional. A picture in the "photos" folder.
// icon:  bottle, filter, food or plant.
// Set PRODUCTS to [] to hide the links to the page.
const PRODUCTS_TITLE = "What you'll need";
const PRODUCTS_TEXT = "The things we recommend for a healthy guppy tank.";
const PRODUCTS_NOTE = "Always follow the label on any chemical. Put old plants in the bin, never in a drain or creek.";
const PRODUCTS = [
  {
    group: "Chemicals", icon: "bottle",
    items: [
      { name: "Water conditioner", why: "Makes tap water safe by removing chlorine. Use it every time you add new water." },
      { name: "Bacteria starter", why: "Helps a new tank get ready for fish." },
      { name: "Water test kit", why: "Shows problems like ammonia before your fish get sick." }
    ]
  },
  {
    group: "Equipment", icon: "filter",
    items: [
      { name: "Heater and thermometer", why: "Keeps the water steady at about 24 to 26 °C." },
      { name: "Sponge filter", why: "Cleans the water with a gentle flow, and won't suck up babies." },
      { name: "Tank lid", why: "Guppies can jump, so keep the top covered." }
    ]
  },
  {
    group: "Food", icon: "food",
    items: [
      { name: "Small flakes or micro pellets", why: "The everyday meal. Guppies have small mouths, so go for tiny pieces." },
      { name: "Baby brine shrimp", why: "A protein treat, frozen or live, and great for growing babies." },
      { name: "Fry powder", why: "Food fine enough for newborn guppies." }
    ]
  },
  {
    group: "Plants", icon: "plant",
    items: [
      { name: "Java moss", why: "Gives babies somewhere to hide." },
      { name: "Java fern", why: "Hardy and happy in low light. Tie it to wood or rock." },
      { name: "Anubias", why: "Slow growing, with tough leaves. Good for beginners." }
    ]
  }
];

// EMAIL SIGN-UP BOX. Emails are kept in a free Kit account (kit.com), never on this site.
// kitForm: the number of your Kit form. While it is "", the box stays hidden on the live site.
const NEWS = {
  kitForm: "",
  title: "Get guppy news by email",
  text: "Care tips, new guppies and offers, sent to your inbox.",
  button: "Subscribe",
  promise: "By subscribing, you agree to get these emails from DoFamily GuppyLab. You can unsubscribe at any time."
};

// VIDEOS AT THE TOP OF THE SITE. They swap in a shuffled order.
// Put the clip in the "videos" folder, then write its exact name here. Capital letters matter.
// The first one always plays first. Sound is off. Short clips (about 12 seconds) load fastest.
// keep: wide screens trim a square video a little. Say which part to keep: "top", "middle" or "bottom".

const TOP_VIDEOS = [
  { file: "koi.mp4",          keep: "bottom" },
  { file: "orange.mp4",       keep: "bottom" },
  { file: "lace.mp4",         keep: "middle" },
  { file: "orange-black.mp4", keep: "middle" },
  { file: "red.mp4",          keep: "top" },
  { file: "topaz.mp4",        keep: "middle" }
];
const TOP_SECONDS = 6;                 // how long each one shows
const TOP_COVER = "koi-cover.jpg";     // picture from the "photos" folder, shown while the first one loads

// LATEST VIDEOS. A row of clips with a link to that guppy's price. Hidden while the list is empty.
// To add one, paste this line between the [ ] below and change it:
//   { date: "2026-12-31", guppy: "Platinum Dumbo Koi Big Ear Red Tail", file: "new.mp4", link: "" },
// guppy: the name exactly as written in the FISH list below
// file:  a video in the "videos" folder. OR leave it as "" and put a Facebook video address in link.
// Newest goes first. Six are shown. Don't use clips with other people's music.

const VIDEOS = [
];

// One { ... } block per type of guppy. Copy a block to add one, delete a block to remove one.
//
// category: one of the names in CATEGORIES, spelled the same way
// soon:    true shows a "Coming soon" card with no price. Delete it when the guppy is ready.
// checkPhoto: true shows "Check photo". Delete it once you know the photo is right.
// options: what people can buy. male and female say how many of each are in it.
//          price is a number with no $ sign, such as 40. Write null to show "Ask for price".
// was:     an old price to cross out when something is on sale. Leave it out normally.
// stock:   how many lots you can sell. 0 shows "Sold out".
// photo:   put the picture in the "photos" folder and write its exact name, such as "koi.jpg".
//          Leave it as "" to show the moving drawing instead.
// video:   a short clip in the "videos" folder, such as "5b.mp4". It plays when someone points at the photo,
//          or taps it on a phone. About 10 seconds is best. Leave it out for no video.
//
// The drawing (six-digit colour codes, such as "#c81e4a"):
// pattern: "plain", "spots", "grass" (tiny specks), "cobra" (snakeskin) or "half" (dark back half)
// ears:    true gives it big "dumbo" side fins
// short:   true gives it a short body
// koi:     true gives it a coloured face

// The category buttons above the guppies, in this order. Every guppy needs one of these.
const CATEGORIES = ["Albino", "Dragon", "Glass Belly", "Koi", "Dumbo", "Full Gold 24K", "Half Black Body"];

const FISH = [
  {
    category: "Albino",
    name: "Red Koi Red Ears Glass Belly Ribbon FinC",
    about: "",
    options: [
      { label: "Pair", male: 1, female: 1, price: 80 }
    ],
    stock: 3,   // change this when pairs sell
    photo: "guppy-7.jpg", video: "1a.mp4",
    pattern: "plain", ears: false, short: false,
    body: "#f0301f", tail: "#ee1c18", marks: "#8a0710"
  },
  {
    category: "Albino",
    name: "Blue Topaz Thick RB FinC",
    about: "",
    options: [
      { label: "Pair", male: 1, female: 1, price: 80 }
    ],
    stock: 3,   // change this when pairs sell
    photo: "1b.jpg", video: "1b.mp4",
    pattern: "plain", ears: false, short: false,
    body: "#e9d3cf", tail: "#5fb4e8", marks: "#1f5f9a"
  },
  {
    category: "Dragon",
    name: "Red Dragon DB",
    about: "",
    options: [
      { label: "Pair", male: 1, female: 1, price: 80 }
    ],
    stock: 3,   // change this when pairs sell
    photo: "guppy-4.jpg", video: "2a.mp4",
    pattern: "cobra", ears: false, short: false,
    body: "#5fa3dc", tail: "#c8553a", marks: "#2a1220"
  },
  {
    category: "Dragon",
    name: "Blue Dragon BDS Half Moon",
    about: "",
    options: [
      { label: "Pair", male: 1, female: 1, price: 80 }
    ],
    stock: 3,   // change this when pairs sell
    photo: "2b.jpg", video: "2b.mp4",
    pattern: "grass", ears: false, short: false,
    body: "#cdb4b8", tail: "#2f4a9a", marks: "#0b1130"
  },
  {
    category: "Glass Belly",
    name: "Dumbo Red Tail Glass Belly RB",
    about: "",
    options: [
      { label: "Pair", male: 1, female: 1, price: 80 }
    ],
    stock: 3,   // change this when pairs sell
    photo: "guppy-1.jpg", video: "3a.mp4",
    pattern: "plain", ears: true, short: false,
    body: "#f3e6d8", tail: "#ff5a14", marks: "#a83a00"
  },
  {
    category: "Glass Belly",
    name: "New Glass Belly",
    about: "",
    options: [
      { label: "Pair", male: 1, female: 1, price: null }
    ],
    stock: 0,
    photo: "", soon: true,
    pattern: "plain", ears: false, short: false,
    body: "#e6dcd6", tail: "#8fb7c9", marks: "#4a6a7a"
  },
  {
    category: "Koi",
    name: "Platinum Dumbo Koi Big Ear Red Tail",
    about: "Super short body. Platinum white with a red face, big ears and a red tail.",
    options: [
      { label: "Pair", male: 1, female: 1, price: 80 }
    ],
    stock: 6,
    photo: "koi.jpg", video: "4a.mp4",
    pattern: "plain", ears: true, short: true, koi: true,
    body: "#e9f0f6", tail: "#f0261c", marks: "#8d0d14"
  },
  {
    category: "Dumbo",
    name: "Dumbo Koi RB",
    about: "",
    options: [
      { label: "Pair", male: 1, female: 1, price: 80 }
    ],
    stock: 3,   // change this when pairs sell
    photo: "guppy-5.jpg", video: "5a.mp4",
    pattern: "half", ears: true, short: false,
    body: "#e9c9a0", tail: "#ff8a1f", marks: "#1d1410"
  },
  {
    category: "Dumbo",
    name: "Green Dumbo",
    about: "",
    options: [
      { label: "Pair", male: 1, female: 1, price: 80 }
    ],
    stock: 3,   // change this when pairs sell
    photo: "5b.jpg", video: "5b.mp4",
    pattern: "plain", ears: true, short: false,
    body: "#bcd8b8", tail: "#2fa36b", marks: "#0c4a30"
  },
  {
    category: "Dumbo",
    name: "Platinum Dumbo White Tail",
    about: "",
    options: [
      { label: "Pair", male: 1, female: 1, price: 80 }
    ],
    stock: 3,   // change this when pairs sell
    photo: "5c.jpg", video: "5c.mp4",
    pattern: "plain", ears: true, short: false,
    body: "#cfdcec", tail: "#eef3f9", marks: "#8fa3c4"
  },
  {
    category: "Full Gold 24K",
    name: "Full Gold 24K Ribbon Short Body FinC",
    about: "",
    options: [
      { label: "Pair", male: 1, female: 1, price: 80 }
    ],
    stock: 3,   // change this when pairs sell
    photo: "6a.jpg", video: "6a.mp4",
    pattern: "plain", ears: false, short: true,
    body: "#f2d27a", tail: "#f0c23c", marks: "#9a7416"
  },
  {
    category: "Half Black Body",
    name: "Half Black White RB",
    about: "",
    options: [
      { label: "Pair", male: 1, female: 1, price: 80 }
    ],
    stock: 3,   // change this when pairs sell
    photo: "7a.jpg", video: "7a.mp4",
    pattern: "half", ears: false, short: false,
    body: "#dfe3ea", tail: "#f3f5f9", marks: "#14161f"
  }
];

// Makes each post's own link. No need to change this.
const postId = p => p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
