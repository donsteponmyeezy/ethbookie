const config = require("../config/config")
const Sequelize = require("sequelize");
const sequelize = new Sequelize(config.DB, config.DB_USER, config.DB_PASSWORD, {
    host: config.DB_HOST,
    dialect: config.dialect,
    operatorsAliases: false,
    pool: {
        max: config.pool.max,
        min: config.pool.min,
        acquire: config.pool.acquire,
        idle: config.pool.idle
    },
    logging: false
})

const db = {}
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.deposits = require("./deposit.model")(sequelize, Sequelize);
db.nfts = require('./nft.model')(sequelize, Sequelize);
db.nftpayouts = require('./nftpayout.model')(sequelize, Sequelize);
//db.wallets = require('./wallet.model')(sequelize, Sequelize);


module.exports = db;