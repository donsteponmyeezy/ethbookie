import React, { useState } from "react";
import Login from "./login";
import ethbookieLogo from "../img/ethbookie_sportsbook.png";

export default function ConnectWallet() {
  const [wallet, setWallet] = useState();

  async function handleClick(event) {
    event.preventDefault();
    const addressArray = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    console.log(addressArray);
    setWallet(addressArray[0]);
  }

  return (
    <div>
      {wallet ? (
        <Login wallet={wallet} />
      ) : (
        <div id="wallet-div">
          <img id="sb-img" src={ethbookieLogo} alt="SB"></img>
          <div>
            {/* <p id="welcome">For Deposits and Withdraws</p>
            <p>Connect your wallet to access the ethBookie Shop</p> */}
            <button className="connect-button" onClick={handleClick}>
              Connect
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
