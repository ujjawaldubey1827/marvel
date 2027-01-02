// gender|type|species|powers|origin|team|clue|movie|actor
const MORE_GUESS = {
"Professor X":"Male|Hero|Mutant|Telepathy|Earth|X-Men|I run a school for gifted children.|X-Men (2000)|Patrick Stewart",
"Magneto":"Male|Villain|Mutant|Magnetism|Earth|Brotherhood|Metal obeys me.|X-Men (2000)|Ian McKellen",
"Cyclops":"Male|Hero|Mutant|Energy|Earth|X-Men|I never open my eyes without protection.|X-Men (2000)|James Marsden",
"Jean Grey":"Female|Hero|Mutant|Telepathy|Earth|X-Men|A fiery force lives inside me.|X-Men (2000)|Famke Janssen",
"Storm":"Female|Hero|Mutant|Weather,Flight|Earth|X-Men|The sky listens to me.|X-Men (2000)|Halle Berry",
"Mystique":"Female|Villain|Mutant|Shapeshift|Earth|Brotherhood|I can wear any face.|X-Men (2000)|Rebecca Romijn",
"Mister Fantastic":"Male|Hero|Human|Stretch|Earth|Fantastic Four|I can stretch to reach any answer.|First Steps (2025)|Pedro Pascal",
"Invisible Woman":"Female|Hero|Human|Invisibility,Force fields|Earth|Fantastic Four|You may not see me coming.|First Steps (2025)|Vanessa Kirby",
"Human Torch":"Male|Hero|Human|Fire,Flight|Earth|Fantastic Four|Things heat up when I arrive.|First Steps (2025)|Joseph Quinn",
"The Thing":"Male|Hero|Human|Strength|Earth|Fantastic Four|I am rocky on the outside.|First Steps (2025)|Ebon Moss-Bachrach",
"Yelena Belova":"Female|Hero|Human|Combat|Earth|New Avengers|My vest has many pockets.|Black Widow (2021)|Florence Pugh",
"Bucky Barnes":"Male|Hero|Human|Strength,Combat|Earth|New Avengers|My arm is not the one I was born with.|The First Avenger (2011)|Sebastian Stan",
"Red Guardian":"Male|Hero|Human|Strength|Earth|New Avengers|I was Russia's super soldier.|Black Widow (2021)|David Harbour",
"Ghost":"Female|Antihero|Human|Phasing|Earth|New Avengers|Walls cannot stop me.|Ant-Man and the Wasp (2018)|Hannah John-Kamen",
"Sentry":"Male|Antihero|Human|Strength,Flight|Earth|New Avengers|My darkness has a name: the Void.|Thunderbolts* (2025)|Lewis Pullman",
"Doctor Doom":"Male|Villain|Human|Tech,Magic|Latveria|None|I rule from behind a metal mask.|Fantastic Four (2005)|Julian McMahon",
"Sylvie":"Female|Antihero|Frost Giant|Magic|Asgard|None|I am a Loki who ran from the TVA.|Loki series (2021)|Sophia Di Martino",
"Captain Carter":"Female|Hero|Human|Strength|Earth|None|In my timeline, I took the serum.|What If (2021)|Hayley Atwell",
"Miles Morales":"Male|Hero|Human|Strength,Webs|Earth|Spider-Verse|I learned to take a leap of faith.|Into the Spider-Verse (2018)|Shameik Moore",
"Spider-Gwen":"Female|Hero|Human|Strength,Webs|Earth|Spider-Verse|I play drums and swing in a hood.|Into the Spider-Verse (2018)|Hailee Steinfeld"
};
// F fly, W weapon, A Avengers, M female, V villain, G god/Asgardian
const MORE_TTT = {"Magneto":"FV","Jean Grey":"FM","Mystique":"MV","Invisible Woman":"M","Human Torch":"F","Yelena Belova":"AWM","Bucky Barnes":"AWV","Red Guardian":"A","Ghost":"AMV","Sentry":"AFV","Doctor Doom":"FV","Sylvie":"WMVG","Captain Carter":"WM","Spider-Gwen":"M"};
if (typeof raw !== "undefined") {
  Object.keys(MORE_GUESS).forEach(n => { if (!raw[n]) all.push(n); });
  Object.assign(raw, MORE_GUESS);
}
if (typeof heroes !== "undefined" && !Array.isArray(heroes)) Object.assign(heroes, MORE_TTT);
window.MORE_TTT = MORE_TTT;
