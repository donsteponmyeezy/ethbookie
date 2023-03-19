import React, { useState } from "react";
import PopUp from "./Popup";
import eb from "../img/e.png";
import eth from "../img/eth.png";
import usdc from "../img/usdc.png";
import usdt from "../img/usdt.png";
import matic from "../img/polygon.png";
import apecoin from "../img/apecoin.png";
import mana from "../img/mana.png";
import sand from "../img/sand.png";
import sol from "../img/sol.png";
import ethbookieLogo from "../img/ethbookie_sportsbook.png";
import {
  EthDepositField,
  EBDepositField,
  UsdcDepositField,
  USDTDepositField,
  ApecoinDepositField,
  ManaDepositField,
  SandDepositField,
  MaticDepositField,
} from "./deposits/index";

export default function DepositField(props) {
  const [receipt, setReceipt] = useState("");
  const [seen, setSeen] = useState(false);
  const [message, setMessage] = useState("");
  const [field, setField] = useState(0);

  let holder = null;
  switch (field) {
    case 0:
      holder = (
        <EthDepositField
          active={seen}
          message={setMessage}
          toggleSeen={setSeen}
          receipt={setReceipt}
          username={props.username}
          wallet={props.wallet}
        />
      );
      break;

    case 1:
      holder = (
        <EBDepositField
          active={seen}
          message={setMessage}
          toggleSeen={setSeen}
          receipt={setReceipt}
          username={props.username}
          wallet={props.wallet}
        />
      );
      break;

    case 2:
      holder = (
        <UsdcDepositField
          active={seen}
          message={setMessage}
          toggleSeen={setSeen}
          receipt={setReceipt}
          username={props.username}
          wallet={props.wallet}
        />
      );
      break;

    case 3:
      holder = (
        <USDTDepositField
          active={seen}
          message={setMessage}
          toggleSeen={setSeen}
          receipt={setReceipt}
          username={props.username}
          wallet={props.wallet}
        />
      );
      break;

    case 4:
      holder = (
        <MaticDepositField
          active={seen}
          message={setMessage}
          toggleSeen={setSeen}
          receipt={setReceipt}
          username={props.username}
          wallet={props.wallet}
        />
      );
      break;

    case 5:
      holder = (
        <ApecoinDepositField
          active={seen}
          message={setMessage}
          toggleSeen={setSeen}
          receipt={setReceipt}
          username={props.username}
          wallet={props.wallet}
        />
      );
      break;

    case 6:
      holder = (
        <ManaDepositField
          active={seen}
          message={setMessage}
          toggleSeen={setSeen}
          receipt={setReceipt}
          username={props.username}
          wallet={props.wallet}
        />
      );
      break;

    case 7:
      holder = (
        <SandDepositField
          active={seen}
          message={setMessage}
          toggleSeen={setSeen}
          receipt={setReceipt}
          username={props.username}
          wallet={props.wallet}
        />
      );
      break;
  }

  return (
    <div id="deposit-area">
      <div id="info-box">
        {/* <h2>EthBookie Token</h2> */}
        <br></br>
        <img id="sb-img" src={ethbookieLogo} alt="SB"></img>
        {/* <h2>The premier crypto sportsbook in the Ethereum ecosystem</h2> */}
        <h3 className="m-1"> EthBookie protocol native token </h3>
        <h1 className="m-1">
          The exclusive token necessary to place wagers for Ethereum sports
          betting on EthBookie
        </h1>
        <p className="m-1">
          The exchange rates of EthBookie tokens to Ethereum are:
        </p>
        <p>1 $ETH: 1000 $EB</p>
        <p>1 $EB: 1 $EB</p>
      </div>
      <div id="welcome">
        <h3 className="m-1">Welcome {props.username}!</h3>
        <p>Wallet: {props.wallet}</p>
      </div>
      <div id="logo-div">
        <p>
          We currently accept $ETH $USDC $USDT $MATIC $APE $MANA and $SAND in
          exchange for $EB tokens deposited into your EthBookie account for
          Ethereum sports betting{" "}
        </p>
        <p>Select your Currency Below: </p>

        <img
          src={eth}
          onClick={() => setField(0)}
          className={field === 0 ? "active-img" : "grey-img"}
          alt="EthBookie token image"
        ></img>

        <img
          src={eb}
          onClick={() => setField(1)}
          className={field === 1 ? "active-img" : "grey-img"}
          alt="Deposit EB, our proprietary token for Ethereum sports betting"
        ></img>

        <img
          src={usdc}
          onClick={() => setField(2)}
          className={field === 2 ? "active-img" : "grey-img"}
          alt="Exchange USDC for sports betting on Ethereum"
        ></img>

        <img
          src={usdt}
          onClick={() => setField(3)}
          className={field === 3 ? "active-img" : "grey-img"}
          alt="Exchange USDT for sports betting on Ethereum"
        ></img>

        <img
          src={matic}
          onClick={() => setField(4)}
          className={field === 4 ? "active-img" : "grey-img"}
          alt="Exchange Matic for sports betting on Ethereum"
        ></img>

        <img
          src={apecoin}
          onClick={() => setField(5)}
          className={field === 5 ? "active-img" : "grey-img"}
          alt="Exchange ApeCoin for sports betting on Ethereum"
        ></img>

        <img
          src={mana}
          onClick={() => setField(6)}
          className={field === 6 ? "active-img" : "grey-img"}
          alt="Exchange MANA for sports betting on Ethereum"
        ></img>

        <img
          src={sand}
          onClick={() => setField(7)}
          className={field === 7 ? "active-img" : "grey-img"}
          alt="Exchange SAND for sports betting on Ethereum"
        ></img>
        <a href="https://shop.solbookie.io" target="_blank">
          <img
            className="grey-img"
            src={sol}
            alt="Exchange SOL for sportsbetting on Solana"
          ></img>
        </a>
      </div>
      <div id="deposit-div">
        {holder}
        {seen ? (
          <PopUp
            toggle={setSeen}
            toggleWords={setMessage}
            receipt={setReceipt}
            words={message}
            sig={receipt}
          />
        ) : null}
      </div>
    </div>
  );
}
