dayjs.locale('ja');
dayjs.extend(window.dayjs_plugin_utc);
dayjs.extend(window.dayjs_plugin_relativeTime);

function feedUpdated() {
  console.log('updated');
  const containerEl = document.querySelector("#newsfeed");
  const displayedFeeds = document.querySelectorAll('#newsfeed > div');

  if (displayedFeeds.length === 0) {
    containerEl.appendChild(createPostElement(bacefook.newsfeed[0]));
    feedUpdated();
    return;
  }
  let latestPostElem = displayedFeeds[0];

  for (let index = displayedFeeds.length; index < bacefook.newsfeed.length; index ++) {
    const post = bacefook.newsfeed[index];
    const postElem = createPostElement(post);
    latestPostElem.parentNode.insertBefore(postElem, latestPostElem);
    latestPostElem = postElem;
  }
}

function createPostElement(post) {
  const postEl = document.createElement("div");
  postEl.className = "post";
  postEl.innerText = post.text;

  if (post.image) {
    const imageEl = document.createElement("img");
    imageEl.src = "images/" + post.image;
    imageEl.height = 50;
    imageEl.alt = post.image;
    postEl.appendChild(imageEl);
  }

  const feelingEl = document.createElement("div");
  feelingEl.className = "feeling";
  feelingEl.innerText = post.feeling;
  postEl.append(feelingEl);

  const friendEl = document.createElement("div");
  friendEl.className = "friend";
  friendEl.innerText = post.friend;
  postEl.append(friendEl);

  const postedTimeEl = document.createElement("div");
  postedTimeEl.className = "timestamp";
  postedTimeEl.innerText = dayjs(post.timestamp).fromNow();
  postEl.append(postedTimeEl);

  return postEl;
}

function newsSubmit(e) {
  e.preventDefault();
  console.log(e.target.post.value);
  const obj = {
    friend: 'sample',
    text: e.target.post.value,
    feeling: e.target.feeling.value,
    image: '',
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

  window.bacefook.feelings.forEach((f) => {
    const optionElem = document.createElement("option");
    optionElem.value = f;
    optionElem.innerText = f;
    document.querySelector("#feedForm > select").appendChild(optionElem);
  });

  feedUpdated();
  document.getElementById("feedUpdateBtn").addEventListener('click', feedUpdated);
  document.getElementById("feedForm").addEventListener('submit', newsSubmit);
});

window.addEventListener("feedupdated", feedUpdated);
