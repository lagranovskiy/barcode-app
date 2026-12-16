function requireHTTPS(req, res, next) {
  // Heroku setzt 'x-forwarded-proto'. Lokal fehlt der Header, dort bleibt es bei http.
  const proto = req.get('x-forwarded-proto');
  if (proto && proto !== 'https') {
      return res.redirect('https://' + req.get('host') + req.url);
  }
  next();
}
const express = require('express');
const app = express();
app.use(requireHTTPS);

app.use(express.static('./dist/barcode-app'));

app.get('/*', function(req, res) {
  res.sendFile('index.html', {root: 'dist/barcode-app/'});
});

app.listen(process.env.PORT || 8080);
