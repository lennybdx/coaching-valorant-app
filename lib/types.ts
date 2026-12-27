// ─── Situation drawn on a minimap ─────────────────────────────────────────────

/** Places are the names of `lib/data/spots.ts`. */
export interface Scene {
  /** Opponents: an agent, or a number of players, and where they stand. */
  them?: [who: string | number, place: string][];
  us?: [who: string | number, place: string][];
  /** The flaw: the space to take. */
  open?: string[];
  danger?: string[];
  smoke?: string[];
  theirMove?: string[][];
  ourMove?: string[][];
  /** Only when the picture shows one case among several. */
  caption?: string;
}

// ─── VOD Review ───────────────────────────────────────────────────────────────

export type TagType = "nice" | "warn" | "info";
export type Side = "attack" | "defense";

export interface RoundEntry {
  number: number;
  side: Side;
  tag: { type: TagType; label: string };
  text: string;
  scene?: Scene;
}

export interface Phase {
  side: Side;
  label: string;
  generalNotes: string[];
  roundRange: string;
  rounds: RoundEntry[];
}

export interface VodReview {
  slug: string;
  map: string;
  date?: string;
  tournament?: string;
  team?: string;
  tag: string;
  phases: Phase[];
}

// ─── Anti-Strat ───────────────────────────────────────────────────────────────

export type BadgeType = "defense" | "attack" | "pistol" | "bonus" | "eco" | "general";
export type AccentColor = "teal" | "red" | "orange" | "purple" | "yellow";
export type CardColor = "teal" | "red" | "yellow" | "orange" | "purple";

export interface StratCard {
  color: CardColor;
  label: string;
  heading: string;
  scene?: Scene;
  text: string;
  agents?: string[];
}

export interface CardSection {
  kind: "cards";
  badgeType: BadgeType;
  title: string;
  cards: StratCard[];
}

export interface BlockSection {
  kind: "block";
  badgeType: BadgeType;
  title: string;
  blocks: {
    accent: AccentColor;
    blockTitle: string;
    scene?: Scene;
    items: string[];
    agents?: string[];
  }[];
}

export type AntiStratSection = CardSection | BlockSection;

export interface AntiStrat {
  slug: string;
  map: string;
  opponent?: string;
  /** What to remember if only one thing is read, with the places to hit. */
  flaws: { open: string[]; lines: string[] };
  tag: string;
  sections: AntiStratSection[];
}

// ─── Map Strategies (Valoplant) ───────────────────────────────────────────────

interface ShapeBase {
  id: string;
  /** Moment of the round it belongs to, from 0. Absent on strats drawn before steps existed. */
  step?: number;
}

export interface ArrowShape extends ShapeBase {
  type: 'arrow';
  points: number[]; // [x1,y1, x2,y2]
  color: string;
}

export interface WallShape extends ShapeBase {
  type: 'wall';
  points: number[]; // [x1,y1, x2,y2]
  color: string;
}

export interface PathShape extends ShapeBase {
  type: 'path';
  points: number[];
  color: string;
}

export interface CircleShape extends ShapeBase {
  type: 'circle';
  x: number; y: number; radius: number;
  color: string;
}

export interface TextShape extends ShapeBase {
  type: 'text';
  x: number; y: number; text: string;
  size?: 'S' | 'M' | 'L';
  color: string;
}

export interface AgentShape extends ShapeBase {
  type: 'agent';
  x: number; y: number;
  agentName: string;
  agentRole: string;
  agentIcon: string;
}

export interface AbilityShape extends ShapeBase {
  type: 'ability';
  x: number; y: number;
  agentName: string;
  agentRole: string;
  abilityName: string;
  abilitySlot: string;
  abilityIcon: string;
}

export type StratShape = ArrowShape | PathShape | CircleShape | TextShape | AgentShape | AbilityShape | WallShape;

export interface MapStrategy {
  id: string;
  mapSlug: string;
  mapName: string;
  name: string;
  side: 'attack' | 'defense';
  shapes: StratShape[];
  tags: string[];
  createdAt: string;
}

// ─── Match Notes ──────────────────────────────────────────────────────────────

export interface MatchNote {
  id: string;
  mapSlug: string;
  mapName: string;
  date: string;       // YYYY-MM-DD
  opponent: string;
  atkScore: number;
  defScore: number;
  oppScore: number;
  notes: string;
  createdAt: string;
}

// ─── Map Compositions ─────────────────────────────────────────────────────────

export interface CompoAgent {
  agentName: string;
  agentRole: string;
  agentIcon: string;
}

export interface MapCompo {
  id: string;
  mapSlug: string;
  mapName: string;
  name: string;
  agents: CompoAgent[];
  createdAt: string;
}
