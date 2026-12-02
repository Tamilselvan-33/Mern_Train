// const os = require('os');

// // console.log(os.platform());
// // console.log(os.freemem());
// // console.log(os.hostname());



// const fs = require('fs');
// d
// fs.writeFile('read.txt', 'Hello World!', (err) => {
//   if (err) {
//     console.error('Error creating file:', err);
//     return;
//   }
//   console.log('File created successfully!');

//   fs.readFile('read.txt', 'utf8', (readErr, data) => {
//     if (readErr) {
//       console.error('Error reading file:', readErr);
//       return;
//     }
//     console.log('File contents:', data);
//   });
// });



// fs.appendFile('read.txt', '\nAppended text.', (appendErr , data) => {
//   if (appendErr) {
//     console.error('Error appending to file:', appendErr);
//     return;
//   }
//     console.log('Text appended successfully!');
//   });


//   fs.unlink('read.txt', (unlinkErr) => {
//     if (unlinkErr) {
//       console.error('Error deleting file:', unlinkErr);
//       return;
//     }
//     console.log('File deleted successfully!');
//   });


// print line
// console.log("---------------------------------");

// const http = require('http');
// const fs = require('fs');
// const path = require('path');

// const PORT = 3000;
// const server = http.createServer((req, res) => {

//     // if(req.url === '/'){
//     //     res.end("Welcome to the Landing Page");
//     // }

//     console.log(req.url);
//     if (req.url === '/home') {
//         res.writeHead(200, { 'content-type': 'text/html' });

//         const filePath = path.join(__dirname, 'Home.html');

//         console.log(__dirname);
//         console.log(filePath);


//         fs.readFile(filePath, 'utf8', (err, data) => {
//             if (err) {
//                 res.writeHead(500, { 'content-type': 'text/html' });
//                 res.end("<h1>Internal Server Error</h1>");
//             } else {
//                 res.end(data);
//             }
//         });
//     }
//     else if (req.url === '/contact') {
//         res.writeHead(200, { 'content-type': 'text/html' });
//         res.end("<h1>Welcome to the Contact Page</h1>");
//     }
//     else if (req.url === '/about') {
//         res.writeHead(200, { 'content-type': 'text/html' });
//         res.end("<h1>Welcome to the About Page</h1>");
//     }
//     else if (req.url === '/products') {
//         const product = [
//             {
//                 prod_id: 100, 
//                 prod_name: "Mobile"
//             },
//             {
//                 prod_id: 101,
//                 prod_name: "Laptop"
//             }
//         ];

//         res.writeHead(200, { 'content-type': 'application/json' })

//         res.end(JSON.stringify(product));
//     }
//     else {
//         res.writeHead(404, { 'Content-Type': 'text/html' });
//         res.end("404 Page Not Found");
//     }

// });

// server.listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}/`);
// });



const express = require('express');
const PORT = 3000;
const server = express();

const product = [
        {
            prod_id: 100,
            prod_name: "Mobile"
        },
        {
            prod_id: 101,
            prod_name: "Laptop"
        }
    ];


server.get('/', (req, res) => {
    res.status(200).send("Welcome to the Landing Page");
})

server.get('/home', (req, res) => {
    res.status(200).sendFile(__dirname + '/Home.html');
})

server.get('/contact', (req, res) => {
    res.status(200).send("<h1>Welcome to the Contact Page</h1>");
})

server.get('/about', (req, res) => {
    res.status(200).send("<h1>Welcome to the About Page</h1>");
})

server.get('/products', (req, res) => {
    

    res.status(200).json(product);
})

server.use((req, res) => {
    res.status(404).send("404 Page Not Found");
})

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}/`);
})