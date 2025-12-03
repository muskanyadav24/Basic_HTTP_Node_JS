const http = require('http');
const fs = require('fs');

function lodPage(filename, res) {
    fs.readFile(filename, "utf-8", (error, data) => {
        if (error) {
            res.write("Error loading Page.");
            return res.end();
        }
        console.log("File Name:", filename);
        res.end(data);
    });
}

const app = http.createServer((req, res) => {

    if (req.url === "/" || req.url === "/home") {
        lodPage("./pages/home.html", res);
    }
    else if (req.url === "/about") {
        lodPage("./pages/about.html", res);
    }
    else if (req.url === "/service") {
        lodPage("./pages/service.html", res);
    }
    else {
        res.end("Not found...");
    }

});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});
