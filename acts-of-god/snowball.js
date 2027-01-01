// Chain reactions. Every belief climbs five steps, then spills over into a different belief, which climbs too.
// {T} town, {P} somebody's name.
export const LADDER = {
  'goose+': ['{P} builds the goose a small statue, just in case.', 'Every roof in {T} gets a golden goose, so that no goose feels left out.', 'Geese need somewhere to hold meetings. {T} builds them a cathedral.', 'The geese are given an army. The army is also geese.', 'A goose is crowned. She bites the crown, and this becomes the national anthem.'],
  'goose-': ['{P} starts keeping a list of everything geese have done.', 'Every roof in {T} gets spikes. No goose is landing here again.', 'Somebody has to run the trials. {T} opens a goose prison.', 'All geese are banned. Watchtowers go up to look for geese.', 'There are no geese left. {T} builds a monument to being right about them.'],
  'sheep+': ['{P} invites a sheep to dinner. It goes well.', 'Sheep move in with families, so {T} covers its roofs in wool.', 'The sheep seem wise, so {T} builds them a palace.', 'Sheep get the vote. There are suddenly far more sheep.', 'A sheep wins the election. She stands perfectly still for forty years. Things have never been better.'],
  'sheep-': ['{P} notices that sheep never explain themselves.', 'Every house in {T} gets a large eye, to watch the sheep.', 'The sheep know they are being watched, which is suspicious. {T} builds a tower.', 'Now everyone is watching everyone. More towers.', 'The Eye is finished. It has seen nothing so far, and that is exactly what a sheep would want.'],
  'tree+': ['{P} says sorry to a tree and feels much better.', 'Trees deserve company, so {T} plants gardens on its roofs.', 'The oldest tree is asked to be a priest. It does not say no.', 'It is now illegal to be in the way of a tree. The forest moves in.', '{T} asks the Great Tree what to do next. Everyone sits down to wait for the answer.'],
  'tree-': ['{P} hears a tree creak and does not like its tone.', 'People swap their roofs for logs, as a warning to other trees.', '{T} puts the oldest tree on trial. It is made into the courthouse.', 'Every tree on this side of the island is cut down.', 'Stumps are also trees, technically. {T} builds the biggest stump, to keep an eye on it.'],
  'water+': ['{P} drinks from a puddle and declares it delicious.', 'Every roof in {T} becomes a small lake.', '{T} builds a fountain that never stops. Nobody has slept since.', 'They dig a new lake, because one can never be too blessed.', 'The Great Fountain can be seen from every bedroom, and heard in all of them.'],
  'water-': ['{P} gets a stomach ache and blames the well.', 'Nobody will touch water, so everyone in {T} lives in a barrel.', 'Ale needs a home of its own. {T} builds the Grand Brewery.', 'They drain the lake, to be safe. It takes ninety years and a lot of singing.', 'The world\u2019s largest barrel is finished. Nobody can remember why, but everybody cries.'],
  'crop+': ['{P} bakes a loaf that looks a bit like you.', 'If bread is holy, then roofs should be bread. {T} rises.', 'The Bread Basilica opens. It is best visited warm.', 'Every spare patch of land becomes a field. One pumpkin gets out of hand.', 'The holy loaf is now the largest building in the world. Birds are a real problem.'],
  'crop-': ['{P} feels sick after a sandwich and becomes a preacher.', 'Bread is hidden, then banned. {T} hangs empty plates on its roofs.', '{T} builds a tower for not eating in.', 'They burn the fields, and it smells wonderful. That makes everything worse.', 'The Empty Plate is unveiled. People come from miles away to not be fed.'],
  'house+': ['{P} adds a second floor for no reason. It feels holy.', 'The neighbours will not be outdone. Every house in {T} grows two floors.', '{T} builds a tower that has no door. It is considered pure.', 'Everyone is adding a floor. Several floors have not been introduced to each other.', 'The Unnecessary Tower is finished. Then somebody asks what it is for, and is asked to leave.'],
  'house-': ['{P} takes one tile off the roof, to be polite to you.', 'One by one the roofs come off. By spring there is not one left in {T}.', '{T} builds a hall without a roof, for discussing the rain.', 'Being indoors is now rude. People meet a lot more, and there are a lot more people.', 'The Great Roofless Hall is finished. The opening ceremony is rained off.'],
  'stone+': ['{P} sits on a rock and has a very good idea.', 'Everybody wants a rock. {T} puts stone altars on its roofs.', '{T} decides the hill is your knee, and builds it a temple.', 'One knee looks odd, so they build you a second hill.', 'They carve your knee, very large. They are proud of how accurate it is.'],
  'stone-': ['{P} is sure the hill was further away yesterday.', 'Every house in {T} becomes a small castle.', '{T} builds a wall and stands behind it.', 'The hill is still there, so they take it apart with spoons.', 'The Wall of Nothing is finished. It has never been attacked, so it must be working.'],
  'person+': ['{P} is asked what to do about everything, and makes something up.', 'Everyone in {T} starts dressing like {P}.', '{P} has died, but the opinions keep coming. {T} builds a temple for them.', 'A very large {P} is seen walking through town. Nobody wants to be the first to mention it.', 'The Colossus of {P} is finished. The real {P} was short and mostly talked about soup.'],
  'person-': ['{P} owns two spoons. People begin to talk.', 'Pointing hands go up on every house in {T}, to save time.', '{T} opens a court for pointing. The queue goes round the building.', 'Everyone who has been pointed at packs a bag and leaves.', 'The Great Finger is finished. It turns in the wind, and nobody relaxes.'],
  'sky+': ['{P} stares at the sky for a week and calls it work.', 'Every roof in {T} becomes a platform for staring.', '{T} builds an eye, so the sky can be stared at properly.', 'Nobody looks where they are walking. Falling into wells is now a sport.', 'The Great Eye opens. It looks at you. You look at it. This goes on for some time.'],
  'sky-': ['{P} puts on a hat and feels safe for the first time.', 'If heads need hats, so do houses. {T} gets to work.', 'The Church of the Hat opens. It is dark in there.', 'Hats get wider until nobody can stand near anybody else. Politeness improves enormously.', 'The Great Hat is finished. It has its own weather underneath.'],
};
// what each belief can turn into: [the new belief, how it happens, what somebody shouts]
export const SPILL = {
  'goose+': [['crop-', 'The holy geese eat all the bread. People decide bread was never meant for them.', 'The geese ate my bread. Good!'], ['sky+', 'Geese come from the sky, so somebody ought to be watching it.', 'Geese come from the sky. Look up!']],
  'goose-': [['stone-', 'The geese might come back angry, so a wall seems sensible.', 'They will be back. Build a wall!'], ['water-', 'Geese live on ponds. Nobody drinks from a pond again.', 'The water is full of goose!']],
  'sheep+': [['house+', 'The sheep would like their own bedrooms. Every house needs more floors.', 'My sheep wants her own room!'], ['crop-', 'The sheep do not eat bread, so neither will {T}.', 'Sheep do not eat bread. Why do we?']],
  'sheep-': [['sky-', 'A sheep could be watching from above. Hats for everyone.', 'What if a sheep is above us? Hats!'], ['person-', 'One of the neighbours has been seen humming to a sheep.', 'My neighbour hums to sheep!']],
  'tree+': [['house-', 'Somebody works out what planks are made of. The roofs come off at once.', 'Planks are dead trees! Roofs off!'], ['water+', 'Trees drink water all day and live for centuries. It seems worth a try.', 'Trees drink water and live forever!']],
  'tree-': [['water-', 'With no trees left the river runs brown. Nobody trusts water any more.', 'The river has gone brown!'], ['stone+', 'With the forest gone, people notice the hill for the first time. It is magnificent.', 'Look, there was a hill behind there!']],
  'water+': [['goose+', 'The new ponds fill up with geese. This cannot be a coincidence.', 'The pond has sent us a goose!'], ['tree+', 'Everything is so wet that trees start growing in the kitchens.', 'There is a tree growing in my kitchen!']],
  'water-': [['person+', 'Everybody is drunk except {P}, so {P} is now in charge.', 'I am the only one sober. Follow me!'], ['house-', 'After enough ale, a roof seems unnecessary.', 'Who needs a roof? Cheers!']],
  'crop+': [['goose-', 'Something keeps eating the holy bread. It honks.', 'Something honked and took my bread!'], ['house+', 'There is so much food that there are far too many people. Up they go.', 'Too many people! Build upwards!']],
  'crop-': [['sheep+', 'With nothing to eat, people talk to the sheep instead. The sheep are good listeners.', 'I am hungry, but this sheep understands me.'], ['person-', 'Somebody smells of toast. Fingers are pointed.', 'She smells of toast!']],
  'house+': [['tree-', 'All that building needs wood. The trees begin to look guilty.', 'We need more wood!'], ['sky+', 'The top floor turns out to have a very good view of the sky.', 'Come up here and look at this!']],
  'house-': [['sky+', 'With no roofs, everyone lies awake looking at the stars.', 'I can see the stars from my bed!'], ['water+', 'It rains in every bedroom, and people decide that they like it.', 'It is raining in my bed. I love it!']],
  'stone+': [['person+', '{P} climbs the hill and comes down with a list of rules, mostly about {P}.', 'I went up the hill, and I have rules!'], ['sheep+', 'Sheep live on the holy hill and never come down. They must know something.', 'The sheep live on the hill. They know!']],
  'stone-': [['tree-', 'Something could be hiding in the forest. The forest has to go.', 'What is hiding in that forest?'], ['person+', 'A wall needs somebody to shout from it. {P} has the voice for it.', 'Somebody has to stand on the wall and shout!']],
  'person+': [['goose+', 'The prophet\u2019s last words were \u201cmind the goose.\u201d People have built on that.', 'His last words were \u201cmind the goose\u201d!'], ['crop+', 'The prophet\u2019s only written message turns out to be a recipe for bread.', 'I found his notes. It is a recipe!']],
  'person-': [['water-', 'Witches poison wells. Everybody knows that. Nobody drinks from them again.', 'She poisoned the well!'], ['sheep-', 'The accused all say that a sheep made them do it.', 'A sheep made me do it!']],
  'sky+': [['stone+', 'The best view is from the hill, so the hill must be holy as well.', 'You can see better from the hill!'], ['goose-', 'After a month of watching, it is clear that there is nothing up there but geese.', 'There is nothing up there but geese!']],
  'sky-': [['crop+', 'From a distance a good hat looks like a loaf. A second religion starts by accident.', 'My hat looks like a loaf!'], ['tree-', 'The hats keep getting caught on branches.', 'My hat is stuck in a tree again!']],
};
// what people shout when they want to go one step further (steps 2, 4 and 5)
export const PITCH = {
  'goose+': ['A golden goose on every roof!', 'Give the geese an army!', 'Crown the goose!'],
  'goose-': ['Spikes on every roof!', 'Ban all geese!', 'Build something to say we won!'],
  'sheep+': ['Wool on every roof!', 'Let the sheep vote!', 'Sheep for king!'],
  'sheep-': ['An eye on every house!', 'Watch everybody!', 'One eye to watch them all!'],
  'tree+': ['Gardens on the roofs!', 'Let the forest in!', 'Ask the tree what to do!'],
  'tree-': ['Logs on every roof!', 'Cut them all down!', 'Build the biggest stump!'],
  'water+': ['A lake on every roof!', 'Dig a new lake!', 'A fountain you can hear everywhere!'],
  'water-': ['Everybody live in barrels!', 'Drain the lake!', 'The biggest barrel ever!'],
  'crop+': ['Make the roofs out of bread!', 'Fields everywhere!', 'The biggest loaf in the world!'],
  'crop-': ['Hang up your plates!', 'Burn the fields!', 'Build an enormous empty plate!'],
  'house+': ['Two more floors each!', 'Higher! Everybody higher!', 'A tower for no reason!'],
  'house-': ['Roofs off!', 'Ban being indoors!', 'The biggest hall with no roof!'],
  'stone+': ['An altar on every roof!', 'He needs a second knee!', 'Carve the knee, but bigger!'],
  'stone-': ['Turn your house into a castle!', 'Take the hill apart!', 'A wall to end all walls!'],
  'person+': ['Dress like the prophet!', 'Make the prophet bigger!', 'Build a colossus!'],
  'person-': ['Point at your neighbour!', 'Throw them all out!', 'A giant pointing finger!'],
  'sky+': ['Platforms for staring!', 'Never look where you walk!', 'Build a giant eye!'],
  'sky-': ['Hats for houses!', 'Wider hats!', 'The greatest hat of all!'],
};

