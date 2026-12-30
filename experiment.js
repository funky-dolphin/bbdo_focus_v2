let hasRedirected = false;
function isMobileDevice() {
  return /Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent);
}

const minRT = 250;
const maxRT = 10000;

const respondentIsMobile = isMobileDevice();

console.log(respondentIsMobile);

//--------------------------------------------------SHARED MARKUP (styled in styles.css)--------------------------------------------------
document.documentElement.classList.toggle("is-mobile", respondentIsMobile);

// Message screen. `hint` is keyboard guidance, so it is only shown on desktop.
function screenHtml({ badge = "", title, text = [], hint = "", media = "" }) {
  return `
    <div class="screen">
      ${badge}
      <h1>${title}</h1>
      ${text.map((t) => `<p>${t}</p>`).join("")}
      ${respondentIsMobile ? "" : media}
      ${respondentIsMobile || !hint ? "" : `<p class="hint">${hint}</p>`}
    </div>`;
}

const goodBadge = `<div class="badge good">✓</div>`;
const badBadge = `<div class="badge bad">!</div>`;

// Desktop key legend, e.g. [["E", "Fits"], ["I", "Does not fit"]]
function keyOptionsHtml(options) {
  if (respondentIsMobile) return ""; // mobile gets real buttons instead
  return `
    <div class="options ${options.length === 2 ? "two" : "four"}">
      ${options
        .map(
          ([key, label], i) =>
            `<div class="option opt-${i + 1}"><span class="key">${key}</span>${label}</div>`,
        )
        .join("")}
    </div>`;
}

// Keyboard drawing with the given keys highlighted in option order
function keyboardHtml(activeKeys) {
  const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"].map((row) =>
    [...row]
      .map((k) => {
        const i = activeKeys.indexOf(k);
        return `<span class="${i < 0 ? "" : `opt-${i + 1}`}">${k}</span>`;
      })
      .join(""),
  );
  rows.push(`<span class="space"></span>`);
  return `<div class="keyboard">${rows.map((r) => `<div class="keyboard-row">${r}</div>`).join("")}</div>`;
}

const primaryButton = (choice) =>
  `<button class="primary-button">${choice}</button>`;
const optionButton = (choice, index) =>
  `<button class="touch-option opt-${index + 1}">${choice}</button>`;

function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

const rdud =
  getQueryParam("rdud") ||
  getQueryParam("rid") ||
  getQueryParam("id") ||
  "UNKNOWN";

const jsPsych = initJsPsych({
  show_progress_bar: true,
});
//   {
//   on_finish: function () {
//     // jsPsych.data.get().localSave('csv', 'miat_results.csv');
//     const allData = jsPsych.data.get().values();
//     database
//       .ref(`miat_results/${survey_name}`)
//       .push(allData)
//       .then(() => console.log('✅ Written to Firebase'))
//       .catch(e => console.error('❌ Firebase error', e));
//   }
// });

jsPsych.data.addProperties({ rdud: rdud, mobile: respondentIsMobile });

const respondent_id = jsPsych.randomization.randomID(10);

// Flat attribute list, plus a lookup from attribute to its territory (see miat_config.js)
const attributes = territories.flatMap((t) => t.attributes);
const territoryByAttribute = Object.fromEntries(
  territories.flatMap((t) => t.attributes.map((attr) => [attr, t.territory])),
);

const timeline = [];

const mobileBreakerTrial = {
  type: jsPsychHtmlKeyboardResponse,
  stimulus: "",
  choices: "NO_KEYS",
  trial_duration: 20,
  data: { trial_category: "mobile_breaker" },
  on_finish: function (data) {
    // Optional: clear out fields so it's obvious to drop
    data.trial_type = "mobile_breaker";
  },
};

