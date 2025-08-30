const express=require("express");
const cors=require("cors");
const{MongoClient}=require("mongodb");

const app=express();
app.use(cors());
app.use(express.json());

app.post("/save",(req,res)=>{
	const url="https://expressjs-withmongodb-1.onrender.com";
	const client=new MongoClient(url);
	const db=client.db("ss_29aug25");
	const coll=db.collection("student");
	const doc={"name":req.body.name,"company":req.body.company,"salary":req.body.salary};
	coll.insertOne(doc)
	.then(result=>res.send(result))
	.catch(error=>res.send(error));
	
});

app.listen(9000,()=>{console.log("ready @ 9000");});