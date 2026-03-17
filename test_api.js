
const https = require('https');

https.get('https://api.everrest.educata.dev/shop/products/all?page_size=1', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const products = JSON.parse(data).products;
    if (products.length > 0) {
      console.log('Keys:', Object.keys(products[0]).join(', '));
      console.log('_id:', products[0]._id);
      console.log('id:', products[0].id);
    }
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});