///--------------------------------------------------ATTENTION QUESTIONS--------------------------------------------------------------------------------------------------
///-----------------------------------------------------------------------------------------------------------------------------------------------------------------------
const attentionCheck1 = {
  timeline: [
    ...(respondentIsMobile ? [mobileBreakerTrial] : []), // BEFORE

    {
      type: respondentIsMobile
        ? jsPsychHtmlButtonResponse
        : jsPsychHtmlKeyboardResponse,
      stimulus: () => `
        <div class="trial">
          <div class="card"><p class="word">What is 3 × 2?</p></div>
          ${keyOptionsHtml([["E", "6"], ["I", "9"]])}
        </div>`,
      choices: respondentIsMobile ? ["6", "9"] : ["e", "i"],
      button_html: respondentIsMobile ? optionButton : undefined,
      data: {
        part: "attention_check",
        question: "3 × 2",
        correct_answer: "6",
      },
      on_finish: function (data) {
        if (respondentIsMobile) {
          const opts = ["6", "9"];
          data.user_answer =
            data.response !== null ? opts[data.response] : null;
        } else {
          const keyToAnswer = { e: "6", i: "9" };
          data.user_answer = keyToAnswer[data.response];
        }
        data.accurate = data.user_answer === data.correct_answer;
      },
    },

    ...(respondentIsMobile ? [mobileBreakerTrial] : []), // AFTER
  ],
};
const attentionCheck2 = {
  timeline: [
    ...(respondentIsMobile ? [mobileBreakerTrial] : []), // BEFORE

    {
      type: respondentIsMobile
        ? jsPsychHtmlButtonResponse
        : jsPsychHtmlKeyboardResponse,
      stimulus: () => `
        <div class="trial">
          <div class="card"><p class="word">What is 11-3?</p></div>
          ${keyOptionsHtml([["E", "6"], ["I", "8"]])}
        </div>`,
      choices: respondentIsMobile ? ["5", "8"] : ["e", "i"],
      button_html: respondentIsMobile ? optionButton : undefined,
      data: {
        part: "attention_check",
        question: "11 - 3",
        correct_answer: "8",
      },
      on_finish: function (data) {
        if (respondentIsMobile) {
          const opts = ["5", "8"];
          data.user_answer =
            data.response !== null ? opts[data.response] : null;
        } else {
          const keyToAnswer = { e: "6", i: "8" };
          data.user_answer = keyToAnswer[data.response];
        }
        data.accurate = data.user_answer === data.correct_answer;
      },
    },

    ...(respondentIsMobile ? [mobileBreakerTrial] : []), // AFTER
  ],
};

const attentionCheck3 = {
  type: respondentIsMobile
    ? jsPsychHtmlButtonResponse
    : jsPsychHtmlKeyboardResponse,

  stimulus: () => `
        <div class="trial">
          <div class="card"><p class="word">What is 5 + 7?</p></div>
          ${keyOptionsHtml([["A", "10"], ["S", "11"], ["K", "12"], ["L", "13"]])}
        </div>`,

  // Choices = labels for buttons or keypresses
  choices: respondentIsMobile ? ["10", "11", "12", "13"] : ["a", "s", "k", "l"],

  // Mobile button renderer
  button_html: respondentIsMobile ? optionButton : undefined,

  data: {
    part: "attention_check",
    question: "5+7",
    correct_answer: "12",
  },

  on_finish: function (data) {
    if (respondentIsMobile) {
      // Fallback to trial definition choices
      const trialChoices = ["10", "11", "12", "13"];
      if (data.response !== null && data.response < trialChoices.length) {
        data.user_answer = trialChoices[data.response];
      } else {
        data.user_answer = null;
      }
    } else {
      const keyToAnswer = { a: "10", s: "11", k: "12", l: "13" };
      data.user_answer = keyToAnswer[data.response] || null;
    }

    data.accurate = data.user_answer === data.correct_answer;
  },
};

const attentionCheck4 = {
  type: respondentIsMobile
    ? jsPsychHtmlButtonResponse
    : jsPsychHtmlKeyboardResponse,
  stimulus: () => `
        <div class="trial">
          <div class="card"><p class="word">What is 4 × 6?</p></div>
          ${keyOptionsHtml([["A", "18"], ["S", "24"], ["K", "36"], ["L", "48"]])}
        </div>`,
  choices: respondentIsMobile ? ["18", "24", "36", "48"] : ["a", "s", "k", "l"],

  button_html: respondentIsMobile ? optionButton : undefined,

  data: {
    part: "attention_check",
    question: "4 × 6",
    correct_answer: "24",
  },

  on_finish: function (data) {
    if (respondentIsMobile) {
      // ✅ Use explicit fallback to prevent undefined errors
      const trialChoices = ["18", "24", "36", "48"];
      if (data.response !== null && data.response < trialChoices.length) {
        data.user_answer = trialChoices[data.response];
      } else {
        data.user_answer = null;
      }
    } else {
      const keyToAnswer = { a: "18", s: "24", k: "36", l: "48" };
      data.user_answer = keyToAnswer[data.response] || null;
    }
    data.accurate = data.user_answer === data.correct_answer;
  },
};

///--------------------------------------------------ATTENTION QUESTIONS--------------------------------------------------------------------------------------------------
///-----------------------------------------------------------------------------------------------------------------------------------------------------------------------

