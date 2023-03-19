const { Alchemy, Network, Utils } = require('alchemy-sdk');
const config = require('../../../config/config');
const abi = require('../abis/apecoinABI.json');

module.exports = async function (signature, wallet) {
    const alchemy = new Alchemy({ apiKey: config.apiKey, network: Network.ETH_MAINNET });
    //get new ABI
    const ifaceEb = new Utils.Interface(abi)
    const transaction = await alchemy.core.getTransactionReceipt(signature);
    if (!transaction) {
        throw 'Error Getting Transaction Details'
    }

    //replace with new contract address
    if (transaction.to != '0x4d224452801ACEd8B2F0aebE155379bb5D594381') {
        throw 'Error Invalid Contract Address'
    }

    if (transaction.logs.length != 1) {
        throw 'Error Invalid Transaction Logs Length'
    }

    const parsed = ifaceEb.parseLog({ data: transaction.logs[0].data, topics: transaction.logs[0].topics });

    if (parsed.args.from.toLowerCase() != wallet.toLowerCase()) {
        throw 'Error Different Sender Than Provided'
    }
    //replace with 0xD5433324280e171E4E3033648e64cE26AA097f15
    if (parsed.args.to != '0xD5433324280e171E4E3033648e64cE26AA097f15') {
        throw 'Error To Is Not Deposit Wallet'
    }


    const priceFetch = await fetch(
        "https://api.1inch.io/v5.0/1/quote?fromTokenAddress=0x4d224452801ACEd8B2F0aebE155379bb5D594381&toTokenAddress=0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee&amount="
        + parsed.args.value
    )
        .then(data => data.json());

    const swappedEth = Utils.formatUnits(priceFetch.toTokenAmount);
    const ebPoints = +(swappedEth * 1000).toFixed(2);

    return ebPoints

}