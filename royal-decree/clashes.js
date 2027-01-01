// What happens when two laws meet. sim.js picks two laws and two villagers; the entry for that pair of ROLES
// says what they do. A and B are the things holding each role, so every line comes out different per pair of laws.
// Each entry: (S, c) => [text, words for p, words for q]. Returning null means "not possible right now".
// c = { p, q, A, B }  p/q villagers · A.one 'a goose' · A.some 'geese' · A.id 'geese' · A.is 'are'
const he = (p) => (p.fem ? 'she' : 'he'), He = (p) => (p.fem ? 'She' : 'He'), his = (p) => (p.fem ? 'her' : 'his'), him = (p) => (p.fem ? 'her' : 'him');
const jail = (S, p, why) => { p.wanted = why; p.wantedBy = S.cause; p.free = 0; };

// Two different things. Keys are the roles in alphabetical order: A has the first role, B the second.
export const CROSS = {
  'food+guards': [
    (S, { p, q, A, B }) => { p.hunger = 0; S.upset(q, 0.12); return [`${p.name} is a guard now, because of ${B.the}. ${He(p)} inspected ${q.name}'s dinner, which was ${A.some}, and ate all of it.`, 'Confiscated', 'My dinner!']; },
    (S, { p, q, A, B }) => { p.free = S.t + 14; q.hunger = Math.max(0, q.hunger - 0.4); return [`The new guards (${B.some}) can be distracted with food. ${p.name} threw ${A.one} the other way and strolled past.`, 'Look over there', 'Where?']; }],
  'food+holy': [
    (S, { p, q, A, B }) => { p.kneel = 2.5; S.y.kneels++; p.hunger *= 0.4; S.upset(q, 0.06); return [`${p.name} will not eat ${A.some} until ${B.one} has blessed it. Lunch now takes three hours.`, `Bless this meal`, 'It is getting cold']; },
    (S, { p, q, A, B }) => { S.upset(p, -0.15); S.upset(q, 0.12); return [`${p.name} left ${A.some} as an offering to ${B.some}. ${q.name} ate the offering. They are no longer friends.`, 'Sacred snack', 'Free food?']; }],
  'food+illegal': [
    (S, { p, q, A, B }) => { p.hunger = 0; jail(S, q, 'smuggling'); return [`${q.name} was caught hiding ${B.one} inside ${A.one}. ${p.name} found it with ${his(p)} teeth.`, 'Crunchy', 'Do not eat that']; },
    (S, { p, q, A, B }) => { jail(S, p, 'wanting lunch'); return [`Prisoners get ${A.some} for dinner, so ${p.name} went out and got ${B.one} on purpose.`, 'Arrest me, please', 'He seems happy'.replace('He', He(p))]; }],
  'food+money': [
    (S, { p, q, A, B }) => { S.pay(p, q); p.hunger = 0; return [`${p.name} bought ${A.one} from ${q.name} and paid with ${B.one}. There was an argument about change.`, 'Keep the change', 'What change?']; },
    (S, { p, q, A, B }) => { S.give(q, B.id); S.give(q, B.id); q.hunger = Math.max(0, q.hunger - 0.3); S.upset(p, 0.1); return [`${q.name} opened a restaurant. The ${A.word} costs two ${B.many}. ${p.name} asked for the cheap menu and was shown the door.`, 'TWO?', 'It is imported']; }],
  'guards+holy': [
    (S, { p, q, A, B }) => { jail(S, q, 'poor kneeling'); q.kneel = 2; S.y.kneels++; return [`${p.name}, a guard thanks to ${A.the}, now arrests people for not kneeling to ${B.some} properly.`, 'Lower', 'I have bad knees']; },
    (S, { p, q, A, B }) => { S.upset(q, -0.2); q.kneel = 2.5; S.y.kneels++; return [`${p.name} got ${his(p)} orders straight from ${B.one}. Nobody else heard a word, and nobody dares to say so.`, 'It told me so', 'Did it?']; }],
  'guards+illegal': [
    (S, { p, q, A, B }) => { S.deputise(p, A.id); jail(S, q, B.id); return [`${p.name} was made a guard by ${A.one} this morning. By noon ${he(p)} had chased ${q.name} across town over ${B.one}.`, 'Stop right there', 'Since when?']; },
    (S, { p, q, A, B }) => { S.upset(q, 0.12); S.y.arrests++; return [`${p.name} questioned ${A.one} about ${B.some} for an hour. It is a guard, so it was asking the questions.`, 'I know nothing', 'Who is winning?']; }],
  'guards+money': [
    (S, { p, q, A, B }) => { S.pay(q, p); S.upset(q, 0.12); return [`The new guards want wages. ${p.name} collected ${B.one} from ${q.name} on behalf of ${A.some}, and kept it.`, 'It is a tax', 'It is a robbery']; },
    (S, { p, q, A, B }) => { S.give(p, B.id); S.deputise(p, A.id); return [`${p.name} got rich in ${B.many} and hired ${A.one} as a private guard. It mostly guards ${q.name}'s front door by mistake.`, 'Protect me', 'Why is it here?']; }],
  'holy+illegal': [
    (S, { p, q, A, B }) => { p.safe = true; p.free = S.t + 10; S.upset(q, 0.05); return [`${p.name} hid ${B.one} behind ${A.one}. Nobody can search there, because it is holy ground now.`, 'Just praying', 'What is behind that?']; },
    (S, { p, q, A, B }) => { p.kneel = 2.5; S.y.kneels++; jail(S, p, B.id); return [`${p.name} confessed to ${A.one} about ${B.some}. ${A.One} told ${q.name}. ${q.name} told everyone.`, 'Forgive me', 'You did WHAT?']; }],
  'holy+money': [
    (S, { p, q, A, B }) => { S.pay(p, S.monk() || q); S.upset(p, -0.1); return [`Touching ${A.one} now costs ${B.one}. Brother Odo says it goes towards the roof. The roof is fine.`, 'Worth it', 'Next!']; },
    (S, { p, q, A, B }) => { S.pay(q, p); S.upset(q, -0.12); return [`${p.name} sold ${q.name} a bottle of air that had been near ${A.one}. The price was ${B.one}. ${q.name} feels blessed. ${p.name} feels rich.`, 'Very genuine', 'I feel better already']; }],
  'illegal+money': [
    (S, { p, q, A, B }) => { S.pay(q, p); q.wanted = 'smuggling'; return [`${p.name} sold ${q.name} ${A.one} behind the bakery. The price was ${B.one}, and no questions.`, 'You never saw me', 'Is it fresh?']; },
    (S, { p, q, A, B }) => { S.pay(q, p); S.upset(q, 0.15); return [`${p.name} knows that ${q.name} has ${A.one}. It costs ${q.name} ${B.one} a week for ${p.name} not to know.`, 'Nice house', 'Fine. Take it']; }],
};

