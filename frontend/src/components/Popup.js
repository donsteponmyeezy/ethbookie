import React, { Component } from "react";
import exitImage from "../img/menuexit.png"
export default class PopUp extends Component {
  handleClick = () => {
   this.props.toggle(false);
  this.props.toggleWords("");
  this.props.receipt('');
  };
render() {
  return (
   <div id="popup">
     <div id="overlay2"></div>
     <div id="message">
       <a target="_blank" rel="noreferrer" href="https://sportsbook.solbookie.io"><button className="btn-grad">Bet Now</button></a>
       <p id="toggle"> Please allow a few moments for your credits to load. If you haven't received your credits after 15 minutes please open a support ticket in the <a target="_blank" rel="noreferrer" href="https://discord.gg/DcDQXkCnnd">Discord.</a></p>
       <p id="receipt">{this.props.sig}</p>
       <p>Your Transaction Receipt:</p>
       <p id="txid">{this.props.words}</p>
       <div id="close">
         <img src={exitImage} onClick={this.handleClick} alt="image to close our solbookie sportsbook popup"></img> 
         <h3>Please wait for the Tx to appear</h3> 
       </div>
       
     </div>
   </div>
  );
 }
}