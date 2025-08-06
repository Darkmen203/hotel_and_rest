const fs = require('fs');
const express = require('express')
const mysql = require('mysql2')








const app = express();
const server = require('http').createServer(app)
const io = require('socket.io')(server)

app.set('view engine', 'ejs')

app.use(
  '/img',
  express.static(`${__dirname}/views/img`)
);
app.use(
  '/style',
  express.static(`${__dirname}/views/style`)
);


const hostname = '127.0.0.1'
const port = 3000;

const pool = mysql.createPool({
  connectionLimit: 5,
  host: 'MYSQL-8.2:3306',//hostname,
  user: "root",
  password: "", 
  database: "KatuAndArevHotelRest"
});

// pool.query("SELECT * FROM categories", function(err, res, fields){
//   if (err) console.log(err);
//   else{
//     console.log(res);
//   }
// })

// app.listen(3000, () =>{
//   console.log(`Server started: http://${hostname}:${port}`)
// })


app.get('/', (req, res) =>{
  res.render('home')

})

app.get('/bronroom', (req, res) =>{
  res.render('BronRoom')
})

app.get('/contact', (req, res) =>{
  res.render('Contact')

})

app.get('/excursions', (req, res) =>{
  res.render('excursions')

})

app.get('/gallery', (req, res) =>{
  res.render('Gallery')

})

app.get('/menuCafe', (req, res) =>{
  res.render('menuCafe')

})

app.get('/privacy-policy', (req, res) =>{
  res.render('privacy-policy')

})

app.get('/terms-conditions', (req, res) =>{
  res.render('terms-conditions')

})


app.get("/:productId", function (req, ress) {
  console.log(req.params.productId.substring(req.params.productId.length - 1)) //.substr(productId.length - 1)
  if(req.params.productId != "favicon.ico"){
    pool.query(`SELECT * FROM products WHERE id = ${req.params.productId.substring(req.params.productId.length - 1)}`,function(err, res, fields){
      if (err) console.log(err);
      else{
        console.log("res_length: " + res.length);
        console.log(res[0].image_array.length);
        // socket.emit('loadProductsItems_client', res)
        ress.render('productsPage', { title_name: res[0].name_product, resbd: res[0] })
        // res.render(__dirname + "/views/layouts/main.html", {name:name});
      }
    })
    // res.send("productId: " + req.params["productId"])
  }
  
});

io.on('connection', socket => {
  console.log(socket.id) 

  socket.on('loadCategoryItems_server', function (url_site) {
    if(url_site == "BronRoom"){
      pool.query("SELECT * FROM categories", function(err, res, fields){
        if (err) console.log(err);
        else{
          console.log(res);
          console.log(res.length);
          // InsterCategory(res.length, res[0]);
          socket.emit('loadCategoryItems_client', res)
          console.log('sended')
        }
      })
              
     
      //   $sql = "SELECT * FROM magazine";
        
      //   $result = mysqli_query($db,$sql);
      //   for($i = 0;$i < mysqli_num_rows($result); $i++) {
      //     $goods[] = mysqli_fetch_array($result);
      //   }
        
      //   return $goods;
      // }
    
      pool.query("SELECT * FROM products WHERE parent_id = 2",function(err, res, fields){
          if (err) console.log(err);
          else{
            console.log(res.length);
            socket.emit('loadProductsItems_client', res)
          }
      })
    }
  })
  

  socket.on('Load_Products_FromCategory_server', function(url_site, category){
    // if(url_site == "BronRoom"){
      pool.query("SELECT * FROM products WHERE parent_id =" + category,function(err, res, fields){
          if (err) console.log(err);
          else{
            socket.emit('loadProductsItems_client', res)
          }
      })
    // }
  })
})


server.listen(3000)

// io.of("/bronroom").on("connection", function (socket) {
//   // here are connections from /new
//     pool.query("SELECT * FROM categories", function(err, res, fields){
//     if (err) console.log(err);
//     else{
//       console.log(res);
//       console.log(res.length);
//       // InsterCategory(res.length, res[0]);
//       socket.emit('loadCategoryItems', res[0])
//       console.log('sended')
//     }
//   })
// });



