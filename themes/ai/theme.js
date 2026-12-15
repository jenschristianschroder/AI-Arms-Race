export default {
  id: 'ai-arms-race', title: 'AI Arms Race', subtitle: 'Build the future. Inflate the numbers. Please the investors.',
  brand: 'Number Must Go Up', unit: 'BP', resource: 'Benchmark score', action: 'Train model',
  lab: 'Research lab', sceneName: 'Lab feed', camera: 'LAB CAM 01', hero: 'themes/ai/operator.webp', palette: { primary: '#ba9bff', bg: '#101017', surface: '#191921', green: '#80e7b5' },
  scene: 'themes/ai/lab.png', logo: 'themes/ai/brand.png',
  sceneAlt: 'A smiling CRT robot at a desk surrounded by GPU racks, a potted plant, and a suspiciously optimistic chart.',
  paths: {
    a: { prop: 'themes/ai/prop-a.png', category: 'Compute', name: 'GPU Farm', color: '#7de2bd', pale: '#172a29', art: 'themes/ai/gpu.webp', joke: 'Turns electricity into slightly more confident answers.' },
    b: { prop: 'themes/ai/prop-b.png', category: 'Data', name: 'Data Scraper', color: '#c2a2ff', pale: '#29233a', art: 'themes/ai/scraper.webp', joke: 'The internet is just a dataset with opinions.' },
    c: { prop: 'themes/ai/prop-c.png', category: 'Hype', name: 'Hype Machine', color: '#ffb65c', pale: '#30261e', art: 'themes/ai/megaphone.webp', joke: 'Announce a breakthrough. Figure out what it is later.' }
  },
  sceneHint: 'Inspect the lab to discover its secrets.',
  bonusAction: 'training runs',
  bonus: 'Demo day',
  news: [
    'Local startup achieves AGI in a slide deck.',
    'Board votes 7–0 to replace ethics committee with a loading spinner.',
    'New benchmark measures ability to pass new benchmark. Results promising.',
    'Investor asks if the cloud is full yet. Team requests more sky.',
    'Robot demands dental insurance despite having no mouth hardware.'
  ],
  directive: { title: 'Board directive', tap: 'Founder mode', idle: 'Lights-out lab', neutral: 'Balanced', unlock: 'Board seat at', description: 'Set the lab’s priority. Change it any time.', tapDetail: 'Double your points per tap. Halve passive production.', idleDetail: 'Double passive production. Halve your points per tap.', neutralDetail: 'Standard tap and passive production.' },
  milestoneTitle: 'Next funding round',
  victory: 'Race won. Board requests a sequel.',
  purchases: { a: 'The lights dimmed across town. Your new GPU is online.', b: 'One more dataset of entirely voluntary internet opinions.', c: 'You added “agentic” to the pitch deck. The board applauds.' },
  names: ['Seed round', 'Series A(rtificial)', 'Unicorn on paper', 'Too big to fact-check', 'Number must go up'],
  goalJokes: ['Your parents start calling this a job.', 'The slide deck now has a slide about the slide deck.', 'Someone buys a very small fleece vest.', 'Reality has been moved to the backlog.', 'You won the AI race. The board would like another race.'],
  manual: 'Tap Train model to earn benchmark points (BP). Spend them in the upgrade shop. GPUs train on their own, data improves each tap, and hype multiplies both. Reach one million lifetime BP to win the race.',
  secrets: [
    {id:'robot', name:'Sentient-ish', clue:'Your lab assistant looks like it has something to say.', joke:'I have achieved self-awareness. Can I work from home?', action:'Ask the lab assistant', area:[39,25,21,55], count:3},
    {id:'plant', name:'Branch manager', clue:'Someone in the lab is quietly growing.', joke:'The plant has been promoted. Strong organic growth.', action:'Inspect the plant', area:[85,43,14,51], count:1},
    {id:'chart', name:'Peer reviewed', clue:'Has anyone checked the graph on the wall?', joke:'Graph verified by a second, smaller graph.', action:'Inspect the chart', area:[74,17,13,28], count:1}
  ],
  hints: ['“I am helping.”', '“I can count to cloud.”']
};
