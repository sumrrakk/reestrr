import { useState } from 'react';
import { ethers } from 'ethers';
import './App.css';

// ВАЖНО: Замените этот адрес на ваш задеплоенный адрес контракта Token!
const CONTRACT_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512"; 

const ABI = [
  // ERC20 Standart Read-Only Functions
  "function balanceOf(address owner) view returns (uint256)",
  "function decimals() view returns (uint8)",
  "function symbol() view returns (string)",

  // Authenticated Functions
  "function transfer(address to, uint amount) returns (bool)",

  // Events
  "event Transfer(address indexed from, address indexed to, uint amount)"
];

function App() {
  const [account, setAccount] = useState('');
  const [tokens, setTokens] = useState('no');
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [toAddress, setToAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState(''); // Для статуса транзакции
  const [error, setError] = useState('');

  // Функция обновления аккаунта (Подключение MetaMask + чтение баланса)
  async function updateAccount() {
    try {
      setError('');
      setStatus('Connecting...');
      
      if (!window.ethereum) throw new Error("MetaMask не установлен");

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const accounts = await provider.send('eth_requestAccounts', []);
      const currentAccount = accounts[0];
      setAccount(currentAccount);
      
      const currentSigner = provider.getSigner();
      setSigner(currentSigner);

      const currentContract = new ethers.Contract(CONTRACT_ADDRESS, ABI, currentSigner);
      setContract(currentContract);

      if (currentContract) {
        const tokenBalance = await currentContract.balanceOf("0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266");
        setTokens(tokenBalance.toString());
      }
      setStatus('');
    } catch (err) {
      setError(err.message);
      setStatus('');
    }
  }

  // Функция перевода токенов
  async function transferToken(e) {
    e.preventDefault();
    if (!contract || !signer) return;

    try {
      setStatus('Sending transaction...');
      setError('');
      
      // Вызов функции контракта
      const trx = await contract.connect(signer).transfer(toAddress, amount);
      console.log("Transaction: ", trx);
      
      setStatus('Waiting for confirmation...');
      await trx.wait(); // Ждем подтверждения транзакции
      
      setStatus('Success!');
      setToAddress('');
      setAmount('');
      
      // Обновляем баланс после перевода
      await updateAccount();
    } catch (err) {
      setError(err.message || "Transaction failed");
      setStatus('');
    }
  }

  return (
    <>
      <h1>Token vending machine</h1>
      
      <button onClick={updateAccount}>
        {account ? "Update Balance" : "Connect MetaMask"}
      </button>

      <h3>Current account: {account || 'Not connected'}</h3>
      <h3>Tokens: {tokens}</h3>

      {/* Блок перевода показывается только если кошелек подключен */}
      {account && contract && (
        <div className="transfer-box">
          <h4>Transfer Tokens</h4>
          <form onSubmit={transferToken}>
            <label>
              Send to:
              <input 
                type="text" 
                value={toAddress} 
                onChange={(e) => setToAddress(e.target.value)} 
                placeholder="0x..."
                required
              />
            </label>
            <label>
              Amount:
              <input 
                type="number" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)} 
                placeholder="e.g. 50"
                required
              />
            </label>
            <button type="submit">Transfer</button>
          </form>
        </div>
      )}

      {/* Отображение статуса транзакции */}
      {status && <p style={{color: 'blue'}}>Status: {status}</p>}
      {error && <p style={{color: 'red'}}>Error: {error}</p>}
    </>
  );
}

export default App;