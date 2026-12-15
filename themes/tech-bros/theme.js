const folder = './themes/tech-bros/';

export default {
  id: 'tech-bros',
  title: 'Tech Bros',
  brand: 'Number Must Go Up',
  subtitle: 'Six users. Two are your parents. Time for a funding round.',
  unit: 'CP',
  resource: 'Founder clout',
  action: 'Pitch idea',
  lab: 'Founder HQ',
  camera: 'HQ CAM 02',
  sceneHint: 'Inspect the office. Someone here knows where the revenue went.',
  bonusAction: 'pitches',
  hero: folder + 'office.webp',
  scene: folder + 'office.webp',
  logo: folder + 'founder.png',
  sceneAlt: 'A founder in a fleece vest takes two calls at a treadmill desk. A shark lounges on the sofa, a gold unicorn guards his iced coffee, and a chart points up.',
  palette: {
    primary: '#ffac79', bg: '#121715', surface: '#1b231f', green: '#92e9bd',
    'hero-ink': '#192920', 'hero-position': 'center 27%', 'hero-mobile-position': '53% 32%'
  },
  paths: {
    a: {
      category: 'Operations', name: 'Cold Brew Rig', art: folder + 'cold-brew.webp',
      color: '#91dfac', pale: '#1e3126', joke: 'Drips one billable thought per second. Runs all weekend.'
    },
    b: {
      category: 'Storytelling', name: 'Pitch Deck', art: folder + 'pitch-deck.webp',
      color: '#ffb57d', pale: '#35291f', joke: 'Slide one is the vision. Slide two is slide one, zoomed in.'
    },
    c: {
      category: 'Networking', name: 'Warm Intro', art: folder + 'warm-intro.webp',
      color: '#77dce0', pale: '#1c3031', joke: 'A direct line to a guy who knows a guy with a fund.'
    }
  },
  purchases: {
    a: 'The cold brew is on payroll. It already has the most direct reports.',
    b: 'You added an arrow. Investors understand the business now.',
    c: 'Your dentist plays squash with a partner. The round is heating up.'
  },
  bonus: 'Standing ovation',
  news: [
    'Founder cites 100% retention. His mother is still logged in.',
    'Stealth startup exits stealth to announce a second, more secret startup.',
    'CEO cuts meeting time in half by inviting everyone twice.',
    'Local angel investor revealed to be three syndicates in a quarter-zip.',
    'Company buys a second whiteboard. Headcount doubles.',
    'Pivot to profitability postponed until someone finds the password to billing.'
  ],
  directive: {
    title: 'Founder schedule', unlock: 'Calendar unlocks at',
    description: 'Block out your calendar. You can reschedule for free.',
    neutral: 'Office hours', neutralDetail: 'Split your attention evenly between pitching and operations.',
    tap: 'Roadshow', tapDetail: 'Earn double clout per pitch. The unattended office earns half as much.',
    idle: 'Delegate it', idleDetail: 'Double passive clout. Your ghostwritten pitches earn half as much.'
  },
  milestoneTitle: 'Next career move',
  names: ['Stealth founder', 'Podcast guest', 'Keynote regular', 'Angel investor', 'Thought landlord'],
  goalJokes: [
    'You update your bio. The company is still a shared document.',
    'Your episode drops. Your mum leaves five stars from two accounts.',
    'The conference pays in exposure. You expense the sunglasses.',
    'You write your first cheque to a clone of your first startup.',
    'Other thought leaders now pay rent on your opinions.'
  ],
  victory: 'Thought landlord. Your opinions earn rent.',
  manual: 'Tap Pitch idea to earn clout points (CP). Cold Brew Rigs earn while you’re away, Pitch Decks improve each pitch, and Warm Intros multiply both. Reach one million lifetime CP to become a Thought Landlord.',
  secrets: [
    {id: 'shark', name: 'Sofa shark', clue: 'A silent investor has taken the whole couch.', action: 'Meet the sofa shark', joke: 'It wants 30% equity and the squeaky chair.', area: [8, 52, 18, 19], count: 1},
    {id: 'unicorn', name: 'Unicorn status', clue: 'Something on the desk has already hit a billion.', action: 'Inspect the gold unicorn', joke: 'Solid gold, according to the listing. Plastic, according to gravity.', area: [82, 31, 12, 22], count: 1},
    {id: 'chart', name: 'Selective data', clue: 'Ask the chart where its axes went. Ask again.', action: 'Audit the growth chart', joke: 'The vertical axis is slide height. Growth looks great in portrait mode.', area: [69, 1, 29, 28], count: 2}
  ],
  hints: ['“Great question. Let’s take that offline.”']
};
