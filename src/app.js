const express = require('express')

const app = express()  // create our new web server  


// for handling request   


// app.use("/test", (req, res) => {
//     res.send('Hello from the test route!')
// })

app.use("/", (req, res) => {
    res.send('Namaste from the  slash server')
})   

app.use("/test", (req, res) => {
    res.send('Hello from the test!')
})


// routing order is still very important 

app.use("/hello",(req, res) => {
    res.send('Hello from the server!')
}) 

app.use("/hello/2", (req, res) => {
    res.send('Abrakadabra!')
})

app.listen(3000, () => {
    console.log('sever is successfully listening on port 3000...')
}) // app sever is listening on the port (3000)