(() => {
  window.game = {};
  game = window.game;

  game.items = {
    steel: "steel",
    apple: "apple",
    pine: " pine",
    cloth: "cloth",
  };

  game.agentNames = [
    "agentX",
    "agentY",
    "agentZ",
    "agentA",
    "agentB",
    "agentC",
    "agentD",
    "agentE",
  ];
  game.messages = [];
  game.addMessage = function (msgObj) {
    game.messages.push(msgObj);
    console.log(game.messages);
    dispatchEvent(new CustomEvent("feedupdated"));
  };

  const initialize = () => {
    game.agent = game.agentNames.map((name, key) => new Agent(name, key));
    game.agent.forEach((agent) => agent.run());
  };
  initialize();
})();