///--------------------------------------------------GENERATE FLAT SIAT TEST-----------------------------------------------------------------------------------------------
function generateFlatTrials(trialVars, respondentId, partLabel) {
  const trials = [];

  trialVars.forEach((vars) => {
    const trial = {
      type: respondentIsMobile
        ? jsPsychHtmlButtonResponse
        : jsPsychHtmlKeyboardResponse,
      stimulus: () => `
        <div class="trial">
          ${
            vars.category
              ? `<div><p class="label">Category</p><p class="category">${vars.category}</p></div>`
              : ""
          }
          ${
            vars.img_src
              ? `<img class="photo" src="${vars.img_src}" alt="${vars.img_name || ""}" />`
              : ""
          }
          <div class="card"><p class="word">${vars.attribute}</p></div>
          ${keyOptionsHtml([["E", "Fits"], ["I", "Does not fit"]])}
        </div>`,
      choices: respondentIsMobile ? ["Fits", "Does not fit"] : ["e", "i"],
      button_html: respondentIsMobile ? optionButton : undefined,
      data: {
        part: partLabel,
        respondent_id: respondentId,
        ...vars,
      },
      on_finish: function (data) {
        let label;
        if (respondentIsMobile) {
          label = data.response === 0 ? "Fits" : "Does not fit";
        } else {
          label = data.response === "e" ? "Fits" : "Does not fit";
        }
        data.selected_label = label;

        if (vars.is_correct !== undefined) {
          data.accurate = label === (vars.is_correct ? "Fits" : "Does not fit");
        }
        if (data.rt < minRT) data.rt_flag = "too_fast";
        if (data.rt > maxRT) data.rt_flag = "too_slow";
        if (data.rt >= minRT && data.rt <= maxRT) data.rt_flag = "valid";
      },
    };

    trials.push(trial);

    if (respondentIsMobile) {
      trials.push({
        type: jsPsychHtmlKeyboardResponse,
        stimulus: "",
        choices: "NO_KEYS",
        trial_duration: 20,
        data: { trial_category: "mobile_breaker" },
      });
    }
  });

  return trials;
}

function generateFlatMultiBrandTrials(
  trialVars,
  respondentId,
  partLabel,
  isPretest = false,
) {
  const trials = [];

  trialVars.forEach((vars) => {
    const imageNames = vars.image_names || vars.brand_options;
    const imagePaths = vars.image_paths || vars.brand_images;

    const trial = {
      type: respondentIsMobile
        ? jsPsychHtmlButtonResponse
        : jsPsychHtmlKeyboardResponse,
      stimulus: () => {
        const promptText = isPretest
          ? "Which image best represents:"
          : "Which brand best represents:";
        const brandKeys = ["A", "S", "K", "L"];

        const imageOptions = respondentIsMobile
          ? "" // mobile gets real image buttons instead
          : `
          <div class="image-options">
            ${imagePaths
              .map(
                (img, i) => `
              <div class="image-option">
                <img src="${img}" />
                <span class="key opt-${i + 1}">${brandKeys[i]}</span>
              </div>`,
              )
              .join("")}
          </div>`;

        return `
        <div class="trial">
          <div class="card">
            <p class="label">${promptText}</p>
            <p class="word">${vars.attribute}</p>
          </div>
          ${imageOptions}
        </div>`;
      },
      choices: respondentIsMobile ? ["0", "1", "2", "3"] : ["a", "s", "k", "l"],
      button_html: respondentIsMobile ? (choice, index) =>
            `<button class="touch-image"><img src="${imagePaths[index]}" /></button>` : undefined,
      data: {
        part: partLabel,
        respondent_id: respondentId,
        attribute: vars.attribute, // ✅ correct
        territory: vars.territory ?? null, // pretest attributes have no territory
        image_names: imageNames,
        image_paths: imagePaths,
        correct_image: isPretest ? vars.correct_image : null,
      },
      on_finish: function (data) {
        let selectedImage;
        if (respondentIsMobile) {
          if (
            data.response !== null &&
            data.response < data.image_names.length
          ) {
            selectedImage = data.image_names[data.response];
          } else {
            selectedImage = null;
          }
        } else {
          const keyToIndex = { a: 0, s: 1, k: 2, l: 3 };
          const idx = keyToIndex[data.response];
          selectedImage = data.image_names[idx];
        }
        data.selected_image = selectedImage;
        if (vars.correct_image) {
          data.correct_image = vars.correct_image;
          data.accurate = selectedImage === vars.correct_image;
        }
      },
    };

    trials.push(trial);

    if (respondentIsMobile) {
      trials.push({
        type: jsPsychHtmlKeyboardResponse,
        stimulus: "",
        choices: "NO_KEYS",
        trial_duration: 20,
        data: { trial_category: "mobile_breaker" },
      });
    }
  });

  return trials;
}



