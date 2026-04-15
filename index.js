const axios = require("axios"); // this implies that you are importing the package

// Make a request
// console.log(axios.get("https://reactnative.dev/movies.json"));

//  ⬆️⬆️⬆️ console.log a request without passing its response will get you a promise { <pending> }
// This is because the request has been made but the response hasn't been stored

// How to properly make a request and console the result of this request

// axios.get("https://reactnative.dev/movies.json").then((res) => {
//   console.log(res); // fetching the response from the request
//   console.log(res.data); // fetching the response inside the key data from the request
// });

// You make a request, and once the response arrives,
// .then() invokes the callback and passes the response as an argument (res).
// You then console.log that response.

// ⬇️⬇️⬇️ Making async await to await to response of the request before other console.log
// console.log("Start");

// How can I make this request async + await ?
const fetchMovies = async () => {
  try {
    const res = await axios.get("https://reactnative.dev/movies.json");
    console.log(res.data); // to get all the data
    console.log(res.data.movies); // to get all the movies
    console.log(res.data.movies[0].title);
    // to get the title of the movie inside the 1st object
  } catch (err) {
    console.log(err.message);
  }
};

fetchMovies();

// console.log("End");
