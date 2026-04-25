const http = require('http');

http.get(process.argv[2], function (response) {
  response.setEncoding('utf8');

  let fullData = '';

  response.on('data', function (chunk) {
    fullData += chunk;
  });

  response.on('end', function () {
    console.log(fullData.length);
    console.log(fullData);
  });

  response.on('error', function (err) {
    console.error(err);
  });
});