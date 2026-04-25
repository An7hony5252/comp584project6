const net = require('net');

function formatDate(date) {
  function zeroFill(num) {
    return num < 10 ? '0' + num : num;
  }

  return date.getFullYear() + '-' +
    zeroFill(date.getMonth() + 1) + '-' +
    zeroFill(date.getDate()) + ' ' +
    zeroFill(date.getHours()) + ':' +
    zeroFill(date.getMinutes());
}

const server = net.createServer(function (socket) {
  socket.end(formatDate(new Date()) + '\n');
});

server.listen(process.argv[2]);