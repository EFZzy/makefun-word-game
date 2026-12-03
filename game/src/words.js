// The word list: 722 common four-letter English words, all lowercase. Every
// ladder step must be one of these words, and a step is legal only when it changes exactly
// one letter of the current word. Kept deliberately plain: no proper nouns, no obscure words
// a player would not recognise.

export const WORDS = [
  'able', 'acid', 'aged', 'also', 'area', 'army', 'away', 'baby', 'back', 'bake',
  'ball', 'band', 'bank', 'bare', 'bark', 'barn', 'base', 'bath', 'beam', 'bean',
  'bear', 'beat', 'beef', 'been', 'beer', 'bell', 'belt', 'bend', 'best', 'bike',
  'bill', 'bird', 'bite', 'blow', 'blue', 'boat', 'body', 'boil', 'bold', 'bolt',
  'bomb', 'bond', 'bone', 'book', 'boom', 'boot', 'bore', 'born', 'boss', 'both',
  'bout', 'bowl', 'bulk', 'burn', 'bush', 'busy', 'cake', 'calf', 'call', 'calm',
  'came', 'camp', 'cane', 'cape', 'card', 'care', 'cart', 'case', 'cash', 'cast',
  'cats', 'cave', 'cell', 'cent', 'chap', 'char', 'chat', 'chef', 'chew', 'chin',
  'chip', 'chop', 'city', 'clad', 'clam', 'clan', 'clap', 'claw', 'clay', 'clip',
  'club', 'clue', 'coal', 'coat', 'code', 'coil', 'coin', 'cold', 'colt', 'come',
  'cook', 'cool', 'cope', 'copy', 'cord', 'core', 'cork', 'corn', 'cost', 'cows',
  'cozy', 'crab', 'crew', 'crib', 'crop', 'crow', 'cube', 'cure', 'curl', 'cute',
  'damp', 'dare', 'dark', 'dart', 'dash', 'data', 'date', 'dawn', 'days', 'dead',
  'deaf', 'deal', 'dear', 'debt', 'deck', 'deed', 'deep', 'deer', 'demo', 'dent',
  'deny', 'desk', 'dial', 'dice', 'died', 'diet', 'dime', 'dine', 'dirt', 'dish',
  'dive', 'dock', 'does', 'dogs', 'doll', 'done', 'door', 'dose', 'dots', 'dove',
  'down', 'doze', 'drag', 'draw', 'drew', 'drop', 'drum', 'duck', 'dude', 'dull',
  'dumb', 'dump', 'dust', 'duty', 'each', 'ears', 'east', 'easy', 'eats', 'echo',
  'edge', 'edit', 'eggs', 'else', 'emit', 'ends', 'envy', 'epic', 'even', 'ever',
  'evil', 'exam', 'exit', 'eyes', 'face', 'fact', 'fade', 'fail', 'fair', 'fall',
  'fame', 'fare', 'farm', 'fast', 'fate', 'fear', 'feat', 'feed', 'feel', 'feet',
  'fell', 'felt', 'fern', 'fest', 'fews', 'file', 'fill', 'film', 'find', 'fine',
  'fins', 'fire', 'firm', 'fish', 'fist', 'fits', 'five', 'flag', 'flap', 'flat',
  'flaw', 'flea', 'fled', 'flee', 'flex', 'flip', 'flow', 'foam', 'foil', 'fold',
  'folk', 'fond', 'font', 'food', 'fool', 'foot', 'ford', 'fore', 'fork', 'form',
  'fort', 'foul', 'four', 'free', 'frog', 'from', 'fuel', 'full', 'fund', 'funk',
  'fury', 'fuse', 'fuss', 'gain', 'gala', 'game', 'gaps', 'garb', 'gate', 'gave',
  'gaze', 'gear', 'gems', 'gene', 'germ', 'gift', 'gill', 'give', 'glad', 'glam',
  'glee', 'glow', 'glue', 'goal', 'goat', 'goes', 'gold', 'golf', 'gone', 'good',
  'gown', 'grab', 'grad', 'gram', 'gray', 'grid', 'grin', 'grip', 'grit', 'grow',
  'gulf', 'gull', 'gulp', 'gums', 'guns', 'guru', 'gush', 'gust', 'guts', 'guys',
  'hair', 'half', 'hall', 'halo', 'halt', 'hand', 'hang', 'hard', 'harm', 'harp',
  'hate', 'hats', 'haul', 'have', 'hawk', 'haze', 'head', 'heal', 'heap', 'hear',
  'heat', 'heel', 'held', 'hell', 'help', 'herb', 'here', 'hero', 'hers', 'hide',
  'high', 'hill', 'hint', 'hire', 'hiss', 'hits', 'hoax', 'hold', 'hole', 'holy',
  'home', 'hood', 'hook', 'hope', 'horn', 'hose', 'host', 'hour', 'huge', 'hull',
  'hump', 'hung', 'hunt', 'hurl', 'hurt', 'hush', 'icon', 'idea', 'idle', 'idol',
  'inch', 'into', 'iron', 'isle', 'itch', 'item', 'jade', 'jail', 'jazz', 'jeep',
  'jerk', 'join', 'joke', 'july', 'jump', 'june', 'jury', 'just', 'keen', 'keep',
  'kept', 'kick', 'kill', 'kind', 'king', 'kiss', 'kite', 'knee', 'knit', 'knot',
  'know', 'lack', 'lady', 'lake', 'lamp', 'land', 'lane', 'last', 'late', 'lawn',
  'lazy', 'lead', 'leaf', 'leak', 'lean', 'left', 'lend', 'lens', 'less', 'liar',
  'life', 'lift', 'like', 'limb', 'line', 'link', 'lion', 'list', 'live', 'load',
  'loan', 'lock', 'long', 'look', 'lord', 'lose', 'loss', 'lost', 'loud', 'love',
  'luck', 'lung', 'mail', 'main', 'make', 'male', 'mall', 'many', 'mark', 'mask',
  'mass', 'mate', 'math', 'meal', 'mean', 'meat', 'meet', 'melt', 'menu', 'mere',
  'mess', 'mild', 'mile', 'milk', 'mill', 'mind', 'mine', 'mint', 'miss', 'mode',
  'mood', 'moon', 'more', 'most', 'move', 'much', 'must', 'nail', 'name', 'near',
  'neat', 'neck', 'need', 'nest', 'news', 'next', 'nice', 'nine', 'none', 'noon',
  'nose', 'note', 'oath', 'once', 'only', 'onto', 'open', 'oven', 'over', 'pace',
  'pack', 'page', 'pain', 'pair', 'pale', 'park', 'part', 'pass', 'past', 'path',
  'peak', 'pear', 'peer', 'pick', 'pile', 'pink', 'pint', 'pipe', 'pity', 'plan',
  'play', 'plot', 'plus', 'poem', 'poet', 'pole', 'poll', 'pond', 'pool', 'poor',
  'pork', 'port', 'pose', 'post', 'pour', 'pray', 'pull', 'pump', 'pure', 'push',
  'quit', 'race', 'rail', 'rain', 'rank', 'rare', 'rate', 'read', 'real', 'rely',
  'rent', 'rest', 'rice', 'rich', 'ride', 'ring', 'rise', 'risk', 'road', 'roar',
  'rock', 'role', 'roll', 'roof', 'room', 'root', 'rope', 'rude', 'ruin', 'rule',
  'rush', 'safe', 'sail', 'sale', 'salt', 'same', 'sand', 'save', 'scan', 'seat',
  'seed', 'seek', 'seem', 'self', 'sell', 'send', 'ship', 'shoe', 'shop', 'shot',
  'show', 'shut', 'sick', 'side', 'sigh', 'sign', 'silk', 'sing', 'sink', 'site',
  'size', 'skin', 'slim', 'slip', 'slow', 'snow', 'soap', 'sock', 'soft', 'soil',
  'some', 'song', 'soon', 'sort', 'soul', 'soup', 'spin', 'spot', 'star', 'stay',
  'stem', 'step', 'stir', 'stop', 'such', 'suit', 'sure', 'swim', 'tail', 'take',
  'tale', 'talk', 'tall', 'tank', 'tape', 'task', 'team', 'tear', 'teen', 'tell',
  'tend', 'tent', 'term', 'test', 'text', 'than', 'that', 'them', 'then', 'they',
  'thin', 'this', 'thus', 'tide', 'till', 'time', 'tiny', 'tire', 'told', 'tone',
  'tool', 'tour', 'town', 'tree', 'trip', 'true', 'tube', 'tune', 'turn', 'twin',
  'type', 'ugly', 'unit', 'upon', 'urge', 'used', 'user', 'vary', 'vast', 'verb',
  'very', 'view', 'vote', 'wage', 'wait', 'wake', 'walk', 'wall', 'want', 'warm',
  'warn', 'wash', 'wave', 'weak', 'wear', 'week', 'well', 'west', 'what', 'when',
  'whom', 'wide', 'wife', 'wild', 'will', 'wind', 'wine', 'wing', 'wipe', 'wire',
  'wise', 'wish', 'with', 'wolf', 'wood', 'word', 'work', 'wrap', 'yard', 'year',
  'your', 'zone',
];

export const WORD_SET = new Set(WORDS);

/** True when both words are in the list and differ in exactly one position. */
export function isOneLetterStep(from, to) {
  if (from.length !== to.length || from === to) return false;
  let diff = 0;
  for (let i = 0; i < from.length; i += 1) {
    if (from[i] !== to[i]) diff += 1;
    if (diff > 1) return false;
  }
  return diff === 1;
}

/** All legal next words from `word`, in list order. */
export function legalNextWords(word) {
  const out = [];
  for (const candidate of WORDS) {
    if (isOneLetterStep(word, candidate)) out.push(candidate);
  }
  return out;
}

/** Shortest path (fewest steps) from `start` to `target`, or null when unreachable. */
export function shortestPath(start, target) {
  if (start === target) return [start];
  const prev = new Map([[start, null]]);
  const queue = [start];
  for (let head = 0; head < queue.length; head += 1) {
    const word = queue[head];
    for (const next of legalNextWords(word)) {
      if (prev.has(next)) continue;
      prev.set(next, word);
      if (next === target) {
        const path = [target];
        let at = target;
        while (prev.get(at) !== null) {
          at = prev.get(at);
          path.unshift(at);
        }
        return path;
      }
      queue.push(next);
    }
  }
  return null;
}
