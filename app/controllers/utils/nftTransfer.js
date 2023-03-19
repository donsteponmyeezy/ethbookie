const { Alchemy, Network, Wallet, Contract } = require("alchemy-sdk");
const config = require("../../config/config");
const abi = require('./abis/nftABI.json')

exports.transferNft = async function (userWallet, tokenId) {

    const settings = {
        apiKey: config.apiKey,
        network: Network.ETH_MAINNET,
      };
      const alchemy = new Alchemy(settings);

    const wallet = new Wallet(config.testWallet, alchemy);
    const tokenContract = new Contract(
        '0x6E830103817f14cEb90582d943A7c7514C8fAc84',
        abi,
        wallet
        )

   const tx = await tokenContract.transferFrom(wallet.address, userWallet, tokenId);
   console.log(tx)
   const confirmedTx = await alchemy.core.waitForTransaction(tx.hash);
        console.log(confirmedTx.transactionHash);
        return confirmedTx.transactionHash
}