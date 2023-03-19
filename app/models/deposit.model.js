module.exports = (sequelize, Sequelize) => {
    const Deposits = sequelize.define("deposits", {
        signature: {
            type: Sequelize.STRING,
        },
        user: {
            type: Sequelize.STRING,
        },
        wallet: {
            type: Sequelize.STRING,
        },
        paid: {
            type: Sequelize.INTEGER,
            defaultValue: 0
        },
        amount: {
            type: Sequelize.FLOAT,
        },
        eb: {
            type: Sequelize.FLOAT,
        },
        type: {
            type: Sequelize.STRING,
        },
        time: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW,
          }
    }, {
        timestamps: false
    });
    return Deposits;
}