function generatePretestTrials(
  images,
  attributes,
  respondentId,
  mode = "balanced",
) {
  // mode can be "correct_only", "balanced", or "extended"
  const trials = [];
  const trialPairs = [];

  images.forEach((img) => {
    // Correct attributes
    const correctAttrs = img.correct;

    if (mode === "correct_only") {
      // Only correct attributes
      correctAttrs.forEach((attr) => {
        trialPairs.push(makeTrial(img, attr, respondentId));
      });
    } else {
      // For balanced/extended, include distractors
      const distractors = attributes.filter((a) => !correctAttrs.includes(a));
      const numDistractors = mode === "balanced" ? 1 : 2;

      correctAttrs.forEach((attr) => {
        // Always include the correct one
        trialPairs.push(makeTrial(img, attr, respondentId));
      });

      // Add random distractors
      const sampled = jsPsych.randomization.sampleWithoutReplacement(
        distractors,
        numDistractors,
      );
      sampled.forEach((attr) => {
        trialPairs.push(makeTrial(img, attr, respondentId));
      });
    }
  });

  // Shuffle and flatten (mobile breaker support stays the same)
  return jsPsych.randomization.shuffle(trialPairs).flat();
}

function makeTrial(img, attr, respondentId) {
  const trial = {
    type: respondentIsMobile
      ? jsPsychHtmlButtonResponse
      : jsPsychHtmlKeyboardResponse,
    stimulus: () => `
      <div class="trial">
        <img class="photo" src="${img.img}" alt="${img.name}" />
        <div class="card"><p class="word">${attr}</p></div>
        ${keyOptionsHtml([["E", "Fits"], ["I", "Does not fit"]])}
      </div>`,
    choices: respondentIsMobile ? ["Fits", "Does not fit"] : ["e", "i"],

    button_html: respondentIsMobile ? optionButton : undefined,

    data: {
      part: "pretest_single_implicit",
      respondent_id: respondentId,
      img_src: img.img,
      category_name: img.name,
      attribute: attr,
      is_correct: img.correct.includes(attr),
    },
    on_finish: function (data) {
      let userSaysFits;
      if (respondentIsMobile) {
        userSaysFits = data.response === 0;
      } else {
        userSaysFits = data.response === "e";
      }
      data.user_answer = userSaysFits ? "Fits" : "Does not fit";
      data.correct_answer = data.is_correct ? "Fits" : "Does not fit";
      data.accurate = userSaysFits === data.is_correct;
    },
  };
  if (respondentIsMobile) {
    return [
      trial,
      {
        type: jsPsychHtmlKeyboardResponse,
        stimulus: "",
        choices: "NO_KEYS",
        trial_duration: 20,
        data: { trial_category: "mobile_breaker", part: "Breaker" },
      },
    ];
  }

  return trial;
}

const pretest_trials = generatePretestTrials(
  pretest_images,
  pretest_attributes,
  respondent_id,
  "balanced",
);

// ✅ Flatten directly into main timeline

//------------------------------------------------------------------------------------------------------
// Generate trials for Multiple implicitit pretesting
//-------------------------------------------------------------------------------------------------------

function generateMultiplePretestTrials(attributes, images) {
  const trials = [];

  attributes.forEach((attr) => {
    // Identify the correct image for this attribute
    const correctImage = images.find((img) => img.correct.includes(attr));
    const otherImages = images.filter((img) => img !== correctImage);

    // Choose 3 random distractors
    const distractors = jsPsych.randomization.sampleWithoutReplacement(
      otherImages,
      3,
    );

    // Combine & shuffle
    const allOptions = jsPsych.randomization.shuffle([
      correctImage,
      ...distractors,
    ]);

    trials.push({
      attribute: attr,
      image_names: allOptions.map((img) => img.name),
      image_paths: allOptions.map((img) => img.img),
      correct_image: correctImage.name,
    });
  });

  return jsPsych.randomization.shuffle(trials);
}
const pretest_trials_multiple = generateMultiplePretestTrials(
  pretest_attributes_multiple,
  pretest_images_multiple,
);

console.log(pretest_trials_multiple);

//------------------------------------------------------------------------------------------------------
function generateCategoryFitTrials(category, attributes) {
  return attributes.map((attr) => ({
    category: category,
    attribute: attr,
    territory: territoryByAttribute[attr],
  }));
}
// Shuffled per respondent so territories aren't confounded with practice or fatigue
const category_fit_trials = jsPsych.randomization.shuffle(
  generateCategoryFitTrials(category, attributes),
);

