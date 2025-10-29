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

/*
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
*/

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