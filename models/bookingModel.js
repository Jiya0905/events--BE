let { MongoClient, ObjectId } = require("mongodb");

let url = process.env.MONGO_URL;
let addBooking = (obj, res)=> // obj is the data send by frontend 
{
    let client = new MongoClient(url);
    client.connect()
    let db = client.db("mern")
    let collec = db.collection("events"); // collection cha maghacha yeil manje db
    collec.insertOne(obj)
    .then ((result)=> res.send(result))
    .catch ((err)=> res.send(err)) //ithye alert wala nahi yenar karan aapn frontend madhe nahi aahot backend madhe aahot tar direst err use hoil 
    .finally(()=> client.close());  //he client la close karel 
}

let getAllBooking=(res)=>
{
    let client = new MongoClient(url);
    client.connect()
    let db = client.db("mern")
    let collec= db.collection("events");
    collec.find().toArray()

    .then ((result)=> res.send(result))
    .catch ((err)=> res.send(err))  
    .finally(()=> client.close());
}

let updateBooking = (id, data, res)=>
{
   let client = new MongoClient(url);
    client.connect()
    let db = client.db("mern")
    let collec= db.collection("events");
    collec.updateOne({_id: new ObjectId(id)}, {$set: data})  // id update karay sathi pahile id milavi lagel tar new ObjectId vaparto and update karay sathi $set vaparto

    .then ((result)=> res.send(result))
    .catch ((err)=> res.send(err))  
    .finally(()=> client.close()); 
}

let deleteBooking = (id, res)=>{
    let client = new MongoClient(url);
    client.connect()
    let db = client.db("mern")
    let collec= db.collection("events");
    collec.deleteOne({_id: new ObjectId(id)})  

    .then ((result)=> res.send(result))
    .catch ((err)=> res.send(err))  
    .finally(()=> client.close()); 
}



module.exports = { addBooking, getAllBooking, updateBooking, deleteBooking };




// to connect code with mongodb we need client in database with collection 
// mongodb datsbase- collection , sql database - table
// code and mongodb cha connection client karel 