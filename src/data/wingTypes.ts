import type { FlightType } from "./flyingGroups";

export type WingCategory =
  | "Feather"
  | "Membrane"
  | "Veined"
  | "Armoured"
  | "Scaled"
  | "Fin"
  | "Silk";

export type WingType = {
  id: string;
  name: string;
  category: WingCategory;
  diagram:
    | "feather"
    | "handwing"
    | "pterosaur"
    | "veined"
    | "scale"
    | "elytra"
    | "haltere"
    | "patagium"
    | "rib"
    | "webbed"
    | "fin"
    | "squid"
    | "silk";
  flight: FlightType;
  material: string;
  description: string;
  anatomy: string[];
  groupIds: string[];
  color: string;
  softColor: string;
};

export const WING_CATEGORIES: Array<WingCategory | "All"> = [
  "All",
  "Feather",
  "Membrane",
  "Veined",
  "Armoured",
  "Scaled",
  "Fin",
  "Silk",
];

export const WING_TYPES: WingType[] = [
  {
    id: "feathered-arm",
    name: "The feathered arm",
    category: "Feather",
    diagram: "feather",
    flight: "Flight",
    material: "Keratin · feather",
    description:
      "A forelimb clothed in asymmetric flight feathers. Each feather is a small, individually controlled blade, and together they form a wing that can twist, cup and fold in mid-air.",
    anatomy: ["Asymmetric flight feathers", "Folded half-moon wrist", "Primary and secondary sets", "Breast-powered downstroke"],
    groupIds: ["aves", "archaeopteryx"],
    color: "#0284c7",
    softColor: "#e0f2fe",
  },
  {
    id: "hand-wing",
    name: "The hand wing",
    category: "Membrane",
    diagram: "handwing",
    flight: "Flight",
    material: "Skin · membrane",
    description:
      "A bat wing is a hand stretched into a sail. Four elongated fingers hold a living membrane that can change shape in flight, making bats more manoeuvrable than most birds in tight spaces.",
    anatomy: ["Four elongated fingers", "Muscular membrane", "Free thumb claw", "Calcar and tail membrane"],
    groupIds: ["chiroptera"],
    color: "#4f46e5",
    softColor: "#e0e7ff",
  },
  {
    id: "pterosaur-wing",
    name: "The single-finger sail",
    category: "Membrane",
    diagram: "pterosaur",
    flight: "Flight",
    material: "Skin · actinofibrils",
    description:
      "Pterosaurs hung their wing on one enormously elongated fourth finger. A unique pteroid bone held the leading edge forward, turning a skin membrane into a stiff, controllable airfoil.",
    anatomy: ["Elongated fourth finger", "Actinofibril stiffeners", "Pteroid bone", "Forward propatagium"],
    groupIds: ["pterosauria"],
    color: "#c2410c",
    softColor: "#ffedd5",
  },
  {
    id: "scale-wing",
    name: "The scale wing",
    category: "Scaled",
    diagram: "scale",
    flight: "Flight",
    material: "Membrane · scales",
    description:
      "Butterfly and moth wings are membranes covered in overlapping scales. The scales create colour, shed water, insulate and add texture — and large-winged species can glide between wingbeats.",
    anatomy: ["Overlapping scales", "Forewing–hindwing coupling", "Wing veins", "Broad gliding surface"],
    groupIds: ["lepidoptera"],
    color: "#7c3aed",
    softColor: "#ede9fe",
  },
  {
    id: "elytra",
    name: "The armoured case",
    category: "Armoured",
    diagram: "elytra",
    flight: "Flight",
    material: "Chitin · membrane",
    description:
      "Beetles carry their flight wings inside hardened cases. The elytra protect the body and the delicate hindwings, which fold away with a spring-like snap and unfold again for take-off.",
    anatomy: ["Hardened elytra", "Membranous hindwings", "Folding hinge", "Elytra held open in flight"],
    groupIds: ["coleoptera"],
    color: "#b45309",
    softColor: "#fef3c7",
  },
  {
    id: "halteres",
    name: "The gyroscopic wing",
    category: "Armoured",
    diagram: "haltere",
    flight: "Flight",
    material: "Membrane · halteres",
    description:
      "Flies fly on one wing pair. The hindwings have become halteres — tiny vibrating knobs that sense rotation and give flies their uncanny agility. Twisted-wing parasites evolved the same trick in reverse.",
    anatomy: ["One membranous wing pair", "Halteres as gyroscopes", "Fast sensory feedback", "Independent steering"],
    groupIds: ["diptera", "strepsiptera"],
    color: "#0f766e",
    softColor: "#ccfbf1",
  },
  {
    id: "veined-wing",
    name: "The veined membrane",
    category: "Veined",
    diagram: "veined",
    flight: "Flight",
    material: "Membrane · veins",
    description:
      "The classic insect wing: a rigid membrane stiffened by veins that carry air, hemolymph and nerve signals. Dragonflies control all four independently; mayflies and cockroaches use theirs differently.",
    anatomy: ["Veined membrane", "Independent four-wing control", "Non-folding in Palaeoptera", "Leathery tegmina in cockroaches"],
    groupIds: ["odonata", "ephemeroptera", "blattodea"],
    color: "#0e7490",
    softColor: "#cffafe",
  },
  {
    id: "rib-wing",
    name: "The rib wing",
    category: "Membrane",
    diagram: "rib",
    flight: "Glide",
    material: "Skin · ribs",
    description:
      "Draco lizards unfurl a membrane stretched over elongated ribs — a wing built from the body's own skeleton, folded flat when climbing and opened wide when launching.",
    anatomy: ["Elongated dorsal ribs", "Patagial membrane", "Folding mechanism", "Tail steering"],
    groupIds: ["draco"],
    color: "#15803d",
    softColor: "#dcfce7",
  },
  {
    id: "patagium",
    name: "The hand-to-foot parachute",
    category: "Membrane",
    diagram: "patagium",
    flight: "Glide",
    material: "Skin · patagium",
    description:
      "A membrane from wrist to ankle turns a leap into a glide. Flying squirrels and sugar gliders found the same solution independently — one with a wrist bone to hold the leading edge, one with a marsupial's fifth finger.",
    anatomy: ["Patagium from wrist to ankle", "Styliform wrist bone", "Tail as rudder", "Independent origins"],
    groupIds: ["pteromyini", "petaurus"],
    color: "#115e59",
    softColor: "#ccfbf1",
  },
  {
    id: "webbed-parachute",
    name: "The webbed parachute",
    category: "Membrane",
    diagram: "webbed",
    flight: "Glide",
    material: "Skin · webbing",
    description:
      "A gliding frog spreads huge webbed hands and feet, using them as parachutes and steering surfaces. The same webbing that helps it climb is repurposed for the descent.",
    anatomy: ["Extensive webbing", "Adhesive toe discs", "Spread-limb posture", "No powered flapping"],
    groupIds: ["agalychnis"],
    color: "#15803d",
    softColor: "#dcfce7",
  },
  {
    id: "pectoral-fin",
    name: "The fin wing",
    category: "Fin",
    diagram: "fin",
    flight: "Glide",
    material: "Bone · fin rays",
    description:
      "Flying fish turn their pectoral fins into airfoils. A tail-driven leap gets them airborne; the fins carry them hundreds of metres, and the lower tail lobe can dip back in for another glide.",
    anatomy: ["Enlarged pectoral fins", "Pelvic fin stabilisers", "Asymmetric tail lobe", "Surface-skimming take-off"],
    groupIds: ["exocoetidae"],
    color: "#0369a1",
    softColor: "#e0f2fe",
  },
  {
    id: "fin-and-arm",
    name: "The fin-and-arm glide",
    category: "Fin",
    diagram: "squid",
    flight: "Glide",
    material: "Muscle · fin",
    description:
      "Flying squid leave the ocean under jet power, then spread their lateral fins and arms like wings. It is one of the only invertebrate flight strategies outside the insects.",
    anatomy: ["Lateral fins", "Spread arms", "Siphon jet at take-off", "No fossil record"],
    groupIds: ["ommastrephidae"],
    color: "#6366f1",
    softColor: "#e0e7ff",
  },
  {
    id: "silk-balloon",
    name: "The silk balloon",
    category: "Silk",
    diagram: "silk",
    flight: "Glide",
    material: "Silk · static",
    description:
      "Spiders have no wings at all. They spin gossamer lines into the breeze and let electrostatic forces lift them clear of the ground — a parachute made from threads thinner than a hair.",
    anatomy: ["Gossamer threads", "Spinnerets", "Electrostatic lift", "Wind-borne dispersal"],
    groupIds: ["araneae"],
    color: "#047857",
    softColor: "#d1fae5",
  },
];

export const wingTypeById = (id: string) => WING_TYPES.find((wing) => wing.id === id);
