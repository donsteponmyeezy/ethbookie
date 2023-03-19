const checks = require('./utils/deposits/index');
const { creditDeposit } = require('./utils/depositHandler');
const db = require("../models")
const Deposits = db.deposits;


exports.deposits = async function (req, res) {
    console.log("Found one deposit for: " + req.body.user + " " + req.body.type + ' ' + req.body.amount);
    const deposit = await Deposits.create({
        signature: req.body.transaction,
        user: req.body.user,
        wallet: req.body.wallet,
        amount: req.body.amount,
        type: req.body.type
    });

    try {
        switch (req.body.type) {
            case 'ETH':
                const ethDeposit = await checks.eth(req.body.transaction, req.body.wallet);
                console.log(ethDeposit);
                await deposit.update({ eb: ethDeposit });
                await creditDeposit(req.body.user, req.body.type, ethDeposit, deposit.id);
                break;

            case 'EB':
                const ebDeposit = await checks.eb(req.body.transaction, req.body.wallet);
                console.log(ebDeposit);
                await deposit.update({ eb: ebDeposit });
                await creditDeposit(req.body.user, req.body.type, ebDeposit, deposit.id);
                break;

            case 'USDC':
                const usdcDeposit = await checks.usdc(req.body.transaction, req.body.wallet);
                console.log(usdcDeposit);
                await deposit.update({ eb: usdcDeposit });
                await creditDeposit(req.body.user, req.body.type, usdcDeposit, deposit.id);
                break;

            case 'USDT':
                const usdtDeposit = await checks.usdt(req.body.transaction, req.body.wallet);
                console.log(usdtDeposit);
                await deposit.update({ eb: usdtDeposit });
                await creditDeposit(req.body.user, req.body.type, usdtDeposit, deposit.id);
                break;

            case 'MATIC':
                const maticDeposit = await checks.matic(req.body.transaction, req.body.wallet);
                console.log(maticDeposit);
                await deposit.update({ eb: maticDeposit });
                await creditDeposit(req.body.user, req.body.type, maticDeposit, deposit.id);
                break;

            case 'APE':
                const apeDeposit = await checks.ape(req.body.transaction, req.body.wallet);
                console.log(apeDeposit);
                await deposit.update({ eb: apeDeposit });
                await creditDeposit(req.body.user, req.body.type, apeDeposit, deposit.id);
                break;

            case 'MANA':
                const manaDeposit = await checks.mana(req.body.transaction, req.body.wallet);
                console.log(manaDeposit);
                await deposit.update({ eb: manaDeposit });
                await creditDeposit(req.body.user, req.body.type, manaDeposit, deposit.id);
                break;

            case 'SAND':
                const sandDeposit = await checks.sand(req.body.transaction, req.body.wallet);
                console.log(sandDeposit);
                await deposit.update({ eb: sandDeposit });
                await creditDeposit(req.body.user, req.body.type, sandDeposit, deposit.id);
                break;
    
        }

        await deposit.update({ paid: 1 });
        res.status(200).send({ message: "Transaction Submitted", signature: req.body.transaction });
    } catch (e) {
        console.log(e);
        res.status(500).send({ message: "Some error occurred while depositing" })
    }
}

/*
exports.depositCheck = async function (req, res) {
    res.end();
    try {
        const connection = new web3.Connection(`https://solana-mainnet.g.alchemy.com/v2/LJJb6nEP_ysBFA6h3NitfeSnNgfxsbuz`, 'finalized');
        for (const ele of req.body.signatures) {
            let depo = await Deposit.findOne({ where: { signature: ele, user: req.body.username, paid: 0 } })
            const transaction = await connection.getParsedTransaction(depo.signature, 'confirmed');
            if (transaction === null) throw 'Some error occurred while depositing';
            if (depo.type === 'SOL') {
                const acckey = transaction.transaction.message.accountKeys.findIndex(ele => ele.pubkey.toString() === "ENFthJQ6X3MArrJDf6t9z6to7ThDtTqFfp9E92eGpySE");
                const balance = transaction.meta.postBalances[acckey] - transaction.meta.preBalances[acckey];
                if (balance >= 0.001) {
                    //api logins
                    const points = balance / 100000000;
                    const userFetch = await fetch(`https://dev.solbookie.io/integrations/api/users/${req.body.username}?` + new URLSearchParams({
                        api_key: config.bookie,
                        username: req.body.username
                    })).catch(() => { throw 'Error' })
                    if (!userFetch.ok) {
                        throw 'Couldnt Get Balance';
                    }
                    const userId = await userFetch.json();
                    const response = await fetch('https://dev.solbookie.io/integrations/api/transactions', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            api_key: config.bookie,
                            external_id: depo.id,
                            user_id: userId.data.id,
                            amount: points,
                            currency_id: 10,
                            kind: "Deposit",
                            description: "API deposit"
                        })
                    }).catch(() => { throw 'Some error occurred while depositing' })
                    if (!response.ok) {
                        await depo.update({ paid: 2 })
                        throw 'Some error occurred while depositing';
                    }
                    await depo.update({ paid: 1 })
                    //Discord Webhook  
                    await fetch('https://discord.com/api/webhooks/1026054751525277758/MF-WQj3MLGxM0rw7F_8ddMP_n-qzNW-2XuhBFxKOY4KOF6Nu-PuqwkQESCpU0PDirGId', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ content: "Deposit of " + points + " points to user " + req.body.username })
                    });
                }
                await depo.update({ paid: 2 })

            } else {
                let preb;
                let postb;
                transaction.meta.postTokenBalances.forEach(ele => {
                    if (ele.owner === "ENFthJQ6X3MArrJDf6t9z6to7ThDtTqFfp9E92eGpySE" && ele.mint === '3SNNr1dUooCSLSrY3eTfC8bo1JgRxt6Wu6cuBtKXW6Rz') {
                        postb = ele.uiTokenAmount.uiAmount;
                    }
                });

                transaction.meta.preTokenBalances.forEach(ele => {
                    if (ele.owner === "ENFthJQ6X3MArrJDf6t9z6to7ThDtTqFfp9E92eGpySE" && ele.mint === '3SNNr1dUooCSLSrY3eTfC8bo1JgRxt6Wu6cuBtKXW6Rz') {
                        preb = ele.uiTokenAmount.uiAmount;
                    }
                });

                const chips = (postb - preb);
                if (chips === 0) {
                    console.log("Error transaction has possibly failed and balance is unchanged for sig: " + depo.signature);
                    await depo.update({ paid: 2 });
                    throw 'Error transaction has possibly failed';
                }
                const userFetch = await fetch(`https://dev.solbookie.io/integrations/api/users/${req.body.username}?` + new URLSearchParams({
                    api_key: config.bookie,
                    username: req.body.username
                })).catch(() => { throw 'Error' })
                if (!userFetch.ok) {
                    throw 'Couldnt Get Balance';
                }
                const userId = await userFetch.json();
                //api logins
                const response = await fetch('https://dev.solbookie.io/integrations/api/transactions', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        api_key: config.bookie,
                        external_id: depo.id,
                        user_id: userId.data.id,
                        amount: chips,
                        currency_id: 10,
                        kind: "Deposit",
                        description: "API deposit"
                    })
                }).catch(() => { throw 'err' })
                if (!response.ok) {
                    throw 'err'
                }
            }
        }
    } catch (e) {
        console.log(e);
        console.log('api error ' + req.body.username)
    }
}

*/