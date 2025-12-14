const router = require('express').Router();
const ctrl = require('../controllers/external.controller');

router.get('/quote', ctrl.quote);

module.exports = router;
