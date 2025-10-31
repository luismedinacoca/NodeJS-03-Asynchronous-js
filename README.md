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

## 📚 Lecture 045: Returning Values from Async Functions

### 1. Adding **`console.log()`** in orde to know how they work:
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
console.log('1. Will get dog pics');
getDogPic();
console.log('2. done getting dog pics!');
```

Outcome:
```text
1. Will get dog pics
2. Done getting dog pics!
Breed: pitbull
https://images.dog.ceo/breeds/pitbull/20190801_154956.jpg
Random dog image saved to file!
```

### 2. Adding a **`return`** inside getDogPic() function:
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
  return '2. READY 🐶 🐶 🐶';
}
console.log('1. Will get dog pics');
const pic = getDogPic();
console.log(pic);
console.log('3. Done getting dog pics!');
```

Outcome:
```text
1. Will get dog pics
Promise { <pending> }  👈🏽 😪
3. Done getting dog pics!
Breed: pitbull
https://images.dog.ceo/breeds/pitbull/dog-5437227_640.jpg
Random dog image saved to file!
```

### 3. Want the return inside the promise:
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
  return '2. READY 🐶 🐶 🐶';
}
console.log('1. Will get dog pics');
getDogPic().then( (value) => {
  console.log(value);
  console.log('3. Done getting dog pics!');
})
```
Outcome:
```text
1. Will get dog pics
Breed: pitbull
https://images.dog.ceo/breeds/pitbull/dog-3981540_1280.jpg
Random dog image saved to file!
2. READY 🐶 🐶 🐶
3. Done getting dog pics!
```

### 4. No hadling error:
```js
const getDogPic = async () => {
  try{
    const data = await readFilePro(`${__dirname}/doggg.txt`)  // 👈🏽✅
    console.log(`Breed: ${data}`);
  
    const res = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
    console.log(res.body.message);
  
    await writeFilePro('dog-img.txt', res.body.message);
    console.log('Random dog image saved to file!');
  } catch(err){
    console.log(err.message);
  }
  return '2. READY 🐶 🐶 🐶';
}
console.log('1. Will get dog pics');
getDogPic().then( (value) => {
  console.log(value);
  console.log('3. Done getting dog pics!');
})
```

Outcome:
```text
1. Will get dog pics
undefined
2. READY 🐶 🐶 🐶
3. Done getting dog pics!
```

### 5. Adding a**`throw(err)`** and a **`.catch(err){...}`**:
```js
const getDogPic = async () => {
  try{
    const data = await readFilePro(`${__dirname}/doggg.txt`)
    console.log(`Breed: ${data}`);
  
    const res = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
    console.log(res.body.message);
  
    await writeFilePro('dog-img.txt', res.body.message);
    console.log('Random dog image saved to file!');
  } catch(err){
    console.log(err);
    throw err;  // 👈🏽 ✅
  }
  return '2. READY 🐶 🐶 🐶';
}
console.log('1. Will get dog pics');
getDogPic()
  .then( (value) => {
    console.log(value);
    console.log('3. Done getting dog pics!');
  })
  .catch(err => {  // 👈🏽 ✅
    console.log("Error 💥");
  })
```
Otcome:
```text
1. Will get dog pics
I could not dind that file 💥
Error 💥
```

### 5. Create a Self executed async function:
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
    console.log(err);
    throw err;
  }
  return '2. READY 🐶 🐶 🐶';
}

// self executed async function:
(async () =>{
  try{
    console.log("1️⃣ Will get dog pics!")
    const pics = await getDogPic();
    console.log(pics);
    console.log("2️⃣ Done getting dog pics!");
  } catch(err){
    console.log("Error 💥");
  }
})()
```

Outcome:
```text
1️⃣ Will get dog pics!
Breed: pitbull
https://images.dog.ceo/breeds/pitbull/louie.jpg
Random dog image saved to file!
2. READY 🐶 🐶 🐶
2️⃣ Done getting dog pics!
```


## 📚 Lecture 046: Waiting for Multiple Promises Simultaneously

