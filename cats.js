window.CATS = {
  tags: {X:"Mutant",N:"New Avengers member",T:"Uses tech or a suit",J:"Uses magic",R:"Royalty or ruler",S:"Has been to space",O:"Not born on Earth",H:"Has super strength",K:"Wears a mask or helmet"},
  lists: {
    X:"Wolverine,Storm,Deadpool,Professor X,Magneto,Jean Grey,Mystique",
    N:"Yelena Belova,Bucky Barnes,Red Guardian,Ghost,Sentry",
    T:"Iron Man,War Machine,Falcon,Ant-Man,Wasp,Black Panther,Rocket,Shuri,Ultron,Green Goblin,Star-Lord,Doctor Doom",
    J:"Doctor Strange,Scarlet Witch,Loki,Hela,Sylvie,Doctor Doom",
    R:"Thor,Loki,Hela,Black Panther,Shuri,Valkyrie,Doctor Doom",
    S:"Iron Man,Thor,Hulk,Captain Marvel,Rocket,Gamora,Nebula,Star-Lord,Thanos,Yondu,Loki,Valkyrie,Doctor Strange,Spider-Man,War Machine,Black Widow,Hawkeye",
    O:"Thor,Loki,Hela,Thanos,Gamora,Nebula,Valkyrie,Yondu,Sylvie",
    H:"Thor,Hulk,Captain America,Spider-Man,Black Panther,Captain Marvel,Gamora,Thanos,Valkyrie,Captain Carter,Bucky Barnes,Red Guardian,Sentry",
    K:"Iron Man,Captain America,Spider-Man,Black Panther,Ant-Man,Wasp,War Machine,Star-Lord,Deadpool,Magneto,Doctor Doom,Spider-Gwen"
  },
  add(h) {
    for (const [letter, names] of Object.entries(this.lists))
      names.split(",").forEach(n => { if (n in h) h[n] += letter; });
  }
};
if (typeof tags !== "undefined" && typeof start === "function") {
  Object.assign(tags, CATS.tags); CATS.add(heroes); start();
}
