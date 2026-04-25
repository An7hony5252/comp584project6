const http = require('http');

const results = [];
let count = 0;

function getUrl(index) {
  http.get(process.argv[index + 2], function (res) {
    res.setEncoding('utf8');

    let data = '';

    res.on('data', function (chunk) {
      data += chunk;
    });

    res.on('end', function () {
      results[index] = data;
      count++;

      if (count === 3) {
        console.log(results[0]);
        console.log(results[1]);
        console.log(results[2]);
      }
    });
  });
}

getUrl(0);
getUrl(1);
getUrl(2);