import express from 'express';
import { prisma } from './database/prisma.js';
import { z } from 'zod'

const app = express();
app.use(express.json());
// app.use(express.urlencoded({extend: true}));
// app.use(express.static('public'));

//middleware


//auth
app.post('/auth/reg', async (req, res)=>{
    const userObj = z.object({
        name: z.string().min(3),
        password: z.string().min(5)
    });
    const {success, data, error} = userObj.safeParse(req.body);
    if(!success){
        return res.json({status: "fail", message: error});
    }
    console.log(data);
    const newUser = await prisma.user.create({
        data: {
            name: data.name,
            password: data.password
        }
    })
    if(!newUser){
        return res.json({status: "fail", message: 'failed to create user'});
    }
    return res.json({status: success, data: newUser});
})

app.get("/auth/sign-in/:id", async (req, res) =>{
    const idObj = z.object({
        id: z.string()
    })
    const {success, data, error} = idObj.safeParse({id: req.params.id});
    if(!success){
        return res.json({status: "fail", message: error});
    }
    const user = await prisma.user.findUnique({
        where:{
            id: data.id
        }
    })
    if(!user){
        return res.json({status: "fail", message: "user not found"})
    }
    return res.json({status: 'success', data: user});
})

//todo

//done

app.listen(3000, ()=>{
    console.log("http://localhost:3000");
})