//------------------------------------------------------------------------------------------------------
function generateCompleteBrandAttributeTrials(attributes, brands) {
  const trials = [];
  const brandAttrSeen = {};

  // Initialize brand-attribute matrix
  attributes.forEach((attr) => {
    brandAttrSeen[attr] = {};
    brands.forEach((b) => {
      brandAttrSeen[attr][b.name] = false;
    });
  });

  // Continue until all brand-attribute pairs are covered
  while (
    attributes.some((attr) => brands.some((b) => !brandAttrSeen[attr][b.name]))
  ) {
    for (let attr of jsPsych.randomization.shuffle(attributes)) {
      // Filter brands not yet used with this attribute
      const unseen = brands.filter((b) => !brandAttrSeen[attr][b.name]);

      // Fill with seen brands if we need 4 options
      const fillers = brands.filter((b) => brandAttrSeen[attr][b.name]);
      const needed = 4 - unseen.length;
      const fillerSample = jsPsych.randomization.sampleWithoutReplacement(
        fillers,
        Math.max(0, needed),
      );

      const trialBrands = jsPsych.randomization
        .shuffle([...unseen, ...fillerSample])
        .slice(0, 4);

      trialBrands.forEach((b) => {
        brandAttrSeen[attr][b.name] = true;
      });

      trials.push({
        attribute: attr,
        territory: territoryByAttribute[attr],
        brand_options: trialBrands.map((b) => b.name),
        brand_images: trialBrands.map((b) => b.img),
      });
    }
  }

  return trials;
}
const multi_brand_trials = generateCompleteBrandAttributeTrials(
  attributes,
  brands,
);
// console.log(multi_brand_trials)


function getLastRealTrial() {
  const all = jsPsych.data.get().values();
  for (let i = all.length - 1; i >= 0; i--) {
    if (all[i].trial_category !== "mobile_breaker" && !all[i].is_feedback) {
      return all[i];
    }
  }
  return null;
}

function wrapTrialWithRTCheck(trial) {
  return {
    timeline: [
      trial,

      // 📱 breaker BEFORE feedback (mobile only)
      ...(respondentIsMobile
        ? [
            {
              type: jsPsychHtmlKeyboardResponse,
              stimulus: "",
              choices: "NO_KEYS",
              trial_duration: 30,
              data: { trial_category: "mobile_breaker" },
            },
          ]
        : []),

      {
        type: respondentIsMobile
          ? jsPsychHtmlButtonResponse
          : jsPsychHtmlKeyboardResponse,
        stimulus: function () {
          const lastReal = getLastRealTrial();
          if (!lastReal) return "";

          if (lastReal.rt < minRT) {
            return screenHtml({
              badge: badBadge,
              title: "Too fast! Please slow down.",
              hint: "Press any key to repeat.",
            });
          }
          if (lastReal.rt > maxRT) {
            return screenHtml({
              badge: badBadge,
              title: "Too slow! Please respond faster.",
              hint: "Press any key to repeat.",
            });
          }
          return "";
        },
        choices: respondentIsMobile ? ["Continue"] : "ALL_KEYS",
        button_html: respondentIsMobile ? primaryButton : undefined,
        trial_duration: function () {
          const lastReal = getLastRealTrial();
          if (!lastReal) return 0;
          return lastReal.rt < minRT || lastReal.rt > maxRT ? null : 0; // null = wait for click, 0 = skip
        },
        on_finish: function (data) {
          data.is_feedback = true;
        },
      },

      // 📱 breaker AFTER feedback (mobile only)
      ...(respondentIsMobile
        ? [
            {
              type: jsPsychHtmlKeyboardResponse,
              stimulus: "",
              choices: "NO_KEYS",
              trial_duration: 30,
              data: { trial_category: "mobile_breaker" },
              conditional_function: function () {
                const last = jsPsych.data.get().last(1).values()[0];
                return last && last.is_feedback;
              },
            },
          ]
        : []),
    ],

    loop_function: function () {
      const lastReal = getLastRealTrial();
      if (!lastReal) return false;
      return lastReal.rt < minRT || lastReal.rt > maxRT;
    },
  };
}

//--------------------------------------------------------------------------------------------------------------------------------------------------------


