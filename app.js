import express from 'express'
import { prisma } from './database/prisma.js';

const app = express();
app.use(express.json());
app.use(express.urlencoded({extend: true}));
app.use(express.static('public'));

app.listen(3000, ()=>{
    console.log("http://localhost:3000");
})