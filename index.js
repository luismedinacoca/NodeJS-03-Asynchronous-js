const fs = require('fs');
const superagent = require('superagent')

fs.readFile(`${__dirname}/dog.txt`, "utf-8", (err, data) => {
  console.log(`Breed: ${data}`);

  superagent
    .get(`https://dog.ceo/api/breed/${data}/images/random`)
    .then((res) =>{
      //if(err) return console.log(err.message);   // ➡️ it's moved to the catch block
      console.log(res.body.message);
      fs.writeFile('dog-img.txt', res.body.message, (err) => {
        console.log('Random image saved to ddog-img.txt');
      } )
    })
    .catch((err) => {
      console.log(err.message);
    })
})