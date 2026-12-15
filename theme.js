import aiArmsRace from './themes/ai/theme.js';
import techBros from './themes/tech-bros/theme.js';

export const games = [aiArmsRace, techBros];
const requested = new URLSearchParams(location.search).get('theme');
export default games.find(game => game.id === requested) ?? aiArmsRace;
