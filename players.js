const players = [
  {
    "name": "Steve Yzerman",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Gerard Gallant",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Gerard-Gallant&s=People"
  },
  {
    "name": "Bernie Federko",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bernie-Federko&s=People"
  },
  {
    "name": "Shawn Burr",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Shawn-Burr&s=People"
  },
  {
    "name": "John Chabot",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=John-Chabot&s=People"
  },
  {
    "name": "Steve Chiasson",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Steve-Chiasson&s=People"
  },
  {
    "name": "Jimmy Carson",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jimmy-Carson&s=People"
  },
  {
    "name": "Joey Kocur",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Joey-Kocur&s=People"
  },
  {
    "name": "Dave Barr",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dave-Barr&s=People"
  },
  {
    "name": "Marc Habscheid",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Marc-Habscheid&s=People"
  },
  {
    "name": "Rick Zombo",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Rick-Zombo&s=People"
  },
  {
    "name": "Daniel Shank",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Daniel-Shank&s=People"
  },
  {
    "name": "Lee Norwood",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Lee-Norwood&s=People"
  },
  {
    "name": "Borje Salming",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Borje-Salming&s=People"
  },
  {
    "name": "Mike O'Connell",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mike-O%27Connell&s=People"
  },
  {
    "name": "Yves Racine",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Yves-Racine&s=People"
  },
  {
    "name": "Doug Houda",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Doug-Houda&s=People"
  },
  {
    "name": "Petr Klima",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Petr-Klima&s=People"
  },
  {
    "name": "Greg Adams",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Greg-Adams&s=People"
  },
  {
    "name": "Kevin McClelland",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kevin-McClelland&s=People"
  },
  {
    "name": "Randy McKay",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Randy-McKay&s=People"
  },
  {
    "name": "Sheldon Kennedy",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sheldon-Kennedy&s=People"
  },
  {
    "name": "Torrie Robertson",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Torrie-Robertson&s=People"
  },
  {
    "name": "Brent Fedyk",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brent-Fedyk&s=People"
  },
  {
    "name": "Joe Murphy",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Joe-Murphy&s=People"
  },
  {
    "name": "Bob Probert",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Probert&s=People"
  },
  {
    "name": "Tony McKegney",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tony-McKegney&s=People"
  },
  {
    "name": "Robert Picard",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Robert-Picard&s=People"
  },
  {
    "name": "Glen Hanlon",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Glen-Hanlon&s=People"
  },
  {
    "name": "Jim Nill",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jim-Nill&s=People"
  },
  {
    "name": "Dean Morton",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dean-Morton&s=People"
  },
  {
    "name": "Chris McRae",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Chris-McRae&s=People"
  },
  {
    "name": "Greg Stefan",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Greg-Stefan&s=People"
  },
  {
    "name": "Adam Graves",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Adam-Graves&s=People"
  },
  {
    "name": "Tim Cheveldae",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tim-Cheveldae&s=People"
  },
  {
    "name": "John Mokosak",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=John-Mokosak&s=People"
  },
  {
    "name": "Murray Eaves",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Murray-Eaves&s=People"
  },
  {
    "name": "Chris Kotsopoulos",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Chris-Kotsopoulos&s=People"
  },
  {
    "name": "Peter Dineen",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Peter-Dineen&s=People"
  },
  {
    "name": "Glenn Merkosky",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Glenn-Merkosky&s=People"
  },
  {
    "name": "Sam St. Laurent",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sam-St.-Laurent&s=People"
  },
  {
    "name": "Bench",
    "season": "1989-1990",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Steve Yzerman",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Sergei Fedorov",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sergei-Fedorov&s=People"
  },
  {
    "name": "Shawn Burr",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Shawn-Burr&s=People"
  },
  {
    "name": "Yves Racine",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Yves-Racine&s=People"
  },
  {
    "name": "Jimmy Carson",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jimmy-Carson&s=People"
  },
  {
    "name": "Dave Barr",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dave-Barr&s=People"
  },
  {
    "name": "Johan Garpenlov",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Johan-Garpenlov&s=People"
  },
  {
    "name": "Bob Probert",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Probert&s=People"
  },
  {
    "name": "Brent Fedyk",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brent-Fedyk&s=People"
  },
  {
    "name": "Paul Ysebaert",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Paul-Ysebaert&s=People"
  },
  {
    "name": "Gerard Gallant",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Gerard-Gallant&s=People"
  },
  {
    "name": "Rick Zombo",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Rick-Zombo&s=People"
  },
  {
    "name": "Steve Chiasson",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Steve-Chiasson&s=People"
  },
  {
    "name": "Marc Habscheid",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Marc-Habscheid&s=People"
  },
  {
    "name": "Rick Green",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Rick-Green&s=People"
  },
  {
    "name": "Keith Primeau",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Keith-Primeau&s=People"
  },
  {
    "name": "Brad McCrimmon",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brad-McCrimmon&s=People"
  },
  {
    "name": "Par Djoos",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Par-Djoos&s=People"
  },
  {
    "name": "John Chabot",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=John-Chabot&s=People"
  },
  {
    "name": "Lee Norwood",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Lee-Norwood&s=People"
  },
  {
    "name": "Joey Kocur",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Joey-Kocur&s=People"
  },
  {
    "name": "Bobby Dollas",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bobby-Dollas&s=People"
  },
  {
    "name": "Randy McKay",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Randy-McKay&s=People"
  },
  {
    "name": "Kevin Miller",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kevin-Miller&s=People"
  },
  {
    "name": "Doug Crossman",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Doug-Crossman&s=People"
  },
  {
    "name": "Tim Cheveldae",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tim-Cheveldae&s=People"
  },
  {
    "name": "Brad Marsh",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brad-Marsh&s=People"
  },
  {
    "name": "Doug Houda",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Doug-Houda&s=People"
  },
  {
    "name": "Gary Shuchuk",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Gary-Shuchuk&s=People"
  },
  {
    "name": "Bob Wilkie",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Wilkie&s=People"
  },
  {
    "name": "Sheldon Kennedy",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sheldon-Kennedy&s=People"
  },
  {
    "name": "Bill McDougall",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bill-McDougall&s=People"
  },
  {
    "name": "Mike Sillinger",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mike-Sillinger&s=People"
  },
  {
    "name": "Chris Luongo",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Chris-Luongo&s=People"
  },
  {
    "name": "Daniel Shank",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Daniel-Shank&s=People"
  },
  {
    "name": "Scott King",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Scott-King&s=People"
  },
  {
    "name": "Dave Gagnon",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dave-Gagnon&s=People"
  },
  {
    "name": "Kevin McClelland",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kevin-McClelland&s=People"
  },
  {
    "name": "Alain Chevrier",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Alain-Chevrier&s=People"
  },
  {
    "name": "Allan Bester",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Allan-Bester&s=People"
  },
  {
    "name": "Gord Kruppke",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Gord-Kruppke&s=People"
  },
  {
    "name": "Tom Bissett",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tom-Bissett&s=People"
  },
  {
    "name": "Marc Potvin",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Marc-Potvin&s=People"
  },
  {
    "name": "Dennis Vial",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dennis-Vial&s=People"
  },
  {
    "name": "Glen Hanlon",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Glen-Hanlon&s=People"
  },
  {
    "name": "Bench",
    "season": "1990-1991",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Steve Yzerman",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Sergei Fedorov",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sergei-Fedorov&s=People"
  },
  {
    "name": "Paul Ysebaert",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Paul-Ysebaert&s=People"
  },
  {
    "name": "Jimmy Carson",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jimmy-Carson&s=People"
  },
  {
    "name": "Ray Sheppard",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Ray-Sheppard&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Shawn Burr",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Shawn-Burr&s=People"
  },
  {
    "name": "Kevin Miller",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kevin-Miller&s=People"
  },
  {
    "name": "Bob Probert",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Probert&s=People"
  },
  {
    "name": "Gerard Gallant",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Gerard-Gallant&s=People"
  },
  {
    "name": "Steve Chiasson",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Steve-Chiasson&s=People"
  },
  {
    "name": "Vladimir Konstantinov",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vladimir-Konstantinov&s=People"
  },
  {
    "name": "Brad McCrimmon",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brad-McCrimmon&s=People"
  },
  {
    "name": "Yves Racine",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Yves-Racine&s=People"
  },
  {
    "name": "Keith Primeau",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Keith-Primeau&s=People"
  },
  {
    "name": "Brent Fedyk",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brent-Fedyk&s=People"
  },
  {
    "name": "Sheldon Kennedy",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sheldon-Kennedy&s=People"
  },
  {
    "name": "Alan Kerr",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Alan-Kerr&s=People"
  },
  {
    "name": "Doug Crossman",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Doug-Crossman&s=People"
  },
  {
    "name": "Brad Marsh",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brad-Marsh&s=People"
  },
  {
    "name": "Brian MacLellan",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brian-MacLellan&s=People"
  },
  {
    "name": "Bobby Dollas",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bobby-Dollas&s=People"
  },
  {
    "name": "Tim Cheveldae",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tim-Cheveldae&s=People"
  },
  {
    "name": "Johan Garpenlov",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Johan-Garpenlov&s=People"
  },
  {
    "name": "Vyacheslav Kozlov",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vyacheslav-Kozlov&s=People"
  },
  {
    "name": "Marc Potvin",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Marc-Potvin&s=People"
  },
  {
    "name": "Dennis Vial",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dennis-Vial&s=People"
  },
  {
    "name": "Martin Lapointe",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Martin-Lapointe&s=People"
  },
  {
    "name": "Mike Sillinger",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mike-Sillinger&s=People"
  },
  {
    "name": "Allan Bester",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Allan-Bester&s=People"
  },
  {
    "name": "Scott King",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Scott-King&s=People"
  },
  {
    "name": "Jim Cummins",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jim-Cummins&s=People"
  },
  {
    "name": "Chris Tancill",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Chris-Tancill&s=People"
  },
  {
    "name": "Vincent Riendeau",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vincent-Riendeau&s=People"
  },
  {
    "name": "Rick Zombo",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Rick-Zombo&s=People"
  },
  {
    "name": "Troy Crowder",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Troy-Crowder&s=People"
  },
  {
    "name": "Greg Millen",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Greg-Millen&s=People"
  },
  {
    "name": "Bob McGill",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-McGill&s=People"
  },
  {
    "name": "Bench",
    "season": "1991-1992",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Steve Yzerman",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Dino Ciccarelli",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dino-Ciccarelli&s=People"
  },
  {
    "name": "Sergei Fedorov",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sergei-Fedorov&s=People"
  },
  {
    "name": "Ray Sheppard",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Ray-Sheppard&s=People"
  },
  {
    "name": "Paul Ysebaert",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Paul-Ysebaert&s=People"
  },
  {
    "name": "Steve Chiasson",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Steve-Chiasson&s=People"
  },
  {
    "name": "Jimmy Carson",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jimmy-Carson&s=People"
  },
  {
    "name": "Dallas Drake",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dallas-Drake&s=People"
  },
  {
    "name": "Bob Probert",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Probert&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Yves Racine",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Yves-Racine&s=People"
  },
  {
    "name": "Shawn Burr",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Shawn-Burr&s=People"
  },
  {
    "name": "Mark Howe",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mark-Howe&s=People"
  },
  {
    "name": "Keith Primeau",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Keith-Primeau&s=People"
  },
  {
    "name": "Sheldon Kennedy",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sheldon-Kennedy&s=People"
  },
  {
    "name": "Gerard Gallant",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Gerard-Gallant&s=People"
  },
  {
    "name": "Paul Coffey",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Paul-Coffey&s=People"
  },
  {
    "name": "Vladimir Konstantinov",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vladimir-Konstantinov&s=People"
  },
  {
    "name": "Mike Sillinger",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mike-Sillinger&s=People"
  },
  {
    "name": "Brad McCrimmon",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brad-McCrimmon&s=People"
  },
  {
    "name": "John Ogrodnick",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=John-Ogrodnick&s=People"
  },
  {
    "name": "Jim Hiller",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jim-Hiller&s=People"
  },
  {
    "name": "Vyacheslav Kozlov",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vyacheslav-Kozlov&s=People"
  },
  {
    "name": "Tim Cheveldae",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tim-Cheveldae&s=People"
  },
  {
    "name": "Jim Cummins",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jim-Cummins&s=People"
  },
  {
    "name": "Chris Tancill",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Chris-Tancill&s=People"
  },
  {
    "name": "Steve Konroyd",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Steve-Konroyd&s=People"
  },
  {
    "name": "Dennis Vial",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dennis-Vial&s=People"
  },
  {
    "name": "Jason York",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jason-York&s=People"
  },
  {
    "name": "Martin Lapointe",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Martin-Lapointe&s=People"
  },
  {
    "name": "Bobby Dollas",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bobby-Dollas&s=People"
  },
  {
    "name": "Gord Kruppke",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Gord-Kruppke&s=People"
  },
  {
    "name": "Vincent Riendeau",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vincent-Riendeau&s=People"
  },
  {
    "name": "Bench",
    "season": "1992-1993",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Sergei Fedorov",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sergei-Fedorov&s=People"
  },
  {
    "name": "Ray Sheppard",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Ray-Sheppard&s=People"
  },
  {
    "name": "Steve Yzerman",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Paul Coffey",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Paul-Coffey&s=People"
  },
  {
    "name": "Vyacheslav Kozlov",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vyacheslav-Kozlov&s=People"
  },
  {
    "name": "Keith Primeau",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Keith-Primeau&s=People"
  },
  {
    "name": "Dino Ciccarelli",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dino-Ciccarelli&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Steve Chiasson",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Steve-Chiasson&s=People"
  },
  {
    "name": "Vladimir Konstantinov",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vladimir-Konstantinov&s=People"
  },
  {
    "name": "Dallas Drake",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dallas-Drake&s=People"
  },
  {
    "name": "Mike Sillinger",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mike-Sillinger&s=People"
  },
  {
    "name": "Darren McCarty",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-McCarty&s=People"
  },
  {
    "name": "Mark Howe",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mark-Howe&s=People"
  },
  {
    "name": "Shawn Burr",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Shawn-Burr&s=People"
  },
  {
    "name": "Bob Probert",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Probert&s=People"
  },
  {
    "name": "Greg Johnson",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Greg-Johnson&s=People"
  },
  {
    "name": "Martin Lapointe",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Martin-Lapointe&s=People"
  },
  {
    "name": "Sheldon Kennedy",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sheldon-Kennedy&s=People"
  },
  {
    "name": "Kris Draper",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
      "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/14432/Kris-Draper"
  },
  {
    "name": "Micah Aivazoff",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Micah-Aivazoff&s=People"
  },
  {
    "name": "Terry Carkner",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Terry-Carkner&s=People"
  },
  {
    "name": "Bob Halkidis",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Halkidis&s=People"
  },
  {
    "name": "Jason York",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jason-York&s=People"
  },
  {
    "name": "Bob Essensa",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Essensa&s=People"
  },
  {
    "name": "Tim Taylor",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tim-Taylor&s=People"
  },
  {
    "name": "Aaron Ward",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Aaron-Ward&s=People"
  },
  {
    "name": "Steve Maltais",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Steve-Maltais&s=People"
  },
  {
    "name": "Tim Cheveldae",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tim-Cheveldae&s=People"
  },
  {
    "name": "Sergei Bautin",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sergei-Bautin&s=People"
  },
  {
    "name": "Mark Pederson",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mark-Pederson&s=People"
  },
  {
    "name": "Peter Ing",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Peter-Ing&s=People"
  },
  {
    "name": "Vincent Riendeau",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vincent-Riendeau&s=People"
  },
  {
    "name": "Gord Kruppke",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Gord-Kruppke&s=People"
  },
  {
    "name": "Steve Konroyd",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Steve-Konroyd&s=People"
  },
  {
    "name": "Chris Osgood",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/16030/Chris-Osgood"
  },
  {
    "name": "Bench",
    "season": "1993-1994",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Paul Coffey",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Paul-Coffey&s=People"
  },
  {
    "name": "Sergei Fedorov",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sergei-Fedorov&s=People"
  },
  {
    "name": "Dino Ciccarelli",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dino-Ciccarelli&s=People"
  },
  {
    "name": "Keith Primeau",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Keith-Primeau&s=People"
  },
  {
    "name": "Ray Sheppard",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Ray-Sheppard&s=People"
  },
  {
    "name": "Steve Yzerman",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Vyacheslav Kozlov",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vyacheslav-Kozlov&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Doug Brown",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Doug-Brown&s=People"
  },
  {
    "name": "Bob Errey",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Errey&s=People"
  },
  {
    "name": "Shawn Burr",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Shawn-Burr&s=People"
  },
  {
    "name": "Viacheslav Fetisov",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Viacheslav-Fetisov&s=People"
  },
  {
    "name": "Vladimir Konstantinov",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vladimir-Konstantinov&s=People"
  },
  {
    "name": "Darren McCarty",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-McCarty&s=People"
  },
  {
    "name": "Martin Lapointe",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Martin-Lapointe&s=People"
  },
  {
    "name": "Greg Johnson",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Greg-Johnson&s=People"
  },
  {
    "name": "Mike Sillinger",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mike-Sillinger&s=People"
  },
  {
    "name": "Kris Draper",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Draper&s=People"
  },
  {
    "name": "Bob Rouse",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Rouse&s=People"
  },
  {
    "name": "Mark Howe",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mark-Howe&s=People"
  },
  {
    "name": "Mike Krushelnyski",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mike-Krushelnyski&s=People"
  },
  {
    "name": "Tim Taylor",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tim-Taylor&s=People"
  },
  {
    "name": "Jason York",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jason-York&s=People"
  },
  {
    "name": "Terry Carkner",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Terry-Carkner&s=People"
  },
  {
    "name": "Mike Ramsey",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mike-Ramsey&s=People"
  },
  {
    "name": "Aaron Ward",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Aaron-Ward&s=People"
  },
  {
    "name": "Bob Halkidis",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Halkidis&s=People"
  },
  {
    "name": "Andrew McKim",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Andrew-McKim&s=People"
  },
  {
    "name": "Mark Ferner",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mark-Ferner&s=People"
  },
  {
    "name": "Stu Grimson",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Stu-Grimson&s=People"
  },
  {
    "name": "Chris Osgood",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/16030/Chris-Osgood"
  },
  {
    "name": "Mike Vernon",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mike-Vernon&s=People"
  },
  {
    "name": "Bench",
    "season": "1994-1995",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Sergei Fedorov",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sergei-Fedorov&s=People"
  },
  {
    "name": "Steve Yzerman",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Paul Coffey",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Paul-Coffey&s=People"
  },
  {
    "name": "Vyacheslav Kozlov",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vyacheslav-Kozlov&s=People"
  },
  {
    "name": "Igor Larionov",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Igor-Larionov&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Keith Primeau",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Keith-Primeau&s=People"
  },
  {
    "name": "Dino Ciccarelli",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dino-Ciccarelli&s=People"
  },
  {
    "name": "Viacheslav Fetisov",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Viacheslav-Fetisov&s=People"
  },
  {
    "name": "Greg Johnson",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Greg-Johnson&s=People"
  },
  {
    "name": "Vladimir Konstantinov",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vladimir-Konstantinov&s=People"
  },
  {
    "name": "Bob Errey",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Errey&s=People"
  },
  {
    "name": "Darren McCarty",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-McCarty&s=People"
  },
  {
    "name": "Doug Brown",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Doug-Brown&s=People"
  },
  {
    "name": "Tim Taylor",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tim-Taylor&s=People"
  },
  {
    "name": "Kris Draper",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Draper&s=People"
  },
  {
    "name": "Mathieu Dandenault",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mathieu-Dandenault&s=People"
  },
  {
    "name": "Marc Bergevin",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Marc-Bergevin&s=People"
  },
  {
    "name": "Martin Lapointe",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Martin-Lapointe&s=People"
  },
  {
    "name": "Mike Ramsey",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mike-Ramsey&s=People"
  },
  {
    "name": "Bob Rouse",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Rouse&s=People"
  },
  {
    "name": "Ray Sheppard",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Ray-Sheppard&s=People"
  },
  {
    "name": "Chris Osgood",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/16030/Chris-Osgood"
  },
  {
    "name": "Kirk Maltby",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kirk-Maltby&s=People"
  },
  {
    "name": "Jamie Pushor",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jamie-Pushor&s=People"
  },
  {
    "name": "Stu Grimson",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Stu-Grimson&s=People"
  },
  {
    "name": "Anders Eriksson",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Anders-Eriksson&s=People"
  },
  {
    "name": "Wes Walz",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Wes-Walz&s=People"
  },
  {
    "name": "Kevin Hodson",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kevin-Hodson&s=People"
  },
  {
    "name": "Mike Vernon",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mike-Vernon&s=People"
  },
  {
    "name": "Bench",
    "season": "1995-1996",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Brendan Shanahan",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brendan-Shanahan&s=People"
  },
  {
    "name": "Steve Yzerman",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Sergei Fedorov",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sergei-Fedorov&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Igor Larionov",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Igor-Larionov&s=People"
  },
  {
    "name": "Darren McCarty",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-McCarty&s=People"
  },
  {
    "name": "Vyacheslav Kozlov",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vyacheslav-Kozlov&s=People"
  },
  {
    "name": "Vladimir Konstantinov",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vladimir-Konstantinov&s=People"
  },
  {
    "name": "Martin Lapointe",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Martin-Lapointe&s=People"
  },
  {
    "name": "Viacheslav Fetisov",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Viacheslav-Fetisov&s=People"
  },
  {
    "name": "Tomas Sandstrom",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Sandstrom&s=People"
  },
  {
    "name": "Greg Johnson",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Greg-Johnson&s=People"
  },
  {
    "name": "Kris Draper",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Draper&s=People"
  },
  {
    "name": "Doug Brown",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Doug-Brown&s=People"
  },
  {
    "name": "Bob Rouse",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Rouse&s=People"
  },
  {
    "name": "Mathieu Dandenault",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mathieu-Dandenault&s=People"
  },
  {
    "name": "Jamie Pushor",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jamie-Pushor&s=People"
  },
  {
    "name": "Tomas Holmstrom",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Holmstrom&s=People"
  },
  {
    "name": "Kirk Maltby",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kirk-Maltby&s=People"
  },
  {
    "name": "Tim Taylor",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tim-Taylor&s=People"
  },
  {
    "name": "Aaron Ward",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Aaron-Ward&s=People"
  },
  {
    "name": "Larry Murphy",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Larry-Murphy&s=People"
  },
  {
    "name": "Anders Eriksson",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Anders-Eriksson&s=People"
  },
  {
    "name": "Joey Kocur",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Joey-Kocur&s=People"
  },
  {
    "name": "Bob Errey",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Errey&s=People"
  },
  {
    "name": "Chris Osgood",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/16030/Chris-Osgood"
  },
  {
    "name": "Mike Knuble",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mike-Knuble&s=People"
  },
  {
    "name": "Kevin Hodson",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kevin-Hodson&s=People"
  },
  {
    "name": "Stu Grimson",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Stu-Grimson&s=People"
  },
  {
    "name": "Mark Major",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mark-Major&s=People"
  },
  {
    "name": "Mike Ramsey",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mike-Ramsey&s=People"
  },
  {
    "name": "Mike Vernon",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mike-Vernon&s=People"
  },
  {
    "name": "Bench",
    "season": "1996-1997",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Steve Yzerman",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Brendan Shanahan",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brendan-Shanahan&s=People"
  },
  {
    "name": "Vyacheslav Kozlov",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vyacheslav-Kozlov&s=People"
  },
  {
    "name": "Larry Murphy",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Larry-Murphy&s=People"
  },
  {
    "name": "Igor Larionov",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Igor-Larionov&s=People"
  },
  {
    "name": "Doug Brown",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Doug-Brown&s=People"
  },
  {
    "name": "Darren McCarty",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-McCarty&s=People"
  },
  {
    "name": "Martin Lapointe",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Martin-Lapointe&s=People"
  },
  {
    "name": "Brent Gilchrist",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brent-Gilchrist&s=People"
  },
  {
    "name": "Kirk Maltby",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kirk-Maltby&s=People"
  },
  {
    "name": "Kris Draper",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Draper&s=People"
  },
  {
    "name": "Tomas Holmstrom",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Holmstrom&s=People"
  },
  {
    "name": "Anders Eriksson",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Anders-Eriksson&s=People"
  },
  {
    "name": "Sergei Fedorov",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sergei-Fedorov&s=People"
  },
  {
    "name": "Mathieu Dandenault",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mathieu-Dandenault&s=People"
  },
  {
    "name": "Viacheslav Fetisov",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Viacheslav-Fetisov&s=People"
  },
  {
    "name": "Mike Knuble",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mike-Knuble&s=People"
  },
  {
    "name": "Bob Rouse",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bob-Rouse&s=People"
  },
  {
    "name": "Joey Kocur",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Joey-Kocur&s=People"
  },
  {
    "name": "Aaron Ward",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Aaron-Ward&s=People"
  },
  {
    "name": "Dmitri Mironov",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dmitri-Mironov&s=People"
  },
  {
    "name": "Jamie Pushor",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jamie-Pushor&s=People"
  },
  {
    "name": "Yan Golubovsky",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Yan-Golubovsky&s=People"
  },
  {
    "name": "Darryl Laplante",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darryl-Laplante&s=People"
  },
  {
    "name": "Norm Maracle",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Norm-Maracle&s=People"
  },
  {
    "name": "Jamie Macoun",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jamie-Macoun&s=People"
  },
  {
    "name": "Kevin Hodson",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kevin-Hodson&s=People"
  },
  {
    "name": "Chris Osgood",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/16030/Chris-Osgood"
  },
  {
    "name": "Bench",
    "season": "1997-1998",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Steve Yzerman",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Sergei Fedorov",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sergei-Fedorov&s=People"
  },
  {
    "name": "Igor Larionov",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Igor-Larionov&s=People"
  },
  {
    "name": "Brendan Shanahan",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brendan-Shanahan&s=People"
  },
  {
    "name": "Vyacheslav Kozlov",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vyacheslav-Kozlov&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Larry Murphy",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Larry-Murphy&s=People"
  },
  {
    "name": "Darren McCarty",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-McCarty&s=People"
  },
  {
    "name": "Tomas Holmstrom",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Holmstrom&s=People"
  },
  {
    "name": "Martin Lapointe",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Martin-Lapointe&s=People"
  },
  {
    "name": "Doug Brown",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Doug-Brown&s=People"
  },
  {
    "name": "Kris Draper",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Draper&s=People"
  },
  {
    "name": "Kirk Maltby",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kirk-Maltby&s=People"
  },
  {
    "name": "Mathieu Dandenault",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mathieu-Dandenault&s=People"
  },
  {
    "name": "Stacy Roest",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Stacy-Roest&s=People"
  },
  {
    "name": "Anders Eriksson",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Anders-Eriksson&s=People"
  },
  {
    "name": "Aaron Ward",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Aaron-Ward&s=People"
  },
  {
    "name": "Jamie Macoun",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jamie-Macoun&s=People"
  },
  {
    "name": "Joey Kocur",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Joey-Kocur&s=People"
  },
  {
    "name": "Wendel Clark",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Wendel-Clark&s=People"
  },
  {
    "name": "Uwe Krupp",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Uwe-Krupp&s=People"
  },
  {
    "name": "Todd Gill",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Todd-Gill&s=People"
  },
  {
    "name": "Chris Osgood",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/16030/Chris-Osgood"
  },
  {
    "name": "Chris Chelios",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Chris-Chelios&s=People"
  },
  {
    "name": "Brent Gilchrist",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brent-Gilchrist&s=People"
  },
  {
    "name": "Petr Klima",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Petr-Klima&s=People"
  },
  {
    "name": "Doug Houda",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Doug-Houda&s=People"
  },
  {
    "name": "Yan Golubovsky",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Yan-Golubovsky&s=People"
  },
  {
    "name": "Darryl Laplante",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darryl-Laplante&s=People"
  },
  {
    "name": "Bill Ranford",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bill-Ranford&s=People"
  },
  {
    "name": "Ulf Samuelsson",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Ulf-Samuelsson&s=People"
  },
  {
    "name": "Kevin Hodson",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kevin-Hodson&s=People"
  },
  {
    "name": "Philippe Audet",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Philippe-Audet&s=People"
  },
  {
    "name": "Norm Maracle",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Norm-Maracle&s=People"
  },
  {
    "name": "Bench",
    "season": "1998-1999",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Steve Yzerman",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Brendan Shanahan",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brendan-Shanahan&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Sergei Fedorov",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sergei-Fedorov&s=People"
  },
  {
    "name": "Pat Verbeek",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Pat-Verbeek&s=People"
  },
  {
    "name": "Igor Larionov",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Igor-Larionov&s=People"
  },
  {
    "name": "Martin Lapointe",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Martin-Lapointe&s=People"
  },
  {
    "name": "Steve Duchesne",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Steve-Duchesne&s=People"
  },
  {
    "name": "Larry Murphy",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Larry-Murphy&s=People"
  },
  {
    "name": "Vyacheslav Kozlov",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vyacheslav-Kozlov&s=People"
  },
  {
    "name": "Tomas Holmstrom",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Holmstrom&s=People"
  },
  {
    "name": "Chris Chelios",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Chris-Chelios&s=People"
  },
  {
    "name": "Doug Brown",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Doug-Brown&s=People"
  },
  {
    "name": "Mathieu Dandenault",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mathieu-Dandenault&s=People"
  },
  {
    "name": "Stacy Roest",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Stacy-Roest&s=People"
  },
  {
    "name": "Kirk Maltby",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kirk-Maltby&s=People"
  },
  {
    "name": "Darren McCarty",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-McCarty&s=People"
  },
  {
    "name": "Kris Draper",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Draper&s=People"
  },
  {
    "name": "Yuri Butsayev",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Yuri-Butsayev&s=People"
  },
  {
    "name": "Jiri Fischer",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jiri-Fischer&s=People"
  },
  {
    "name": "Brent Gilchrist",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brent-Gilchrist&s=People"
  },
  {
    "name": "Darryl Laplante",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darryl-Laplante&s=People"
  },
  {
    "name": "Aaron Ward",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Aaron-Ward&s=People"
  },
  {
    "name": "Yan Golubovsky",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Yan-Golubovsky&s=People"
  },
  {
    "name": "Todd Gill",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Todd-Gill&s=People"
  },
  {
    "name": "Marc Rodgers",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Marc-Rodgers&s=People"
  },
  {
    "name": "Ken Wregget",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Ken-Wregget&s=People"
  },
  {
    "name": "Chris Osgood",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/16030/Chris-Osgood"
  },
  {
    "name": "Jesse Wallin",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jesse-Wallin&s=People"
  },
  {
    "name": "B.J. Young",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=B.J.-Young&s=People"
  },
  {
    "name": "Manny Legace",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Manny-Legace&s=People"
  },
  {
    "name": "Bench",
    "season": "1999-2000",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Brendan Shanahan",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brendan-Shanahan&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Sergei Fedorov",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sergei-Fedorov&s=People"
  },
  {
    "name": "Martin Lapointe",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Martin-Lapointe&s=People"
  },
  {
    "name": "Steve Yzerman",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Tomas Holmstrom",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Holmstrom&s=People"
  },
  {
    "name": "Vyacheslav Kozlov",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Vyacheslav-Kozlov&s=People"
  },
  {
    "name": "Pat Verbeek",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Pat-Verbeek&s=People"
  },
  {
    "name": "Igor Larionov",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Igor-Larionov&s=People"
  },
  {
    "name": "Mathieu Dandenault",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mathieu-Dandenault&s=People"
  },
  {
    "name": "Kris Draper",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Draper&s=People"
  },
  {
    "name": "Steve Duchesne",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Steve-Duchesne&s=People"
  },
  {
    "name": "Darren McCarty",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-McCarty&s=People"
  },
  {
    "name": "Doug Brown",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Doug-Brown&s=People"
  },
  {
    "name": "Larry Murphy",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Larry-Murphy&s=People"
  },
  {
    "name": "Kirk Maltby",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kirk-Maltby&s=People"
  },
  {
    "name": "Boyd Devereaux",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Boyd-Devereaux&s=People"
  },
  {
    "name": "Todd Gill",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Todd-Gill&s=People"
  },
  {
    "name": "Aaron Ward",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Aaron-Ward&s=People"
  },
  {
    "name": "Jiri Fischer",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jiri-Fischer&s=People"
  },
  {
    "name": "Brent Gilchrist",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brent-Gilchrist&s=People"
  },
  {
    "name": "Maxim Kuznetsov",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Maxim-Kuznetsov&s=People"
  },
  {
    "name": "Jason Williams",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jason-Williams&s=People"
  },
  {
    "name": "Chris Chelios",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Chris-Chelios&s=People"
  },
  {
    "name": "Yuri Butsayev",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Yuri-Butsayev&s=People"
  },
  {
    "name": "Manny Legace",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Manny-Legace&s=People"
  },
  {
    "name": "Jesse Wallin",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jesse-Wallin&s=People"
  },
  {
    "name": "Chris Osgood",
    "season": "2000-2001",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/16030/Chris-Osgood"
  },
  {
    "name": "Brendan Shanahan",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brendan-Shanahan&s=People"
  },
  {
    "name": "Sergei Fedorov",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sergei-Fedorov&s=People"
  },
  {
    "name": "Brett Hull",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brett-Hull&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Luc Robitaille",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Luc-Robitaille&s=People"
  },
  {
    "name": "Steve Yzerman",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Igor Larionov",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Igor-Larionov&s=People"
  },
  {
    "name": "Chris Chelios",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Chris-Chelios&s=People"
  },
  {
    "name": "Pavel Datsyuk",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Pavel-Datsyuk&s=People"
  },
  {
    "name": "Kris Draper",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Draper&s=People"
  },
  {
    "name": "Tomas Holmstrom",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Holmstrom&s=People"
  },
  {
    "name": "Boyd Devereaux",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Boyd-Devereaux&s=People"
  },
  {
    "name": "Kirk Maltby",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kirk-Maltby&s=People"
  },
  {
    "name": "Mathieu Dandenault",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mathieu-Dandenault&s=People"
  },
  {
    "name": "Steve Duchesne",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Steve-Duchesne&s=People"
  },
  {
    "name": "Fredrik Olausson",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Fredrik-Olausson&s=People"
  },
  {
    "name": "Darren McCarty",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-McCarty&s=People"
  },
  {
    "name": "Jason Williams",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jason-Williams&s=People"
  },
  {
    "name": "Jiri Fischer",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jiri-Fischer&s=People"
  },
  {
    "name": "Sean Avery",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sean-Avery&s=People"
  },
  {
    "name": "Maxim Kuznetsov",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Maxim-Kuznetsov&s=People"
  },
  {
    "name": "Brent Gilchrist",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brent-Gilchrist&s=People"
  },
  {
    "name": "Jiri Slegr",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jiri-Slegr&s=People"
  },
  {
    "name": "Uwe Krupp",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Uwe-Krupp&s=People"
  },
  {
    "name": "Jesse Wallin",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jesse-Wallin&s=People"
  },
  {
    "name": "Manny Legace",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Manny-Legace&s=People"
  },
  {
    "name": "Dominik Hasek",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dominik-Hasek&s=People"
  },
  {
    "name": "Yuri Butsayev",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Yuri-Butsayev&s=People"
  },
  {
    "name": "Ladislav Kohn",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Ladislav-Kohn&s=People"
  },
  {
    "name": "Bench",
    "season": "2001-2002",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Sergei Fedorov",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sergei-Fedorov&s=People"
  },
  {
    "name": "Brett Hull",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brett-Hull&s=People"
  },
  {
    "name": "Brendan Shanahan",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brendan-Shanahan&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Pavel Datsyuk",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Pavel-Datsyuk&s=People"
  },
  {
    "name": "Henrik Zetterberg",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Henrik-Zetterberg&s=People"
  },
  {
    "name": "Igor Larionov",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Igor-Larionov&s=People"
  },
  {
    "name": "Tomas Holmstrom",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Holmstrom&s=People"
  },
  {
    "name": "Kirk Maltby",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kirk-Maltby&s=People"
  },
  {
    "name": "Kris Draper",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Draper&s=People"
  },
  {
    "name": "Luc Robitaille",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Luc-Robitaille&s=People"
  },
  {
    "name": "Jason Woolley",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jason-Woolley&s=People"
  },
  {
    "name": "Darren McCarty",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-McCarty&s=People"
  },
  {
    "name": "Mathieu Dandenault",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mathieu-Dandenault&s=People"
  },
  {
    "name": "Chris Chelios",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Chris-Chelios&s=People"
  },
  {
    "name": "Boyd Devereaux",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Boyd-Devereaux&s=People"
  },
  {
    "name": "Dmitry Bykov",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dmitry-Bykov&s=People"
  },
  {
    "name": "Sean Avery",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Sean-Avery&s=People"
  },
  {
    "name": "Steve Yzerman",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Patrick Boileau",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Patrick-Boileau&s=People"
  },
  {
    "name": "Mathieu Schneider",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mathieu-Schneider&s=People"
  },
  {
    "name": "Jason Williams",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jason-Williams&s=People"
  },
  {
    "name": "Jiri Fischer",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jiri-Fischer&s=People"
  },
  {
    "name": "Maxim Kuznetsov",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Maxim-Kuznetsov&s=People"
  },
  {
    "name": "Manny Legace",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Manny-Legace&s=People"
  },
  {
    "name": "Jesse Wallin",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jesse-Wallin&s=People"
  },
  {
    "name": "Stacy Roest",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Stacy-Roest&s=People"
  },
  {
    "name": "Curtis Joseph",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Curtis-Joseph&s=People"
  },
  {
    "name": "Bench",
    "season": "2002-2003",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Pavel Datsyuk",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Pavel-Datsyuk&s=People"
  },
  {
    "name": "Brett Hull",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brett-Hull&s=People"
  },
  {
    "name": "Brendan Shanahan",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brendan-Shanahan&s=People"
  },
  {
    "name": "Steve Yzerman",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Mathieu Schneider",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mathieu-Schneider&s=People"
  },
  {
    "name": "Henrik Zetterberg",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Henrik-Zetterberg&s=People"
  },
  {
    "name": "Ray Whitney",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Ray-Whitney&s=People"
  },
  {
    "name": "Kris Draper",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Draper&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Kirk Maltby",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kirk-Maltby&s=People"
  },
  {
    "name": "Tomas Holmstrom",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Holmstrom&s=People"
  },
  {
    "name": "Steve Thomas",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Steve-Thomas&s=People"
  },
  {
    "name": "Chris Chelios",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Chris-Chelios&s=People"
  },
  {
    "name": "Jason Woolley",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jason-Woolley&s=People"
  },
  {
    "name": "Jiri Fischer",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jiri-Fischer&s=People"
  },
  {
    "name": "Boyd Devereaux",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Boyd-Devereaux&s=People"
  },
  {
    "name": "Jason Williams",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jason-Williams&s=People"
  },
  {
    "name": "Mathieu Dandenault",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mathieu-Dandenault&s=People"
  },
  {
    "name": "Darren McCarty",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-McCarty&s=People"
  },
  {
    "name": "Mark Mowers",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mark-Mowers&s=People"
  },
  {
    "name": "Jamie Rivers",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jamie-Rivers&s=People"
  },
  {
    "name": "Robert Lang",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Robert-Lang&s=People"
  },
  {
    "name": "Niklas Kronwall",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Niklas-Kronwall&s=People"
  },
  {
    "name": "Derian Hatcher",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Derian-Hatcher&s=People"
  },
  {
    "name": "Jiri Hudler",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jiri-Hudler&s=People"
  },
  {
    "name": "Darryl Bootland",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darryl-Bootland&s=People"
  },
  {
    "name": "Kevin Miller",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kevin-Miller&s=People"
  },
  {
    "name": "Dominik Hasek",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dominik-Hasek&s=People"
  },
  {
    "name": "Anders Myrvold",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Anders-Myrvold&s=People"
  },
  {
    "name": "Marc Lamothe",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Marc-Lamothe&s=People"
  },
  {
    "name": "Ryan Barnes",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Ryan-Barnes&s=People"
  },
  {
    "name": "Nathan Robinson",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nathan-Robinson&s=People"
  },
  {
    "name": "Curtis Joseph",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Curtis-Joseph&s=People"
  },
  {
    "name": "Manny Legace",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Manny-Legace&s=People"
  },
  {
    "name": "Bench",
    "season": "2003-2004",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Pavel Datsyuk",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Pavel-Datsyuk&s=People"
  },
  {
    "name": "Henrik Zetterberg",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Henrik-Zetterberg&s=People"
  },
  {
    "name": "Brendan Shanahan",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brendan-Shanahan&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Robert Lang",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Robert-Lang&s=People"
  },
  {
    "name": "Tomas Holmstrom",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Holmstrom&s=People"
  },
  {
    "name": "Mathieu Schneider",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mathieu-Schneider&s=People"
  },
  {
    "name": "Jason Williams",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jason-Williams&s=People"
  },
  {
    "name": "Mikael Samuelsson",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mikael-Samuelsson&s=People"
  },
  {
    "name": "Steve Yzerman",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/17091/Steve-Yzerman"
  },
  {
    "name": "Kris Draper",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Draper&s=People"
  },
  {
    "name": "Jason Woolley",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jason-Woolley&s=People"
  },
  {
    "name": "Johan Franzen",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Johan-Franzen&s=People"
  },
  {
    "name": "Mark Mowers",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mark-Mowers&s=People"
  },
  {
    "name": "Daniel Cleary",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Daniel-Cleary&s=People"
  },
  {
    "name": "Andreas Lilja",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Andreas-Lilja&s=People"
  },
  {
    "name": "Brett Lebda",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brett-Lebda&s=People"
  },
  {
    "name": "Kirk Maltby",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kirk-Maltby&s=People"
  },
  {
    "name": "Chris Chelios",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Chris-Chelios&s=People"
  },
  {
    "name": "Niklas Kronwall",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Niklas-Kronwall&s=People"
  },
  {
    "name": "Jiri Fischer",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jiri-Fischer&s=People"
  },
  {
    "name": "Donald MacLean",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Donald-MacLean&s=People"
  },
  {
    "name": "Cory Cross",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Cory-Cross&s=People"
  },
  {
    "name": "Valtteri Filppula",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Valtteri-Filppula&s=People"
  },
  {
    "name": "Jamie Rivers",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jamie-Rivers&s=People"
  },
  {
    "name": "Manny Legace",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Manny-Legace&s=People"
  },
  {
    "name": "Kyle Quincey",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kyle-Quincey&s=People"
  },
  {
    "name": "Tomas Kopecky",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Kopecky&s=People"
  },
  {
    "name": "Jimmy Howard",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jimmy-Howard&s=People"
  },
  {
    "name": "Jiri Hudler",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jiri-Hudler&s=People"
  },
  {
    "name": "Chris Osgood",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/16030/Chris-Osgood"
  },
  {
    "name": "Bench",
    "season": "2005-2006",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Pavel Datsyuk",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Pavel-Datsyuk&s=People"
  },
  {
    "name": "Henrik Zetterberg",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Henrik-Zetterberg&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Tomas Holmstrom",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Holmstrom&s=People"
  },
  {
    "name": "Robert Lang",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Robert-Lang&s=People"
  },
  {
    "name": "Mathieu Schneider",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mathieu-Schneider&s=People"
  },
  {
    "name": "Daniel Cleary",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Daniel-Cleary&s=People"
  },
  {
    "name": "Mikael Samuelsson",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mikael-Samuelsson&s=People"
  },
  {
    "name": "Johan Franzen",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Johan-Franzen&s=People"
  },
  {
    "name": "Kris Draper",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Draper&s=People"
  },
  {
    "name": "Jason Williams",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jason-Williams&s=People"
  },
  {
    "name": "Jiri Hudler",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jiri-Hudler&s=People"
  },
  {
    "name": "Niklas Kronwall",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Niklas-Kronwall&s=People"
  },
  {
    "name": "Brett Lebda",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brett-Lebda&s=People"
  },
  {
    "name": "Valtteri Filppula",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Valtteri-Filppula&s=People"
  },
  {
    "name": "Danil Markov",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Danil-Markov&s=People"
  },
  {
    "name": "Kyle Calder",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kyle-Calder&s=People"
  },
  {
    "name": "Kirk Maltby",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kirk-Maltby&s=People"
  },
  {
    "name": "Chris Chelios",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Chris-Chelios&s=People"
  },
  {
    "name": "Andreas Lilja",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Andreas-Lilja&s=People"
  },
  {
    "name": "Todd Bertuzzi",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Todd-Bertuzzi&s=People"
  },
  {
    "name": "Josh Langfeld",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Josh-Langfeld&s=People"
  },
  {
    "name": "Dominik Hasek",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dominik-Hasek&s=People"
  },
  {
    "name": "Kyle Quincey",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kyle-Quincey&s=People"
  },
  {
    "name": "Tomas Kopecky",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Kopecky&s=People"
  },
  {
    "name": "Brad Norton",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brad-Norton&s=People"
  },
  {
    "name": "Chris Osgood",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/16030/Chris-Osgood"
  },
  {
    "name": "Derek Meech",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Derek-Meech&s=People"
  },
  {
    "name": "Matt Hussey",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Matt-Hussey&s=People"
  },
  {
    "name": "Darryl Bootland",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darryl-Bootland&s=People"
  },
  {
    "name": "Joey MacDonald",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Joey-MacDonald&s=People"
  },
  {
    "name": "Matt Ellis",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Matt-Ellis&s=People"
  },
  {
    "name": "Bench",
    "season": "2006-2007",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Pavel Datsyuk",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Pavel-Datsyuk&s=People"
  },
  {
    "name": "Henrik Zetterberg",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Henrik-Zetterberg&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Brian Rafalski",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brian-Rafalski&s=People"
  },
  {
    "name": "Daniel Cleary",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Daniel-Cleary&s=People"
  },
  {
    "name": "Jiri Hudler",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jiri-Hudler&s=People"
  },
  {
    "name": "Tomas Holmstrom",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Holmstrom&s=People"
  },
  {
    "name": "Mikael Samuelsson",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mikael-Samuelsson&s=People"
  },
  {
    "name": "Johan Franzen",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Johan-Franzen&s=People"
  },
  {
    "name": "Valtteri Filppula",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Valtteri-Filppula&s=People"
  },
  {
    "name": "Niklas Kronwall",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Niklas-Kronwall&s=People"
  },
  {
    "name": "Kris Draper",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Draper&s=People"
  },
  {
    "name": "Brett Lebda",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brett-Lebda&s=People"
  },
  {
    "name": "Tomas Kopecky",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Kopecky&s=People"
  },
  {
    "name": "Chris Chelios",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Chris-Chelios&s=People"
  },
  {
    "name": "Andreas Lilja",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Andreas-Lilja&s=People"
  },
  {
    "name": "Kirk Maltby",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kirk-Maltby&s=People"
  },
  {
    "name": "Dallas Drake",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dallas-Drake&s=People"
  },
  {
    "name": "Matt Ellis",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Matt-Ellis&s=People"
  },
  {
    "name": "Mark Hartigan",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mark-Hartigan&s=People"
  },
  {
    "name": "Derek Meech",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Derek-Meech&s=People"
  },
  {
    "name": "Chris Osgood",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/16030/Chris-Osgood"
  },
  {
    "name": "Aaron Downey",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Aaron-Downey&s=People"
  },
  {
    "name": "Brad Stuart",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brad-Stuart&s=People"
  },
  {
    "name": "Jonathan Ericsson",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jonathan-Ericsson&s=People"
  },
  {
    "name": "Mattias Ritola",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mattias-Ritola&s=People"
  },
  {
    "name": "Darren McCarty",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-McCarty&s=People"
  },
  {
    "name": "Dominik Hasek",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Dominik-Hasek&s=People"
  },
  {
    "name": "Justin Abdelkader",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Justin-Abdelkader&s=People"
  },
  {
    "name": "Garrett Stafford",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Garrett-Stafford&s=People"
  },
  {
    "name": "Jimmy Howard",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jimmy-Howard&s=People"
  },
  {
    "name": "Kyle Quincey",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kyle-Quincey&s=People"
  },
  {
    "name": "Darren Helm",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-Helm&s=People"
  },
  {
    "name": "Bench",
    "season": "2007-2008",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Pavel Datsyuk",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Pavel-Datsyuk&s=People"
  },
  {
    "name": "Henrik Zetterberg",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Henrik-Zetterberg&s=People"
  },
  {
    "name": "Marian Hossa",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Marian-Hossa&s=People"
  },
  {
    "name": "Johan Franzen",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Johan-Franzen&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Brian Rafalski",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brian-Rafalski&s=People"
  },
  {
    "name": "Jiri Hudler",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jiri-Hudler&s=People"
  },
  {
    "name": "Niklas Kronwall",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Niklas-Kronwall&s=People"
  },
  {
    "name": "Mikael Samuelsson",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mikael-Samuelsson&s=People"
  },
  {
    "name": "Daniel Cleary",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Daniel-Cleary&s=People"
  },
  {
    "name": "Valtteri Filppula",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Valtteri-Filppula&s=People"
  },
  {
    "name": "Tomas Holmstrom",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Holmstrom&s=People"
  },
  {
    "name": "Tomas Kopecky",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Kopecky&s=People"
  },
  {
    "name": "Kris Draper",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Draper&s=People"
  },
  {
    "name": "Brett Lebda",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brett-Lebda&s=People"
  },
  {
    "name": "Brad Stuart",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brad-Stuart&s=People"
  },
  {
    "name": "Andreas Lilja",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Andreas-Lilja&s=People"
  },
  {
    "name": "Kirk Maltby",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kirk-Maltby&s=People"
  },
  {
    "name": "Ville Leino",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Ville-Leino&s=People"
  },
  {
    "name": "Derek Meech",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Derek-Meech&s=People"
  },
  {
    "name": "Jonathan Ericsson",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jonathan-Ericsson&s=People"
  },
  {
    "name": "Aaron Downey",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Aaron-Downey&s=People"
  },
  {
    "name": "Chris Osgood",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/16030/Chris-Osgood"
  },
  {
    "name": "Darren McCarty",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-McCarty&s=People"
  },
  {
    "name": "Darren Helm",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-Helm&s=People"
  },
  {
    "name": "Jimmy Howard",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jimmy-Howard&s=People"
  },
  {
    "name": "Justin Abdelkader",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Justin-Abdelkader&s=People"
  },
  {
    "name": "Chris Chelios",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Chris-Chelios&s=People"
  },
  {
    "name": "Ty Conklin",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Ty-Conklin&s=People"
  },
  {
    "name": "Bench",
    "season": "2008-2009",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  },
  {
    "name": "Pavel Datsyuk",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Pavel-Datsyuk&s=People"
  },
  {
    "name": "Henrik Zetterberg",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Henrik-Zetterberg&s=People"
  },
  {
    "name": "Nicklas Lidstrom",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Nicklas-Lidstrom&s=People"
  },
  {
    "name": "Tomas Holmstrom",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Tomas-Holmstrom&s=People"
  },
  {
    "name": "Todd Bertuzzi",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Todd-Bertuzzi&s=People"
  },
  {
    "name": "Brian Rafalski",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brian-Rafalski&s=People"
  },
  {
    "name": "Valtteri Filppula",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Valtteri-Filppula&s=People"
  },
  {
    "name": "Daniel Cleary",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Daniel-Cleary&s=People"
  },
  {
    "name": "Darren Helm",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Darren-Helm&s=People"
  },
  {
    "name": "Patrick Eaves",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Patrick-Eaves&s=People"
  },
  {
    "name": "Niklas Kronwall",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Niklas-Kronwall&s=People"
  },
  {
    "name": "Kris Draper",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Draper&s=People"
  },
  {
    "name": "Johan Franzen",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Johan-Franzen&s=People"
  },
  {
    "name": "Brad Stuart",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brad-Stuart&s=People"
  },
  {
    "name": "Drew Miller",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Drew-Miller&s=People"
  },
  {
    "name": "Jason Williams",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jason-Williams&s=People"
  },
  {
    "name": "Jonathan Ericsson",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jonathan-Ericsson&s=People"
  },
  {
    "name": "Brett Lebda",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brett-Lebda&s=People"
  },
  {
    "name": "Ville Leino",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Ville-Leino&s=People"
  },
  {
    "name": "Kirk Maltby",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kirk-Maltby&s=People"
  },
  {
    "name": "Justin Abdelkader",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Justin-Abdelkader&s=People"
  },
  {
    "name": "Derek Meech",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Derek-Meech&s=People"
  },
  {
    "name": "Andreas Lilja",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Andreas-Lilja&s=People"
  },
  {
    "name": "Doug Janik",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Doug-Janik&s=People"
  },
  {
    "name": "Jimmy Howard",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jimmy-Howard&s=People"
  },
  {
    "name": "Kris Newbury",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Kris-Newbury&s=People"
  },
  {
    "name": "Chris Osgood",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Person.cfm/pid/16030/Chris-Osgood"
  },
  {
    "name": "Brad May",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Brad-May&s=People"
  },
  {
    "name": "Jakub Kindl",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Jakub-Kindl&s=People"
  },
  {
    "name": "Mattias Ritola",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Mattias-Ritola&s=People"
  },
  {
    "name": "Bench",
    "season": "2009-2010",
    "team": "Detroit Red Wings",
    "tcdb_link": "https://www.tcdb.com/Search.cfm?q=Bench&s=People"
  }
];
