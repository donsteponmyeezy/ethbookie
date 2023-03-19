import { useState } from "react";
import NftsList from "./nfts";
import DepositField from "./deposits";
import Account from './account';

export default function ActionBar(props) {
    const [formField, setFormField] = useState(0);
    let fields;
    let button1;
    let button2;
    let button3;
    let button4;

    if (formField === 2) {
        fields = <NftsList userName={props.userName} balance={props.balance} session={props.session} account={props.account} wallet={props.wallet}/>
        button1 = <button className="action" onClick={() => setFormField(0)}>
            Deposit
        </button>

        button2 = <button className="active action" onClick={() => setFormField(2)}>
            NFT Shop
        </button>

        button3 = <button className="action" onClick={() => window.open("https://nftautobuy.io")}>
            Sell NFT
        </button>

        button4 = <button className="action" onClick={() => setFormField(4)}>
            Account
        </button>

    } else if (formField === 4 ) {
        fields = <Account username={props.userName} balance={props.balance} />
        button1 = <button className="action" onClick={() => setFormField(0)}>
            Deposit
        </button>

        button2 = <button className="action" onClick={() => setFormField(2)}>
            NFT Shop
        </button>

        button3 = <button className="action" onClick={() => window.open("https://nftautobuy.io")}>
            Sell NFT
        </button>

        button4 = <button className="active action" onClick={() => setFormField(4)}>
            Account
        </button>
    } else {
        fields = <DepositField username={props.userName} wallet={props.wallet} />
        button1 = <button className="active action" onClick={() => setFormField(0)}>
            Deposit
        </button>

        button2 = <button className="action" onClick={() => setFormField(2)}>
            NFT Shop
        </button>

        button3 = <button className="action" onClick={() => window.open("https://nftautobuy.io")}>
            Sell NFT
        </button>

        button4 = <button className="action" onClick={() => setFormField(4)}>
            Account
        </button>
    }

    return (
        <div>
            <div id="btn-div" style={{ justifyContent: "center", alignItems: "center", position: "relative", display: "flex", flexDirection: "row" }}>
                {button1}
                {button2}
                {button3}
                {button4}
               
            </div>
            {fields}
        </div>
    )
}
