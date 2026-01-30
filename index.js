import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";


dotenv.config();
const PORT = 3000;
const DBURL = process.env.DB_URL;


const server = express();
server.use (express.json());
server.use (cors());


mongoose
.connect(DBURL)
.then(()=> console.log("database connected successfully"))
.catch((error)=> console.error("error connecting to database", error));



const itemSchema = new mongoose.Schema({
  productName: String,
  quantity: Number,
  price: Number,
  deliveryfee: Number,

});


const invoiceSchema = new mongoose.Schema({
  companyName: String,
  date: {
    type: Date,
    default: Date.now,
  },
  customerName: String,
  address: String,
  emailAddress: String,
  deliveryFee: Number,
  subtotal: Number,
  grandTotal: Number,
  item: [itemSchema],
});


const Invoice = mongoose.model ("Invoice", invoiceSchema);



server.get("/invoice", async (req, res) => {
  try {
    const invoice = await Invoice.find();
    res.status(200).json(invoice)
  } catch (error) {
    res.status(500).json({
      error: error.message
    })
    
  }
})

server.post("/invoice", async (req, res) => {
  try {
    const invoice = await Invoice.create(req.body);
    res.status(201).json(invoice);
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
});


server.listen(PORT, ()=>console.log(`server is running at http://127.0.0.1:${PORT}`),);