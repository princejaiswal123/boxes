const boxen = require('boxen')
  const title = 'Hurray!!!'
const message = 'I am using my first external module!'
  const fullMessage = `${title}\n${message}`
const classicBox = boxen(fullMessage, {
  padding: 1,
  margin: 1,
  borderStyle: 'classic'
})
const singleDoubleBox = boxen(fullMessage, {
     padding: 1,
  margin: 1,
  borderStyle: 'singleDouble'
})
const roundBox = boxen(fullMessage, {
  padding: 1,
  margin: 1,
  borderStyle: 'round'
})
console.log(classicBox);
   console.log(singleDoubleBox);
console.log(roundBox);
