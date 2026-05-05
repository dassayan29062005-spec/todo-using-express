const express = require('express');

const app= express();
app.use(express.json());

const list=['sayan','Arijit','messi'];
const port = 8082;
app.get('/',(req,res)=>{
    res.status(200).send('Home page!!');
})

app.get('/todos',(req,res)=>{
    res.status(200).send(list.toString());
});

app.post('/todos',(req,res)=>{
    
    let newtodo =req.body.item;
    list.push(newtodo);
    res.status(201).send({
        message: "task added"
    })
});

app.delete('/todos',(req,res)=>{
    const itemdel= req.body.item;
    list.find((elem,index)=>{
        if(itemdel===elem){
            list.splice(index,1);
        }

    });
    res.status(200).send(req.body.item);
});

app.put('/todos/:id',(req,res)=>{
    const id = parseInt( req.params.id);
    const item=req.body.item;
    if(id<1 || id>=list.length){
        return res.status(400).send("Id not found");
    }
    list[id-1]=item;

    res.status(200).json({
        data:list.toString(),
        message:"data updated"
    })
})

app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
    
})
