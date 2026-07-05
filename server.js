const express = require('express');
const morgan = require('morgan');
const app = express();


app.get('/greetings/:name',function(req,res){
    res.send(`Greetings  ${req.params.name}!!!`)
    console.log(req.params.name)
})
app.get('/roll/:num', function(req,res){
    const num = req.params.num
    const randomnum = Math.floor(Math.random()*num)
    if (Number(req.params.num)){
        res.send(`You rolled a ${randomnum} `)
    }
    else{
        res.send('You must specify a number')
    }
})

app.get('/collectibles/:index' , function(req,res){
const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];
  if (index = collectibles[req.params.index]){
  res.send(index)
  }
  else{
    res.send('This item is not yet in stock. Check back soon!')
  }
})

app.get('/shoes', function(req,res){
      const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ]
let result = shoes

  if (req.query.type) {
    result = result.filter(function(shoe) {
      return shoe.type === req.query.type
    })
  }

  if (req.query["min-price"]) {
    result = result.filter(function(shoe) {
      return shoe.price >= req.query["min-price"]
    })
  }

  if (req.query["max-price"]) {
    result = result.filter(function(shoe) {
      return shoe.price <= req.query["max-price"]
    })
  }

  res.send(result)
});
app.listen(3000, function(){
    console.log('server is running on port 3000')
})

