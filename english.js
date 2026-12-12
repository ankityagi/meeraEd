/* Meera's Learning Garden: English practice for Primary 1 and Primary 2.
   All items are original, written for this site, in British spelling as used in Singapore schools.
   Areas follow the lower primary English syllabus: spelling and phonics, grammar, vocabulary,
   punctuation, building sentences, and reading for meaning. */
(function () {
  const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const P = a => a[Math.floor(Math.random() * a.length)];
  const mcq = (p, right, wrong, ex, extra) => { const ch = sh([right].concat([...new Set(wrong)].filter(w => w !== right).slice(0, 3))); return Object.assign({ t: 'mcq', p, choices: ch, ans: ch.indexOf(right), ex, marks: 1, id: 'e:' + p.replace(/<[^>]+>/g, '').slice(0, 60) + '|' + right }, extra || {}); };
  const big = e => `<div class="emo" aria-hidden="true">${e}</div>`;
  const blankify = s => s.replace('___', '<span class="gap">____</span>');

  /* ---------- 1. Spelling and sounds: word|wrong|wrong|wrong|picture ---------- */
  const SP1 = `cat|kat|cet|cta|🐱
dog|dgo|dog|dug|🐶
pig|pyg|peg|pgi|🐷
sun|son|sin|snu|☀️
bus|bas|buss|bsu|🚌
hat|het|hta|hut|🎩
bed|bad|bde|bid|🛏️
cup|cap|kup|cpu|☕
fox|fax|focs|fux|🦊
hen|hin|han|hne|🐔
box|bax|boks|bux|📦
pen|pan|pin|pne|🖊️
map|mep|mop|mpa|🗺️
bat|bet|bta|but|🦇
ant|ent|nat|unt|🐜
six|sics|sax|sxi|6️⃣
ten|tan|tin|tne|🔟
van|ven|vin|vna|🚐
web|wab|wed|wbe|🕸️
log|lug|lag|lgo|🪵
jam|jem|jum|jma|🍯
mug|mag|mgu|meg|🍺
egg|eg|agg|igg|🥚
bug|bag|beg|bgu|🐛`.split('\n').map(l => l.split('|'));
  const SP2 = `fish|fihs|fis|fich|🐟
ship|sip|chip|shep|🚢
shell|shel|sell|chell|🐚
chick|chik|shick|cick|🐥
cheese|chese|sheese|cheeze|🧀
three|free|thre|tree|3️⃣
duck|duk|dukc|dack|🦆
clock|clok|cluck|klock|🕰️
frog|forg|frag|frogg|🐸
crab|carb|crib|krab|🦀
drum|durm|dram|drun|🥁
flag|falg|flog|flag|🚩
star|sta|stur|satr|⭐
snail|snale|snal|sanil|🐌
sock|sok|soc|suck|🧦
ring|rin|reng|rnig|💍
king|kin|keng|cing|👑
bread|bred|brad|braed|🍞
truck|truk|trukc|turck|🚚
plant|palnt|plent|plan|🌱
milk|milc|mlik|melk|🥛
whale|wale|whail|whel|🐳
thumb|thum|fumb|thumd|👍
brush|bursh|brus|bruch|🪥`.split('\n').map(l => l.split('|'));
  const SP3 = `cake|caik|kake|cak|🎂
kite|kyte|kit|kiet|🪁
bike|bik|biek|byke|🚲
rose|roze|roes|ros|🌹
tree|tre|trea|trie|🌳
bee|be|bea|bie|🐝
sheep|sheap|shep|sheip|🐑
leaf|leef|lef|laef|🍃
boat|bote|bowt|bot|⛵
coat|cote|kowt|cot|🧥
goat|gote|gowt|got|🐐
rain|rane|rayn|ran|🌧️
train|trane|trayn|tran|🚆
moon|mune|mon|moun|🌙
spoon|spune|spon|spoun|🥄
light|lite|ligt|lihgt|💡
snow|sno|snoe|snau|❄️
bowl|bole|boul|bowle|🥣
teeth|teath|tееth|teef|🦷
mouse|mowse|mous|maus|🐭
house|howse|hous|haus|🏠
cow|cou|kow|caw|🐄
owl|oul|aul|owel|🦉
horse|hors|horce|hoarse|🐴
shark|shak|sharc|sherk|🦈
car|kar|cer|carr|🚗
bird|burd|berd|brid|🐦
girl|gurl|gerl|gril|👧
corn|korn|con|cron|🌽
fork|forc|fok|frok|🍴
queen|qeen|kween|quen|👸
cloud|clowd|clod|cloude|☁️`.split('\n').map(l => l.split('|').map(x => x.replace(/е/g, 'e')));
  function spellPick(bank, n) {
    return () => sh(bank).slice(0, n).map(([w, a, b, c, e]) => mcq('Which is the right spelling for this picture?', w, [a, b, c].filter(x => x !== w), `It is spelt <b>${w}</b>.`, { fig: big(e), say: `Which is the right spelling for ${w}?`, sayWord: w }));
  }
  function gapVowel(bank, n) {
    return () => sh(bank).slice(0, n).map(([w, , , , e]) => {
      const idx = [...w].map((c, i) => 'aeiou'.includes(c) ? i : -1).filter(i => i >= 0);
      const i = idx[0], v = w[i]; const shown = w.slice(0, i) + '_' + w.slice(i + 1);
      return mcq(`Which letter is missing? <span class="gapword">${shown.split('').join(' ')}</span>`, v, sh('aeiou'.split('').filter(x => x !== v)).slice(0, 3), `The word is <b>${w}</b>.`, { fig: big(e), say: `Which letter is missing in ${w}?`, sayWord: w });
    });
  }
  function dictation(n) {
    return () => sh(SP2.concat(SP3)).slice(0, n).map(([w, , , , e]) => ({ t: 'text', p: 'Listen, then type the word you hear. Tap 🔊 to hear it again.', fig: big(e), accept: [w], ex: `It is spelt <b>${w}</b>.`, marks: 1, id: 'dict:' + w, say: w, sayWord: w, autoSay: true, spell: true }));
  }

  /* ---------- 2. Grammar: [sentence with ___, right, [wrong], why] ---------- */
  const G1 = [
    ['I saw ___ elephant at the zoo.', 'an', ['a', 'the two'], 'Use "an" before a word that starts with a vowel sound: a, e, i, o, u. "Elephant" starts with "e".'],
    ['She ate ___ apple for snack.', 'an', ['a', 'two'], '"Apple" starts with "a", a vowel, so we say "an apple".'],
    ['There is ___ dog in the garden.', 'a', ['an', 'two'], '"Dog" starts with "d", so we say "a dog".'],
    ['Ravi has ___ umbrella.', 'an', ['a', 'many'], '"Umbrella" starts with "u", a vowel, so it is "an umbrella".'],
    ['We waited for ___ hour.', 'an', ['a', 'two'], '"Hour" sounds like "our", which starts with a vowel sound, so it is "an hour".'],
    ['Mum bought ___ orange.', 'an', ['a', 'some'], '"Orange" starts with "o", so it is "an orange".'],
    ['Siti found ___ shell on the beach.', 'a', ['an', 'some'], '"Shell" starts with "sh", not a vowel, so it is "a shell".'],
    ['My brother wants ___ ice cream.', 'an', ['a', 'two'], '"Ice" starts with "i", so it is "an ice cream".'],
    ['The cat ___ sleeping on the sofa.', 'is', ['are', 'am'], 'One cat, so we use "is".'],
    ['The birds ___ singing in the tree.', 'are', ['is', 'am'], 'More than one bird, so we use "are".'],
    ['I ___ seven years old.', 'am', ['is', 'are'], 'With "I", we use "am".'],
    ['Wei Jie and Ben ___ best friends.', 'are', ['is', 'am'], 'Two people, so we use "are".'],
    ['My bag ___ very heavy today.', 'is', ['are', 'am'], 'One bag, so we use "is".'],
    ['These flowers ___ for Teacher.', 'are', ['is', 'am'], '"These flowers" is more than one, so we use "are".'],
    ['I have two ___.', 'cats', ['cat', 'cates'], 'More than one cat: add "s" to make "cats".'],
    ['There are five ___ on the table.', 'books', ['book', 'bookes'], 'More than one book: "books".'],
    ['Grandma planted three ___.', 'trees', ['tree', 'treez'], 'More than one tree: "trees".'],
    ['Look at those red ___!', 'balloons', ['balloon', 'balloones'], 'More than one balloon: "balloons".'],
    ['There ___ a rainbow in the sky.', 'is', ['are', 'were'], 'One rainbow, so "there is".'],
    ['There ___ many people at the hawker centre.', 'are', ['is', 'am'], 'Many people, so "there are".']
  ];
  const G2 = [
    ['I saw three ___ in the pond.', 'fish', ['fishes', 'fishs'], '"Fish" stays the same when there is more than one.'],
    ['We packed the ___ into the box.', 'dishes', ['dishs', 'dish'], 'Words ending in "sh" add "es": dishes.'],
    ['There are two ___ on the bus.', 'babies', ['babys', 'babyes'], 'For words ending in a consonant + "y", change "y" to "i" and add "es": babies.'],
    ['The farmer has ten ___.', 'sheep', ['sheeps', 'sheepes'], '"Sheep" stays the same for more than one.'],
    ['Brush your ___ before bed.', 'teeth', ['tooths', 'teeths'], 'One tooth, two teeth.'],
    ['The ___ are playing in the field.', 'children', ['childs', 'childrens'], 'One child, many children.'],
    ['Two ___ ran across the kitchen floor!', 'mice', ['mouses', 'mices'], 'One mouse, two mice.'],
    ['My ___ hurt after the long walk.', 'feet', ['foots', 'feets'], 'One foot, two feet.'],
    ['She put the ___ in the basket.', 'boxes', ['boxs', 'box'], 'Words ending in "x" add "es": boxes.'],
    ['I picked three ___ from the tree.', 'cherries', ['cherrys', 'cherryes'], 'Change "y" to "i" and add "es": cherries.'],
    ['The ___ drove the bus.', 'man', ['men', 'mans'], 'Only one person drove the bus, so "man".'],
    ['She ___ a new pencil case.', 'has', ['have', 'having'], 'With he, she or one person, use "has".'],
    ['We ___ Maths after recess.', 'have', ['has', 'haves'], 'With I, we, you and they, use "have".'],
    ['My cousins ___ a pet rabbit.', 'have', ['has', 'is'], '"My cousins" is more than one, so "have".'],
    ['Yesterday, the sky ___ grey.', 'was', ['were', 'is'], '"Yesterday" is the past. One sky, so "was".'],
    ['Last week, we ___ at the zoo.', 'were', ['was', 'are'], 'Past time, and "we", so "were".'],
    ['The cookies ___ yummy last night.', 'were', ['was', 'is'], 'Past time and more than one cookie: "were".'],
    ['I ___ very tired after the race yesterday.', 'was', ['were', 'am'], 'Past time and "I", so "was".'],
    ['Look! The bus ___ coming.', 'is', ['was', 'are'], '"Look!" tells us it is happening now, so "is".'],
    ['There ___ two glasses of milk.', 'are', ['is', 'was'], 'Two glasses, so "are".']
  ];
  const G3 = [
    ['Yesterday, Siti ___ to the library.', 'went', ['goes', 'go'], '"Yesterday" is the past. The past of "go" is "went".'],
    ['Last night, we ___ fried rice for dinner.', 'ate', ['eat', 'eats'], 'The past of "eat" is "ate".'],
    ['Ben ___ a kite at the park last Sunday.', 'flew', ['flies', 'fly'], 'The past of "fly" is "flew".'],
    ['I ___ my grandparents last weekend.', 'visited', ['visit', 'visits'], 'Add "ed" for the past: visited.'],
    ['The baby ___ when she heard the thunder.', 'cried', ['cries', 'cryed'], 'For "cry", change "y" to "i" and add "ed": cried.'],
    ['Farah ___ a letter to her friend yesterday.', 'wrote', ['writes', 'writed'], 'The past of "write" is "wrote".'],
    ['We ___ a rainbow after the rain this morning.', 'saw', ['see', 'seed'], 'The past of "see" is "saw".'],
    ['Dad ___ the car on Saturday.', 'washed', ['washes', 'wash'], 'Add "ed" for the past: washed.'],
    ['The children ___ in the pool for an hour.', 'swam', ['swim', 'swimmed'], 'The past of "swim" is "swam".'],
    ['Mei Ling ___ her finger on the paper.', 'cut', ['cutted', 'cuts'], '"Cut" stays the same in the past.'],
    ['He ___ the ball over the fence just now.', 'kicked', ['kick', 'kicks'], '"Just now" is the past: kicked.'],
    ['My brother ___ to school every day.', 'walks', ['walk', 'walked'], '"Every day" means a habit. With "my brother" (one person), add "s": walks.'],
    ['Irfan ___ football every Saturday.', 'plays', ['play', 'played'], 'A habit with one person: "plays".'],
    ['The sun ___ in the east.', 'rises', ['rise', 'rised'], 'Something that is always true, with one thing: "rises".'],
    ['My friends ___ to the canteen at recess.', 'run', ['runs', 'running'], '"My friends" is more than one, so no "s": run.'],
    ['Mum ___ dinner every evening.', 'cooks', ['cook', 'cooking'], 'One person, a habit: "cooks".'],
    ['They ___ their homework now.', 'are doing', ['is doing', 'does'], '"Now" means it is happening: they are doing.'],
    ['Listen! The birds ___.', 'are singing', ['sang', 'is singing'], '"Listen!" means now, and birds is more than one: are singing.'],
    ['Last year, I ___ in Primary 1.', 'was', ['am', 'were'], 'Last year is the past: I was.'],
    ['Tomorrow, we ___ go to the Science Centre.', 'will', ['went', 'did'], '"Tomorrow" is the future, so "will".']
  ];
  const gram = bank => n => () => sh(bank).slice(0, n).map(([s, r, w, why]) => mcq(blankify(s), r, w, why, { say: s.replace('___', 'blank') }));

  /* ---------- 3. Pronouns and joining words ---------- */
  const W1 = [
    ['Ravi lost ___ pencil.', 'his', ['her', 'their'], 'The pencil belongs to Ravi, a boy, so "his".'],
    ['Siti is my friend. ___ lives near me.', 'She', ['He', 'They'], 'Siti is a girl, so "she".'],
    ['Ben and I are cousins. ___ go to the same school.', 'We', ['They', 'He'], '"Ben and I" means "we".'],
    ['The dog wagged ___ tail.', 'its', ['his', 'their'], 'For an animal or thing, we often use "its".'],
    ['My grandparents live in Malacca. I visit ___ every holiday.', 'them', ['they', 'him'], 'After "visit", we use "them" for more than one person.'],
    ['Mei Ling has a new bag. ___ bag is purple.', 'Her', ['His', 'She'], 'The bag belongs to Mei Ling, so "her".'],
    ['Darren and Jun Wei like football. ___ play every Friday.', 'They', ['We', 'He'], 'Two other people: "they".'],
    ['This is my brother. ___ is five years old.', 'He', ['She', 'It'], 'A brother is a boy: "he".'],
    ['Please give the book to ___.', 'me', ['I', 'my'], 'After "to", use "me", not "I".'],
    ['The children put on ___ shoes.', 'their', ['there', 'they'], '"Their" means belonging to them.'],
    ['Aunty May baked a cake. ___ was delicious.', 'It', ['She', 'They'], 'The cake was delicious: "it".'],
    ['Look at the kittens! ___ are so cute.', 'They', ['It', 'He'], 'More than one kitten: "they".']
  ];
  const W2 = [
    ['I like apples ___ bananas.', 'and', ['but', 'because'], '"And" joins two things that go together.'],
    ['It was raining, ___ we stayed at home.', 'so', ['but', 'because'], '"So" tells us what happened next as a result.'],
    ['I wanted to play outside ___ it was raining.', 'but', ['and', 'so'], '"But" joins two ideas that do not match.'],
    ['Priya was happy ___ she got a star.', 'because', ['but', 'so'], '"Because" gives the reason.'],
    ['Liam was hungry, ___ he ate a sandwich.', 'so', ['because', 'but'], 'He was hungry. As a result, he ate. Use "so".'],
    ['The soup was hot, ___ I drank it slowly.', 'so', ['but', 'and'], 'Because it was hot, I drank it slowly: "so".'],
    ['Zara is small ___ she is very strong.', 'but', ['so', 'because'], 'Small and strong are a surprise together: "but".'],
    ['We wore raincoats ___ it was wet outside.', 'because', ['but', 'so'], 'The reason we wore raincoats: "because".'],
    ['Kavya brushed her teeth ___ went to bed.', 'and', ['but', 'because'], 'One thing, then another: "and".'],
    ['Arjun ran fast ___ he did not want to be late.', 'because', ['but', 'so'], 'The reason he ran: "because".'],
    ['The ball is ___ the table, so we cannot see it from here.', 'under', ['on', 'above'], 'If we cannot see it, it is hiding under the table.'],
    ['The plane flew ___ the clouds.', 'above', ['under', 'inside'], 'Planes fly high, above the clouds.'],
    ['I put my lunch box ___ my bag.', 'in', ['on', 'under'], 'The lunch box goes inside the bag: "in".'],
    ['Hui Min sits ___ me in class. We share a table.', 'beside', ['under', 'above'], 'Next to me: "beside".'],
    ['The cat is hiding ___ the curtain.', 'behind', ['on', 'above'], 'Hiding at the back of the curtain: "behind".'],
    ['We have a holiday ___ Monday.', 'on', ['in', 'at'], 'We use "on" for days: on Monday.'],
    ['School starts ___ 7.30 am.', 'at', ['on', 'in'], 'We use "at" for a time: at 7.30 am.'],
    ['My birthday is ___ June.', 'in', ['on', 'at'], 'We use "in" for months: in June.']
  ];
  const words = (bankA, bankB) => n => () => sh(bankA.concat(bankB || [])).slice(0, n).map(([s, r, w, why]) => mcq(blankify(s), r, w, why, { say: s.replace('___', 'blank') }));

  /* ---------- 4. Word power ---------- */
  const OPP = [['big', 'small'], ['hot', 'cold'], ['happy', 'sad'], ['fast', 'slow'], ['tall', 'short'], ['open', 'closed'], ['full', 'empty'], ['wet', 'dry'], ['light', 'heavy'], ['early', 'late'], ['loud', 'quiet'], ['clean', 'dirty'], ['old', 'new'], ['up', 'down'], ['day', 'night'], ['push', 'pull'], ['first', 'last'], ['hard', 'soft'], ['near', 'far'], ['thick', 'thin'], ['laugh', 'cry'], ['win', 'lose'], ['above', 'below'], ['young', 'old']];
  const GROUPS = [['fruits', ['apple', 'mango', 'banana', 'papaya', 'grapes', 'pear'], ['carrot', 'spoon', 'chair']], ['animals', ['tiger', 'rabbit', 'monkey', 'lion', 'horse', 'zebra'], ['table', 'pencil', 'shoe']], ['colours', ['red', 'blue', 'green', 'yellow', 'purple', 'orange'], ['circle', 'happy', 'run']], ['things to wear', ['shirt', 'shoes', 'hat', 'dress', 'socks', 'skirt'], ['plate', 'tree', 'bus']], ['vehicles', ['bus', 'car', 'train', 'boat', 'lorry', 'taxi'], ['bread', 'kite', 'cloud']], ['body parts', ['hand', 'nose', 'knee', 'elbow', 'ear', 'foot'], ['ball', 'cup', 'chair']], ['things in a classroom', ['desk', 'whiteboard', 'chair', 'ruler', 'eraser', 'pencil'], ['bathtub', 'pillow', 'oven']], ['weather', ['rain', 'sunny', 'windy', 'cloudy', 'storm', 'thunder'], ['spoon', 'sock', 'pencil']]];
  const BABY = [['dog', 'puppy'], ['cat', 'kitten'], ['cow', 'calf'], ['hen', 'chick'], ['duck', 'duckling'], ['sheep', 'lamb'], ['frog', 'tadpole'], ['horse', 'foal'], ['butterfly', 'caterpillar'], ['kangaroo', 'joey']];
  const FIT = [
    ['The ice cream ___ in the hot sun.', 'melted', ['froze', 'jumped', 'sang'], 'Ice cream turns soft and runny in the heat: it melts.'],
    ['I use a ___ to cut paper.', 'pair of scissors', ['spoon', 'ruler', 'pillow'], 'Scissors cut paper.'],
    ['We borrow books from the ___.', 'library', ['kitchen', 'bakery', 'garage'], 'A library lends books.'],
    ['The doctor works in a ___.', 'clinic', ['farm', 'zoo', 'shop'], 'Doctors see sick people at a clinic or hospital.'],
    ['My little sister is ___ because she lost her toy.', 'upset', ['excited', 'proud', 'hungry'], 'Losing a toy makes you upset.'],
    ['The baby is asleep, so please be ___.', 'quiet', ['noisy', 'loud', 'fast'], 'We keep quiet so the baby can sleep.'],
    ['Put on your ___ when it rains.', 'raincoat', ['sunglasses', 'swimsuit', 'slippers'], 'A raincoat keeps you dry.'],
    ['We keep milk in the ___ so it stays cold.', 'fridge', ['oven', 'cupboard', 'basket'], 'A fridge keeps food cold.'],
    ['The tortoise walks very ___.', 'slowly', ['quickly', 'loudly', 'happily'], 'Tortoises are slow.'],
    ['Ravi ___ the ball high into the air.', 'threw', ['ate', 'wore', 'drank'], 'You throw a ball.'],
    ['A ___ helps us tell the time.', 'clock', ['plate', 'pillow', 'comb'], 'A clock shows the time.'],
    ['Grandpa needs his ___ to read the newspaper.', 'spectacles', ['slippers', 'umbrella', 'shovel'], 'Spectacles (glasses) help us see clearly.'],
    ['We take the ___ to go to school. It runs on tracks under the ground.', 'MRT', ['bicycle', 'ferry', 'aeroplane'], 'The MRT train runs on tracks, often underground.'],
    ['The firefighter used a ___ to put out the fire.', 'hose', ['brush', 'broom', 'towel'], 'A fire hose sprays water.'],
    ['The ___ on the cake were bright and colourful.', 'candles', ['shoes', 'windows', 'leaves'], 'Birthday cakes have candles.']
  ];
  function vocab(n, level) {
    return () => {
      const out = [];
      const kinds = level === 1 ? ['opp', 'group', 'baby'] : ['opp', 'group', 'fit', 'fit'];
      while (out.length < n) {
        const k = P(kinds);
        if (k === 'opp') { const [a, b] = P(OPP); const flip = Math.random() < 0.5; const w = flip ? b : a, r = flip ? a : b; const wr = sh(OPP.filter(p => !p.includes(w) && !p.includes(r)).flat()).slice(0, 3); out.push(mcq(`What is the opposite of <b>${w}</b>?`, r, wr, `<b>${w}</b> and <b>${r}</b> are opposites.`)); }
        else if (k === 'group') { const g = P(GROUPS); const three = sh(g[1]).slice(0, 3); const odd = P(g[2]); out.push(mcq(`Which word does not belong? ${sh(three.concat(odd)).join(', ')}`, odd, three, `${three.join(', ')} are all ${g[0]}. <b>${odd}</b> is not.`, { id: 'odd:' + g[0] + odd })); }
        else if (k === 'baby') { const [a, b] = P(BABY); const wr = sh(BABY.filter(x => x[1] !== b).map(x => x[1])).slice(0, 3); out.push(mcq(`A baby ${a} is called a ___.`, b, wr, `A baby ${a} is a <b>${b}</b>.`)); }
        else { const [s, r, w, why] = P(FIT); out.push(mcq(blankify(s), r, w, why, { say: s.replace('___', 'blank') })); }
        const ids = out.map(q => q.id); if (new Set(ids).size !== ids.length) out.pop();
      }
      return out;
    };
  }

  /* ---------- 5. Capitals and full stops ---------- */
  const PUNC = [
    ['my cat is called Snowy.', 'My cat is called Snowy.', 'A sentence starts with a capital letter.'],
    ['We went to sentosa on Saturday.', 'We went to Sentosa on Saturday.', 'Names of places start with a capital letter: Sentosa.'],
    ['Can you help me', 'Can you help me?', 'A question ends with a question mark.'],
    ['i like to draw.', 'I like to draw.', 'The word "I" is always a capital letter.'],
    ['My best friend is priya.', 'My best friend is Priya.', 'Names of people start with a capital letter.'],
    ['School starts on monday.', 'School starts on Monday.', 'Days of the week start with a capital letter.'],
    ['My birthday is in july.', 'My birthday is in July.', 'Months start with a capital letter.'],
    ['What is your name.', 'What is your name?', 'A question ends with a question mark.'],
    ['Look out, the ball is coming', 'Look out, the ball is coming!', 'A warning or a strong feeling ends with an exclamation mark.'],
    ['the bus is late today.', 'The bus is late today.', 'Start every sentence with a capital letter.'],
    ['We live in singapore.', 'We live in Singapore.', 'Names of countries start with a capital letter.'],
    ['Where is my water bottle', 'Where is my water bottle?', '"Where" asks a question, so end with a question mark.'],
    ['Ben and i played chess.', 'Ben and I played chess.', '"I" is always a capital letter.'],
    ['We read the book together', 'We read the book together.', 'A telling sentence ends with a full stop.'],
    ['Hooray, we won', 'Hooray, we won!', 'Strong feelings end with an exclamation mark.'],
    ['Do you like durians', 'Do you like durians?', 'A question ends with a question mark.']
  ];
  const ENDS = [['Where do you live', '?'], ['I have a red bicycle', '.'], ['Wow, what a big cake', '!'], ['How old are you', '?'], ['The sky is blue', '.'], ['Help, my kite is stuck', '!'], ['Can we go to the park', '?'], ['My sister likes to sing', '.'], ['What time is it', '?'], ['Ouch, that hurts', '!'], ['We have Art on Friday', '.'], ['Is it raining outside', '?']];
  function punc(n, level) {
    return () => {
      const out = [];
      if (level === 1) sh(ENDS).slice(0, n).forEach(([s, m]) => out.push(mcq(`Which mark goes at the end? <span class="sent">${s} __</span>`, m, ['.', '?', '!'].filter(x => x !== m), m === '?' ? 'It asks something, so it is a question mark.' : m === '!' ? 'It shows a strong feeling, so it is an exclamation mark.' : 'It tells us something, so it is a full stop.', { choiceBig: true, say: s })));
      else sh(PUNC).slice(0, n).forEach(([bad, good, why]) => { const w2 = good.replace(/^./, c => c.toLowerCase()).replace(/[.?!]$/, ''); const w3 = bad.replace(/[.?!]$/, '') + (good.endsWith('?') ? '.' : '?'); out.push(mcq('Which sentence is written correctly?', good, [bad, w2, w3].filter(x => x !== good), why, { say: 'Which sentence is written correctly?' })); });
      return out;
    };
  }

  /* ---------- 6. Build a sentence ---------- */
  const SENT1 = ['The cat is on the mat.', 'I can see a bird.', 'We go to school.', 'The sun is hot.', 'Mum has a red bag.', 'My dog likes to run.', 'I like to eat rice.', 'The fish can swim.', 'She has a blue pen.', 'We play in the park.', 'The baby is sleeping.', 'He kicks the ball.'];
  const SENT2 = ['Dad reads a story to me every night.', 'The children are playing in the playground.', 'My grandmother makes the best curry puffs.', 'We took a bus to the Botanic Gardens.', 'The little bird built a nest in the tree.', 'I put my books neatly into my school bag.', 'Teacher gave each of us a sticker today.', 'The hungry monkey ate three bananas.', 'Farah drew a picture of her family.', 'We must wash our hands before we eat.', 'The kitten is hiding under the bed.', 'My brother and I helped Mum water the plants.'];
  const words2 = s => s.replace(/[.?!]$/, '').split(' ');
  const asSentence = ws => { const t = ws.join(' '); return t.charAt(0).toUpperCase() + t.slice(1) + '.'; };
  function order(n, bank) {
    return () => sh(bank).slice(0, n).map(s => {
      const ws = words2(s); const lower = ws.map((w, i) => i === 0 && !/^(I|MRT|Mum|Dad|Teacher|Farah|Botanic|Gardens)$/.test(w) ? w.toLowerCase() : w);
      const wrong = new Set(); let guard = 0; while (wrong.size < 3 && guard++ < 50) { const x = asSentence(sh(lower)); if (x !== s) wrong.add(x); }
      return mcq(`Put the words in order. Which sentence is right?<div class="chipsw">${sh(lower).map(w => `<span>${w}</span>`).join('')}</div>`, s, [...wrong], `The sentence is: <b>${s}</b>`, { say: 'Put the words in order. Which sentence is right?' });
    });
  }

  /* ---------- 7. Read and answer ---------- */
  const READ1 = [
    { title: 'My Pet', text: 'I have a pet rabbit. Her name is Coco. She is white and fluffy. Coco likes to eat carrots. She hops around the garden every morning.', qs: [['What is Coco?', 'a rabbit', ['a cat', 'a dog', 'a bird']], ['What colour is Coco?', 'white', ['brown', 'black', 'grey']], ['What does Coco like to eat?', 'carrots', ['bananas', 'fish', 'bread']], ['When does Coco hop around the garden?', 'every morning', ['every night', 'on Sundays', 'after school']]] },
    { title: 'At the Beach', text: 'On Sunday, Jun Wei went to the beach with his family. He built a big sandcastle. His sister found a pink shell. They had a picnic under a tree. Jun Wei was tired but happy.', qs: [['When did Jun Wei go to the beach?', 'on Sunday', ['on Monday', 'on Saturday', 'after school']], ['What did Jun Wei build?', 'a sandcastle', ['a kite', 'a boat', 'a house']], ['What did his sister find?', 'a pink shell', ['a crab', 'a starfish', 'a blue shell']], ['How did Jun Wei feel at the end?', 'tired but happy', ['sad', 'angry', 'scared']]] },
    { title: 'Rainy Day', text: 'It was raining. Aisyah could not play outside. She sat by the window. She drew a rainbow and a sun. When the rain stopped, she saw a real rainbow in the sky!', qs: [['Why could Aisyah not play outside?', 'It was raining.', ['It was night.', 'She was sick.', 'It was too hot.']], ['Where did Aisyah sit?', 'by the window', ['under the table', 'in the garden', 'on the bus']], ['What did she draw?', 'a rainbow and a sun', ['a cat and a dog', 'a house', 'a tree and a flower']], ['What did she see when the rain stopped?', 'a real rainbow', ['a big puddle', 'a bird', 'the moon']]] },
    { title: 'The Hungry Ant', text: 'A little ant was hungry. It walked a long way to find food. At last, it found a big crumb of bread. The crumb was too heavy. The ant called its friends, and they carried it home together.', qs: [['Why did the ant walk a long way?', 'to find food', ['to find water', 'to go home', 'to play']], ['What did the ant find?', 'a crumb of bread', ['a leaf', 'a sweet', 'a seed']], ['What was the problem?', 'The crumb was too heavy.', ['The crumb was too small.', 'It was raining.', 'The ant was lost.']], ['How did the ant get the crumb home?', 'Its friends helped carry it.', ['It ate it first.', 'A bird took it.', 'It rolled it.']]] },
    { title: 'Breakfast', text: 'Every morning, Ravi eats breakfast with his grandmother. She makes him roti prata. Ravi drinks a glass of milk. Then he puts on his shoes and walks to school with his sister.', qs: [['Who makes breakfast for Ravi?', 'his grandmother', ['his mother', 'his sister', 'his father']], ['What does Ravi drink?', 'milk', ['juice', 'tea', 'water']], ['How does Ravi go to school?', 'He walks.', ['He takes the bus.', 'He rides a bicycle.', 'He goes by car.']], ['Who goes to school with Ravi?', 'his sister', ['his grandmother', 'his friend', 'his teacher']]] },
    { title: 'The New Bicycle', text: 'Chloe got a new bicycle for her birthday. It was yellow with a bell. At first, she wobbled and fell. Her dad held the seat and helped her. After a week, Chloe could ride all by herself.', qs: [['Why did Chloe get a bicycle?', 'It was her birthday.', ['She won a race.', 'Her old one broke.', 'It was Christmas.']], ['What colour was the bicycle?', 'yellow', ['red', 'blue', 'green']], ['Who helped Chloe?', 'her dad', ['her mum', 'her friend', 'her teacher']], ['How long did it take Chloe to ride by herself?', 'a week', ['a day', 'a month', 'a year']]] }
  ];
  const READ2 = [
    { title: 'The Lost Water Bottle', text: 'On Monday, Priya could not find her water bottle. She looked in her bag. She looked under her desk. It was not there. Priya felt worried because it was a present from her aunt. At recess, her friend Nadia ran up to her. "Is this yours?" Nadia asked, holding up a purple bottle. "I found it in the canteen!" Priya smiled and said, "Thank you so much!" She wrote her name on the bottle so that she would not lose it again.', qs: [['Where did Priya look first?', 'in her bag', ['under her desk', 'in the canteen', 'in the toilet']], ['Why was Priya worried?', 'The bottle was a present from her aunt.', ['She was very thirsty.', 'Her teacher was angry.', 'It was a new bottle from the shop.']], ['Where did Nadia find the bottle?', 'in the canteen', ['in the classroom', 'in the field', 'in the library']], ['What colour was the bottle?', 'purple', ['pink', 'blue', 'green']], ['What did Priya do so that she would not lose it again?', 'She wrote her name on it.', ['She gave it to Nadia.', 'She left it at home.', 'She bought a new one.']]] },
    { title: 'A Visit to the Zoo', text: 'Last Saturday, Liam and his family visited the zoo. First, they saw the orangutans. A baby orangutan was swinging from a rope. Next, they watched the elephants having a bath. One elephant sprayed water with its trunk, and everyone laughed. Liam liked the white tigers best because they were so big and beautiful. Before they went home, Liam bought a toy tiger with his pocket money.', qs: [['When did Liam visit the zoo?', 'last Saturday', ['last Sunday', 'yesterday', 'on his birthday']], ['What did they see first?', 'the orangutans', ['the elephants', 'the white tigers', 'the giraffes']], ['Why did everyone laugh?', 'An elephant sprayed water.', ['A monkey fell down.', 'Liam dropped his ice cream.', 'A tiger roared.']], ['Which animals did Liam like best?', 'the white tigers', ['the orangutans', 'the elephants', 'the penguins']], ['How did Liam pay for the toy tiger?', 'with his pocket money', ['His mum paid.', 'It was free.', 'His dad paid.']]] },
    { title: 'Grandpa\'s Garden', text: 'Grandpa has a small garden on the balcony of his flat. He grows chilli, mint and pandan in pots. Every evening, Mei Ling helps him water the plants. One day, she saw tiny green caterpillars eating the mint leaves. Grandpa did not spray anything. Instead, he picked them off gently and put them on a bush downstairs. "Everyone needs a home," he said. Mei Ling thought her grandpa was very kind.', qs: [['Where is Grandpa\'s garden?', 'on the balcony', ['in a park', 'on the roof', 'at the school']], ['Which plant is NOT in Grandpa\'s garden?', 'roses', ['chilli', 'mint', 'pandan']], ['When does Mei Ling help Grandpa?', 'every evening', ['every morning', 'on weekends', 'after lunch']], ['What did Grandpa do with the caterpillars?', 'He put them on a bush downstairs.', ['He sprayed them.', 'He fed them to a bird.', 'He kept them in a box.']], ['What did Mei Ling think about her grandpa?', 'that he was very kind', ['that he was angry', 'that he was silly', 'that he was tired']]] },
    { title: 'The Class Race', text: 'It was Sports Day. Kavya was in the 50-metre race. She was nervous because the other runners looked fast. When the whistle blew, Kavya ran as fast as she could. Halfway, she tripped and fell. Her knee hurt, but she got up and kept running. She came in fourth. Her teacher gave her a special sticker that said "Never Give Up". Kavya was proud of herself.', qs: [['What day was it?', 'Sports Day', ['Children\'s Day', 'Racial Harmony Day', 'Teachers\' Day']], ['How did Kavya feel before the race?', 'nervous', ['bored', 'sleepy', 'angry']], ['What happened halfway?', 'She tripped and fell.', ['She stopped to rest.', 'She won the race.', 'Her shoe came off.']], ['What position did Kavya come in?', 'fourth', ['first', 'second', 'last']], ['Why did Kavya get a special sticker?', 'She did not give up.', ['She came first.', 'She ran the fastest.', 'She helped a friend.']]] },
    { title: 'Making Kaya Toast', text: 'On Saturday morning, Darren helped his mother make kaya toast. First, they toasted two slices of bread until they were golden brown. Next, Darren spread kaya on one slice. His mother added a thin piece of butter. Then they put the two slices together and cut them into four small pieces. Darren\'s father said it was the best kaya toast he had ever eaten. Darren grinned from ear to ear.', qs: [['Who did Darren help?', 'his mother', ['his father', 'his grandmother', 'his teacher']], ['What did they do first?', 'toasted the bread', ['spread the kaya', 'added butter', 'cut the bread']], ['Who added the butter?', 'his mother', ['Darren', 'his father', 'his sister']], ['Into how many pieces did they cut the toast?', 'four', ['two', 'three', 'six']], ['"Darren grinned from ear to ear." This means Darren was ___.', 'very happy', ['very sad', 'very tired', 'very hungry']]] },
    { title: 'The Kind Neighbour', text: 'Mrs Tan lives next door to Farah. She is old and walks with a stick. One afternoon, Farah saw Mrs Tan carrying two heavy bags of groceries from the lift. Farah ran over and said, "Let me help you, Mrs Tan!" She carried one bag to Mrs Tan\'s door. Mrs Tan thanked her and gave her a packet of homemade pineapple tarts. Farah shared the tarts with her brother after dinner.', qs: [['Where does Mrs Tan live?', 'next door to Farah', ['far away', 'in another country', 'in Farah\'s school']], ['Why did Mrs Tan need help?', 'Her bags were heavy.', ['She was lost.', 'She dropped her keys.', 'The lift was broken.']], ['How many bags did Farah carry?', 'one', ['two', 'three', 'none']], ['What did Mrs Tan give Farah?', 'pineapple tarts', ['a toy', 'some money', 'a book']], ['What did Farah do with the tarts?', 'She shared them with her brother.', ['She ate them all.', 'She gave them back.', 'She took them to school.']]] }
  ];
  function reading(bank) {
    return () => { const r = P(bank); const ctx = `<h5>${r.title}</h5><p class="story">${r.text.replace(/\. /g, '. ')}</p>`;
      return r.qs.map(([q, a, w]) => mcq(q, a, w, `Look back at the story: "${r.text.split(/(?<=[.!?"])\s+/).find(s => s.toLowerCase().includes(a.toLowerCase().replace(/^(a|an|the|his|her|its|on|in|with|to|by) /, '').replace(/\.$/, '').split(' ')[0])) || r.title}"`, { ctx, readText: `${r.title}. ${r.text}`, id: 'rd:' + r.title + ':' + q })); };
  }

  window.KQ_ENG = {
    id: 'english', name: 'English', color: 'teal', icon: '📖',
    note: 'Tap 🔊 to hear any question read out. Spelling has a listening level, like a spelling test at school.',
    stations: [
      { id: 'spell', name: 'Spelling and sounds', tag: 'P1–P2', icon: '🔤', blurb: 'Short vowels, sh, ch, th and blends, long vowel sounds, then a spelling test', levels: [
        { name: 'Short sounds', hint: 'cat, dog, sun', n: 10, make: () => spellPick(SP1, 6)().concat(gapVowel(SP1, 4)()) },
        { name: 'Sound pairs', hint: 'fish, chick, frog', n: 10, make: () => spellPick(SP2, 7)().concat(gapVowel(SP2, 3)()) },
        { name: 'Long sounds', hint: 'cake, tree, boat', n: 10, make: spellPick(SP3, 10) },
        { name: 'Spelling test', hint: 'Listen and type', n: 10, make: dictation(10) }
      ] },
      { id: 'grammar', name: 'Grammar', tag: 'P1–P2', icon: '🧩', blurb: 'a and an, is and are, plurals, was and were, past and present', levels: [
        { name: 'a, an, is, are', hint: 'Primary 1', n: 10, make: gram(G1)(10) },
        { name: 'Plurals, has, was', hint: 'Primary 2', n: 10, make: gram(G2)(10) },
        { name: 'Past and present', hint: 'Primary 2 challenge', n: 10, make: gram(G3)(10) }
      ] },
      { id: 'words', name: 'Joining and pointing words', tag: 'P1–P2', icon: '🔗', blurb: 'he, she, they, and, but, because, so, in, on, under', levels: [
        { name: 'He, she, they', hint: 'Words for people', n: 10, make: words(W1)(10) },
        { name: 'And, but, so, in, on', hint: 'Joining and place words', n: 10, make: words(W2)(10) },
        { name: 'Mixed', hint: 'Primary 2 challenge', n: 10, make: words(W1, W2)(10) }
      ] },
      { id: 'vocab', name: 'Word power', tag: 'P1–P2', icon: '💡', blurb: 'Opposites, odd one out, baby animals, the best word', levels: [
        { name: 'Opposites and groups', hint: 'Primary 1', n: 10, make: vocab(10, 1) },
        { name: 'The best word', hint: 'Primary 2', n: 10, make: vocab(10, 2) }
      ] },
      { id: 'punct', name: 'Capitals and full stops', tag: 'P1–P2', icon: '✏️', blurb: 'Full stops, question marks, capital letters for names and days', levels: [
        { name: '. ? or !', hint: 'End marks', n: 10, make: punc(10, 1) },
        { name: 'Spot the right one', hint: 'Capitals and marks', n: 8, make: punc(8, 2) }
      ] },
      { id: 'order', name: 'Build a sentence', tag: 'P1–P2', icon: '🧱', blurb: 'Put muddled words in the right order', levels: [
        { name: 'Short sentences', hint: 'Primary 1', n: 8, make: order(8, SENT1) },
        { name: 'Longer sentences', hint: 'Primary 2', n: 8, make: order(8, SENT2) }
      ] },
      { id: 'read', name: 'Read and answer', tag: 'P1–P2', icon: '📚', blurb: 'Read a short story and answer questions about it', levels: [
        { name: 'Short story', hint: 'Primary 1 · 4 questions', n: 4, make: reading(READ1) },
        { name: 'Longer story', hint: 'Primary 2 · 5 questions', n: 5, make: reading(READ2) }
      ] }
    ]
  };
})();
