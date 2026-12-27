import { AntiStrat } from "@/lib/types";

export const antiStrats: AntiStrat[] = [
  // ── Bind vs Floppers ─────────────────────────────────────────────────────────
  {
    slug: "bind-floppers",
    map: "Bind",
    opponent: "Floppers",
    flaws: {
      open: ["B site", "Short A"],
      lines: [
        "B is their weakest site: one holds long, one holds Ucka, and they do not play together.",
        "Short A is free. They always take Bath, never Short.",
        "Fade on A, or no Fade on B, means B is even more open.",
      ],
    },
    tag: "// Enemy Analysis",
    sections: [
      {
        kind: "cards",
        badgeType: "defense",
        title: "Their Defense Patterns",
        cards: [
          {
            color: "teal",
            label: "Default",
            heading: "Fade always B with Viper or Deadlock",
            scene: { them: [["Fade", "B site"], ["Viper", "B site"], [3, "A site"]] },
            text: "Their default: Fade always plays B alongside Viper (or Deadlock if no Viper). The other three tend to play towards A — it's a consistent pattern.",
            agents: ["Fade", "Viper", "Deadlock"],
          },
          {
            color: "teal",
            label: "A Site",
            heading: "They take Bath — push if no one's there",
            scene: { danger: ["Bath"], theirMove: [["A site", "Bath", "A lobby"]] },
            text: "On A they always take Bath first. If they see no activity, they like to push and take additional space — be aware of that early aggression.",
          },
          {
            color: "teal",
            label: "B Site",
            heading: "Fade long, one Ucka — B is weak",
            scene: { them: [["Fade", "B long"], [1, "Ucka"]], open: ["B site"] },
            text: "On B, Fade always holds long and the second player covers Ucka or back site. They don't play that much together on B — it's their weakest site and we should abuse it.",
          },
          {
            color: "teal",
            label: "Trio Rotation",
            heading: "Fade on A = B is open",
            scene: { them: [["Fade", "A site"]], open: ["B site"] },
            text: "They sometimes switch their trio towards B. If we don't spot Fade on B, or we see her on A, it means the opposite site is even more exposed — push it immediately.",
          },
          {
            color: "teal",
            label: "Shower",
            heading: "They never take Short",
            scene: { danger: ["Bath"], open: ["Short A"] },
            text: "They always take Bath, never Short. Brimstone may smoke B occasionally but he never stays — he always rotates to A. Short is a free space for us.",
            agents: ["Brimstone"],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "pistol",
        title: "Their Defense Pistol",
        blocks: [
          {
            accent: "orange",
            blockTitle: "// Defense Pistol Setup",
            scene: { them: [[1, "B long"], [1, "Ucka"], [3, "Bath"]], open: ["B site"], ourMove: [["Fountain", "B long", "B site"], ["Short B", "Ucka", "B site"]] },
            items: [
              "Two players on B, three towards A — they take Bath on A. B is very weak on pistol.",
              "On B, one player is always alone long and one is always alone Ucka. We can easily split B — just watch out for the teleport.",
            ],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "bonus",
        title: "Their Defense Bonus",
        blocks: [
          {
            accent: "purple",
            blockTitle: "// Bonus Setup + Counter",
            scene: { them: [[3, "Lamp"], [2, "B back"]], open: ["B long", "Bath"] },
            items: [
              "On bonus: 3 on A (playing lamp) and 2 on B (playing back site). They don't cover Bath much on A.",
              "Going B on their bonus can be great — especially long. Alternatively, split A while avoiding lamp and push back site directly.",
            ],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "eco",
        title: "Their Defense Eco",
        blocks: [
          {
            accent: "yellow",
            blockTitle: "// Anti Eco — Control Map First",
            items: [
              "On eco they like to stack or rush somewhere. Control the map for the first 30 seconds, wait for their push, and play the opposite side.",
            ],
          },
        ],
      },
      {
        kind: "cards",
        badgeType: "attack",
        title: "Their Attack Patterns",
        cards: [
          {
            color: "red",
            label: "First Gun Round",
            heading: "2 Ucka, 3 Long — Deadlock watches behind",
            scene: { them: [[3, "B long"], [2, "Ucka"]], open: ["Bath"], theirMove: [["B long", "B site"], ["Ucka", "B site"]] },
            text: "On the first gun round they like to split B: 2 Ucka and 3 long. Deadlock always watches their back for a flank. We can play 3 towards B and cut off A Bath if we see no activity there.",
            agents: ["Deadlock"],
          },
          {
            color: "red",
            label: "Map Control",
            heading: "They push 4-1 — don't be naive",
            scene: { them: [[4, "B long"], [1, "Ucka"]], theirMove: [["B long", "B site"]], caption: "On B. On A: 4 Short, 1 Bath." },
            text: "They don't love controlling the map — they prefer to push 4 into a site and 1 waiting. For example: 4 long, 1 Ucka waiting. On A: 4 short, 1 Bath waiting for a B push. Don't get caught out of position.",
          },
          {
            color: "red",
            label: "Space Control",
            heading: "Heavy 3-4 man control + lurk opposite",
            scene: { them: [[3, "Ucka"], [1, "B long"], [1, "Short A"]], danger: ["Short A"] },
            text: "They often take a space like long or Ucka with 3-4 players to create a rotation — while one player lurks the opposite side. Example: 3 on Ucka, 1 long B, 1 waiting short A to cut our rotation or take a timing.",
          },
        ],
      },
      {
        kind: "block",
        badgeType: "pistol",
        title: "Their Attack Pistol",
        blocks: [
          {
            accent: "orange",
            blockTitle: "// Attack Pistol — Two Options",
            scene: { them: [[2, "Bath"], [3, "Short A"]], theirMove: [["Bath", "A site"], ["Short A", "A site"]], caption: "Option 2, the A split" },
            items: [
              "Option 1: Default — one player fountain short B, two short A, one Bath waiting for a push or an A split with 2 Bath and 3 Short.",
              "Option 2: A split with 2 Bath and 3 Short — straightforward, no fakes.",
            ],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "eco",
        title: "Their Attack Eco",
        blocks: [
          {
            accent: "yellow",
            blockTitle: "// Attack Eco — Full Rush",
            items: [
              "On eco they full rush five-man onto B or A — over-rotate as soon as you see utilities pointing towards one site. They won't fake.",
            ],
          },
        ],
      },
    ],
  },

  // ── Abyss vs Floppers ────────────────────────────────────────────────────────
  {
    slug: "abyss-floppers",
    map: "Abyss",
    opponent: "Floppers",
    flaws: {
      open: ["Mid", "B site"],
      lines: [
        "Mid is free as soon as Jett is not top mid.",
        "B is very weak on their bonus round: Chamber is alone on site.",
        "They do not lurk much, so flank them hard when they rotate.",
      ],
    },
    tag: "// Enemy Analysis",
    sections: [
      {
        kind: "block",
        badgeType: "defense",
        title: "Their Defense Patterns",
        blocks: [
          {
            accent: "teal",
            blockTitle: "// Their Default Setup",
            scene: { them: [["Jett", "Top mid"], ["Sova", "A site"], ["Astra", "A site"], ["Yoru", "B site"], ["Chamber", "B site"]], caption: "Their most common default" },
            items: [
              "Their default is straightforward — Jett is always top mid holding middle, Sova always holds A. Astra and Chamber sometimes switch between A and B depending on the situation, but most of the time Chamber plays B. When Chamber is on B, Yoru tends to play close to him.",
              "If we spot Astra on A, she's alone — fast pushing A is the right call.",
              "If Jett and Yoru see no activity mid, they like to push through and fight B main — be aware of this aggression.",
              "If Jett is not top mid, it means they're running a B push with Yoru and Sova: Sova watches window while Jett and Yoru push B main. On the opposite side, Chamber and Astra control A main. This means mid is free — take that space and try to sandwich the A players.",
              "They're not overly aggressive — they sometimes run specific setups like a B main push, a mid push, or both. On A main they rarely initiate; they prefer playing back site and retaking.",
              "On a B split, their first reaction is to push B main immediately — be ready for that aggression from whoever is holding B main.",
            ],
            agents: ["Jett", "Yoru", "Sova", "Chamber", "Astra"],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "pistol",
        title: "Their Defense Pistol + Counter",
        blocks: [
          {
            accent: "orange",
            blockTitle: "// Pistol Setup + Counter Play",
            scene: { them: [["Jett", "Top mid"], ["Sova", "A site"], ["Astra", "A site"], ["Yoru", "B site"], ["Chamber", "B site"]], ourMove: [["A lobby", "A main"]], caption: "Their setup, and our fake on A" },
            items: [
              "Jett top mid, Yoru B with a teleport for fast rotation, Chamber rotating with Yoru. On A: Sova and Astra.",
              "Counter: fake A with Yoru — place the teleport for B, buy a clone and one flash, and take A main while they have no drone. Use one real smoke on heaven, fake the clone, reveal back site, then teleport back.",
              "When we create that A activity, Yoru will teleport to B and Chamber will likely teleport to heaven. That leaves us with a free site.",
            ],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "bonus",
        title: "Bonus Round",
        blocks: [
          {
            accent: "purple",
            blockTitle: "// Bonus Round — Full Rush B",
            scene: { them: [["Jett", "Top mid"], ["Yoru", "B link"], ["Chamber", "B site"], ["Astra", "A site"], ["Sova", "A site"]], open: ["B site"], ourMove: [["B lobby", "B main", "B site"]] },
            items: [
              "On bonus they play: Jett top mid, Yoru B link, Chamber alone on site, Astra and Sova on A. B is very weak — simply full rush B and overwhelm it before they can react.",
            ],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "eco",
        title: "Against Their Eco",
        blocks: [
          {
            accent: "yellow",
            blockTitle: "// Anti Eco Strategy",
            items: [
              "On eco they like to stack or heavy push A or B — control the map first and don't overcommit.",
              "If they heavy push A or B, immediately play fast on the opposite side. If you spot someone, assume it's a stack and apply pressure while finishing on the other site.",
            ],
          },
        ],
      },
      {
        kind: "cards",
        badgeType: "attack",
        title: "Their Attack Patterns",
        cards: [
          {
            color: "red",
            label: "Default",
            heading: "Chamber B, Astra A, trio mid",
            scene: { them: [["Chamber", "B main"], ["Astra", "A main"], [3, "Mid"]] },
            text: "Their default: Chamber B main, Astra holding A most of the time, and the other three taking mid control in the first 20 seconds before committing to a site — especially B.",
          },
          {
            color: "red",
            label: "No Lurking",
            heading: "Easy to flank",
            text: "They don't lurk much — we can flank them hard during rotations without much risk of someone catching us from behind.",
          },
          {
            color: "red",
            label: "Map Control First",
            heading: "Control then rush as 5",
            scene: { theirMove: [["B lobby", "B main", "B site"]], danger: ["B site"], caption: "Usually B, sometimes A" },
            text: "They love controlling the map for the first 20 seconds and then rushing a site as a full team — usually B, sometimes A. They don't split, they commit together.",
          },
          {
            color: "red",
            label: "Commit to Kills",
            heading: "They finish where they get kills",
            text: "If they get a kill on B, they commit to B. They don't like to freeze and regroup — they push the site where they find the first kill.",
          },
          {
            color: "red",
            label: "Setup 1-3-1",
            heading: "Mid is weak",
            scene: { open: ["Mid"], caption: "When they all go to one side" },
            text: "They often run a 1 B, 3 mid, 1 A setup. When they don't, they commit to an extremity — which means mid is free. We can walk through mid uncontested in those situations.",
          },
        ],
      },
      {
        kind: "block",
        badgeType: "pistol",
        title: "Their Attack Pistols + Counters",
        blocks: [
          {
            accent: "orange",
            blockTitle: "// Pistol 1 — Fast B as 4",
            scene: { them: [[4, "B main"], ["Chamber", "Bottom mid"]], theirMove: [["B main", "B site"]] },
            items: [
              "Fast B as 4 with Chamber lurking bottom mid. If we see Astra and Jett on B site, it's not a fake — commit to the retake. Catching Chamber first gives us a clean numbers advantage.",
            ],
          },
          {
            accent: "orange",
            blockTitle: "// Pistol 2 — Fake B, Rush A",
            scene: { them: [["Yoru", "B main"], ["Sova", "B main"]], us: [[2, "A site"], [3, "B site"]], danger: ["A main"], theirMove: [["A lobby", "A main"]] },
            items: [
              "Yoru and Sova show B with a dart, clone, arrow, and maybe a smoke. Then Yoru teleports back and they all rush A.",
              "Counter: don't over-rotate. Hold A with 2 — one jiggles A main, one baits close to main. Play 3 towards B with no one mid. Wait for them on A main and let them walk into the setup.",
            ],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "bonus",
        title: "Their Attack Bonus",
        blocks: [
          {
            accent: "purple",
            blockTitle: "// Bonus — Hard Rush A",
            scene: { danger: ["A site"], theirMove: [["A lobby", "A main", "A site"]] },
            items: [
              "On bonus they like to hard rush A — be ready for a fast, aggressive push. If you see any utility activity towards A, rotate quickly.",
            ],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "eco",
        title: "Their Eco Behaviour",
        blocks: [
          {
            accent: "yellow",
            blockTitle: "// Their Eco — Rush Somewhere",
            items: [
              "On eco they rush somewhere — mid, A, or B — and they play very packed. They won't fake, just wait for them and hold your position. No need to move up.",
            ],
          },
        ],
      },
    ],
  },

  // ── Bind vs Bitfix Puppies ───────────────────────────────────────────────────
  {
    slug: "bind-bitfix-puppies",
    map: "Bind",
    opponent: "Bitfix Puppies",
    flaws: {
      open: ["B site", "Short A"],
      lines: [
        "B is their weakest site: they do not play together there.",
        "Short A is almost always weak. They stack 3 players in Bath.",
        "On their first full buy, Yoru is alone in Bath.",
      ],
    },
    tag: "// Enemy Analysis",
    sections: [
      {
        kind: "cards",
        badgeType: "attack",
        title: "Their Attack Patterns",
        cards: [
          {
            color: "yellow",
            label: "A Split",
            heading: "Only one holds Shower",
            scene: { them: [[1, "Bath"]], open: ["Bath"], theirMove: [["Short A", "A site"]] },
            text: "When they split A, only one player is in Shower. If we kill him, we have full Shower control for the retake — isolate and punish that player early.",
          },
          {
            color: "yellow",
            label: "Lurk Pattern",
            heading: "Always one lurking opposite",
            scene: { danger: ["B long"], them: [[1, "Ucka"]], open: ["Ucka"], caption: "When they push B long" },
            text: "When they push a space heavily (e.g. B long), one player is always lurking on the opposite side (Ucka). If we see a lot of pressure on B long, push Ucka. If they push Bath, Short is weak — push it.",
          },
          {
            color: "yellow",
            label: "Eco Rounds",
            heading: "Very passive on eco",
            text: "When they're on eco, they play extremely passive — don't expect aggression. Use it to take free space and set up a favourable execute without risking unnecessary fights.",
          },
          {
            color: "yellow",
            label: "Fast B",
            heading: "Heavy long + Viper lurking Ucka",
            scene: { them: [["Viper", "Ucka"]], danger: ["B long"], theirMove: [["B long", "B site"]] },
            text: "When they fast B, they almost always stack long. Viper lurks Ucka consistently — if we teleport, expect to fight her there before rotating. Take the fight, win it, then retake with numbers.",
          },
        ],
      },
      {
        kind: "block",
        badgeType: "pistol",
        title: "Pistol Round Setup",
        blocks: [
          {
            accent: "orange",
            blockTitle: "// Their Pistol Setup",
            scene: { them: [["Chamber", "B long"], ["Brimstone", "Short B"], ["Fade", "Short A"], ["Yoru", "Short A"]], open: ["Bath"] },
            items: [
              "Chamber holds B long, Brimstone plays Short B close to Ucka.",
              "Fade and Chamber take Short A with Yoru — they wall up and try to push Short from behind it.",
              "If we see nobody in Bath, push immediately to flank them — and stay alert when pushing through the wall, someone may be waiting on the other side.",
            ],
            agents: ["Chamber", "Brimstone", "Fade", "Yoru"],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "general",
        title: "First Full Buy Round",
        blocks: [
          {
            accent: "yellow",
            blockTitle: "// Their Default — First Full Buy",
            scene: { them: [["Yoru", "Bath"]], open: ["Bath"], danger: ["Short B", "Short A"] },
            items: [
              "Yoru is alone in Bath — exploit this immediately, he's isolated.",
              "They take Short B and Short A and then wait for us to make mistakes — they play very reactively on a full buy, not proactively.",
              "Don't give them time to settle — be proactive and force the round before they can punish our mistakes.",
            ],
          },
        ],
      },
      {
        kind: "cards",
        badgeType: "defense",
        title: "Their Defense Patterns",
        cards: [
          {
            color: "teal",
            label: "A Site",
            heading: "Always 3 in Bath — Short is weak",
            scene: { them: [[3, "Bath"], [1, "Heaven"]], open: ["Short A"] },
            text: "On A they always stack 3 in Bath. The last player holds Heaven or back site, and sometimes joins them in Bath. Short is almost always weak — target it.",
          },
          {
            color: "teal",
            label: "B Site",
            heading: "Weakest site — abuse it now",
            scene: { open: ["B site"] },
            text: "On B they don't play together much — it's their weakest site. We need to abuse it before they adapt. Don't wait for them to figure it out.",
          },
          {
            color: "teal",
            label: "Chamber Ult",
            heading: "Aggressive positioning with ult",
            scene: { them: [["Chamber", "B long"]], danger: ["Short A", "B long"], caption: "Chamber can be in either one" },
            text: "When Chamber has his ult, he plays very aggressively — expect him deep in Short A or deep in B long. Don't peek blindly into those positions when his ult is up.",
          },
          {
            color: "teal",
            label: "Fast A / Yoru TP",
            heading: "Yoru TPs but B long stays covered",
            scene: { them: [[1, "B long"]], danger: ["B long"], theirMove: [["B site", "A site"]], caption: "Yoru teleports to A, B long stays held" },
            text: "On a fast A, Yoru will teleport to react — but there's often someone else who doesn't rotate from B long. Don't assume B is free just because Yoru moved.",
          },
          {
            color: "teal",
            label: "A Setup",
            heading: "No Shower → they take Short",
            scene: { danger: ["Short A"], caption: "When Bath is empty" },
            text: "If they don't take Shower, they take Short. They have a solid understanding of A on Bind.",
          },
          {
            color: "teal",
            label: "Yoru",
            heading: "Solo pick machine",
            scene: { danger: ["Short B", "Short A", "B long"], caption: "Where Yoru walks alone" },
            text: "Yoru loves solo pick plays — he walks Short B, Short A, or B long alone looking for isolated kills. Track him separately from the main push and don't let him find easy picks.",
          },
        ],
      },
      {
        kind: "block",
        badgeType: "pistol",
        title: "Their Attack Pistol",
        blocks: [
          {
            accent: "orange",
            blockTitle: "// Their Attack Pistol Setup + Counter",
            scene: { them: [["Yoru", "B long"], ["Chamber", "B long"], ["Brimstone", "Heaven"], [2, "Bath"]], ourMove: [["A lobby", "Bath"], ["Short A", "A site"]] },
            items: [
              "B: Yoru and Chamber go double long. A: Brimstone plays Heaven for fast rotation, the rest take Bath.",
              "Counter: split A fast — one player fights Bath to create a sandwich (caught between Bath and site), while the other three push site, plant, and hold.",
              "Sai takes Bath with Yoru, but only once Mako and Lis are close to site — the sandwich only works when the push is already in progress. Timing is key.",
            ],
            agents: ["Chamber", "Yoru", "Brimstone"],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "bonus",
        title: "Bonus Round & Buy Loss",
        blocks: [
          {
            accent: "purple",
            blockTitle: "// Bonus Round Tendencies",
            scene: { danger: ["Short B", "Short A"], caption: "If they push one, play the other side" },
            items: [
              "On bonus they like to push spaces aggressively — Short B or Short A. If we notice this push, immediately play the opposite side: it will be weak with at most 2 players.",
              "If we lose pistol: on the first full buy, control the map proactively — take Ucka, Bath, or Short and set up before they can run their default.",
              "Playing for map control after a pistol loss resets the tempo and stops them from snowballing their setup advantage.",
            ],
          },
        ],
      },
    ],
  },

  // ── Ascent vs 36 Thieves ─────────────────────────────────────────────────────
  {
    slug: "ascent-36-thieves",
    map: "Ascent",
    opponent: "36 Thieves",
    flaws: {
      open: ["Mid", "A main"],
      lines: [
        "Play mid. They are strong on the sites, not in the middle.",
        "When you see Killjoy, it is most of the time their weakest site.",
        "When they split A, A main is very weak: push it.",
      ],
    },
    tag: "// Enemy Analysis",
    sections: [
      // ── ATTACK ───────────────────────────────────────────────────────────────
      {
        kind: "block",
        badgeType: "pistol",
        title: "Their Attack Pistol",
        blocks: [
          {
            accent: "orange",
            blockTitle: "// Attack Pistol",
            scene: { theirMove: [["B lobby", "B main", "B site"], ["Mid", "Bottom mid", "Market", "B site"]], danger: ["B site"] },
            items: [
              "Basically they split B so our pistol is perfect.",
            ],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "eco",
        title: "Their Attack Eco",
        blocks: [
          {
            accent: "yellow",
            blockTitle: "// Anti-Eco Setup",
            scene: { them: [["Jett", "B lobby"], ["Phoenix", "B lobby"], ["Sova", "Top mid"], ["KJ", "Top mid"]] },
            items: [
              "They do Jett Phoenix B lobby, Omen on top on the roof on A T spawn and Sova KJ top mid.",
            ],
            agents: ["Jett", "Phoenix", "Omen", "Sova", "KJ"],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "general",
        title: "Their Attack Default",
        blocks: [
          {
            accent: "red",
            blockTitle: "// Default Setup",
            scene: { them: [["Phoenix", "B main"], ["KJ", "A main"], ["Jett", "Mid"], ["Omen", "Mid"], ["Sova", "Mid"]], smoke: ["Pizza"] },
            items: [
              "Phoenix activity B main smoke pizza reveal and Jett Omen Sova taking middle and KJ holding A main.",
            ],
            agents: ["Phoenix", "Jett", "Omen", "Sova", "KJ"],
          },
        ],
      },
      {
        kind: "cards",
        badgeType: "attack",
        title: "Their Attack Patterns",
        cards: [
          {
            color: "red",
            label: "KJ Lurk",
            heading: "KJ always lurking B main, mid, or A main",
            scene: { them: [["KJ", "B main"], ["KJ", "Mid"], ["KJ", "A main"]], caption: "Killjoy is in one of these three" },
            text: "KJ always lurking B main or mid or A main.",
            agents: ["KJ"],
          },
          {
            color: "red",
            label: "Phoenix Ult",
            heading: "Phoenix ult bottom mid — push him, he's alone",
            scene: { them: [[4, "B main"], ["Phoenix", "Bottom mid"]], open: ["Bottom mid"] },
            text: "When they split B with Phoenix ult they play 4 B main and only on mid it's Phoenix — push him, he's isolated.",
            agents: ["Phoenix"],
          },
          {
            color: "red",
            label: "Low Buy",
            heading: "They like to play mid on low buy",
            scene: { danger: ["Mid"] },
            text: "On low buy they like to play mid.",
          },
          {
            color: "red",
            label: "A Split",
            heading: "When they split A, A main is very weak",
            scene: { open: ["A main"] },
            text: "When they split A, A main is very weak — we can play strong A main and push if they A split.",
          },
          {
            color: "red",
            label: "Operator Mid",
            heading: "Op mid looking for a kill short top mid",
            scene: { danger: ["Top mid", "Short"], them: [[1, "Mid"]] },
            text: "They like to play operator middle and when they do that the op is most of the time middle trying to get a kill short top mid.",
          },
          {
            color: "red",
            label: "KJ Ult",
            heading: "KJ ult = they finish B at end of round",
            scene: { theirMove: [["B lobby", "B main", "B site"]], danger: ["B site"], caption: "At the end of the round" },
            text: "When they have KJ ult they like to finish B at the end of the round.",
            agents: ["KJ"],
          },
          {
            color: "red",
            label: "Phoenix Orb",
            heading: "Punish Phoenix taking orb — she plays aggressive",
            scene: { them: [["Phoenix", "B main"]], open: ["B main"] },
            text: "We can punish Phoenix B main always taking orb pretty often, otherwise she takes too much confidence and likes to play very aggressive so we have to punish her.",
            agents: ["Phoenix"],
          },
          {
            color: "red",
            label: "Omen TP",
            heading: "Omen TPs left or heaven with a flash on A main",
            scene: { danger: ["Heaven", "A main"], them: [["Omen", "Heaven"]] },
            text: "When they want to take A main Omen likes to TP left or heaven and jump with a flash so be aware — if we cancel them they like to redirect instantly and finish B.",
            agents: ["Omen"],
          },
          {
            color: "red",
            label: "Numbers Down",
            heading: "Under numbers = solo peeks to equalize",
            text: "If they are under numbers they will try to do crazy solo peeks to try to get back the numbers.",
          },
        ],
      },
      // ── DEFENSE ──────────────────────────────────────────────────────────────
      {
        kind: "block",
        badgeType: "pistol",
        title: "Their Defense Pistol",
        blocks: [
          {
            accent: "orange",
            blockTitle: "// Defense Pistol Setup",
            scene: { them: [["Phoenix", "B main"], ["Sova", "B stairs"], ["Jett", "Market"], ["KJ", "A site"], ["Omen", "A site"]] },
            items: [
              "Phoenix taking info B main, Sova stairs on B and Jett taking aggressive peek middle close to market, KJ and Omen on A close to A main.",
            ],
            agents: ["Phoenix", "Sova", "Jett", "KJ", "Omen"],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "eco",
        title: "Their Defense Eco",
        blocks: [
          {
            accent: "yellow",
            blockTitle: "// Defense Eco Setup",
            scene: { danger: ["A main", "B main"], open: ["Mid"] },
            items: [
              "They like to push A main and put a trap B main — KJ and Phoenix — so when they are on eco we can take mid to be safe.",
            ],
            agents: ["KJ", "Phoenix"],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "general",
        title: "Their Defense Default",
        blocks: [
          {
            accent: "teal",
            blockTitle: "// Default Setup",
            scene: { them: [["KJ", "B site"], ["Phoenix", "B main"], ["Sova", "A site"], ["Jett", "Short"]] },
            items: [
              "KJ plays B, Sova playing A, Phoenix plays B main or pizza and Jett is always in rotation A short close to pizza — it depends.",
            ],
            agents: ["KJ", "Sova", "Phoenix", "Jett"],
          },
        ],
      },
      {
        kind: "cards",
        badgeType: "defense",
        title: "Their Defense Patterns",
        cards: [
          {
            color: "teal",
            label: "Phoenix B",
            heading: "Phoenix flash peeks B main — be anti-flash",
            scene: { them: [["Phoenix", "B main"]], danger: ["B main"] },
            text: "They like to play Phoenix on B and take flash peek B main, sometimes we need to be anti-flash if we want to take B main.",
            agents: ["Phoenix"],
          },
          {
            color: "teal",
            label: "A Main",
            heading: "One A main, one wine — Omen flash if pushing",
            scene: { them: [[1, "A main"], [1, "Wine"], ["Omen", "A site"]] },
            text: "They like to contest A main and play one A main and one wine with Omen flash if they're pushing.",
            agents: ["Omen"],
          },
          {
            color: "teal",
            label: "Jett Walk",
            heading: "Jett walks short or bottom mid — watch the monesy peek",
            scene: { them: [["Jett", "Short"]], danger: ["Short", "Bottom mid"] },
            text: "Jett likes to push short or bottom mid slowly walking so be aware (she can do the same monesy peek like us).",
            agents: ["Jett"],
          },
          {
            color: "teal",
            label: "KJ Tell",
            heading: "When you see KJ it's their weakest site",
            text: "Most of the time when we see KJ it's the weakest site.",
            agents: ["KJ"],
          },
          {
            color: "teal",
            label: "Mid Control",
            heading: "Mid taken + no one visible = flank from behind",
            scene: { theirMove: [["A main", "A lobby", "Top mid"], ["B main", "B lobby", "Link"]], caption: "When we hold mid and see no one" },
            text: "If we took middle and we don't see anyone it means they are hard taking A main and B main so be careful behind — they like to flank.",
          },
          {
            color: "teal",
            label: "B Setup",
            heading: "KJ and Sova play back site on B",
            scene: { them: [["KJ", "Boat"], ["Sova", "Boat"]] },
            text: "On B, KJ and Sova like to play back site, boat etc.",
            agents: ["KJ", "Sova"],
          },
          {
            color: "teal",
            label: "Mid Solution",
            heading: "Playing mid is the answer — they play strong on sites",
            scene: { open: ["Mid"], danger: ["A site", "B site"] },
            text: "Against them playing mid is the solution because they like to play strong towards site.",
          },
          {
            color: "teal",
            label: "4-1 Gamble",
            heading: "Jett alone on one site — 4 on the other",
            scene: { them: [["Jett", "B main"], [4, "A site"]], caption: "Or Jett on A main and 4 on B" },
            text: "They like to make gambles on a site because they like to put Jett B main or A main and play 4 on the opposite.",
            agents: ["Jett"],
          },
        ],
      },
    ],
  },

  // ── Split vs 36 Thieves ──────────────────────────────────────────────────────
  {
    slug: "split-36-thieves",
    map: "Split",
    opponent: "36 Thieves",
    flaws: {
      open: ["Mid", "A site"],
      lines: [
        "Mid is almost always open, whatever setup they pick.",
        "Viper ult on mid leaves 2 defenders at most on A.",
        "After a lost round on A, go A again: they move to B.",
      ],
    },
    tag: "// Enemy Analysis",
    sections: [
      // ── DEFENSE ──────────────────────────────────────────────────────────────
      {
        kind: "block",
        badgeType: "pistol",
        title: "Their Defense Pistol",
        blocks: [
          {
            accent: "orange",
            blockTitle: "// Defense Pistol Setup",
            scene: { them: [[3, "Mid"], ["Omen", "B main"], ["Viper", "A CT"]] },
            items: [
              "They push mid as 3, Omen pushes B main, and Viper holds A by CT.",
            ],
            agents: ["Omen", "Viper"],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "eco",
        title: "Their Defense Eco",
        blocks: [
          {
            accent: "yellow",
            blockTitle: "// Anti-Eco Setup",
            scene: { them: [["Jett", "A site"], ["Raze", "A site"], ["Skye", "B site"], ["Omen", "B site"], ["Viper", "Mid"]] },
            items: [
              "Jett and Raze on A, Skye and Omen on B, Viper mid.",
            ],
            agents: ["Jett", "Raze", "Skye", "Omen", "Viper"],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "bonus",
        title: "Their Defense Bonus",
        blocks: [
          {
            accent: "purple",
            blockTitle: "// Bonus Setup + Counter",
            scene: { them: [["Skye", "B main"], ["Viper", "B main"], ["Omen", "A main"], ["Jett", "A main"], ["Raze", "A main"]], open: ["Mid"], ourMove: [["Bottom mid", "Mail", "B heaven"], ["B lobby", "B main"]] },
            items: [
              "Skye and Viper take B main, no one mid, and Omen/Jett/Raze hold A main.",
              "Counter: go fast B split. Mid is completely open and B main has only two players — overwhelm it before they can react.",
            ],
            agents: ["Skye", "Viper", "Omen", "Jett", "Raze"],
          },
        ],
      },
      {
        kind: "cards",
        badgeType: "defense",
        title: "Their Defense Patterns",
        cards: [
          {
            color: "teal",
            label: "Default",
            heading: "Omen B one-way, Viper mid, Jett heaven B, Skye heaven A, Raze site A",
            scene: { them: [["Omen", "B main"], ["Viper", "Mid"], ["Jett", "B heaven"], ["Skye", "A heaven"], ["Raze", "A site"]], open: ["Mid"] },
            text: "Their default: Omen plays B main with a one-way, Viper controls mid, Jett holds heaven B, Skye holds heaven A, and Raze plays site A. Mid is almost always open — abuse it.",
            agents: ["Omen", "Viper", "Jett", "Skye", "Raze"],
          },
          {
            color: "teal",
            label: "Setup Switches",
            heading: "They switch every round — mid stays open",
            scene: { open: ["Mid"] },
            text: "They like to switch their setup frequently, playing 3 B or 3 towards A. No matter the configuration, mid tends to stay underprotected. Use mid control to make the right call once inside.",
          },
          {
            color: "teal",
            label: "Viper Ult",
            heading: "Viper ult mid = A is weak (max 2 defenders)",
            scene: { them: [["Viper", "Mid"], [2, "A site"]], open: ["A site"] },
            text: "When Viper uses her ult on mid, A drops to a maximum of 2 defenders. This is a clear signal to commit A fast.",
            agents: ["Viper"],
          },
          {
            color: "teal",
            label: "B Heavy",
            heading: "They stack B — mid and A stay weak",
            scene: { danger: ["B site"], open: ["Mid", "A site"] },
            text: "They frequently play heavy on B, which consistently leaves mid and A thin. Don't be caught off guard if B feels stacked while the rest of the map is open.",
          },
          {
            color: "teal",
            label: "Off-Angles",
            heading: "They push behind when they take a space",
            scene: { danger: ["B main"], theirMove: [["B main", "B lobby"]] },
            text: "They like to take off-angles: if they hold B main, expect them to push further behind for a forward position.",
          },
          {
            color: "teal",
            label: "Reading Us",
            heading: "They play the opposite — hit the same site twice",
            scene: { open: ["A site"], danger: ["B site"], caption: "The round after a lost A hit" },
            text: "If we go A and get stomped, they'll shift strong to B next round assuming we won't come back. That leaves A weak — we can hit the same site twice in a row and catch them off guard.",
          },
          {
            color: "teal",
            label: "Mid Pressure",
            heading: "If we dominate mid, Raze and Jett come mid",
            scene: { them: [["Raze", "Mid"], ["Jett", "Mid"]], danger: ["Mid"] },
            text: "If we play strong towards mid consistently, they adapt and pull Raze and Jett there to contest it. Be ready to switch the plan when mid becomes contested.",
            agents: ["Raze", "Jett"],
          },
        ],
      },
      // ── ATTACK ───────────────────────────────────────────────────────────────
      {
        kind: "block",
        badgeType: "pistol",
        title: "Their Attack Pistol",
        blocks: [
          {
            accent: "orange",
            blockTitle: "// Attack Pistol — A Split",
            scene: { them: [[4, "Mid"], ["Viper", "A main"]], smoke: ["Mail"], theirMove: [["Mid", "Vent", "A heaven"]] },
            items: [
              "It's an A split: 4 players mid smoking mail, dog, and vent — Viper waits A main, then the team pushes through vent.",
            ],
            agents: ["Viper"],
          },
        ],
      },
      {
        kind: "cards",
        badgeType: "attack",
        title: "Their Attack Patterns",
        cards: [
          {
            color: "red",
            label: "Default",
            heading: "Omen B main, Viper A main, trio mid",
            scene: { them: [["Omen", "B main"], ["Viper", "A main"], ["Raze", "Mid"], ["Jett", "Mid"], ["Skye", "Mid"]] },
            text: "Their default: Omen holds B main, Viper holds A main, and the trio (Raze, Jett, Skye) takes mid control. They work from the middle outward before committing to a site.",
            agents: ["Omen", "Viper", "Raze", "Jett", "Skye"],
          },
          {
            color: "red",
            label: "4-1 with Lurk",
            heading: "Viper always lurking — 4 push together",
            text: "They like to play 4-1 with Viper always lurking while the four others push together looking for a kill.",
            agents: ["Viper"],
          },
          {
            color: "red",
            label: "Redirect",
            heading: "Fast A? They'll rotate CT through heaven to B",
            scene: { theirMove: [["A site", "A CT", "CT", "B heaven", "B site"]], danger: ["B site"] },
            text: "They redirect a lot: if they fast A and fail to get on site, they rotate CT through heaven and swing B instead. Don't abandon B when they show A — the redirect is real.",
          },
          {
            color: "red",
            label: "Five-Man Rush",
            heading: "No solution = five-man rush without a lurk",
            text: "When they're stuck, they default to a five-man rush on B or A with no lurk. If the round is going nowhere for them, expect a straight, committed push.",
          },
          {
            color: "red",
            label: "Viper Wall",
            heading: "Viper walks through her wall on A for picks",
            scene: { them: [["Viper", "A main"]], danger: ["A main"] },
            text: "Viper likes to walk through her own wall on A to catch defenders off-guard — looking for a timing or a pick. If she finds one, the team immediately redirects onto her position.",
            agents: ["Viper"],
          },
        ],
      },
    ],
  },

  // ── Breeze vs Floppers ───────────────────────────────────────────────────────
  {
    slug: "breeze-floppers",
    map: "Breeze",
    opponent: "Floppers",
    flaws: {
      open: ["B site", "Elbow"],
      lines: [
        "B is by far their weakest site. Go fast: only Yoru can rotate in time.",
        "When they add players on B, split A.",
        "When they control the map, take elbow and catch the player in window.",
      ],
    },
    tag: "// Enemy Analysis — Floppers",
    sections: [
      {
        kind: "cards",
        badgeType: "defense",
        title: "Their Defense Patterns",
        cards: [
          {
            color: "teal",
            label: "Default",
            heading: "Viper B, Sova elbow/nest, Jett & Yoru mid",
            scene: { them: [["Viper", "B site"], ["Sova", "Elbow"], ["Jett", "Mid"], ["Yoru", "Mid"], [1, "A site"]] },
            text: "Their default: Viper always B, Sova close to elbow or nest watching for a B split, Jett and Yoru always mid, and one last player on A. Remember — Yoru can fast rotate towards B at any time.",
            agents: ["Viper", "Sova", "Jett", "Yoru"],
          },
          {
            color: "teal",
            label: "B Site",
            heading: "Weakest site — fast B works",
            scene: { them: [["Viper", "B site"], ["Sova", "Nest"]], open: ["B site"], ourMove: [["B window", "B main", "B site"]] },
            text: "B is by far their weakest site. Sova plays too far towards nest to help Viper in time. Jett and Chamber can't rotate fast enough — only Yoru can, but if we go fast it's already too late for him.",
          },
          {
            color: "teal",
            label: "Yoru & Sova",
            heading: "They sometimes walk elbow together",
            scene: { them: [["Yoru", "Elbow"], ["Sova", "Elbow"]], danger: ["Elbow"] },
            text: "Yoru and Sova sometimes walk towards elbow to catch a B player off guard — be aware of this early aggression when crossing or peeking that area.",
          },
          {
            color: "teal",
            label: "Adaptation",
            heading: "If they adjust — split A",
            scene: { them: [[2, "B site"], [1, "Nest"], [2, "A site"]], ourMove: [["Doors", "A site"], ["A main", "A site"]], caption: "Their new setup, and our answer" },
            text: "If they notice B is too exposed, they'll shift to 2 site B, 1 nest, 2 A. Adapt quickly when that happens: split A and break their new setup before they settle in.",
          },
          {
            color: "teal",
            label: "Yoru Roam",
            heading: "Free electron — control map 1-3-1",
            scene: { us: [[1, "B main"], [3, "Mid"], [1, "A main"]], caption: "Our 1-3-1 against Yoru" },
            text: "Yoru roams freely whenever he hears no activity — he'll walk through any space. A 1-3-1 map control setup counters this well. Stay careful on the extremities where he tends to show up.",
          },
          {
            color: "teal",
            label: "Chamber A",
            heading: "Always main with operator",
            scene: { them: [["Chamber", "A main"]], danger: ["A main"] },
            text: "When Chamber plays A, he always holds main with the operator. To hit A we need a drone to check first. For an A split: arrow top mid first, then drone A before committing.",
            agents: ["Chamber"],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "pistol",
        title: "Their Defense Pistol + Counter",
        blocks: [
          {
            accent: "orange",
            blockTitle: "// Defense Pistol + Counter",
            scene: { them: [["Chamber", "A main"], ["Yoru", "Doors"], ["Jett", "Doors"], ["Sova", "B site"], ["Viper", "B site"]], smoke: ["Elbow"], ourMove: [["B window", "B main", "B site"]] },
            items: [
              "3 towards A, 2 on B: Chamber (or Omen depending on comp) A main, Yoru and Jett double-peeking doors, Sova and Viper on B.",
              "Counter: split B. Don't smoke nest — smoke close to elbow instead to block the mid angle during the cross. Focus on killing Viper and Sova quickly.",
            ],
            agents: ["Chamber", "Omen", "Yoru", "Jett", "Sova", "Viper"],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "bonus",
        title: "Defense Bonus Counter",
        blocks: [
          {
            accent: "purple",
            blockTitle: "// Bonus — Fake B, Execute A",
            scene: { open: ["A site"], ourMove: [["A main", "A site"], ["Doors", "A site"]], caption: "After the fake on B" },
            items: [
              "If we win the pistol, fake B to trigger Yoru's teleport, then immediately execute A — only one or two players at most will be there to defend.",
            ],
          },
        ],
      },
      {
        kind: "cards",
        badgeType: "attack",
        title: "Their Attack Patterns",
        cards: [
          {
            color: "red",
            label: "Default",
            heading: "Chamber B main, Viper A main, trio mid",
            scene: { them: [["Chamber", "B main"], ["Viper", "A main"], [3, "Mid"]] },
            text: "Their default: Chamber (or Omen) holding B main, Viper holding A main, and the other three taking mid control before committing to a site.",
            agents: ["Chamber", "Omen", "Viper"],
          },
          {
            color: "red",
            label: "Yoru Send",
            heading: "Yoru sent to a site — play opposite",
            text: "They like to send Yoru to one site and commit the team to the opposite. Don't over-rotate on full buy rounds — wait for a second read before fully committing.",
          },
          {
            color: "red",
            label: "Execute Style",
            heading: "4-1 — one always watches behind",
            scene: { them: [[4, "B site"], [1, "B main"]], caption: "On B for example" },
            text: "When they push a site it's almost always 4 into site and 1 watching behind for a flank. They never actually flank — that fifth player is just there to watch their backs, that's all.",
          },
          {
            color: "red",
            label: "Pacing",
            heading: "Map control → mid pressure → commit",
            text: "They love controlling the map first, then applying pressure mid, regrouping, and finishing on B or A main. When they commit to a site, they don't rebuild or freeze — they just go.",
          },
          {
            color: "red",
            label: "First Intention",
            heading: "No freeze — they always commit",
            text: "When they execute a site they commit fully — especially on Breeze where footsteps are loud. They don't freeze or rebuild mid-round. When you hear the rush, it's real.",
          },
          {
            color: "yellow",
            label: "Elbow Control",
            heading: "Take elbow — entry from windows",
            scene: { them: [[1, "B window"]], open: ["Elbow"], ourMove: [["Mid", "Elbow"]] },
            text: "When they control the map, we can take elbow and find an entry — there's almost always one player taking B elbow from windows. Catch them there before they fully set up.",
          },
        ],
      },
      {
        kind: "block",
        badgeType: "pistol",
        title: "Their Attack Pistol",
        blocks: [
          {
            accent: "orange",
            blockTitle: "// Attack Pistol — Two Options",
            scene: { them: [[4, "B main"], [1, "B window"]], danger: ["Elbow"], theirMove: [["B main", "B site"]], caption: "Option 1, the 4-1 on B" },
            items: [
              "Option 1: 4-1 on B. If we see Jett, it's not a fake — they're committing B. Always one player watching from window towards elbow during B pushes.",
              "Option 2: Fake B, rush A. If we don't see Jett on mid or B, they're likely going A. Don't over-rotate on the fake. Always one player watching mid during A pushes.",
            ],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "bonus",
        title: "Their Attack Bonus",
        blocks: [
          {
            accent: "purple",
            blockTitle: "// Attack Bonus — Fast or Split",
            items: [
              "On bonus they like to split or go fast. We can flank them easily — they commit early and leave themselves exposed on the other side.",
            ],
          },
        ],
      },
      {
        kind: "block",
        badgeType: "eco",
        title: "Both Sides — Eco Behaviour",
        blocks: [
          {
            accent: "yellow",
            blockTitle: "// Anti Eco — Play the Opposite",
            items: [
              "On eco they like to stack somewhere. If we spot 2 or more players on one side, immediately go to the opposite — it will be weak or completely empty.",
            ],
          },
        ],
      },
    ],
  },
];

/** The agents they play, the most mentioned first. */
export function lineupOf(strat: AntiStrat): string[] {
  const count = new Map<string, number>();
  const all = strat.sections.flatMap((s) => (s.kind === "cards" ? s.cards.flatMap((c) => c.agents ?? []) : s.blocks.flatMap((b) => b.agents ?? [])));
  all.forEach((a) => count.set(a, (count.get(a) ?? 0) + 1));
  return Array.from(count.keys()).sort((a, b) => count.get(b)! - count.get(a)!).slice(0, 5);
}

/** Every opponent studied, with the maps we have on them. */
export const opponentFiles = Array.from(new Set(antiStrats.map((a) => a.opponent ?? "Other"))).map((name) => ({
  name,
  files: antiStrats.filter((a) => (a.opponent ?? "Other") === name).map((a) => ({ slug: a.slug, map: a.map })),
}));

export function getAntiStrat(slug: string): AntiStrat | undefined {
  return antiStrats.find((a) => a.slug === slug);
}