function wrapPretestBlock(trials, minCorrect, partLabel) {
  const mobileBreakerTrial = {
    type: jsPsychHtmlKeyboardResponse,
    stimulus: "",
    choices: "NO_KEYS",
    trial_duration: 30,
    data: { trial_category: "mobile_breaker" },
  };

  // Score the latest attempt from its answers only. Breaker and feedback rows
  // must not count towards the window, or they push real answers out of it.
  const questionCount = trials.filter((t) => t.data.part === partLabel).length;
  const countCorrect = () =>
    jsPsych.data
      .get()
      .filterCustom((d) => d.part === partLabel)
      .last(questionCount)
      .filter({ accurate: true })
      .count();

  return {
    timeline: [
      { timeline: trials },

      // 📱 breaker BEFORE feedback
      ...(respondentIsMobile ? [mobileBreakerTrial] : []),

      // feedback screen
      {
        type: respondentIsMobile
          ? jsPsychHtmlButtonResponse
          : jsPsychHtmlKeyboardResponse,
        stimulus: function () {
          const correctCount = countCorrect();

          return correctCount >= minCorrect
            ? screenHtml({
                badge: goodBadge,
                title: `You got ${correctCount} correct.`,
                text: ["Great! Moving on."],
                hint: "Press any key to continue",
              })
            : screenHtml({
                badge: badBadge,
                title: `You only got ${correctCount} correct.`,
                text: ["Please try again."],
                hint: "Press any key to continue",
              });
        },
        choices: respondentIsMobile ? ["Continue"] : "ALL_KEYS",
        button_html: respondentIsMobile ? primaryButton : undefined,
        on_finish: function (data) {
          data.is_feedback = true;
        },
      },

      // 📱 breaker AFTER feedback
      ...(respondentIsMobile ? [mobileBreakerTrial] : []),
    ],

    loop_function: function () {
      return countCorrect() < minCorrect;
    },
  };
}

//---------------------------------------------------------------------------------------------------------------------------------------------------------

//UPLOAD IMAGES FOR PRELOAD HERE
////--------------------------------------------------------------------------------------------------------------------------------------------------------
const preload = {
  type: jsPsychPreload,
  images: [
    "pretest_img/pretest_cat.png",
    "pretest_img/pretest_fire.png",
    "pretest_img/pretest_driving.png",
    "pretest_img/pretest_icecube.png",
    "pretest_img/pretest_ocean.png",
    "pretest_img/pretest_clock.png",
    "img/bodyarmor.jpg",
    "img/gatorage_logo.png",
    "img/liquidiv_logo.png",
    "img/lmnt_logo.png",
    "img/nuun_logo.webp",
    "img/pedialyte_logo.png",
    "img/propel.png",
    "img/ultima_logo.png"]
};

timeline.push(preload);

//--------------------------------------------------------------------------------------------------------------------------------------------------------
////--------------------------------------------------------------------------------------------------------------------------------------------------------

//------------------------------------------------------------------------------------------------------
// add a new htmlkeyboard response to clear the loading bar from the screen
//--------------------------------------------------------------------------------------------------------
timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: "",
  choices: "NO_KEYS",
  trial_duration: 20,
  data: { trial_category: "mobile_breaker" },
  on_finish: function (data) {
    // Optional: clear out fields so it's obvious to drop
    data.trial_type = "mobile_breaker";
  }, // 200ms pause
});
//------------------------------------------------------------------------------------------------------

timeline.push({
  type: respondentIsMobile
    ? jsPsychHtmlButtonResponse
    : jsPsychHtmlKeyboardResponse,
  stimulus: screenHtml({
    title: "Welcome to our Implicit Association Survey!",
    text: ["Thank you for your time!"],
    hint: "Press space to continue.",
  }),
  save_trial_parameters: {
    stimulus: false,
  },
  // FIX: button_html must be a function, not a string
  button_html: respondentIsMobile ? primaryButton : undefined,
  choices: respondentIsMobile ? ["Begin"] : [" "],
});

//----------------------------------------------------------------------------------------------------------------

timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: "",
  choices: "NO_KEYS",
  trial_duration: 20,
  data: { trial_category: "mobile_breaker" },
  on_finish: function (data) {
    // Optional: clear out fields so it's obvious to drop
    data.trial_type = "mobile_breaker";
  }, // 200ms pause
});

//----------------------------------------------------------------------------------------------------------------

timeline.push({
  type: respondentIsMobile
    ? jsPsychHtmlButtonResponse
    : jsPsychHtmlKeyboardResponse,
  stimulus: screenHtml({
    title: "This test measures response time. There are no wrong answers.",
    text: respondentIsMobile
      ? []
      : ["Rest your index fingers near the E and I keys."],
    media: keyboardHtml(["E", "I"]),
    hint: "Press any key to continue",
  }),
  save_trial_parameters: {
    simulus: false,
  },
  button_html: respondentIsMobile ? primaryButton : undefined,
  choices: respondentIsMobile ? ["Ready"] : "ALL_KEYS",
});

