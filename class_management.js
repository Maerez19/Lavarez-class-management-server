const express = require('express');
const app = express();
const PORT = 3000;

app.get('/',(req,res)=>{
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Class Management</title>
    <style>
        body {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            font-family: Arial, sans-serif;
            background-color: rgb(245, 241, 243);
            text-align: center;
        }
        .maintenance-message {
            background: rgb(250, 157, 188);
            padding: 40px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(206, 5, 72, 0.973);
            max-width: 500px;
            width: 80%;
        }
        h1 {
            color: #0a0101;
            margin-bottom: 20px;
        }
        p {
            color: #f50b93;
            line-height: 1.5;
            margin-bottom: 15px;
        }
    </style>
</head>
<body>
    <div class="maintenance-message">
        <h1>Class Management</h1>
    </div>
</body>
</html>


        `);


    });

app.listen(PORT, ()=>{
    console.log('Server is running on http://localhost:${PORT}');

    });