// two beliefs in one town, meeting for the first time
export const FUSE = {
  'goose+ sky-': 'The geese are given hats. They look better in them than anyone else.', 'goose+ person+': 'A goose is found to have the prophet\u2019s eyes. Nobody can unsee it.', 'goose+ house-': 'With no roofs, the geese simply land in bed. This is considered a blessing.', 'goose+ water-': 'The geese have started drinking. They are kinder now, but much louder.', 'goose+ stone-': 'The geese patrol the wall. No wall has ever been louder.',
  'goose- sky+': 'People watch the sky for geese all night. Every cloud is arrested.', 'goose- crop+': 'A goose-proof loaf is invented. It is also people-proof.', 'sheep+ house-': 'Without a roof, the sheep get wet. The whole town smells of jumper.', 'sheep+ sky-': 'Hats are made of wool now. The sheep are cold, and proud.', 'sheep- person+': 'It turns out the prophet once stroked a sheep. There are riots.',
  'tree+ water+': 'The town is now mostly swamp. Morale is excellent and shoes are gone.', 'tree- house+': 'The towers are made of so much wood that nobody is allowed to be hot.', 'water- house-': 'Drunk people in open houses. The singing can be heard from the sea.', 'water- sky+': 'Looking up while drunk is the leading cause of new wells.', 'crop+ house+': 'The top floors are made of toast. Tenants complain about pigeons.',
  'crop- person-': 'Anyone with crumbs on their shirt is a witch.', 'house- sky-': 'Roofs are forbidden, but hats are holy. The lawyers have not slept in years.', 'house+ sky+': 'Every tower gets an eye on top. The towers have started to look back.', 'stone+ sky+': 'They think you kneel on the hill at night, so they wait there with a cushion.', 'stone- person+': 'The prophet is inside the wall. The wall is locked. Nobody has asked the prophet.',
  'person+ water-': 'The prophet\u2019s speeches are getting longer, and wetter.', 'tree+ house-': 'People live in hedges now, and look down on those who do not.', 'crop+ sky-': 'The hat and the loaf are declared to be one thing. You can wear it or eat it.', 'crop- goose+': 'Only geese may eat bread. The geese are enormous.',
};
// the same belief, once they have machines
export const INVENT = {
  'goose+': ['The steam goose is invented. It honks on the hour, and between hours.', 'Every phone in {T} has one app. It is a goose.'], 'goose-': ['They build a machine that detects geese. It mostly detects swans, and there are apologies.', '{T} has a missile shield. It is for geese.'],
  'sheep+': ['The factory makes jumpers for sheep, out of sheep.', 'The sheep are online. They are very popular.'], 'sheep-': ['Every sheep gets a number. The numbers are watched too.', 'The computer that watches the sheep has started counting them, and fallen asleep.'],
  'tree+': ['They invent paper, realise what they have done, and hold a funeral for it.', 'All meetings are held in trees. Nothing has been decided since.'], 'tree-': ['The steam saw is invented. There is nothing left to saw, so it is put in a museum.', 'A leaf is reported in the city centre. Schools close.'],
  'water+': ['Trains are replaced by very fast boats. There were no trains. They are proud anyway.', 'Offices are flooded every morning, on purpose.'], 'water-': ['The beer pipe reaches every home. Nothing else gets finished this century.', '{T} is the first city to be completely powered by singing.'],
  'crop+': ['The steam toaster changes everything.', 'Money is replaced by bread. The rich have mould.'], 'crop-': ['A factory opens that makes nothing at all, very efficiently.', 'The most popular restaurant in {T} is a locked door.'],
  'house+': ['The lift is invented, so they can add floors nobody could walk to.', 'The tallest tower has a small tower on it, and that one is being extended.'], 'house-': ['They invent the umbrella and put its inventor in prison.', 'The new skyscraper has no walls either. The views are superb and brief.'],
  'stone+': ['Science proves the hill is not a knee. Science is asked to leave.', 'The hill gets its own channel. It is on now. It has not moved.'], 'stone-': ['The wall gets a railway. It goes round and round.', 'The wall now has walls.'],
  'person+': ['{P}\u2019s old sock is put on a train and visits every town.', 'A machine now writes new sayings from {P}. The latest one is \u201csoup.\u201d'], 'person-': ['The accusing machine can point at four hundred people an hour.', 'Everybody is pointing at their screens now.'],
  'sky+': ['The telescope is invented. They see something. They will not say what.', 'They have worked out where you live.'], 'sky-': ['The steam hat is invented. It is a train, but it is also a hat.', 'The city gets one shared hat with parking.'],
};
export const LATE = { good: 'They are still arguing about what you meant.', none: 'With no sign from you, they decide that silence means yes.' };

