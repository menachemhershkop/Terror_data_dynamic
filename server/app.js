import express from 'express';
import cors from 'cors';
import {readcsv, random} from './db/data.js';


const app = express();
app.use(express.json());
app.use(cors());
const terrorData =random(await readcsv())


console.log( terrorData.length);
