
const http = require('http');

function gcd(a, b) {
    while (b !== 0n) {
        [a, b] = [b, a % b];
    }
    return a;
}

const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');

    const x = url.searchParams.get('x');
    const y = url.searchParams.get('y');

    let result = 'NaN';

    if (
        x !== null &&
        y !== null &&
        /^\d+$/.test(x) &&
        /^\d+$/.test(y) &&
        BigInt(x) > 0n &&
        BigInt(y) > 0n
    ) {
        const a = BigInt(x);
        const b = BigInt(y);

        result = String((a / gcd(a, b)) * b);
    }

    res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8'
    });

    res.end(result);
});

server.listen(process.env.PORT || 3000, () => {
    console.log('Server is running');
});
