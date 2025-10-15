const agentNames = [
  "AgentX",
  "AgentY",
  "AgentZ",
  "AgentA",
  "AgentB",
  "AgentC",
  "AgentD",
  "AgentE",
];

class Agent {
  id = 0;
  name = "";
  funds = 100;
  assets = { food: 20, cotton: 3 };
  stock = {};
  reputationScore = 50;
  status = "active";

  constructor(name, id) {
    this.name = name;
    this.id = id;

    const specialties = items.filter((it) => !it.recipe);
    this.specialty = specialties.map((it) => it.id)[
      Math.floor(Math.random() * 100) % specialties.length
    ];
    this.assets[this.specialty] ??= 2;
    console.log(this);
  }

  run() {
    this.funds += 5;
    this.assets.food--;
    if (this.assets.food < 0) {
      this.status = "starved";
      return;
    }
    console.log(this);

    if (Math.random() * 100 > itemGetter(this.specialty))
      this.assets[this.specialty] += parseInt(Math.random() * 3) + 1;

    this.actions();

    setTimeout(() => this.run(), 10000 + Math.random() * 10000);
  }

  actions() {
    // buy food
    if (this.assets.food < 5) {
      if (this.buy("food")) return;
    }

    // craft
    const needsMaterialForCraft = this.nearestCraft();
    const craftable = needsMaterialForCraft.filter(
      (val) => val.materialNum === 0
    );

    if (craftable.length > 0) {
      const craftItemId = craftable[0]; // 価値順にソートして、価値が高いものをクラフト
      const result = this.craft(craftItemId.craftTargetId);
      if (result) return;
    }

    // buy
    // sell
    const assetItemIds = Object.keys(this.assets);
    const sellAssetId =
      assetItemIds[Math.floor(Math.random() * assetItemIds.length)];
    if (Object.keys(this.stock).length === 0 && this.assets[sellAssetId] > 0) {
      if (
        this.sell(
          sellAssetId,
          Math.floor(Math.random() * this.assets[sellAssetId])
        )
      ) {
        return;
      }
    }
  }

  /**
   * クラフト可能なアイテムについて、どの素材が何個必要かを計算する。
   * @returns {Array} 素材ID、必要素材の全体数、各素材の必要数
   */
  nearestCraft() {
    const craftableItems = items.filter((it) => it.recipe);
    const needsItems = [];
    for (const item of craftableItems) {
      let materialNum = 0;
      let needsMaterial = {};
      for (const itemKey in item.recipe) {
        let needsNum = item.recipe[itemKey] - (this.assets[itemKey] ?? 0);
        if (needsNum <= 0) continue;
        materialNum += needsNum;
        needsMaterial[itemKey] = needsNum;
      }
      needsItems.push({
        craftTargetId: item.id,
        materialNum: materialNum,
        needs: needsMaterial,
      });
    }

    return needsItems;
  }

  // 毎ターンに取れるアクション / Action method can do every turn.
  buy(itemId) {
    const dealMsg = window.game.messages.dealmsg();
  }

  sell(itemId, num) {
    if (this.stock.itemId !== undefined) {
      return false;
    }
    if (num <= 0) {
      return false;
    }

    console.log(itemGetter(itemId));

    this.stock = {
      itemId: itemId,
      num: num,
      successed: () => {
        this.stock = {};
      },
    };
    this.assets[itemId] -= num;
    window.game.addMessage(
      putupMessage(this.id, itemId, itemGetter(itemId).basePrice, num, 0)
    );
  }

  craft(craftId) {
    const craftItem = itemGetter(craftId);
    for (const key in craftItem.recipe) {
      if (craftItem.recipe[key] > this.assets[key]) return false;
    }
    for (const key in craftItem.recipe) {
      this.assets[key] -= craftItem.recipe[key];
    }
    this.assets[craftId] = this.assets[craftId] ? this.assets[craftId] + 1 : 1;
    return true;
  }
}
