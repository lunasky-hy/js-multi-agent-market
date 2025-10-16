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
        const openMsgs = messages.filter(
          (msg) => msg.action === "sell" && msg.messageId === undefined
        );
        // console.log(JSON.stringify(openMsgs));
        return openMsgs; // オープンな売却希望
      },
      getByMsgId: (id) => {
        return messages.find((msg) => msg.id === id);
      },
      update: (id, updated) => {
        const index = messages.findIndex((msg) => msg.id === id);
        messages[index] = updated;
      },
    };
  })();

  game.addMessage = function (msgObj) {
    game.messages.add(msgObj);
  };

  game.linkMessageId = function (msgId, refId) {
    const target = game.messages.getByMsgId(msgId);
    target.messageId = refId;
    game.messages.update(target.id, target);
  };

  const initialize = () => {
    game.agent = game.agentNames.map((name, key) => new Agent(name, key));
    game.agent.forEach((agent) => agent.run());
  };
  initialize();
})();
