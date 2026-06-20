const express = require('express');
const app = express();
app.use(express.json());

let books = [
    {id: 1, title: "Oliver Twist" , genre:"sadness" , price: 20},
    {id: 2, title: "Tales of Two Cities" , genre:"sadness" , price: 30},
    {id: 3, title: "Harry Potter" , genre:"fantasy" , price: 50}
];

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
 
const asynchandler = fn =>(req, res, next) => (
    Promise.resolve(fn(req,res,next).catch(next))
)

const checkRandomError = () => {
    if (Math.random()< 0.2){
       throw new Error("the opration faild");
     }};


app.get('/books', asynchandler(async (req, res) => {
await delay (1000);
checkRandomError();
res.json(books);
}));

app.get('/books/:id',asynchandler(async(req, res)=>{
 await delay(1000);
 checkRandomError();
 
const book = books.find(book => book.id === parseInt(req.params.id));
if(!book){
    const error = new Error("The book is not found!");
    error.status = 404;
    throw error;
}
res.json(book);
}));

app.post('/books', asynchandler(async(req, res)=>{
 await delay(1000);
 checkRandomError();
 const{title, genre, price} = req.body;
 if(!title || !genre || !price){
    const error = new Error("Title , genre or price are required");
    error.status = 400;
    throw error;
 }
 const Newbook = {
    id: books.length > 0 ? books[books.length - 1].id + 1 : 1,
    title,
    genre,
    price: Number(price)
};
books.push(Newbook);
res.status(201).json(Newbook);
}));

app.use ((err,req, res, next)=>{
    const statusecode = err.status || 500;
    res.status(statusecode).json({
        status:"error",
        statusCode: statusecode,
        message: err.message || "something went wrong",
    });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

