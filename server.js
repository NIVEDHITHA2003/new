const http = require('http')
let data = []

http.createServer((req, res) => {
    if (req.method == 'POST') {
        let body = ""
        req.on('data', chunk => {
            body += chunk
        })
        req.on('end', () => {
            let finalData = JSON.parse(body)
            data.push(finalData)
            console.log(data)
            res.statusCode = 200
            res.end("Data inserted")
        })
    }
    else if (req.method == 'GET') {
        if (req.url === '/getStudentByRollNo') {
            let body = ""
            req.on('data', chunk => {
                body += chunk
            })
            req.on('end', () => {
                if (body) {
                    let parsed = JSON.parse(body)
                    if (parsed.rollno) {
                        let result = data.find(s => s.rollno === parsed.rollno)
                        res.statusCode = 200
                        res.end(JSON.stringify(result || {}))
                        return;
                    }
                }
                res.end(JSON.stringify(data)) 
            });
        } else {
            res.end(JSON.stringify(data));
        }
    }
    else if (req.method === 'DELETE') {
        let body = ""
        req.on('data', chunk => {
            body += chunk
        });
        req.on('end', () => {
            let parsed = JSON.parse(body);
            let index = data.findIndex(s => s.rollno === parsed.rollno);
            if (index > -1) {
                data.splice(index, 1);
            }
            console.log(data);
            res.end('Data Deleted');
        });
    }
    else if (req.method == 'PUT') {
        let body = "";
        req.on('data', chunk => {
            body += chunk;
        });
        req.on('end', () => {
            let parsed = JSON.parse(body)
            let index = data.findIndex(s => s.rollno === parsed.rollno);
            if (index > -1) {
                data[index] = parsed;
            }
            console.log(data);
            res.end('Data Updated');
        });
    }
}).listen(3000);
