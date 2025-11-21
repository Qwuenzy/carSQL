import { PGlite } from "@electric-sql/pglite";
import fs from "node:fs/promises"
import { console } from "node:inspector";


async function Cars(){
    const db = new PGlite()
    await db.exec(`
        CREATE TABLE IF NOT EXISTS Cars(
        id SERIAL PRIMARY KEY,
        brand TEXT,
        model TEXT,
        year INTEGER,
        price INTEGER,
        color TEXT.
        condition INTEGER,
        sold BOOLEAN
        );
    INSERT INTO Cars (brand,model,year,price,color,condition,sold)
    VALUES 
("ford","mustang","1965","45000","white","3","false")
("chevrolet","camaro","1970","52000","red","4","true")
("toyota","corolla","2018","15000","silver","5","false")
("honda","civic","2020","18000","blue","5","true")
("bmw","x5","2017","32000","black","4","false")
("audi","a4","2019","28000","white","5","false")
("mercedes","c300","2016","27000","grey","4","true")
("tesla","model 3","2021","35000","black","5","false")
("lexus","rx350","2015","24000","gold","4","true")
("nissan","altima","2014","9000","silver","3","false")
("kia","sportage","2019","17000","blue","5","false")
("hyundai","elantra","2016","10000","red","4","true")
("volkswagen","golf","2018","16000","white","5","true")
("porsche","911","2012","68000","yellow","4","false")
("jeep","wrangler","2015","25000","green","4","true")
`)
const query = fs.readFileSync('query.sql', 'utf8')
const response = await db.query(query)

console.clear()
console.table(response.rows)
}

Cars()