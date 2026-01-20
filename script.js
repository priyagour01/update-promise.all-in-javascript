// Fake promises (API simulation)
let promise1 = new Promise((resolve) => {
  setTimeout(() => resolve("Data from API 1"), 1000);
});

let promise2 = new Promise((resolve) => {
  setTimeout(() => resolve("Data from API 2"), 2000);
});

function runPromises() {
  Promise.all([promise1, promise2])
    .then((results) => {
      console.log("All done:", results);

      document.getElementById("output").innerText =
        "Promise 1 Result: " + results[0] + "\n" +
        "Promise 2 Result: " + results[1];
    })
    .catch((error) => {
      console.log("Error:", error);
    });
}