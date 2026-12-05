const express = require('express')

const dotenv = require('dotenv')
const { MongoClient } = require('mongodb');
const bodyParser = require('body-parser');
const cors = require('cors')
dotenv.config()

const app = express()
app.use(cors())
app.use(bodyParser.json())
// Connection URL
const url = 'mongodb://127.0.0.1:27017/';
const client = new MongoClient(url);
// Database Name

const dbName = 'PassOP';
const port = 3000
client.connect();
// connect to the database
app.get('/',  async (req, res) => {
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.find({}).toArray();
  res.json(findResult)
})
// save data to mongodb
app.post('/',  async (req, res) => {
  const Password = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.insertOne(Password)
  res.send({success: true, message: 'Data inserted successfully', data: findResult})
})
// delete a password by id in mongodb
const { ObjectId } = require("mongodb");

app.delete("/", async (req, res) => {
  const { id } = req.body;
  const db = client.db(dbName);
  const collection = db.collection("passwords");

  const result = await collection.deleteOne({ _id: new ObjectId(id) });

  res.send({ success: true, message: "Data deleted", data: result });
});

app.put("/", async (req, res) => {
  const { id, Website, Username, Password } = req.body;
  const db = client.db(dbName);
  const collection = db.collection("passwords");

  const result = await collection.updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        Website,
        Username,
        Password
      }
    }
  );

  res.send({ success: true, message: "Password updated", data: result });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})