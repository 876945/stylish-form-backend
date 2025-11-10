// server.js
const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// ✅ 1. Serve static files (HTML, CSS)
app.use(express.static(path.join(__dirname, "public")));

// ✅ 2. Parse form data
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ 3. Route for form submission
app.post("/submit", (req, res) => {
    const { firstname, lastname, pwd, sex, subject, user, Stream } = req.body;

    const data = `
First Name: ${firstname || "-"}
Last Name: ${lastname || "-"}
Password: ${pwd || "-"}
Gender: ${sex || "-"}
Subject: ${subject || "-"}
Username: ${user || "-"}
Stream: ${Stream || "-"}
---------------------------
`;

    fs.appendFile("formdata.txt", data, (err) => {
        if (err) {
            console.error("❌ Error saving data:", err);
            res.send("Error saving data.");
        } else {
            console.log("✅ Data saved successfully!");
            res.send("<h2>✅ Form Submitted Successfully!</h2><a href='/'>Go Back</a>");
        }
    });
});

// ✅ 4. (Optional) Default route for homepage
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ✅ 5. Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
