module.exports = (sequelize, Sequelize) => {
    const Nftpayouts = sequelize.define("nftpayouts", {
        name: {
            type: Sequelize.STRING,
        },
        tokenId: {
            type: Sequelize.INTEGER,
        },
        user: {
            type: Sequelize.STRING,
        },
        wallet: {
            type: Sequelize.STRING,
        },
        price: {
            type: Sequelize.INTEGER,
        },
        paid: {
            type: Sequelize.INTEGER,
            defaultValue: 0
        },
        signature: {
            type: Sequelize.STRING,
        },
        image: {
            type: Sequelize.STRING,
        },
        time: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW,
          }
    }, {
        timestamps: false
    });
    return Nftpayouts;
}