// What one idea turns into when somebody hears it wrong, how each idea behaves, and the islands.
export const SPILL = {
  'goose+': [['crop-'], ['sky+']], 'goose-': [['stone-'], ['water-']], 'sheep+': [['house+'], ['crop-']], 'sheep-': [['sky-'], ['person-']], 'tree+': [['house-'], ['water+']], 'tree-': [['water-'], ['stone+']], 'water+': [['goose+'], ['tree+']], 'water-': [['person+'], ['house-']], 'crop+': [['goose-'], ['house+']],
  'crop-': [['sheep+'], ['person-']], 'house+': [['tree-'], ['sky+']], 'house-': [['sky+'], ['water+']], 'stone+': [['person+'], ['sheep+']], 'stone-': [['tree-'], ['person+']], 'person+': [['goose+'], ['crop+']], 'person-': [['water-'], ['sheep-']], 'sky+': [['stone+'], ['goose-']], 'sky-': [['crop+'], ['tree-']],
};
// n: what it is called, y: what people yell, d: what it does. talk, speed and firm change how it spreads.
export const TRAIT = {
  'goose+': { n: 'Geese are holy', y: ['Honk!', 'Bow to the goose!', 'She chose me!'], d: 'Geese spread it too.' }, 'goose-': { n: 'Geese are evil', y: ['They hiss!', 'Do not trust it!', 'Spikes! Now!'], d: 'It spreads fast.', talk: 1.25 },
  'sheep+': { n: 'Sheep are holy', y: ['Baa!', 'She understands me!', 'Wool for all!'], d: 'Sheep spread it too.' }, 'sheep-': { n: 'Sheep are spies', y: ['It blinked!', 'Lower your voice!', 'Who sent it?'], d: 'Hard to talk them out of.', firm: 1.6 },
  'tree+': { n: 'Trees are our elders', y: ['Say sorry to it!', 'Listen to the oak!', 'Hug it!'], d: 'Slow, but firm.', speed: .85, firm: 1.9 }, 'tree-': { n: 'Trees are plotting', y: ['It moved!', 'Get the axe!', 'They are closer!'], d: 'People run faster.', speed: 1.25 },
  'water+': { n: 'Water is holy', y: ['Drink up!', 'I bathed twice!', 'Bless this puddle!'], d: 'It spreads fast.', talk: 1.25 }, 'water-': { n: 'Water is poison', y: ['Ale! Only ale!', 'To your health!', 'I love you all!'], d: 'Everybody is drunk and very loud.', talk: 1.45, speed: .85 },
  'crop+': { n: 'Bread is holy', y: ['He is risen!', 'Eat your roof!', 'All hail the loaf!'], d: 'It spreads fast.', talk: 1.25 }, 'crop-': { n: 'Bread is evil', y: ['Spit it out!', 'I smell toast!', 'Crumbs! Sinner!'], d: 'Hungry people run.', speed: 1.3 },
  'house+': { n: 'Build higher', y: ['One more floor!', 'Higher!', 'Who needs stairs!'], d: 'Hard to talk them out of.', firm: 1.6 }, 'house-': { n: 'Roofs are a sin', y: ['Roofs off!', 'Let him see us!', 'I sold my ceiling!'], d: 'People run faster.', speed: 1.25 },
  'stone+': { n: 'The hill is holy', y: ['Kiss a rock!', 'He is kneeling!', 'Shh, he is sitting!'], d: 'Slow, but firm.', speed: .85, firm: 1.9 }, 'stone-': { n: 'The hill is watching', y: ['It moved closer!', 'Build a wall!', 'Do not look at it!'], d: 'Nearly impossible to undo.', firm: 2.4, talk: .85 },
  'person+': { n: 'We have a prophet', y: ['Write that down!', 'I have his sock!', 'He sneezed!'], d: 'It spreads fast.', talk: 1.3 }, 'person-': { n: 'There is a witch', y: ['Her! It is her!', 'Two spoons!', 'Not me!'], d: 'It spreads fast, and falls apart fast.', talk: 1.6, firm: .6 },
  'sky+': { n: 'Always look up', y: ['He is up there!', 'My neck!', 'Was that him?'], d: 'They see your miracles from further away.' }, 'sky-': { n: 'Never look up', y: ['Hats on!', 'Bigger brim!', 'I saw nothing!'], d: 'Hard to talk them out of.', firm: 1.7 },
};
// towns: people in each. mutate: how often it is heard wrong. par: seconds for three stars. give: what you win.
export const LEVELS = [
  { n: 'The first village', towns: [40], lvl: 1, heat: .4, par: 40, give: 'bless', day: .2, tip: 'Zap something while people are watching.' },
  { n: 'Market day', towns: [70], lvl: 2, mutate: .1, gap: 16, par: 60, give: 'big', day: .5, tip: 'Somebody will hear it wrong. Pick them up and throw them in the sea.' },
  { n: 'Two towns', towns: [56, 40], lvl: 2, mutate: .08, gap: 18, par: 80, give: 'multi', day: .33, tip: 'The other town has not heard of you. Throw somebody over there.' },
  { n: 'The philosophers', towns: [84, 36], lvl: 3, mutate: .06, gap: 22, doubt: 3, par: 100, give: 'bow', day: .62, tip: 'Philosophers talk people out of it. They cannot swim.' },
  { n: 'The other faith', towns: [78, 64], lvl: 3, mutate: .05, gap: 24, rival: 1, par: 120, give: 'meteor', day: .2, tip: 'That town already believes something else. Zap one of them and watch the rest run.' },
  { n: 'The old city', towns: [96, 54, 42], lvl: 4, mutate: .08, gap: 17, doubt: 2, par: 140, day: .66, tip: 'Three towns, and everybody has an opinion.' },
  { n: 'The age of steam', towns: [112, 68, 46], lvl: 5, mutate: .1, gap: 14, doubt: 3, rival: 1, par: 160, day: .45, tip: 'Bigger crowds. Throw into the middle of them.' },
  { n: 'The skyline', towns: [124, 78, 58], lvl: 6, mutate: .11, gap: 12, doubt: 4, rival: 1, push: .95, par: 180, day: .86, tip: 'The whole city, at night. Good luck.' },
];
