let main = document.querySelector("main");
let post = document.querySelector(".post-node");
let user = document.querySelector(".user-node");

async function getPostData() {
  try {
    let api = await fetch("https://jsonplaceholder.typicode.com/posts");
    let data = await api.json();
    let html = "";

    for (let i = 0; i < data.length; ++i) {
      let item = data[i];
      html += `
            <div class="content">
                <h3>${item.title}</h3>
             </div>`;
    }
    main.innerHTML = html;
  } catch (error) {
    console.log(error);
  }
}
async function getUserData() {
  try {
    let api = await fetch("https://jsonplaceholder.typicode.com/users");
    let data = await api.json();
    let html = "";

    for (let i = 0; i < data.length; ++i) {
      let item = data[i];
      html += `
            <div class="content">
                <h3>${item.name}</h3>
             </div>`;
    }
    main.innerHTML = html;
  } catch (error) {
    console.log(error);
  }
}

function run() {
  post.addEventListener("click", getPostData);
  user.addEventListener("click", getUserData);
}

run();
