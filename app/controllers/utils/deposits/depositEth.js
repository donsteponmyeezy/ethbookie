const { Alchemy, Network, Utils } = require('alchemy-sdk');
const config = require('../../../config/config');

module.exports = async function (signature, wallet) {
    const alchemy = new Alchemy({ apiKey: config.apiKey, network: Network.ETH_MAINNET });

    const transaction = await alchemy.core.getTransaction(signature);
    console.log(transaction);
    console.log(wallet)

    if (!transaction) {
        throw 'Error Getting Transaction Details'
    }

    if (transaction.from.toLowerCase() != wallet.toLowerCase()) {
        throw 'Error Different Sender Than Provided'
    }

    if (transaction.to != '0xD5433324280e171E4E3033648e64cE26AA097f15') {
        throw 'Error To Is Not Deposit Wallet'
    }

    const transferAmount = Utils.formatUnits(transaction.value);
    console.log(transferAmount);
    const ebPoints = +(transferAmount * 1000).toFixed(2);
    console.log(ebPoints);
    return ebPoints

}