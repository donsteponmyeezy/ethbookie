const db = require("../models");
const config = require("../config/config");
const { transferNft } = require('./utils/nftTransfer');

const NftPayouts = db.nftpayouts;
const Nfts = db.nfts;
//const Users = db.users;


//display NFTs route
exports.findAll = async function (req, res) {
    let data = [];
    try {
        const a = await Nfts.findAll({
            where: {
                price: 50,
                instock: 1
            }, limit: 4
        });
        a.forEach(info => data.push({ id: info.tokenId, image: info.image, name: info.name, price: info.price }));

        const b = await Nfts.findAll({
            where: {
                price: 100,
                instock: 1
            }, limit: 4
        });
        b.forEach(info => data.push({ id: info.tokenId, image: info.image, name: info.name, price: info.price }));

        const c = await Nfts.findAll({
            where: {
                price: 250,
                instock: 1
            }, limit: 3
        });
        c.forEach(info => data.push({ id: info.tokenId, image: info.image, name: info.name, price: info.price }));

        const d = await Nfts.findAll({
            where: {
                price: 500,
                instock: 1
            }, limit: 2
        });
        d.forEach(info => data.push({ id: info.tokenId, image: info.image, name: info.name, price: info.price }));

        const e = await Nfts.findAll({
            where: {
                price: 750,
                instock: 1
            }, limit: 1
        });
        e.forEach(info => data.push({ id: info.tokenId, image: info.image, name: info.name, price: info.price }));

        res.status(200).send(data);

    } catch (err) {
        res.status(500).send({
            message:
                err.message || "Some error occurred while retrieving nfts."
        })
    }
}

//buy NFT route
exports.buyNft = async function (req, res) {
   
    try {
        //api user balance check
            const response = await fetch(`https://dev.ethbookie.io/integrations/api/users/${req.body.user}?` + new URLSearchParams({
                api_key: config.bookie,
                direct_login_hash: req.body.session,
            }))
            if (!response.ok) {
                throw 'You have entered an invalid username or password';
            }
            const userAccount = await response.json();
        

        const nft = await Nfts.findOne({
            where: {
                name: req.body.name,
                tokenId: req.body.tokenId,
                instock: 1
            }
        });

        if (nft === null) {
            throw 'Error Finding NFT Data';
        }
        if (userAccount.data.balance < nft.price) {
            throw "Not enough funds";
        }

        const apiRequest = await fetch('https://dev.ethbookie.io/integrations/api/transactions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                api_key: config.bookie,
                external_id: Date.now(),
                user_id: userAccount.data.id,
                amount: nft.price * -1,
                currency_id: 17,
                kind: "Withdrawal",
                description: "API Withdrawal"
            })
        })
        if (!apiRequest.ok) {
            throw 'Error making withdrawal'
        }

        await nft.update({ instock: 0 });
        const payout = await NftPayouts.create({
            name: nft.name,
            tokenId: nft.tokenId,
            user: req.body.user,
            wallet: req.body.wallet,
            price: nft.price,
            image: nft.image
        });
       
        const transferTx = await transferNft(req.body.wallet, nft.tokenId);
        await payout.update({ signature: transferTx });

        await fetch('https://discord.com/api/webhooks/1070348822619893781/pJEJ2SXuIEZgyW067cqTXRvihZ-vptaIn-gKSHOyAo-NP_6cxbn2cuQ64IRgDn4eQuJ7', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ content: "User " + req.body.user + " redeemed " + nft.price + " EB for NFT " + nft.name })
        });

        res.status(200).send({ message: 'Submitted', signature: transferTx });
    } catch (e) {
        console.log(e);
        res.status(500).send({ message: 'Error Processing Request' });
    }
}


