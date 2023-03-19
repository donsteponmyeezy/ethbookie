const config = require("../../config/config");

exports.creditDeposit = async function (user, type, amount, id) {
    const userFetch = await fetch(`https://dev.ethbookie.io/integrations/api/users/${user}?` + new URLSearchParams({
        api_key: config.bookie,
        username: user
    }))

    if (!userFetch.ok) {
        throw 'Error Getting User Information';
    }

    const userId = await userFetch.json();

    const creditRequest = await fetch('https://dev.ethbookie.io/integrations/api/transactions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            api_key: config.bookie,
            external_id: id,
            user_id: userId.data.id,
            amount: amount,
            currency_id: 17, 
            kind: "Deposit",
            description: "API deposit"
        })
    }).then(data => data.json())

    await fetch('https://discord.com/api/webhooks/1070348333891207179/UYbSypjSt6Tr5lFhu_xmPto3BnT0yqko6CPvZDPiksGRki9tCKlSEbezR4vnCYF7PfF2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: "Deposit of " + amount + " points to user " + user  + " type: " + type })
    });
}