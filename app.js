dayjs.locale("ja");
dayjs.extend(window.dayjs_plugin_utc);
dayjs.extend(window.dayjs_plugin_relativeTime);

function feedUpdated() {
  console.log("updated");
  const containerEl = document.querySelector("#newsfeed");
  const displayedFeeds = document.querySelectorAll("#newsfeed > div");

  if (displayedFeeds.length === 0) {
    containerEl.appendChild(createMsgElement(game.messages[0]));
    feedUpdated();
    return;
  }
  let latestMsgElem = displayedFeeds[0];

  for (
    let index = displayedFeeds.length;
    index < game.messages.length;
    index++
  ) {
    const msg = game.messages[index];
    const msgElem = createMsgElement(msg);
    latestMsgElem.parentNode.insertBefore(msgElem, latestMsgElem);
    latestMsgElem = msgElem;
  }
}

function createMsgElement(msg) {
  console.log(msg);
  const msgEl = document.createElement("div");
  msgEl.className = "post";
  msgEl.innerText = `${msg.action}: ${msg.itemId} x ${msg.num}`;

  const feelingEl = document.createElement("div");
  feelingEl.className = "feeling";
  feelingEl.innerText = msg.feeling;
  msgEl.append(feelingEl);

  const fromEl = document.createElement("div");
  fromEl.innerText = game.agentNames[msg.from];
  msgEl.append(fromEl);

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
