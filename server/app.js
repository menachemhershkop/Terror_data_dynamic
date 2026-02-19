import express from 'express';
import cors from 'cors';
import {readcsv, random} from './db/data.js';
import fs from 'fs';


const app = express();
app.use(express.json());
app.use(cors());
const terrorData =random(await readcsv())


app.get('/data', (req,res)=>{
    res.send(terrorData)
})

app.post('/score', (req,res)=>{
    const {score} = req.body;
    const currect = fs.readFileSync('server/score/score.json' , 'utf-8');
    const data = JSON.parse(currect)
    
    let answerScore =Number(data.score)+Number(score);

    fs.writeFileSync('server/score/score.json',JSON.stringify({date:new Date().getDate(), score:answerScore}))
    console.log(data.score);
    res.send(answerScore)
})

app.listen(8000, ()=>{
    console.log('listining...');
    
})