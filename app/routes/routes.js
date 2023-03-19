module.exports = app => {
    const controllers = require("../controllers/controllers");
    const deposits = require('../controllers/depositController');
    const withdraws = require('../controllers/withdrawController');
    var router = require("express").Router();

    router.get('/', withdraws.findAll);
    router.post('/buynft', withdraws.buyNft)
    router.post('/deposits', deposits.deposits);
    router.post('/login', controllers.login)
    router.post('/account', controllers.user)
    app.use('/api/nfts', router)
}