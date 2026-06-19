const express = require('express');
const cors = require('cors');
const db = require('./db'); // This imports your clean db.js file setup
const bcrypt = require("bcrypt");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// 1. SIMPLE HOME TEST ROUTE
app.get('/', (req, res) => {
  res.send('Dwellosophy API Server is Online!');
});

// 2. SUBMIT NEW PROPERTY ROUTE
app.post('/api/properties', async (req, res) => {
  try {
    const { title, propertyType, listingType, province, city, price, bedrooms, bathrooms, description, agentId } = req.body;
    const detailedDescription = `Bedrooms: ${bedrooms} | Bathrooms: ${bathrooms} \n\n ${description}`;

    const sql = `INSERT INTO Properties (agent_Id, title, description, property_type, price, address, city, province, postal_code, status) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'available')`;
    
    const [propertyResult] = await db.query(sql, [
      agentId || 1, title, detailedDescription, propertyType, price, city, city, province, '0000'
    ]);

    res.status(201).json({ message: "Property created successfully!", propertyId: propertyResult.insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. DATABASE INITIALIZATION LOGIC (Built in the cloud)
async function initializeDatabase() {
  try {
    console.log("Checking and syncing Dwellosophy tables on Aiven Cloud...");

    await db.query(`
      CREATE TABLE IF NOT EXISTS User (
        user_Id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) NOT NULL UNIQUE,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        full_name VARCHAR(255) NOT NULL,
        phone_number VARCHAR(20),
        user_type ENUM('buyer', 'agent', 'admin') NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS Agents (
        agent_Id INT AUTO_INCREMENT PRIMARY KEY,
        user_Id INT NOT NULL,
        agency_name VARCHAR(255),
        license_number VARCHAR(100),
        phone_number VARCHAR(20),
        bio TEXT,
        FOREIGN KEY (user_Id) REFERENCES User(user_Id) ON DELETE CASCADE
      )
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS Properties (
        property_Id INT AUTO_INCREMENT PRIMARY KEY,
        agent_Id INT NOT NULL,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        property_type VARCHAR(100) NOT NULL,
        price INT NOT NULL,
        address VARCHAR(255) NOT NULL,
        city VARCHAR(100) NOT NULL,
        province VARCHAR(100) NOT NULL,
        postal_code VARCHAR(20) NOT NULL,
        status ENUM('available', 'sold', 'rented') DEFAULT 'available',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (agent_Id) REFERENCES Agents(agent_Id) ON DELETE CASCADE
      )
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS Favourites (
        favourite_Id INT AUTO_INCREMENT PRIMARY KEY,
        user_Id INT NOT NULL,
        property_Id INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_Id) REFERENCES User(user_Id) ON DELETE CASCADE,
        FOREIGN KEY (property_Id) REFERENCES Properties(property_Id) ON DELETE CASCADE,
        UNIQUE KEY unique_favourite (user_Id, property_Id)
      )
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS Listing_Photos (
        photo_Id INT AUTO_INCREMENT PRIMARY KEY,
        property_Id INT NOT NULL,
        photo_url TEXT NOT NULL,
        is_featured BOOLEAN DEFAULT FALSE,
        FOREIGN KEY (property_Id) REFERENCES Properties(property_Id) ON DELETE CASCADE
      )
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS Appointments (
        appointment_Id INT AUTO_INCREMENT PRIMARY KEY,
        property_Id INT NOT NULL,
        user_Id INT NOT NULL,
        agent_Id INT NOT NULL,
        appointment_date DATETIME NOT NULL,
        status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
        FOREIGN KEY (property_Id) REFERENCES Properties(property_Id) ON DELETE CASCADE,
        FOREIGN KEY (user_Id) REFERENCES User(user_Id) ON DELETE CASCADE,
        FOREIGN KEY (agent_Id) REFERENCES Agents(agent_Id) ON DELETE CASCADE
      )
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS Inquiries (
        inquiry_Id INT AUTO_INCREMENT PRIMARY KEY,
        property_Id INT NOT NULL,
        user_Id INT NOT NULL,
        message TEXT NOT NULL,
        inquiry_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status ENUM('unread', 'read', 'replied') DEFAULT 'unread',
        FOREIGN KEY (property_Id) REFERENCES Properties(property_Id) ON DELETE CASCADE,
        FOREIGN KEY (user_Id) REFERENCES User(user_Id) ON DELETE CASCADE
      )
    `);

    console.log("✅ All 7 tables successfully created and configured on Aiven!");
  } catch (error) {
    console.error("❌ Database table generation failed:", error.message);
  }
}

// 4. START SERVER AND LOCK PROCESS OPEN IMMEDIATELY
app.listen(3000, async () => {
  console.log('🚀 Web Server successfully started on http://localhost:3000');
  // Run database synchronization AFTER the port loop locks open
  await initializeDatabase();
});


// ADMIN LOGIN ROUTE HERE
app.post("/admin-login", async (req,res)=>{

    console.log("ADMIN LOGIN HIT");

    const {email,password} = req.body;

    console.log(email);


    try {

        const [rows] = await db.query(
            "SELECT * FROM admins WHERE email=?",
            [email]
        );


        console.log(rows);


        if(rows.length === 0){

            return res.json({
                success:false,
                message:"Admin not found"
            });

        }


        const admin = rows[0];


        const match = await bcrypt.compare(
            password,
            admin.password
        );


        if(!match){

            return res.json({
                success:false,
                message:"Wrong password"
            });

        }


        res.json({
            success:true,
            redirect:"admin-dashboard.html"
        });


    } catch(error){

        console.log("REAL ERROR:");
        console.log(error);


        res.json({
            success:false,
            message:error.message
        });

    }

});

// KEEP THIS LAST

app.listen(3000, async () => {

 console.log(
 "🚀 Web Server successfully started on http://localhost:3000"
 );

 await initializeDatabase();

});




