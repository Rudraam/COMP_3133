var express = require('express');
var router = express.Router();
const bodyParser = require('body-parser');

// Configure body-parser middleware
router.use(bodyParser.json());
router.use(bodyParser.urlencoded({ extended: true }));

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

/* POST users route */
router.post('/', (req, res) => {
    console.log(req.body);
    res.send('POST received!');
});

module.exports = router;