//------------------------------------------------------------------------------------------------------

timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: "",
  choices: "NO_KEYS",
  trial_duration: 20,
  data: { trial_category: "mobile_breaker" },
  on_finish: function (data) {
    // Optional: clear out fields so it's obvious to drop
    data.trial_type = "mobile_breaker";
  }, // 200ms pause
});

//------------------------------------------------------------------------------------------------------

timeline.push({
  type: respondentIsMobile
    ? jsPsychHtmlButtonResponse
    : jsPsychHtmlKeyboardResponse,
  stimulus: screenHtml({
    title: "We will begin with a pretest to establish a baseline.",
    hint: "Press any key to begin",
  }),
  save_trial_parameters: {
    simulus: false,
  },
  button_html: respondentIsMobile ? primaryButton : undefined,
  choices: respondentIsMobile ? ["Begin Pre-Test"] : "ALL_KEYS",
});

//------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: "",
  choices: "NO_KEYS",
  trial_duration: 20,
  data: { trial_category: "mobile_breaker" },
  on_finish: function (data) {
    // Optional: clear out fields so it's obvious to drop
    data.trial_type = "mobile_breaker";
  }, // 200ms pause
});

//-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//--------ADDING SINGLE PRE-TEST TRIALS TO TIMELINE------------------------------------------------------------------------------------------------

const pretestBlock = wrapPretestBlock(
  pretest_trials,
  6,
  "pretest_single_implicit",
);
timeline.push(pretestBlock);


timeline.push({
  type: respondentIsMobile
    ? jsPsychHtmlButtonResponse
    : jsPsychHtmlKeyboardResponse,
  stimulus: screenHtml({
    title: "Thank you.",
    text: ["The real test will begin after this."],
    hint: "Press any key to begin",
  }),
  button_html: respondentIsMobile ? primaryButton : undefined,
  choices: respondentIsMobile ? ["Begin"] : "ALL_KEYS",

  save_trial_parameters: {
    stimulus: false,
  },
});

timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: "",
  choices: "NO_KEYS",
  trial_duration: 20,
  data: { trial_category: "mobile_breaker" },
  on_finish: function (data) {
    // Optional: clear out fields so it's obvious to drop
    data.trial_type = "mobile_breaker";
  }, // 200ms pause
});

//--------------------------------------------------------------------------------------------------------------------------------------------------------

const categoryFit_flat = generateFlatTrials(
  category_fit_trials,
  respondent_id,
  "Single Category IAT",
);

const insertSingeAttentionTests = Math.floor(categoryFit_flat.length / 2);
categoryFit_flat.splice(
  insertSingeAttentionTests,
  0,
  attentionCheck1,
  attentionCheck2,
);
console.log(categoryFit_flat);

const singleTrialsWithCheck = categoryFit_flat.map((t) =>
  wrapTrialWithRTCheck(t),
);
timeline.push(...singleTrialsWithCheck);

//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

//-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: "",
  choices: "NO_KEYS",
  trial_duration: 20,
  data: { trial_category: "mobile_breaker" },
  on_finish: function (data) {
    // Optional: clear out fields so it's obvious to drop
    data.trial_type = "mobile_breaker";
  }, // 200ms pause
});
//-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Single implicit test
//---------------------------------------------------------------------------------------------------------------------------------------

//------------------------------------------------------------------------------------------------------
//Complete SINGLE IMPLICIT COMPLETE
//------------------------------------------------------------------------------------------------------
const single_implicit_completition_trial = {
  type: respondentIsMobile
    ? jsPsychHtmlButtonResponse
    : jsPsychHtmlKeyboardResponse,
  stimulus: screenHtml({
    badge: goodBadge,
    title: "Part 1 Complete!",
    hint: "Press any key to continue to part 2.",
  }),
  button_html: respondentIsMobile ? primaryButton : undefined,
  choices: respondentIsMobile ? ["Continue"] : "ALL_KEYS",
  save_trial_parameters: {
    stimulus: false,
  },
};

const single_implicit_completition_timeline = respondentIsMobile
  ? [single_implicit_completition_trial, mobileBreakerTrial]
  : [single_implicit_completition_trial];

