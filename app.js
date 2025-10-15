dayjs.locale("ja");
dayjs.extend(window.dayjs_plugin_utc);
dayjs.extend(window.dayjs_plugin_relativeTime);

function feedUpdated() {
  console.log("updated");
  const containerEl = document.querySelector("#newsfeed");
  const displayedFeeds = document.querySelectorAll("#newsfeed > div");
  const msgs = game.messages.get();

  if (displayedFeeds.length === 0) {
    containerEl.appendChild(createMsgElement(msgs[0]));
    feedUpdated();
    return;
  }
  let latestMsgElem = displayedFeeds[0];

  for (let index = displayedFeeds.length; index < msgs.length; index++) {
    const msg = msgs[index];
    const msgElem = createMsgElement(msg);

    if (document.getElementById(msg.id)) {
      continue;
    }

    if (msg.messageId) {
      const parentNode = document.getElementById(msg.messageId);
      console.log(parentNode);
      parentNode.appendChild(msgElem);
    } else {
      latestMsgElem.parentNode.insertBefore(msgElem, latestMsgElem);
      latestMsgElem = msgElem;
    }
  }
}

function createMsgElement(msg) {
  const msgEl = document.createElement("div");
  msgEl.id = msg.id;
  msgEl.className = "post";

  // const feelingEl = document.createElement("div");
  // feelingEl.className = "feeling";
  // feelingEl.innerText = msg.feeling;
  // msgEl.append(feelingEl);

  const fromEl = document.createElement("p");
  fromEl.className = "post-from";
  fromEl.innerText = "@" + game.agentNames[msg.from];
  msgEl.append(fromEl);

  const textEl = document.createElement("p");
  textEl.className = `text-content ${msg.action}`;
  if (msg.action === "sell") {
    textEl.innerText = `売却希望: ${itemGetter(msg.itemId).name} 価格: ${
      msg.price
    } x ${msg.num} = ${msg.price * msg.num}`;
  } else {
    textEl.innerText = `購入します！  価格: ${msg.price * msg.num}`;
  }
  msgEl.append(textEl);

  const postedTimeEl = document.createElement("div");
  postedTimeEl.className = "timestamp";
  postedTimeEl.innerText = dayjs(msg.timestamp).fromNow();
  msgEl.append(postedTimeEl);

  return msgEl;
}

function newsSubmit(e) {
  e.preventDefault();
  console.log(e.target.post.value);
  const obj = {
    friend: "sample",
    text: e.target.post.value,
    feeling: e.target.feeling.value,
    image: "",
    timestamp: new Date(),
  };
  window.bacefook.addPost(obj);
}

window.addEventListener("load", () => {
  // This is a check to see if there's a username stored
  let username = localStorage.getItem("username");
  if (!username) {
    // Prompt for one if a username isn't found
    username = window.prompt("What is your name?");
    localStorage.setItem("username", username);
  }

  // window.bacefook.feelings.forEach((f) => {
  //   const optionElem = document.createElement("option");
  //   optionElem.value = f;
  //   optionElem.innerText = f;
  //   document.querySelector("#feedForm > select").appendChild(optionElem);
  // });

  // document
  //   .getElementById("feedUpdateBtn")
  //   .addEventListener("click", feedUpdated);
  // document.getElementById("feedForm").addEventListener("submit", newsSubmit);
});

window.addEventListener("feedupdated", feedUpdated);
