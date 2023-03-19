module.exports = (sequelize, Sequelize) => {
    const Nfts = sequelize.define("nfts", {
        name: {
            type: Sequelize.STRING,
        },
        tokenId: {
            type: Sequelize.INTEGER,
        },
        price: {
            type: Sequelize.INTEGER,
        },
        instock: {
            type: Sequelize.INTEGER,
        },
        image: {
            type: Sequelize.STRING,
        }
    }, {
        timestamps: false
    });
    return Nfts;
}