// Two things with the same role: rivals.
export const RIVALS = {
  money: [(S, { p, q, A, B }) => { S.give(p, A.id); S.upset(q, 0.1); return [`One ${A.word} was worth three ${B.many} at breakfast. By lunch it was the other way round. ${p.name} is rich and ${q.name} is lying down.`, 'Sell! Sell!', 'I am ruined']; },
    (S, { p, q, A, B }) => { S.give(q, B.id); return [`${p.name} only takes ${A.some}. ${q.name} only has ${B.some}. They have been standing there since Tuesday.`, 'Exact change', 'This IS change']; }],
  food: [(S, { p, q, A, B }) => { p.hunger = q.hunger = 0; return [`${p.name} invented ${A.word} with ${B.word} on top. ${q.name} had two and then went very quiet.`, 'Try it', 'Hm']; },
    (S, { p, q, A, B }) => { p.hunger = 0; S.upset(q, 0.08); return [`The town is split between people who eat ${A.some} and people who eat ${B.some}. ${p.name} and ${q.name} are getting divorced, and they were never married.`, 'Disgusting', 'YOU are disgusting']; }],
  guards: [(S, { p, q, A, B }) => { jail(S, q, 'being the other kind of guard'); return [`The ${A.word} guards and the ${B.word} guards both claim the square. ${p.name} arrested ${q.name} for guarding without permission.`, 'My square', 'MY square']; },
    (S, { p, q, A, B }) => { S.upset(p, 0.08); S.upset(q, 0.08); return [`${A.Some} and ${B.some} are both guards, and each reported the other. ${p.name} is filling in the forms for ${q.name}.`, 'Sign here', 'I cannot read']; }],
  holy: [(S, { p, q, A, B }) => { S.upset(p, 0.14); S.upset(q, 0.14); p.wanted = 'holy war'; return [`${p.name} follows ${A.some}. ${q.name} follows ${B.some}. It started as a debate, and now somebody has a spoon.`, 'Heretic!', 'YOU are the heretic']; },
    (S, { p, q, A, B }) => { p.kneel = q.kneel = 3; S.y.kneels += 2; return [`${p.name} knelt to ${A.one} and then had to kneel to ${B.one}. ${He(p)} has not stood up since this morning.`, 'And one for you', 'You missed one']; }],
  illegal: [(S, { p, q, A, B }) => { jail(S, p, A.id); jail(S, q, B.id); return [`${p.name} reported ${q.name} for ${B.some}. ${q.name} reported ${p.name} for ${A.some}. They will be sharing a cell.`, `Arrest ${him(q)}`, `Arrest ${him(p)}`]; },
    (S, { p, q, A, B }) => { S.upset(p, 0.1); return [`${p.name} has written a list of what is still legal. With ${A.some} and ${B.some} gone, it is a short list. ${q.name} is on it, for now.`, 'Page one of one', 'Am I legal?']; }],
};