// when a second town goes down the same road
export const AGAIN = [
  ['{P} of {T} has the same idea, separately, and wants that written down.', 'A traveller brings the idea to {T}. By lunch there is a statue.', '{T} has heard that {B}. {P} says it has been obvious for years.', '{P} dreams that {B}, and tells everyone in {T}, at length.'],
  ['{T} sees what the neighbours have done to their houses and copies it overnight.', 'Nobody in {T} wants to be the last house without one.', '{P} does it to one house in {T}. By winter it is all of them.', '{T} passes a law about roofs, because {B}.'],
  ['{X} already exists, so {T} builds {X} the Second.', '{T} builds its own version of {X}. It is slightly bigger, and they mention this often.', '{T} opens {X}, New and Improved. There is a gift shop.', '{T} is told that {X} is sold out, and builds another one.'],
  ['{T} takes this a good deal further than anybody asked.', '{P} says {T} has not gone far enough. {T} goes far enough.', 'A committee in {T} is asked to calm things down. It does the opposite.', '{T} decides to do it properly this time.'],
  ['{T} builds the largest one there has ever been. The neighbours pretend not to notice.', '{T} spends forty years on something enormous. Nobody can remember whose idea it was.', 'The biggest building in the world is now in {T}, because {B}.', '{T} builds it so large that it has to be explained to ships.']];

