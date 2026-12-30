const brands = [
    { name: "bodyarmor.jpg", img: "img/bodyarmor.jpg" },
    {name: "gatorage", img: "img/gatorage_logo.png"},
    {name: "liquidiv", img: "img/liquidiv_logo.png"}, 
    {name: "lmnt", img: "img/lmnt_logo.png"},
    {name: "nuun", img: "img/nuun_logo.webp"},
    {name: "pedialyte", img: "img/pedialyte_logo.png"},
    {name: "propel", img: "img/propel.png"},
    {name: "ultima", img:"img/ultima_logo.png"}
   
  ];

const category ="Hydration";

// Each attribute belongs to exactly one territory; both are saved with every response.
const territories = [
  {
    territory: "freedom",
    attributes: [
      "Adventure",
      "Freedom",
      "Courage",
      "Escape",
      "Dynamic",
      "Liberation",
      "Fearlessness",
      "Possibility",
      "Independence",
      "Rebellious",
      "Movement",
    ],
  },
  {
    territory: "status",
    attributes: [
      "Pride",
      "Doing my best",
      "Confidence",
      "Empowerment",
      "Optimization",
      "Self-Improvement",
      "Powerful",
      "Enablement",
      "Ambition",
    ],
  },
  {
    territory: "joy",
    attributes: [
      "Joy",
      "Carefreeness",
      "Relief",
      "Relaxation",
      "Naturalness",
      "Be at ease with myself",
      "Satisfaction",
      "Reassurance",
      "Contentment",
      "Comfort",
    ],
  },
  {
    territory: "logic",
    attributes: [
      "Control",
      "Effective",
      "Pragmatic",
      "Simplicity",
      "Practical",
      "Down to earth",
      "Functional",
      "Savvy",
      "Value",
      "Proven",
      "Efficiency",
    ],
  },
  {
    territory: "security",
    attributes: [
      "Safety",
      "Trusted",
      "Caring",
      "Protection",
      "Peace of mind",
      "Belonging",
      "Dependability",
      "Certainty",
      "Security",
      "Avoid embarrassment",
    ],
  },
  {
    territory: "stimulation",
    attributes: [
      "Zest for life",
      "Inspiration",
      "Vitality",
      "Fun",
      "Playfulness",
      "Energy",
      "Motivation",
    ],
  },
];

const pretest_attributes = [
  "Hot", 
  "Cold", 
  "Dangerous",
  "Refreshing", 
  "Cute",
  "Soft"
];


const pretest_images = [
  {name: "Cat", img: "pretest_img/pretest_cat.png", correct: ["Cute", "Soft"]},
  {name: "Fire", img:"pretest_img/pretest_fire.png", correct:["Dangerous", "Hot"]}, 
  {name: "Icecube", img: "pretest_img/pretest_icecube.png", correct:["Cold", "Refreshing"]}
]

const pretest_attributes_multiple = ["Hot", "Cold", "Dangerous", "Refreshing", "Cute", "Soft", "Travel", "Excitement", "Precise", "Time", "Deep", "Wet"]

const pretest_images_multiple = [
  {name: "Cat", img: "pretest_img/pretest_cat.png", correct: ["Cute", "Soft"]},
  {name: "Fire", img:"pretest_img/pretest_fire.png", correct:["Dangerous", "Hot"]}, 
  {name: "Icecube", img: "pretest_img/pretest_icecube.png", correct:["Cold", "Refreshing"]}, 
  {name: "Driving", img: "pretest_img/pretest_driving.png", correct:["Travel", "Excitement"]}, 
  {name: "Ocean", img: "pretest_img/pretest_ocean.png", correct:["Deep", "Wet"]},
  {name: "Clock", img: "pretest_img/pretest_clock.png", correct:["Precise", "Time"]}
]


const survey_name = "Essity_Focus_Survey"