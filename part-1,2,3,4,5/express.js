import express from 'express';
const app = express();
//midlleware 
app.use((req, res,next) =>{
  console.log("midlleware working");
  next();//tabhi request aage forward hogi
})
app.get('/', (req, res) => {
  res.send('Home page ');
});

app.get('/profile', (req, res) => {
  res.send('hello there i am vanya');
  //return next(new Error ("error is there"))
});
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('errorrrr')
})//error handling
app.listen(4000, () => console.log('Server running on port 4000'));

