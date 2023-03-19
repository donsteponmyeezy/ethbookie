import React, { useState, useEffect } from "react";
import Pop from "./Popup";

export default function NftsList(props) {
  const [nfts, setNfts] = useState([]);
  const [words, setWords] = useState("");
  const [seen, setSeen] = useState(false);
  const [receipt, setReceipt] = useState("");

  useEffect(() => {
    const getNFTs = async () => {
      const response = await fetch("https://shop.ethbookie.io/api/nfts", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then((data) => data.json())
        .catch((e) => console.log(e));
      setNfts(response);
    };
    getNFTs();
  }, []);

  async function buyNft(event, nft) {
    event.preventDefault();
    try {
      const response = await fetch("https://shop.ethbookie.io/api/nfts/buynft", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: nft.name,
          tokenId: nft.id,
          wallet: props.wallet,
          user: props.userName,
          session: props.session,
        }),
      });
      if (!response.ok) {
        throw "Error Processing Request";
      }
      const result = await response.json();
      console.log(result);
      setWords(result.message);
      setReceipt(result.signature);
    } catch (e) {
      console.log(e);
      setWords("Error Processing Request");
    }
  }

  return (
    <div className="grid justify-content-center text-xl-center">
      {nfts
        ? nfts.map((nft, index) => {
            return (
              <div key={index}>
                <div>
                  <div className="grid-item">
                    <div>
                      <img
                        src={"https://gateway.pinata.cloud/" + nft.image}
                        alt="item"
                      ></img>
                    </div>
                    <p> {nft.name}</p>
                    <p>PRICE</p>
                    <p> {nft.price} $EB </p>
                    <p>NFTAutoBuy Value</p>
                    <p> {nft.price / 1000} ETH </p>
                    {nft.price <= props.balance ? (
                      <button
                        id={index}
                        onClick={(e) => {
                          buyNft(e, nft);
                          document.getElementById(index).style.display = "none";
                          setSeen(true);
                        }}
                      >
                        Buy NFT
                      </button>
                    ) : (
                      <button
                        id={index}
                        className={"btn"}
                        onClick={(e) => console.log("Youre poor")}
                      >
                        {" "}
                        Not Enough $EB{" "}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        : null}
      {seen ? (
        <Pop
          toggle={setSeen}
          toggleWords={setWords}
          receipt={setReceipt}
          words={words}
          sig={receipt}
        />
      ) : null}
    </div>
  );
}
