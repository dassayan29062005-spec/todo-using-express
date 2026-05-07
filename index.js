const express = require('express');

const app= express();
app.use(express.json());

const list=['sayan','Arijit','6messi'];
const port = 8082;
app.get('/',(req,res)=>{
    res.status(200).send('Home page!!');
})

app.get('/todos',(req,res)=>{
    res.status(200).json({
    status: "success",
    data: list
});
});

app.post('/todos',(req,res)=>{
    
    if (!req.body.item) {
    return res.status(400).json({
        status: "error",
        message: "Item is required"
    });
}
    
    let newtodo =req.body.item;

    
    list.push(newtodo);


    res.status(201).send({
        status: "success",
        message: "task added",
        data:list
    })
});

app.delete('/todos/:id',(req,res)=>{
    const id=parseInt(req.params.id);
   if(id<1 || id>list.length){
        return res.status(404).json({
    status: "error",

    message: "Item not found"
});
    }
       list.splice(id-1,1);

    
    res.status(200).json({
        message:"deleted",
        data:list.toString()
    })
});

app.put('/todos/:id',(req,res)=>{
    const id = parseInt( req.params.id);
    const item=req.body.item;

if (!item ) {
    return res.status(400).json({
        status: "error",
        message: "Item is found"
    });
}
    
    if(id<1 || id>list.length){
        return res.status(400).json({
    status: "error",
    message: "Item not found"
});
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
