/** The page's scripts. Each one finds its own part of the page and does nothing without it. */
import { startChat } from './chat.ts';
import { startColorScheme } from './color-scheme.ts';
import { startDemo } from './demo.ts';
import { startHero } from './hero.ts';
import { startInstall } from './install.ts';
import { startScenes } from './scenes.ts';
import { startSwitches } from './switches.ts';

startColorScheme();
startSwitches();
startScenes();
startHero();
startDemo();
startInstall();
startChat();
