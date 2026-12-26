// FORM³ Original English Worldview JSON + Stress Test Preset
window.FORM3_PRESETS = {
  normal: {
    id: "fogport-09",
    title: "Fogport 09: The Tide Keeper",
    subtitle: "Night Three · Belltower Echoes Before Low Tide",
    genre: "Coastal Mystery / Interactive Fiction",
    chapter: "VOL III · 02:14",
    location: {
      name: "Old Lighthouse Deck",
      sector: "B-09 East Breakwater",
      depthOrAlt: "Elev +18.4m · Vis 12m",
      weather: "Salt Fog / Heavy Ebb"
    },
    stats: [
      { key: "hp", label: "Stamina", value: 78, max: 100, unit: "", status: "normal" },
      { key: "san", label: "Clarity", value: 64, max: 100, unit: "", status: "warn" },
      { key: "tide", label: "High Tide", value: 42, max: 100, unit: "m", status: "danger" },
      { key: "clues", label: "Clues", value: 4, max: 7, unit: "pcs", status: "normal" }
    ],
    inventory: ["Brass Pocket Watch (Stopped)", "1987 Tide Ledger", "Storm Lighter", "No.9 Copper Key"],
    npcs: [
      { id: "shen", name: "Shen Yan", role: "Lighthouse Keeper", trust: 72, mood: "Guarded, slightly softening" },
      { id: "lin", name: "Lin Wu", role: "Hydrographer", trust: 48, mood: "Eager to cross-check logs" }
    ],
    dialogue: [
      {
        id: "d1",
        speaker: "Narrator",
        role: "narration",
        time: "02:14",
        text: "As the iron door latches, sea wind flattens the kerosene flame by half an inch. On the desk lies the 1987 tide ledger—the ink on its newest entry is still wet."
      },
      {
        id: "d2",
        speaker: "Shen Yan",
        role: "npc",
        time: "02:15",
        text: "\"That brass watch wasn't issued by the port authority. Forty minutes until the reef breaks surface. If you want to see the iron chest below, turn to page seven now.\""
      },
      {
        id: "d3",
        speaker: "Lin Wu",
        role: "npc",
        time: "02:16",
        text: "\"Don't trust him yet. The sonar ping is thirty meters due east, right against the lighthouse pilings—that's no shipwreck, it's a built sluice gate.\""
      },
      {
        id: "d4",
        speaker: "You",
        role: "player",
        time: "02:17",
        text: "Slide the brass watch toward the lamp. Inside the lid, half-corroded coordinates catch the light."
      }
    ],
    choices: [
      { id: "c1", label: "Open the 1987 tide ledger to page seven in front of both", tag: "Lead", risk: "Low" },
      { id: "c2", label: "Use the hydrographer's scope to verify the east sluice bearing", tag: "Sonar", risk: "Med" },
      { id: "c3", label: "Pocket the watch and descend the east breakwater drain alone", tag: "Stealth", risk: "High" }
    ]
  },
  stress: {
    id: "fogport-09-stress",
    title: "Fogport 09: Extreme Layout Stress Test with Extra-Long Mixed Headline (v9-2026)",
    subtitle: "Boundary check · Zero stamina / 999,999 clarity / 10 long inventory tags / Long narrative overflow",
    genre: "Stress Test / Overflow QA",
    chapter: "VOL 99 · STRESS",
    location: {
      name: "North Weather Instrument Room — Level 3 (Auxiliary Hatch Sealed)",
      sector: "SECTOR-B09-EAST-EXTENSION-4421",
      depthOrAlt: "Depth -1,248.75m · 126.4 ATM",
      weather: "Storm Surge / Heavy Interference"
    },
    stats: [
      { key: "hp", label: "Stamina & Load Margin", value: 0, max: 100, unit: "%", status: "danger" },
      { key: "san", label: "Clarity Index (SAN)", value: 999999, max: 999999, unit: "pt", status: "normal" },
      { key: "tide", label: "Surge Countdown", value: 3, max: 100, unit: "min", status: "danger" },
      { key: "clues", label: "Verified Dossiers", value: 128, max: 128, unit: "pcs", status: "normal" }
    ],
    inventory: [
      "Brass Pocket Watch (02:17)",
      "1987 Tide Ledger (Page 8 Missing)",
      "Windproof Kerosene Lighter",
      "No.9 Corroded Copper Key",
      "Encrypted Sonar Tape #04",
      "Oilcloth-Wrapped Film Roll",
      "Expired Port Authority Pass",
      "Spare Battery Pack x3",
      "Hand-Drawn Sluice Cross-Section",
      "Red Signal Flare (1 left)"
    ],
    npcs: [
      { id: "shen", name: "Shen Yan (Former Chief Keeper)", role: "Lighthouse Keeper / Key Witness", trust: 100, mood: "Full trust — ready to hand over master key" },
      { id: "lin", name: "Lin Wu (Marine Survey Office)", role: "Hydrographer / External Auditor", trust: 5, mood: "Highly suspicious — cut external radio link" }
    ],
    dialogue: [
      {
        id: "d1",
        speaker: "Narrator",
        role: "narration",
        time: "02:58",
        text: "This long narrative block verifies 390x844 mobile and desktop anti-overflow geometry: storm rain lashes the curved observation glass while every telemetry dial spikes, including long unbroken identifiers like PROTOCOL_9981273645_ARCHIVE_OVERFLOW without horizontal scroll or clipped touch targets."
      },
      {
        id: "d2",
        speaker: "Shen Yan",
        role: "npc",
        time: "02:59",
        text: "\"Maxed out or zeroed out, watch the grid hold—when titles stay clear of meters and every button stays tappable, the interface earns its keep.\""
      }
    ],
    choices: [
      { id: "c1", label: "Verify multi-line wrapping and touch-target ergonomics under extreme stress data", tag: "Wrap QA", risk: "High" },
      { id: "c2", label: "Restore standard story dataset", tag: "Reset", risk: "Low" }
    ]
  }
};
