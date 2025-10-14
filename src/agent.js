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
  name = "";
  id = 0;

  constructor(name, id) {
    this.name = name;
    this.id = id;
  }

  run() {
    game.addMessage(putupMessage(this.id, items[0], items[0].basePrice, 1));
    setTimeout(() => this.run(), 3000 + Math.random() * 10000);
    console.log(this.name, "run");
  }
}
