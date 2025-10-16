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

const NEEDS_MATERIAL_UPPER = 5;
const ACTION_COUNT_FOR_TARGET = 10;

class Agent {
  id = 0;
  name = "";
  funds = 300;
  assets = { food: 20 };
  stock = undefined;
  reputationScore = 50;
  status = "active";
  targetProduct = undefined;
  craftRemainTurn = 0;

  constructor(name, id) {
    this.name = name;
    this.id = id;

    const specialties = items.filter((it) => !it.recipe);
    this.specialty = specialties.map((it) => it.id)[id % specialties.length];
    this.assets[this.specialty] ??= 2;
  }

  run() {
    // if (this.status === "starved") return;
    this.funds += 5;
    this.assets.food--;
    this.craftRemainTurn--;
    // if (this.assets.food < 0) {
    //   this.status = "starved";
    //   return;
    // }

    console.log(this.name, this.actions());

    setTimeout(() => this.run(), 1000 + Math.random() * 1000);
  }

  actions() {
    // buy food
    if (this.assets.food < 5) {
      if (this.buy("food")) return "buy food";
      else this.getFood();
    }

    // craft
    const needsMaterialForCraft = this.nearestCraft().sort(
      (a, b) => -1 * (a.basePrice - b.basePrice)
    ); // 価値が高い順にソート
    const craftable = needsMaterialForCraft.filter(
      (val) => val.materialNum === 0
    );

    if (this.targetProduct !== undefined && this.craft(this.targetProduct)) {
      return `craft ${craftItemId.craftTargetId}`;
    }

    if (this.craftRemainTurn <= 0 || this.targetProduct === undefined) {
      this.createGoalSetting();
    }

    // buy
    const needsItems = needsMaterialForCraft.find(
      (it) => it.craftTargetId === this.targetProduct
    );
    for (const itemKey in needsItems.needs) {
      if (this.buy(itemKey)) return `buy ${itemKey}`;
    }

    // sell
    if (!this.stock) {
      const assetItemIds = this.sellCandidates();
      const sellAssetId =
        assetItemIds[Math.floor(Math.random() * assetItemIds.length)];
      if (this.assets[sellAssetId] > 0) {
        if (
          this.sell(
            sellAssetId,
            Math.floor(Math.random() * this.assets[sellAssetId])
          )
        ) {
          return `sell ${sellAssetId}`;
        }
      }
    }

    if (Math.random() * 100 > itemGetter(this.specialty).basePrice) {
      this.assets[this.specialty] += 1;
      return "make speciality";
    }
  }

  createGoalSetting() {
    const needsMaterialForCraft = this.nearestCraft()
      .filter((target) => target.materialNum < NEEDS_MATERIAL_UPPER)
      .filter((target) => {
        const estimated = Object.keys(target.needs).reduce(
          (prev, key) => prev + target.needs[key] * itemGetter(key).basePrice,
          0
        ); // 必要素材のコストを算出して、現在の所持金より多い場合は諦める。
        return estimated < this.funds;
      })
      .sort((a, b) => -1 * (a.basePrice - b.basePrice));

    if (needsMaterialForCraft.length <= 0) {
      return false;
    }

    const targetItem =
      needsMaterialForCraft[
        Math.floor(Math.random() * 3) % needsMaterialForCraft.length
      ];
    this.targetProduct = targetItem.craftTargetId;
    this.craftRemainTurn = ACTION_COUNT_FOR_TARGET;

    console.log(this.name, JSON.stringify(targetItem), JSON.stringify(this));
    return true;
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
        basePrice: item.basePrice,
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
      return false;
    }

    const targetDeal = target[0]; // より安いものを参照すること。
    if (targetDeal.price * targetDeal.num > this.funds) {
      return false;
    }

    this.assets[itemId] += targetDeal.num;
    this.funds -= targetDeal.price * targetDeal.num;

    if (!window.game.agent.some((agt) => agt.id === targetDeal.from)) {
    } else {
      const targeAgentStock = window.game.agent.find(
        (agt) => agt.id === targetDeal.from
      );
      if (!targeAgentStock.stock) return false;
      targeAgentStock.stock.successed();
    }

    console.log(this.name, "buy", itemId);
    window.game.addMessage(buyMessage(this.id, itemId, 1, targetDeal));
    return true;
  }

  sellCandidates() {
    const dontSellItem = Object.keys(itemGetter(this.targetProduct).recipe);
    if (this.assets.food < 10) {
      dontSellItem.push("food");
    }
    if (this.assets[this.specialty] < 5) {
      dontSellItem.push(this.specialty);
    }

    return Object.keys(this.assets).filter((i) => !dontSellItem.includes(i));
  }

  sell(itemId, num) {
    if (this.stock !== undefined) {
      return false;
    }
    if (num <= 0) {
      return false;
    }
    if (itemId === "food" && this.assets["food"] < 20) {
      return false;
    }

    this.stock = {
      itemId: itemId,
      price: itemGetter(itemId).basePrice,
      num: num,
      successed: () => {
        this.funds += itemGetter(itemId).basePrice * num;
        this.stock = undefined;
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
      if (!Object.keys(this.assets).includes(craftItem.recipe[key]))
        return false;
      if (craftItem.recipe[key] > this.assets[key]) return false;
    }

    for (const key in craftItem.recipe) {
      this.assets[key] -= craftItem.recipe[key];
    }
    this.assets[craftId] = this.assets[craftId] ? this.assets[craftId] + 1 : 1;
    console.log(this.name, this.targetProduct);
    this.targetProduct = undefined;

    if (finalProducts.includes(craftId)) {
      this.funds += itemGetter(craftId).basePrice;
      this.assets[craftId] = 0;
    }

    return true;
  }

  getFood() {
    if (this.funds > 70 && this.assets["food"] < 5) {
      this.funds -= 70;
      this.assets["food"] += 5;
    }
  }
}
