class Agent {
  name = "";
  id = 0;

  constructor(name, id) {
    this.name = name;
    this.id = id;
  }

  run() {
    game.addMessage(createRequest(this.id, game.items.steel, 1, 1));
    setTimeout(() => this.run(), 3000 + Math.random() * 10000);
    console.log(this.name, "run");
  }
}