timeline.push({
  timeline: single_implicit_completition_timeline,
});
//------------------------------------------------------------------------------------------------------
// Multi Implicit Pretest Trial Start Button
//------------------------------------------------------------------------------------------------------
const multiImplicitIntroTrial = {
  type: respondentIsMobile
    ? jsPsychHtmlButtonResponse
    : jsPsychHtmlKeyboardResponse,
  stimulus: screenHtml({
    title:
      "Next, we will begin with a pretest to set a baseline for our Multiple Implicit portion.",
    text: respondentIsMobile
      ? []
      : [
          "Please place both hands on the keyboard with index and middle fingers on the A, S, K, and L keys.",
        ],
    media: keyboardHtml(["A", "S", "K", "L"]),
    hint: "Press any key to continue.",
  }),
  button_html: respondentIsMobile ? primaryButton : undefined,
  choices: respondentIsMobile ? ["Continue"] : "ALL_KEYS",
  save_trial_parameters: {
    stimulus: false,
  },
};
const multi_pretest_intro = respondentIsMobile
  ? [multiImplicitIntroTrial, mobileBreakerTrial]
  : [multiImplicitIntroTrial];

timeline.push({
  timeline: multi_pretest_intro,
});
// timeline_variables: pretest_trials_multiple,
// randomize_order: true
// });

//------------------------------------------------------------------------------------------------------
//Multiple Implicit Pretest Images Trial
//------------------------------------------------------------------------------------------------------
const multi_pretest_flat = generateFlatMultiBrandTrials(
  pretest_trials_multiple,
  respondent_id,
  "pretest_multiple_implicit",
  true,
);
console.log(multi_pretest_flat);
const multipretestBlock = wrapPretestBlock(
  multi_pretest_flat,
  7,
  "pretest_multiple_implicit",
);
timeline.push(multipretestBlock);

//-------------------------------------------------------------------------------------------------------------------
// Complete Multiple Pretest
//-------------------------------------------------------------------------------------------------------------------

const multiple_pretest_completion_trial = {
  type: respondentIsMobile
    ? jsPsychHtmlButtonResponse
    : jsPsychHtmlKeyboardResponse,
  stimulus: screenHtml({
    badge: goodBadge,
    title: "Multiple Pretest Complete!",
    text: ["The main task will begin next."],
    hint: "Press any key to continue to the main task.",
  }),
  button_html: respondentIsMobile ? primaryButton : undefined,
  choices: respondentIsMobile ? ["Continue"] : "ALL_KEYS",
  save_trial_parameters: {
    stimulus: false,
  },
};

timeline.push({
  timeline: respondentIsMobile
    ? [multiple_pretest_completion_trial, mobileBreakerTrial]
    : [multiple_pretest_completion_trial],
});

//-------------------------------------------------------------------------------------------------------------------

//------------------------------------------------------------------------------------------------------
// Multiple Implicit Brand Test
//------------------------------------------------------------------------------------------------------
const multi_main_flat = generateFlatMultiBrandTrials(
  multi_brand_trials,
  respondent_id,
  "Multiple IAT",
);
const insertMultiAttentionTests = Math.floor(multi_main_flat.length / 2);
multi_main_flat.splice(
  insertMultiAttentionTests,
  0,
  attentionCheck3,
  mobileBreakerTrial,
  attentionCheck4,
  mobileBreakerTrial,
);

const multiple_brand_trials_with_check = multi_main_flat.map((t) =>
  wrapTrialWithRTCheck(t),
);
timeline.push(...multiple_brand_trials_with_check);

timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: screenHtml({
    badge: goodBadge,
    title: "Thank you for participating!",
    text: ["Please keep this window open until redirect."],
  }),
  choices: "NO_KEYS",
  trial_duration: 1000,

  on_finish: async function () {
    if (hasRedirected) return;
    hasRedirected = true;

    const params = new URLSearchParams(window.location.search);

    const rdud = params.get("rdud") || "";
    const state = params.get("state") || "";

    const FINAL_URL = `https://sw2.decipherinc.com/survey/selfserve/34fd/261209?list=1&rdud=$rdud&state=${encodeURIComponent(state)}&rdud=${encodeURIComponent(rdud)}`;
    console.log("RDUD =", rdud);
    console.log("STATE =", state);
    console.log("FINAL_URL =", FINAL_URL);

    const allData = jsPsych.data
      .get()
      .values()
      .filter(
        (d) =>
          d.trial_type !== "preload" &&
          d.trial_category !== "mobile_breaker" &&
          d.trial_type !== "mobile_breaker" &&
          d.part !== "Breaker" &&
          !d.is_feedback,
      );

    try {
      await database.ref(`miat_results/${survey_name}`).push(allData);
      console.log("✅ Firebase save successful");
    } catch (e) {
      console.error("❌ Firebase save failed:", e);
    }

    window.location.href = FINAL_URL;
  },
});

console.log(timeline);
jsPsych.run(timeline);
