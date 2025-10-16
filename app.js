dayjs.locale("ja");
dayjs.extend(window.dayjs_plugin_utc);
dayjs.extend(window.dayjs_plugin_relativeTime);

function feedUpdated() {
  console.log("updated");
  const containerEl = document.querySelector("#newsfeed");
  while (containerEl.firstChild)
    containerEl.removeChild(containerEl.firstChild);

  // const displayedFeeds = document.querySelectorAll("#newsfeed > article");
  const msgs = game.messages.get();

  msgs
    .filter((msg) => msg.action === "sell")
    .reverse()
    .forEach((sellmsg) => {
      const sellEl = createMsgElement(sellmsg);
      sellEl.className = "post deal-open";
      containerEl.appendChild(sellEl);
    });

  msgs
    .filter((msg) => msg.action === "buy")
    .reverse()
    .forEach((buymsg) => {
      const sellElem = document.getElementById(buymsg.messageId);
      sellElem.appendChild(createMsgElement(buymsg));
      sellElem.className = "post deal-completed";
    });
}

function createMsgElement(msg) {
  const msgEl = document.createElement("article");
  msgEl.id = msg.id;
  msgEl.className = "post";

  // const feelingEl = document.createElement("div");
  // feelingEl.className = "feeling";
  // feelingEl.innerText = msg.feeling;
  // msgEl.append(feelingEl);

  const msgHeadEl = document.createElement("div");
  msgHeadEl.className = "message-head";

  const fromEl = document.createElement("span");
  fromEl.className = "post-from";
  fromEl.innerText =
    "@" +
    (msg.from < 0
      ? localStorage.getItem("username")
      : game.agentNames[msg.from]);
  msgHeadEl.append(fromEl);

  const postedTimeEl = document.createElement("span");
  postedTimeEl.className = "timestamp";
  postedTimeEl.innerText = dayjs(msg.timestamp).fromNow();
  msgHeadEl.append(postedTimeEl);

  const textEl = document.createElement("p");
  textEl.className = `text-content ${msg.action}`;
  if (msg.action === "sell") {
    textEl.innerText = `売却希望: ${itemGetter(msg.itemId).name} 
    価格: ${msg.price}円 x ${msg.num}個 = ${msg.price * msg.num}円`;
  } else {
    textEl.innerText = `購入します！  価格: ${msg.price * msg.num}`;
  }

  const dealIdEl = document.createElement("p");
  dealIdEl.className = "deal-id";
  dealIdEl.innerText = `取引ID：${msg.id}`;

  msgEl.append(msgHeadEl);
  msgEl.append(textEl);

  if (msg.action === "sell") {
    msgEl.append(dealIdEl);
  }

  return msgEl;
}

window.addEventListener("load", () => {
  // This is a check to see if there's a username stored
  let username = localStorage.getItem("username");
  if (!username) {
    // Prompt for one if a username isn't found
    username = window.prompt("What is your name?");
    localStorage.setItem("username", username);
  }
  document.getElementById("username").innerText = username;

  // window.bacefook.feelings.forEach((f) => {
  //   const optionElem = document.createElement("option");
  //   optionElem.value = f;
  //   optionElem.innerText = f;
  //   document.querySelector("#feedForm > select").appendChild(optionElem);
  // });

  // document
  //   .getElementById("feedUpdateBtn")
  //   .addEventListener("click", feedUpdated);
  document.getElementById("post-form").addEventListener("submit", newsSubmit);
});

window.addEventListener("feedupdated", feedUpdated);
document.addEventListener("DOMContentLoaded", function () {
  items
    .filter((it) => !finalProducts.includes(it.id))
    .forEach((it) => {
      const optionElem = document.createElement("option");
      optionElem.value = it.id;
      optionElem.innerText = it.name;
      document.querySelector("select").appendChild(optionElem);
    });

  var elems = document.querySelectorAll("select");
  var instances = M.FormSelect.init(elems, {});
});