// Things to try and make happen. no: a subject you may never touch. want: the belief and how far it must go.
export const DARES = [
  { id: 'hats', t: 'Put a hat on every house.', r: 'Never aim at empty grass.', no: 'sky', want: 'sky-', n: 2, hint: 'Who might be watching from above?' },
  { id: 'colossus', t: 'Get them to build a temple to one of their own.', r: 'Never aim at a person.', no: 'person', want: 'person+', n: 3, hint: 'Prophets like to come down from high places.' },
  { id: 'stumps', t: 'Have them cut down every tree.', r: 'Never aim at a tree.', no: 'tree', want: 'tree-', n: 4, hint: 'What needs a lot of wood? What might be hiding in there?' },
  { id: 'goose', t: 'Crown a goose.', r: 'Never aim at a goose.', no: 'goose', want: 'goose+', n: 5, hint: 'Geese like ponds.' },
  { id: 'wars', t: 'Start two holy wars.', r: 'In one thousand years.', wars: 2, hint: 'Say the opposite of what you said last time.' },
  { id: 'drunk', t: 'Get everyone living in barrels before the year 300.', r: 'Never aim at water.', no: 'water', want: 'water-', n: 2, by: 3, hint: 'Something has to go wrong with the river.' },
  { id: 'bread', t: 'Build the largest loaf in the world.', r: 'Never aim at a field.', no: 'crop', want: 'crop+', n: 5, hint: 'From a distance, a good hat looks like a loaf.' },
  { id: 'sheep', t: 'Put a sheep in charge.', r: 'Never aim at a sheep.', no: 'sheep', want: 'sheep+', n: 5, hint: 'People only talk to sheep when they are very hungry.' },
  { id: 'law', t: 'Have one town hold five beliefs at once.', r: 'It must be five, in one town.', held: 5, hint: 'Never contradict yourself.' },
];