### 1. Adding at least 2 more promises with superagent to the same endpoint.
```js
const getDogPic = async () => {
  try{
    const data = await readFilePro(`${__dirname}/dog.txt`)
    console.log(`Breed: ${data}`);
  
    const res1Pro = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);  // 👈🏽 ✅
    const res2Pro = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);  // 👈🏽 ✅
    const res3Pro = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);  // 👈🏽 ✅
    console.log(res.body.message);
  
    await writeFilePro('dog-img.txt', res.body.message); // ❌
    console.log('Random dog image saved to file!');
  } catch(err){
    console.log(err);
    throw err;
  }
  return '2️⃣  ✨READY 🐶 🐶 🐶✨';
}
```

Outcome:
```
[nodemon] starting `node index.js`
1️⃣  Will get dog pics!
Breed: pitbull
ReferenceError: res is not defined
    at getDogPic (/Users/luismedina/Desktop/WORKSPACE/NODE/complete-node-bootcamp/03-Asynchronous-js/index.js:31:17)
    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)
    at async /Users/luismedina/Desktop/WORKSPACE/NODE/complete-node-bootcamp/03-Asynchronous-js/index.js:58:18
Error 💥
```


### 2. Handling more than one Promises simultaneously:
```js
const getDogPic = async () => {
  try{
    const data = await readFilePro(`${__dirname}/dog.txt`)
    console.log(`Breed: ${data}`);
  
    const res1Pro = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
    const res2Pro = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
    const res3Pro = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
    const allResPro = await Promise.all([res1Pro, res2Pro, res3Pro]);  // 👈🏽 ✅
    const images =allResPro.map(res => res.body.message)  // 👈🏽 ✅
    console.log(images);  // 👈🏽 ✅
  
    await writeFilePro('dog-img.txt', res.body.message); // ❌
    console.log('Random dog image saved to file!');
  } catch(err){
    console.log(err);
    throw err;
  }
  return '2️⃣  ✨READY 🐶 🐶 🐶✨';
}
```

Outcome:
```
nodemon] starting `node index.js`
1️⃣  Will get dog pics!
Breed: pitbull
[
  'https://images.dog.ceo/breeds/pitbull/20190710_143021.jpg',
  'https://images.dog.ceo/breeds/pitbull/20190710_143021.jpg',
  'https://images.dog.ceo/breeds/pitbull/pitbull_dog.jpg'
]
ReferenceError: res is not defined
    at getDogPic (/Users/luismedina/Desktop/WORKSPACE/NODE/complete-node-bootcamp/03-Asynchronous-js/index.js:34:39)
    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)
    at async /Users/luismedina/Desktop/WORKSPACE/NODE/complete-node-bootcamp/03-Asynchronous-js/index.js:59:18
Error 💥
```

### 3. Fixing the writeFilePro part:
```js
const getDogPic = async () => {
  try{
    const data = await readFilePro(`${__dirname}/dog.txt`)
    console.log(`Breed: ${data}`);
  
    const res1Pro = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
    const res2Pro = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
    const res3Pro = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
    const allResPro = await Promise.all([res1Pro, res2Pro, res3Pro]);
    const images =allResPro.map(res => res.body.message)
    console.log(images);
  
    await writeFilePro('dog-img.txt', images.join('\n'));  // 👈🏽 ✅
    console.log('Random dog image saved to file!');
  } catch(err){
    console.log(err);
    throw err;
  }
  return '2️⃣  ✨READY 🐶 🐶 🐶✨';
}
```

Outcome:
```bash
[nodemon] starting `node index.js`
1️⃣  Will get dog pics!
Breed: pitbull
[
  'https://images.dog.ceo/breeds/pitbull/louie.jpg',
  'https://images.dog.ceo/breeds/pitbull/20190801_154956.jpg',
  'https://images.dog.ceo/breeds/pitbull/20190801_154956.jpg'
]
Random dog image saved to file!
2️⃣  ✨READY 🐶 🐶 🐶✨
3️⃣  Done getting dog pics!
```
