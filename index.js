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
  
    await writeFilePro('dog-img.txt', images.join('\n'));
    console.log('Random dog image saved to file!');
  } catch(err){
    console.log(err);
    throw err;
  }
  return '2️⃣  ✨READY 🐶 🐶 🐶✨';
}

/*
console.log('1. Will get dog pics');
getDogPic()
  .then( (value) => {
    console.log(value);
    console.log('3. Done getting dog pics!');
  })
  .catch(err => {
    console.log("Error 💥");
  })
*/

// self executed async function:
(async () =>{
  try{
    console.log("1️⃣  Will get dog pics!")
    const pics = await getDogPic();
    console.log(pics);
    console.log("3️⃣  Done getting dog pics!");
  } catch(err){
    console.log("Error 💥");
  }
})()