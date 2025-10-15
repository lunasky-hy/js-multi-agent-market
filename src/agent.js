const agentNames = [
  "AgentX",
  "AgentY",
  "AgentZ",
  // "AgentA",
  // "AgentB",
  // "AgentC",
  // "AgentD",
  // "AgentE",
];

class Agent {
  id = 0;
  name = "";
  funds = 100;
  assets = { food: 20 };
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
  }

  run() {
    if (this.status === "starved") return;
    this.funds += 5;
    this.assets.food--;
    if (this.assets.food < 0) {
      this.status = "starved";
      return;
    }

    if (Math.random() * 100 > itemGetter(this.specialty))
      this.assets[this.specialty] += parseInt(Math.random() * 3) + 1;

    this.actions();

    setTimeout(() => this.run(), 1000 + Math.random() * 1000);
  }

  actions() {
    // buy food
    if (this.assets.food < 5) {
      if (this.buy("food")) return;
      else this.getFood();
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
    const remain2items = needsMaterialForCraft.filter(
      (needByItem) => needByItem.materialNum <= 2
    );
    const needsItems = [];
    for (const needsByItem of remain2items) {
      for (const itemKey in needsByItem.needs) {
        if (this.buy(itemKey)) return;
        if (!needsItems.includes(itemKey)) needsItems.push(itemKey);
      }
    }

    // sell
    const assetItemIds = Object.keys(this.assets).filter(
      (it) => !needsItems.includes(it)
    );
    console.log("needsItems", needsItems, "canSellAssetItemIds", assetItemIds);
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
    const dealMsgs = window.game.messages.dealmsg();

    const target = dealMsgs.filter((msg) => msg.itemId === itemId);
    if (target.length === 0) {
      console.log("buy failed, ", this.id, itemId, target);
      return false;
    }

    const targetDeal = target[0]; // より安いものを参照すること。
    if (targetDeal.price * targetDeal.num > this.funds) {
      console.log(
        "buy failed, funds is lower price",
        this.id,
        this.funds,
        target.price * targetDeal.num
      );
      return false;
    }

    this.assets[itemId] += targetDeal.num;
    this.funds -= targetDeal.price * targetDeal.num;
    window.game.agent
      .find((agt) => agt.id === targetDeal.from)
      .stock.successed();

    console.log(this.name, "buy", itemId);
    window.game.addMessage(buyMessage(this.id, itemId, 1, targetDeal));
    return true;
  }

  sell(itemId, num) {
    if (this.stock.itemId !== undefined) {
      return false;
    }
    if (num <= 0) {
      return false;
    }
    if (itemId === "food" && this.assets[itemId] - 5 < num) {
      return false;
    }

    this.stock = {
      itemId: itemId,
      price: itemGetter(itemId).basePrice,
      num: num,
      successed: () => {
        this.funds += itemGetter(itemId).basePrice * num;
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

  getFood() {
    if (this.funds > 30 && this.assets["food"] < 5) {
      this.funds -= 30;
      this.assets["food"] += 5;
    }
  }
}
