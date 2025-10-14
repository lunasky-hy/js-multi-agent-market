(() => {
  window.game = {};
  game = window.game;
  game.items = items;

  game.agentNames = agentNames;

  game.messages = (() => {
    const messages = [];
    return {
      get: () => {
        return messages; // 全てのメッセージ（返し値は整形すること）
      },
      add: (obj) => {
        messages.push(obj); // メッセージの追加
        dispatchEvent(new CustomEvent("feedupdated"));
      },
      dealmsg: () => {
        return messages; // オープンな売却希望
      },
    };
  })();

  game.addMessage = function (msgObj) {
    game.messages.add(msgObj);
    console.log(game.messages.get());
  };

  const initialize = () => {
    game.agent = game.agentNames.map((name, key) => new Agent(name, key));
    game.agent.forEach((agent) => agent.run());
  };
  initialize();
})();