// One thing with two roles: the thing itself has become a problem. A is the thing.
export const DOUBLE = {
  'food+guards': (S, { p, q, A }) => { p.hunger = Math.max(0, p.hunger - 0.4); jail(S, p, 'biting a guard'); return [`${A.Some} ${A.is} both lunch and the law. ${p.name} took one bite and was charged with assaulting an officer.`, 'It looked at me', 'You bit the police']; },
  'food+holy': (S, { p, q, A }) => { S.upset(q, 0.14); p.hunger *= 0.5; return [`${A.Some} ${A.is} holy and delicious. ${p.name} calls it communion. ${q.name} calls it a fourth helping.`, 'It is communion', 'It is lunch']; },
  'food+illegal': (S, { p, q, A }) => { p.hunger = 0; q.wanted = 'catering'; return [`${q.name} runs a secret restaurant that serves only ${A.some}. You need a password. The password is "${A.word}".`, 'Table for one', 'Shhh']; },
  'food+money': (S, { p, q, A }) => { S.give(p, A.id); S.upset(q, 0.08); return [`${p.name} has to choose between being rich and having dinner. ${q.name} chose dinner, and now owes ${p.name} money ${he(q)} has already digested.`, 'Pay up', 'Give me a day']; },
  'guards+holy': (S, { p, q, A }) => { q.kneel = 3; S.y.kneels++; jail(S, q, 'sin'); S.upset(q, -0.2); return [`${A.Some} ${A.is} holy and in charge. ${q.name} thanked ${p.name} for being arrested and asked for a longer sentence.`, 'Bless you, criminal', 'I am honoured']; },
  'guards+illegal': (S, { p, q, A }) => { S.deputise(p, A.id); jail(S, p, A.id); return [`Having ${A.one} makes you a guard. It also makes you a criminal. ${p.name} has been following ${his(p)} own footprints all day.`, 'Got you! Oh', 'Should we help?']; },
  'guards+money': (S, { p, q, A }) => { S.give(p, A.id); S.give(p, A.id); return [`Money and power are the same thing now, and it is ${A.some}. ${p.name} has the most, so ${he(p)} is also the police.`, 'I bought the law', 'Can he do that?'.replace('he', he(p))]; },
  'holy+illegal': (S, { p, q, A }) => { p.kneel = 3; S.y.kneels++; jail(S, p, 'secret worship'); return [`It is a duty to worship ${A.some} and a crime to be near ${A.id === 'geese' || A.id === 'hats' || A.id === 'children' ? 'them' : 'it'}. ${p.name} prays from across the road, shouting.`, 'I LOVE YOU', 'Quietly!']; },
  'holy+money': (S, { p, q, A }) => { S.give(p, A.id); p.fame = (p.fame || 0) + 3; q.kneel = 2.5; S.y.kneels++; return [`${A.Some} ${A.is} holy and worth a fortune. ${p.name} has the most, so ${p.name} must be the holiest. ${q.name} is already on the floor.`, 'I am humble', 'So rich. So holy']; },
  'illegal+money': (S, { p, q, A }) => { S.give(p, A.id); return [`All money is illegal now. ${p.name} is the richest criminal in town, and also the baker's biggest customer. ${q.name} takes payment at night.`, 'I am very poor', 'Wink']; },
};

