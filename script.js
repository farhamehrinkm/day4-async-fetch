function serverDelay() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data received from server!");
    }, 2000);
  });
}

serverDelay().then((message) => {
  console.log(message);
});
async function getData() {
  const result = await serverDelay();
  console.log(result);
}

getData();
async function fetchProfile() {

  const username =
    document.getElementById("username").value;

  const result =
    document.getElementById("result");

  result.innerHTML = "Loading...";

  try {

    const response = await fetch(
      `https://api.github.com/users/${username}`
    );

    if (!response.ok) {
      throw new Error("User not found");
    }

    const data = await response.json();

    result.innerHTML = `
      <img src="${data.avatar_url}">
      <h2>${data.name}</h2>
      <p>${data.bio || "No bio available"}</p>
      <p>Public Repositories:
      ${data.public_repos}</p>
    `;

  } catch(error) {

    result.innerHTML = `
      <p>User not found!</p>
    `;

  }
}