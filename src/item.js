const items = [
  {
    id: "food",
    name: "食料",
    type: "consumable",
    basePrice: 10,
    recipe: null,
    description: "生命を維持するための基本的な食料。毎日1つ消費される。",
  },
  {
    id: "wood",
    name: "木材",
    type: "material",
    basePrice: 20,
    recipe: null,
    description: "様々な製品の材料となる基本的な木材。特産品の一つ。",
  },
  {
    id: "stone",
    name: "石材",
    type: "material",
    basePrice: 25,
    recipe: null,
    description: "頑丈な建造物や道具に使われる石材。特産品の一つ。",
  },
  {
    id: "iron_ore",
    name: "鉄鉱石",
    type: "material",
    basePrice: 40,
    recipe: null,
    description: "精錬することで金属になる貴重な鉱石。特産品の一つ。",
  },
  {
    id: "cotton",
    name: "綿花",
    type: "material",
    basePrice: 15,
    recipe: null,
    description: "布製品の元となる天然繊維。特産品の一つ。",
  },
  {
    id: "coal",
    name: "石炭",
    type: "material",
    basePrice: 30,
    recipe: null,
    description: "高温を生み出す燃料。精錬や加工に用いられる。特産品の一つ。",
  },
  {
    id: "thread",
    name: "糸",
    type: "product",
    basePrice: 40,
    recipe: {
      cotton: 2,
    },
    description: "綿花を紡いで作られた糸。布の材料となる中間素材。",
  },
  {
    id: "fabric",
    name: "布",
    type: "product",
    basePrice: 150,
    recipe: {
      thread: 3,
    },
    description: "糸を織って作られた布。衣類などの材料となる。",
  },
  {
    id: "clothes",
    name: "衣服",
    type: "product",
    basePrice: 350,
    recipe: {
      fabric: 2,
    },
    description:
      "布から作られたシンプルな衣服。基本的な必需品として取引される。",
  },
  {
    id: "iron_ingot",
    name: "鉄ののべ棒",
    type: "product",
    basePrice: 100,
    recipe: {
      iron_ore: 2,
      coal: 1,
    },
    description: "鉄鉱石と石炭を使って精錬された金属の塊。",
  },
  {
    id: "steel_ingot",
    name: "鋼鉄ののべ棒",
    type: "product",
    basePrice: 250,
    recipe: {
      iron_ingot: 2,
      coal: 2,
    },
    description: "鉄をさらに高品質な鋼鉄に精錬したもの。頑丈な道具の材料。",
  },
  {
    id: "tools",
    name: "工具セット",
    type: "product",
    basePrice: 550,
    recipe: {
      steel_ingot: 2,
      wood: 3,
    },
    description: "仕事の効率を上げるための高品質な工具。高値で取引される。",
  },
  {
    id: "brick",
    name: "レンガ",
    type: "product",
    basePrice: 90,
    recipe: {
      stone: 3,
      coal: 1,
    },
    description: "石材を焼き固めて作った建築材料。",
  },
  {
    id: "wooden_furniture",
    name: "木製家具",
    type: "product",
    basePrice: 250,
    recipe: {
      wood: 5,
      iron_ingot: 1,
    },
    description: "職人によって作られた美しい家具。高値で取引される。",
  },
  {
    id: "brick_house_kit",
    name: "レンガの家のキット",
    type: "product",
    basePrice: 1200,
    recipe: {
      brick: 10,
      wood: 5,
      tools: 1,
    },
    description: "レンガ造りの家を建てるための豪華なキット。非常に高価。",
  },
];

const materials = items
  .filter((i) => i.recipe)
  .flatMap((i) => Object.keys(i.recipe));
const finalProducts = items
  .filter((i) => i.recipe)
  .filter((i) => !materials.includes(i.id))
  .map((i) => i.id);

console.log(materials);
console.log(finalProducts);

const itemGetter = (() => {
  const dict = {};

  return (itemId) => {
    if (!dict[itemId]) {
      dict[itemId] = items.find((it) => it.id === itemId);
    }
    return dict[itemId];
  };
})();