// One law on its own: what it leads to once people get used to it. A is the thing.
export const BEATS = {
  money: [
    (S, { p, q, A }) => { S.give(p, A.id); return [`${p.name} opened a bank. It is ${his(p)} kitchen, and it is full of ${A.some}. ${q.name} came to ask about a loan.`, 'Do you have an appointment?', 'I can see it from here']; },
    (S, { p, q, A }) => { S.give(q, A.id); S.upset(p, 0.1, 'was turned down'); return [`${p.name} proposed to ${q.name} with ${A.one}. ${q.name} said no, but kept ${A.id === 'king' ? 'the King' : 'it'}.`, 'Marry me', 'Is that all?']; },
    (S, { p, q, A }) => { S.pay(q, p); return [`${p.name} now charges ${q.name} for standing on ${his(p)} side of the road. The price is ${A.one}.`, 'My side', 'Since when?']; }],
  food: [
    (S, { p, q, A }) => { q.hunger = 0; return [`${p.name} wrote a cookbook with forty recipes for ${A.word}. ${q.name} got to number two and had to lie down.`, 'Try number nine', 'Please, no']; },
    (S, { p, q, A }) => { p.hunger = 0; return [`${p.name} says ${A.some} should be served cold. ${q.name} says that is how wars start.`, 'Cold!', 'WARM!']; },
    (S, { p, q, A }) => { S.upset(q, 0.1, 'got a terrible dinner'); return [`${q.name} was invited to dinner and got ${A.some} for all three courses. It was ${q.fem ? 'her' : 'his'} birthday.`, 'Surprise!', 'It is always this']; }],
  holy: [
    (S, { p, q, A }) => { q.kneel = 2.6; S.y.kneels++; return [`${p.name} says ${A.one} winked at ${him(p)}. ${q.name} is already collecting stones for a temple.`, 'It winked!', 'A sign!']; },
    (S, { p, q, A }) => { p.kneel = 2.6; S.y.kneels++; return [`It is rude to turn your back on ${A.some} now, so ${p.name} walked home backwards. ${He(p)} is not home yet.`, 'So respectful', 'Mind the pond']; },
    (S, { p, q, A }) => { p.kneel = q.kneel = 2.6; S.y.kneels += 2; return [`${p.name} started a choir that sings only about ${A.some}. ${q.name} is the choir.`, 'From the top', 'Laaa']; }],
  guards: [
    (S, { p, q, A }) => { S.deputise(p, A.id); jail(S, q, 'humming'); q.busy = 0; return [`There are too many guards and not enough crime. ${p.name} is arresting ${q.name} for humming.`, 'Was that a tune?', 'It was a cough']; },
    (S, { p, q, A }) => { S.deputise(p, A.id); jail(S, q, 'standing'); return [`${p.name} asked ${q.name} for ${his(q)} papers. There are no papers. Nobody can read.`, 'Papers', 'What are papers?']; },
    (S, { p, q, A }) => { S.deputise(p, A.id); jail(S, q, 'blinking'); return [`${p.name} has been a guard for ten minutes and says that ${q.name} blinked suspiciously.`, 'There! Again!', 'I have eyes']; }],
  illegal: [
    (S, { p, q, A }) => { p.wanted = A.id; p.wantedBy = S.cause; return [`${p.name} is hiding ${A.some} under a blanket. The blanket has a sign that says "not ${A.some}".`, 'Just a blanket', 'It says so']; },
    (S, { p, q, A }) => { jail(S, p, 'secret club'); return [`${p.name} started a secret club for people who miss ${A.some}. The only other member is ${q.name}, who is telling the guards.`, 'Welcome, friend', 'Guards!']; },
    (S, { p, q, A }) => { S.upset(q, 0.1, 'bought a bad drawing'); return [`${p.name} sold ${q.name} a drawing of ${A.one}. Drawings are still legal. It is not a good drawing.`, 'Only two left', 'Is that the front?']; }],
};
