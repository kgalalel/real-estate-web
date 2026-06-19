const db = require("./db");

async function setupAdminTable(){

    console.log("Starting admin table setup...");

    try {

        await db.query(`
            CREATE TABLE IF NOT EXISTS admins(

                id INT AUTO_INCREMENT PRIMARY KEY,

                email VARCHAR(100) UNIQUE NOT NULL,

                password VARCHAR(255) NOT NULL

            )
        `);


        console.log("✅ Admin table created successfully");


    } catch(error){

        console.log("❌ Database error:");
        console.log(error);

    }


    process.exit();

}


setupAdminTable();