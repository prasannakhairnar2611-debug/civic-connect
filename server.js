// ============================================
// CivicConnect — Express Backend Server
// ============================================

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// ===== MIDDLEWARE =====
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files from /public
app.use(express.static(path.join(__dirname, "public")));


// ===== HELPER FUNCTIONS =====

// Read data from a JSON file
function readData(filename) {
    const filePath = path.join(__dirname, "data", filename);
    try {
        const data = fs.readFileSync(filePath, "utf-8");
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
}

// Write data to a JSON file
function writeData(filename, data) {
    const filePath = path.join(__dirname, "data", filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}


// ============================================
// API ROUTES
// ============================================


// ----- 1. REGISTER -----
app.post("/api/register", (req, res) => {

    const { firstName, lastName, middleName, email, address, gender, password } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !email || !gender || !password) {
        return res.status(400).json({
            success: false,
            message: "Please fill all required fields"
        });
    }

    // Check if email already exists
    const users = readData("users.json");
    const existingUser = users.find(u => u.email === email);

    if (existingUser) {
        return res.status(400).json({
            success: false,
            message: "Email already registered"
        });
    }

    // Create new user
    const newUser = {
        id: users.length + 1,
        firstName,
        middleName: middleName || "",
        lastName,
        email,
        password,  // In production, always hash passwords!
        address: address || "",
        gender,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    writeData("users.json", users);

    console.log(`✅ New user registered: ${firstName} ${lastName} (${email})`);

    res.json({
        success: true,
        message: "Registration successful!"
    });
});


// ----- 2. LOGIN -----
app.post("/api/login", (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Please enter email and password"
        });
    }

    const users = readData("users.json");
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    console.log(`✅ User logged in: ${user.firstName} ${user.lastName}`);

    res.json({
        success: true,
        message: "Login successful!",
        user: {
            id: user.id,
            name: `${user.firstName} ${user.lastName}`,
            email: user.email
        }
    });
});


// ----- 3. SUBMIT COMPLAINT -----
app.post("/api/complaints", (req, res) => {

    const { name, email, phone, category, location, description, priority } = req.body;

    if (!name || !email || !phone || !category || !location || !description || !priority) {
        return res.status(400).json({
            success: false,
            message: "Please fill all required fields"
        });
    }

    const complaints = readData("complaints.json");

    // Generate complaint ID like CVC-1001
    const complaintId = "CVC-" + (1001 + complaints.length);

    const newComplaint = {
        id: complaintId,
        name,
        email,
        phone,
        category,
        location,
        description,
        priority,
        status: "Pending",
        createdAt: new Date().toISOString()
    };

    complaints.push(newComplaint);
    writeData("complaints.json", complaints);

    console.log(`✅ New complaint submitted: ${complaintId} — ${category}`);

    res.json({
        success: true,
        message: "Complaint submitted successfully!",
        complaintId: complaintId
    });
});


// ----- 4. GET ALL COMPLAINTS -----
app.get("/api/complaints", (req, res) => {

    const complaints = readData("complaints.json");

    res.json({
        success: true,
        count: complaints.length,
        complaints: complaints
    });
});


// ----- 5. CONTACT MESSAGE -----
app.post("/api/contact", (req, res) => {

    const { name, email, phone, complaintId, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
        return res.status(400).json({
            success: false,
            message: "Please fill all required fields"
        });
    }

    const contacts = readData("contacts.json");

    const newContact = {
        id: contacts.length + 1,
        name,
        email,
        phone: phone || "",
        complaintId: complaintId || "",
        subject,
        message,
        createdAt: new Date().toISOString()
    };

    contacts.push(newContact);
    writeData("contacts.json", contacts);

    console.log(`✅ New contact message from: ${name} — ${subject}`);

    res.json({
        success: true,
        message: "Message sent successfully!"
    });
});


// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
    console.log(`
    ╔══════════════════════════════════════╗
    ║      CivicConnect Server Running     ║
    ║                                      ║
    ║   🌐  http://localhost:${PORT}          ║
    ║                                      ║
    ╚══════════════════════════════════════╝
    `);
});
