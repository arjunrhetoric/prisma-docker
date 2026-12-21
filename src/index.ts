import express from "express";

const app = express();
const prismaClient = new PrismaClient();



app.get("/", async (req, res) => {

  const data =   await prismaClient.user.findMany();
    res.json(
        { 
            data : data
        });
});

app.post("/", async (req, res) => {

       await prismaClient.user.create({
        email : Math.random().toString,
        name : Math.random().toString
    })
    res.json( 
        {
            message: "post endpoint"
        }
    )
})

app.listen(3000, () => { 
    console.log("Server is running on port 3000");
})

