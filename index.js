const mongoose = require('mongoose');
  
mongoose.connect('mongodb://127.0.0.1:27017/test');


main()
.then(() => {
    console.log("connection succesfull");
    
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

}

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
})



const User = mongoose.model("User", userSchema);



User.findByIdAndDelete("68e92b1ce0668fb8d70ad533").then((res) => {
  console.log(res);
  
});


// User.deleteMany({age: {$gt: 48}}, ).then((res) => {
//   console.log(res);
  
// });


// User.findOneAndUpdate({name: "dhoni"}, {age: 70},{new: true}) 
// .then((res) => {
//   console.log(res);
  
// })
// .catch((err) => {
//   console.log(err);
  
// })


// User.updateMany({age: {$gt: 48} }, {age: 60})
//  .then ((res) => {
//   console.log(res);
// }) 
// .catch((err) => {
//   console.log(err);
  
// });


// User.findById( '68e8ef7e36514dabf4934145')
// .then((res) => {
//   console.log(res);
// }).catch(( err) => {
//   console.log(err);
  
// })


// User.insertMany([  
//   {name: "tony", email: "tony@gmail.com", age:50},
//   {name: "dhoni", email: "dhni@gmail.com", age:30},
//   {name: "harshit", email: "harshit@gmail.com", age:25},
// ]).then((res) => {
//   console.log(res);
  
// });



// const User2 = new User ({
//   name: "harshit",
//   email: "harshit07@yahoo.in",
//   age: 40,
// });

// User2
// .save()
// .then ((res) => {
//   console.log(res);
  
// })
// .catch((err) => {
//   console.log(err);
  
// });