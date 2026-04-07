// yeh file saare ite specific routes ko store kare
const express = require('express')
const router = express.Router()



// define the home page route
router.get('/',(req,res) => {
  res.send("got a get request")

});
router.post('/items/:id',(req,res) => {
  // res.send("got a post request");
  res.sendFile('/dummy.html',{root:_dirname});

}

)

router.put('/items/:id',(req,res)=> {
  // res.send("got a put request");
  res.json({x:1 y:2 z;3});

}
)

router.delete('/items/:id',(req,res) => {
  res.send("got a delete request");
})




module.exports = router
