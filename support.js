const SUP = {
"Nick Fury":"Male|Hero|Human|Combat|Earth|S.H.I.E.L.D.|I bring people together for big threats.|Iron Man (2008)|Samuel L. Jackson",
"Pepper Potts":"Female|Hero|Human|Tech|Earth|Avengers|I run the company better than the boss.|Iron Man (2008)|Gwyneth Paltrow",
"Happy Hogan":"Male|Hero|Human|Combat|Earth|None|I take security very seriously.|Iron Man (2008)|Jon Favreau",
"Wong":"Male|Hero|Human|Magic|Earth|Avengers|I guard a very old library.|Doctor Strange (2016)|Benedict Wong",
"MJ":"Female|Hero|Human|None|Earth|None|I notice more than people think.|Homecoming (2017)|Zendaya",
"Ned Leeds":"Male|Hero|Human|Tech|Earth|None|I am the guy in the chair.|Homecoming (2017)|Jacob Batalon",
"Aunt May":"Female|Hero|Human|None|Earth|None|I look after my nephew in Queens.|Civil War (2016)|Marisa Tomei",
"Okoye":"Female|Hero|Human|Combat|Wakanda|Dora Milaje|My spear protects the throne.|Black Panther (2018)|Danai Gurira",
"Jane Foster":"Female|Hero|Human|Lightning,Flight|Earth|None|I study the stars, and once held a hammer.|Thor (2011)|Natalie Portman",
"Peggy Carter":"Female|Hero|Human|Combat|Earth|S.H.I.E.L.D.|I am still owed a dance.|The First Avenger (2011)|Hayley Atwell",
"Maria Hill":"Female|Hero|Human|Combat|Earth|S.H.I.E.L.D.|I am a director's right hand.|The Avengers (2012)|Cobie Smulders",
"Korg":"Male|Hero|Kronan|Strength|Sakaar|Revengers|I am made of rocks, but very friendly.|Ragnarok (2017)|Taika Waititi",
"Mantis":"Female|Hero|Celestial hybrid|Telepathy|Ego's planet|Guardians|I can feel what you feel.|Guardians Vol. 2 (2017)|Pom Klementieff",
"Drax":"Male|Hero|Alien|Strength,Combat|Space|Guardians|I take everything literally.|Guardians (2014)|Dave Bautista",
"Groot":"Male|Hero|Flora colossus|Strength|Space|Guardians|I only say three words.|Guardians (2014)|Vin Diesel"
};
const SUPT = {"Nick Fury":"W","Pepper Potts":"AMFTK","Wong":"AJ","MJ":"M","Aunt May":"M","Okoye":"AWM","Jane Foster":"FWMHS","Peggy Carter":"WM","Maria Hill":"WM","Korg":"OSH","Mantis":"AMOS","Drax":"AWOSH","Groot":"AOSH"};
if (typeof raw !== "undefined") {
  Object.keys(SUP).forEach(n => { if (!raw[n]) all.push(n); });
  Object.assign(raw, SUP);
}
if (typeof heroes !== "undefined" && !Array.isArray(heroes)) Object.assign(heroes, SUPT);
window.MORE_TTT = Object.assign(window.MORE_TTT || {}, SUPT);
