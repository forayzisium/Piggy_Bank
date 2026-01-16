import React,{useState} from "react";
import {ethers} from "ethers";
import abi from "./contractABI.json";
import "./App.css";

function App(){
  const [walletAddress,setWalletAddress] = useState("");
  const [balance,setBalance] = useState(0);

  const contractAddress = "0x2BeC2e82260FD5e5B10a96a3dA3468Ed427ae33e";

  async function connectWallet() {
    if(window.ethereum){
      const accounts = await window.ethereum.request({method: "eth_requestAccounts",});
      setWalletAddress(accounts[0]);
      updateBalance();
  
    }else{
      alert("Please install MetaMask!");
    }
  }
  async function updateBalance(){
    const provider = new ethers.BrowserProvider(window.ethereum);
    const b = await provider.getBalance(contractAddress);

    setBalance(ethers.formatEther(b));
  }

  async function handleWithdraw(){
    try{
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(contractAddress,abi,signer);

      const tx = await contract.withdraw();
      await tx.wait();
      alert ("Success! Money withdrawn");
      updateBalance();

    }catch(err){
      alert("Error: " + (err.reason || "Transaction failed"));
    }
  }

  return(
    <div className="App">
        <header className="App-header">
          <h1>My Piggy Bank</h1>
          {!walletAddress?(<button onClick={connectWallet}>connectWallet</button>):(<div>
            <p>
              Connected: {walletAddress.substring(0,6)}...{walletAddress.substring(38)}
            </p>
            <p>Bank Balance: {balance} ETH</p>
            <button onClick={handleWithdraw}>Withdraw My Funds</button>
          </div>)}
        </header>
    </div>
  )
}
export default App;