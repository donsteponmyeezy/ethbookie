import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';

export default function EthDepositField(props) {
    const [input, setInput] = useState(0);
    const [ethBalance, setEth] = useState(0);
    const [words, setWords] = useState("");
    const provider = new ethers.providers.Web3Provider(window.ethereum)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const balance = await provider.getBalance(props.wallet, "latest")
                setEth(ethers.utils.formatEther(balance));
            } catch (e) {
                setWords('Error Getting Eth Balance');
            }
        }
        fetchData().catch(console.error);
    }, [props.wallet])

    async function handleEthDeposit(event) {
        event.preventDefault();
        try {
            if (input <= 0) {
                const e = new Error('Invalid Amount');
                e.name = 'InputError';
                throw e;
            }

            const txhash = await window.ethereum.request({
                method: 'eth_sendTransaction',
                params: [
                    {
                        from: props.wallet,
                        to: '0xD5433324280e171E4E3033648e64cE26AA097f15',
                        value: ethers.utils.parseEther(input)._hex,
                    },
                ],
            })
           console.log(txhash);
           const test = await provider.waitForTransaction(txhash);
           console.log(test);
           console.log('Good');
           
            const response = await fetch("https://shop.ethbookie.io/api/nfts/deposits", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    signature: txhash,
                    amount: input,
                    type: "ETH",
                    user: props.username,
                    wallet: props.wallet
                })
            });
           /*
            

            if (!response.ok) {
                const e = new Error("Some error occurred while depositing");
                e.name = 'EthDepositError';
                throw e;
            }
            */
            //const data = await response.json();
            //props.receipt(data.signature)
            props.receipt(txhash)
            props.message("You've deposited " + input + " $EB.");
        } catch (e) {
            console.log(e);
            e.name.includes('EthDepositError') ? props.message(e.message) :
                e.name.includes('InputError') ? props.message(e.message) :
                    props.message('Error Processing Request');
        }
    }

    return (
        <form onSubmit={(event) => { props.toggleSeen(true); props.message('Loading...'); handleEthDeposit(event) }} style={{ display: "flex", flexDirection: "column", position: "relative", zIndex: "2", alignItems: "center" }}>
            {words.includes('Balance') ? <p className="rel">{words}</p> : <p className="rel">$ETH Available To Deposit: {ethBalance}</p>}
            <label style={{ margin: " 0 10px 12px" }} htmlFor="uname">Enter the total amount of <span className="primary-text">$ETH</span> you are depositing</label>
            <input style={{ borderRadius: "5px", border: "none", margin: "0 10px 12px" }} type="text" inputMode="decimal" id="unum" name="unum" value={input} onChange={(e) => setInput(e.target.value)} />
            <input disabled={props.active} style={{ borderRadius: "5px" }} id="dep-btn" className='btn-grad' type="submit" value={props.active ? "Processing" : "Deposit"} />
        </form>
    )
}