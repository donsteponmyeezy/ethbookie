import React, { useState } from 'react';
import ActionBar from './actionBar';

export default function Login(props) {
  const [loggedIn, setLogin] = useState(0);
  const [input, setInput] = useState("");
  const [userName, setUserName] = useState("");
  const [words, setWords] = useState("");
  const [balance, setBalance] = useState(0);
  const [id, setId] = useState();

  if (loggedIn === 1) {
    return (<ActionBar userName={userName} balance={balance} session={id} account={input} wallet={props.wallet}/>);
  }

  async function loginClick(event) {
    event.preventDefault();
    try {

      const response = await fetch('https://shop.ethbookie.io/api/nfts/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username: userName, password: input })
      })

     if (!response.ok) {
        throw 'You have entered an invalid username or password';
      }
      const info = await response.json();
      
      setId(info.session);
      setUserName(info.username)
      setBalance(info.balance);
      setLogin(1);
    } catch (e) {
      console.log(e);
      setWords("Please Refresh the Page and try again")
    }
  }

  return (
    <div id="login-box">
      <p className='title'>LOGIN</p>
      <p>{words}</p>
      <form onSubmit={loginClick} style={{ display: "contents" }}>
        <label htmlFor="uname">Username</label>
        <input type="text" id="uname" name="uname" value={userName} onChange={(e) => setUserName(e.target.value)} />
        <label htmlFor="pword">Password</label>
        <input type="password" id="pword" name="pword" value={input} onChange={(e) => setInput(e.target.value)} />
        <input className="btn-grad" type="submit" value="Submit" style={{ padding: "10px 15px", marginTop: "15px" }} />
      </form>
    </div>
  )
}