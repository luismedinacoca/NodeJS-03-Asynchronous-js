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

## 📚 Lecture 043: Building Promises

### 1. Generate the **`readFilePro`** method:
```js
const fs = require('fs');
const superagent = require('superagent')

const readFilePro = file => {
  return new Promise( (resolve, reject) => {
    fs.readFile(file, "utf-8", (err, data) => {
      if(err) reject('I could not dind that file 💥');
      resolve(data);
    })
  })
}

readFilePro(`${__dirname}/dog.txt`)
.then(data => {
  console.log(`Breed: ${data}`);

  superagent
    .get(`https://dog.ceo/api/breed/${data}/images/random`)
    .then((res) =>{
      console.log(res.body.message);
      fs.writeFile('dog-img.txt', res.body.message, (err) => {
        console.log('Random image saved to ddog-img.txt');
      } )
    })
    .catch((err) => {
      console.log(err.message);
    })
})
```

### 2. Generate the **`writeFilePro`** method:
```js
const fs = require('fs');
const superagent = require('superagent')

const readFilePro = file => {
  return new Promise( (resolve, reject) => {
    fs.readFile(file, "utf-8", (err, data) => {
      if(err) reject('I could not dind that file 💥');
      resolve(data);
    })
  })
}

const writeFilePro = (file, data) => {
  return new Promise( (resolve, reject) => {
    fs.writeFile(file, data, (err) => {
      if(err) reject('I could not write the file 💥');
      resolve('success');
    })
  })
}

/*  Applying both methods: */
readFilePro(`${__dirname}/dog.txt`)
.then(data => {
  console.log(`Breed: ${data}`);
  return superagent
    .get(`https://dog.ceo/api/breed/${data}/images/random`)
})
.then((res) =>{
  console.log(res.body.message);
  /*
  fs.writeFile('dog-img.txt', res.body.message, (err) => {
    console.log('Random image saved to dog-img.txt');
  })
  */
  return writeFilePro('dog-img.txt', res.body.message);
})
.then(() => {
  console.log('Random dog image saved to file!');
})
.catch((err) => {
  console.log(err.message);
})
```

## 📚 Lecture 044: Consuming Promises with Async/Await

### 1. Apply **`Async`** and **`await`**:
```js
/*
readFilePro(`${__dirname}/dog.txt`)
.then(data => {
  console.log(`Breed: ${data}`);
*/
const getDogPic = async () => {
  const data = await readFilePro(`${__dirname}/dog.txt`)
  console.log(`Breed: ${data}`);

  /*
    return superagent.get(`https://dog.ceo/api/breed/${data}/images/random`)
  })
  .then((res) =>{
    console.log(res.body.message);
  */
  const res = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
  console.log(res.body.message);

  /*
    return writeFilePro('dog-img.txt', res.body.message);
  })
  .then(() => {
    console.log('Random dog image saved to file!');
  })
  */
  await writeFilePro('dog-img.txt', res.body.message);
  console.log('Random dog image saved to file!');
}
```

### 2. How handling errors:
```js
const getDogPic = async () => {
  try{
    const data = await readFilePro(`${__dirname}/dog.txt`)
    console.log(`Breed: ${data}`);
  
    const res = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
    console.log(res.body.message);
  
    await writeFilePro('dog-img.txt', res.body.message);
    console.log('Random dog image saved to file!');
  } catch(err){
    console.log(err.message);
  }
}
getDogPic();
```










