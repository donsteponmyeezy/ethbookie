const { Alchemy, Network, Wallet, Utils } = require("alchemy-sdk");
const config = require("../config/config");
const db = require('../models');
const Deposits = db.deposits;
const NftPayouts = db.nftpayouts;

exports.login = async function (req, res) {
  try {
      const response = await fetch('https://dev.ethbookie.io/integrations/api/users/process_login?' + new URLSearchParams({
          api_key: config.bookie,
          login: req.body.username,
          token: req.body.password
      })).catch(() => { throw 'You have entered an invalid username or password' })
      if (!response.ok) {
          throw 'You have entered an invalid username or password';
      }
      const loginDetails = await response.json();
      console.log("Login " + req.body.username);
      console.log(loginDetails)
      const userFetch = await fetch(`https://dev.ethbookie.io/integrations/api/users/${loginDetails.data.id}?` + new URLSearchParams({
          api_key: config.bookie,
          id: loginDetails.data.id
      }))
      if (!userFetch.ok) {
          throw 'Couldnt Get Balance';
      }
      const info = await userFetch.json();
      console.log(info);

      res.status(200).send({ message: "Login complete", session: loginDetails.data.direct_login_hash, balance: info.data.balance, username: info.data.username })

  } catch (e) {
      console.log('error ' + e);
      res.status(500).send({ message: e })
  }
}

exports.user = async function (req, res) {
  let depositStore = [];
  let nftStore = [];
  try {
    const depos = await Deposits.findAll({ where: { user: req.body.username, paid: 1 } });
    depos.sort((a, b) => b.id - a.id);
    depos.forEach(data => {
      depositStore.push({
        signature: data.signature,
        amount: data.amount,
        type: data.type
      })
    });

    const nfts = await NftPayouts.findAll({ where: { user: req.body.username, paid: 1 } });
    nfts.sort((a, b) => b.id - a.id);
    nfts.forEach(data => {
      nftStore.push({
        name: data.name,
        price: data.price,
        image: data.image,
        time: data.time
      })
    });
    res.status(200).send({ deposits: depositStore, nfts: nftStore });
  } catch (e) {
    res.status(500).send({ message: 'Error fetching data' })
  }
}