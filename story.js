// PlantDex story scenes.
// Each scene plays once, the first time its trigger is true, and can be replayed from Settings.
//
// trigger: intro | firstCatch | firstFood | night | firstDonation | firstRare | legendary | complete
//          or "dex:N" (N dex slots filled), e.g. "dex:10"
// lines:   e = Professor Fern's expression: neutral | happy | surprised | thinking
//          t = what he says. {name} becomes the player's name.
//          ask: "name" shows a name box after that line.
//
// To add a scene later, copy one block, give it a new id and trigger, and write new lines.

window.SCENES = {
  intro: {
    title: "Welcome to the greenhouse",
    trigger: "intro",
    lines: [
      { e: "neutral", t: "Hm-hm! Oh, hello there. Don't mind how slowly I turn around. Turtles never rush." },
      { e: "happy", t: "My name is Fern. Folks call me the Professor, mostly because I've been around a very long time." },
      { e: "thinking", t: "This world is full of plants. Some bloom at dawn, some only at night, and a few are so rare I've seen them only once." },
      { e: "neutral", t: "I've been writing down every one of them. But my legs are short, and the world is very big." },
      { e: "neutral", t: "Before we go on... what should I call you?", ask: "name" },
      { e: "happy", t: "{name}! A fine, sturdy name. Like a good oak." },
      { e: "happy", t: "Here. This is your PlantDex. It has 66 empty pages, waiting to be filled." },
      { e: "neutral", t: "Point it at a plant and it will tell you what it is. Catch it, and the page fills in." },
      { e: "neutral", t: "Bring your finds to me at the Herbarium and I'll press them for the collection. Each one earns you seeds." },
      { e: "thinking", t: "Let's start simple. Every greenhouse has a white lily somewhere. Find one and scan it!" },
      { e: "happy", t: "Your plant journey starts now, {name}. Slowly is fine. Hm-hm!" }
    ]
  },

  firstCatch: {
    title: "Your first page",
    trigger: "firstCatch",
    lines: [
      { e: "surprised", t: "Oh! Did you feel that? Your PlantDex just filled its first page!" },
      { e: "thinking", t: "Every plant has its season. Tap 'Around now' in the Dex to see what's blooming today." },
      { e: "happy", t: "And I post a bounty every morning. Find that plant and I'll pay triple seeds." }
    ]
  },

  firstDonation: {
    title: "The first specimen",
    trigger: "firstDonation",
    lines: [
      { e: "happy", t: "My first specimen from you! I'll press it gently between two sheets of paper." },
      { e: "neutral", t: "Each plant family gets its own wing. Fill a whole wing, and that family is on display for good." }
    ]
  },

  firstFood: {
    title: "Something to eat",
    trigger: "firstFood",
    lines: [
      { e: "happy", t: "A food plant! People have been growing plants like this for thousands of years." },
      { e: "thinking", t: "One rule, {name}. Never eat a plant just because the PlantDex named it." },
      { e: "neutral", t: "Some tasty plants have poisonous look-alikes. Always check with someone who really knows." }
    ]
  },

  night: {
    title: "After dark",
    trigger: "night",
    lines: [
      { e: "surprised", t: "Out after dark, were you? Good. Some flowers only open for the moths." },
      { e: "thinking", t: "Try the Dex at different times of day. Mornings and nights hide different plants." }
    ]
  },

  ten: {
    title: "Ten pages",
    trigger: "dex:10",
    lines: [
      { e: "happy", t: "Ten pages already! At this rate you'll pass me. Admittedly, that's not hard." }
    ]
  },

  firstRare: {
    title: "A rare find",
    trigger: "firstRare",
    lines: [
      { e: "surprised", t: "Is that... a rare one? My shell is tingling." },
      { e: "thinking", t: "Rare plants hide in special places: bogs, stream banks, deep mountain woods. Keep your eyes open." }
    ]
  },

  halfway: {
    title: "Halfway there",
    trigger: "dex:33",
    lines: [
      { e: "happy", t: "Half the PlantDex, {name}! I'm proud of you. Truly." },
      { e: "thinking", t: "But the legends are still out there. The Lady's Slipper. The Ghost Pipe. The Venus Flytrap. The old Chestnut." }
    ]
  },

  legendary: {
    title: "A legend",
    trigger: "legendary",
    lines: [
      { e: "surprised", t: "{name}... do you know what you've found?" },
      { e: "thinking", t: "In all my years, I've seen one of these only once. Take a good, long look." }
    ]
  },

  complete: {
    title: "Every page",
    trigger: "complete",
    lines: [
      { e: "surprised", t: "Every page. Every single page." },
      { e: "happy", t: "You did what I never could, {name}. The PlantDex is complete." },
      { e: "thinking", t: "But plants keep growing, and the world keeps changing. Shall we keep looking? Hm-hm!" }
    ]
  }
};
