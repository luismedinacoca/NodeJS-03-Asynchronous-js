# 🔏 Section 05: Asynchronous Javascript: Promises and Async/Await

## 📚 Lecture 041: The problem with Callbacks: Callback Hell

### 1. create **`dog.txt`** file:
```text
pitbull
```

### 2. create **`index.js`** file:
```js
const fs = require('fs');
fs.readFile(`${__dirname}/dog.txt`, "utf-8", (err, data) => {
  console.log(`Breed: ${data}`);
})
```

Verify the outcome from terminal

### 3. Install:
```bash
npm i superagent
npm i nodemon - D
```

### 4. Apply `superagent` dependencies:
```js
const fs = require('fs');
const superagent = require('superagent')

fs.readFile(`${__dirname}/dog.txt`, "utf-8", (err, data) => {
  console.log(`Breed: ${data}`);
  
  superagent
    .get(`https://dog.ceo/api/breed/${data}/images/random`)
    .end((err, res) => {
      if(err) return console.log(err.message);

      //console.log(res.body);
      console.log(res.body.message);
      fs.writeFile('dog-img.txt', res.body.message, (err) => {
        console.log('Random image saved to ddog-img.txt');
      } )
    })
})
```

## 📚 Lecture 042: From Callback Hell to Promises

### 1. Fixing to the **`then`** and **`catch`** structure:
```js
const fs = require('fs');
const superagent = require('superagent')

fs.readFile(`${__dirname}/dog.txt`, "utf-8", (err, data) => {
  console.log(`Breed: ${data}`);

  superagent
    .get(`https://dog.ceo/api/breed/${data}/images/random`)
    .then((res) =>{  //👈🏽 ✅
      console.log(res.body.message);
      fs.writeFile('dog-img.txt', res.body.message, (err) => {
        console.log('Random image saved to ddog-img.txt');
      } )
    })
    .catch((err) => {  //👈🏽 ✅
      console.log(err.message);
    })
})
```
