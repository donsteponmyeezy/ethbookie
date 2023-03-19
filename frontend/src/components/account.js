import { useState, useEffect } from 'react';

export default function Account(props) {
    const [nfts, setNFTs] = useState([]);
    const [deposits, setDeposits] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("https://shop.ethbookie.io/api/nfts/account", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ username: props.username })
                });

                if (!response.ok) {
                    throw "Some error occurred";
                }
                const data = await response.json();
                setNFTs(data.nfts);
                setDeposits(data.deposits);
            } catch (e) {
                console.log(e);
            }
        };
        fetchData().catch(console.error)
    }, [])

    return (
        <>
            <div id="Account" className="tabcontent">
                <div className="refresh-message" style={{ width: '100%' }}>
                    <h5 className="text-align-center">Please refresh page for updated $EB balance</h5>
                </div>
                <div className="box text-align-center">
                    <h3>PLAYER:</h3>
                    <p>{props.username}</p>
                </div>
                <div className="box text-align-center">
                    <h3>$EB:</h3>
                    <p>{props.balance}</p>
                </div>
                <br></br><br></br>
            </div>
            <div id="account" style={{ display: 'flex' }}>

                <div className='box text-align-center nft-box-box'>
                    <h3>NFTs</h3>
                    <div className='box text-align-center nft-box'>
                        {nfts ? nfts.map((ele, index) => {
                            return (
                                <div key={index} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                                    <img src={"https://gateway.pinata.cloud/" + ele.image} alt='Ethbookie sports betting logo'></img>
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <p>Name: {ele.name}</p>
                                        <p>Price: {ele.price}</p>
                                        <p>{new Date(ele.time).toLocaleString()}</p>
                                    </div>
                                </div>
                            )
                        }) : null}
                    </div>
                </div>
                <div className='box text-align-center' style={{ display: 'flex', flexDirection: 'column', width: 'max-content' }}>
                    <h3 style={{ marginBottom: "40px" }}>Deposits</h3>
                    {deposits ? deposits.map((ele, index) => {
                        return (
                            <p key={index}>Tx: <br /> {ele.signature}<br />
                                {
                                    ele.amount + ' ' + ele.type
                                }</p>
                        )
                    }) : null}
                </div>
            </div>

        </>

    )
}