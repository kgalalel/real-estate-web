const db = require("./db");
const bcrypt = require("bcrypt");


async function createAdmin(){

    const email = "admin@dwellosophy.co.za";
    const password = "Admin123";


    try {

        const hashedPassword = await bcrypt.hash(password,10);


        await db.query(
            `
            INSERT INTO admins(email,password)
            VALUES (?,?)
            `,
            [
                email,
                hashedPassword
            ]
        );


        console.log("✅ Admin created successfully");

    } catch(err){

        console.log("❌ Error:");
        console.log(err);

    }

    process.exit();

}


createAdmin();