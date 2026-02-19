import csv from 'async-csv';

import fs from 'fs/promises';

async function readcsv(){
    
    const csvString = await fs.readFile('server/db/terrorData.csv', 'utf-8');
    const rows = await csv.parse(csvString, {columns:true});

    // console.log(rows);
    return rows
};
// readcsv().then(data => console.log(data)
// );

function random(arr){
    let list=[];
    for (let i=0;i<50; i++){
        let min = 0;
        let max = 3998;
        let random = Math.floor(Math.random() * (max - min + 1)) + min;
        list.push(arr[random])
    }
    return list
}
// console.log(random(await readcsv()).length)

export {readcsv, random}

