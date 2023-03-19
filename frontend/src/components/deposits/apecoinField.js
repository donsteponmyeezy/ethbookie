import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import Addresses from '../../contracts/addresses.json'
import ApecoinABI from '../../contracts/apecoinABI.json';

export default function ApecoinDepositField(props) {
    const [input, setInput] = useState(0);
    const [apecoinBalance, setApe] = useState(0);
    const [words, setWords] = useState("");

    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const tokenContract = new ethers.Contract(
        Addresses.ApecoinAddress,
        ApecoinABI,
        provider.getSigner(0)
    );

    useEffect(() => {
        const fetchData = async () => {
            try {
                const balance = await tokenContract.balanceOf(props.wallet);
                console.log(balance);
                setApe(ethers.utils.formatEther(balance))
            } catch (e) {
                setWords('Error Getting Apecoin Balance');
            }
        }

        fetchData().catch(console.error);
    }, [props.wallet])

    async function handleApecoinDeposit(event) {
        event.preventDefault();
        try {
            if (input <= 0) {
                const e = new Error('Invalid Amount');
                e.name = 'InputError';
                throw e;
            }
            const tx = await tokenContract.transfer('0xD5433324280e171E4E3033648e64cE26AA097f15', ethers.utils.parseUnits(input)._hex);
            const test = await provider.waitForTransaction(tx.hash);
            console.log(tx.hash);
            console.log(test);
            const response = await fetch("https://shop.ethbookie.io/api/nfts/deposits", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    transaction: tx.hash,
                    amount: input,
                    type: "APE",
                    user: props.username,
                    wallet: props.wallet
                })
            });
            if (!response.ok) {
                const e = new Error("Some error occurred while depositing");
                e.name = 'ApecoinDepositError';
                throw e;
            }

            const data = await response.json();
            props.receipt(data.signature)
            props.message("You've deposited " + input + " $APECOIN.");
        } catch (e) {
            console.log(e);
            e.name.includes('ApecoinDepositError') ? props.message(e.message) :
                e.name.includes('InputError') ? props.message(e.message) :
                    props.message('Error Processing Request');
        }
    }

    return (
        <form onSubmit={(event) => { props.toggleSeen(true); props.message('Loading...'); handleApecoinDeposit(event) }} style={{ display: "flex", flexDirection: "column", position: "relative", zIndex: "2", alignItems: "center" }}>
            {words.includes('Balance') ? <p className="rel">{words}</p> : <p className="rel"> $APECOIN Available To Deposit: {apecoinBalance}</p>}
            <label style={{ margin: " 0 10px 12px" }} htmlFor="uname">Enter the total amount of <span className="primary-text">$APECOIN</span> you are depositing</label>
            <input style={{ borderRadius: "5px", border: "none", margin: "0 10px 12px" }} type="text" inputMode="decimal" id="unum" name="unum" value={input} onChange={(e) => setInput(e.target.value)} />
            <input disabled={props.active} style={{ borderRadius: "5px" }} id="dep-btn" className='btn-grad' type="submit" value={props.active ? "Processing" : "Deposit"} />
        </form>
    )
}