const express = require('express');
const multer  = require('multer');
const path = require('path');
const app = express();

// 1. Files ko computer ke folder mein save karne ki settings
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './'); // Aap ki uploaded file isi folder mein save hogi
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname); // File ka asli naam rahega
    }
});
const upload = multer({ storage: storage });

// 2. HTML files ko browse karne ke liye permission
app.use(express.static('./'));

// Naya function: File save karega aur wapis page par redirect kar dega
app.post('/upload-file', upload.single('myFile'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('Koi file select nahi ki gayi.');
    }
    // File save karne ke baad wapis secret.html page par bhej dega
    res.redirect('/secret.html');
});


// Render server khud port assign karta hai, agar na ho to 3000 use karega
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

