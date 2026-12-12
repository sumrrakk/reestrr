import { ethers } from "ethers";
import './App.css'
// import BalanceReader from "./BalanceReader"; // Можно оставить, если хотите
// import BlockExplorer from "./BlockExplorer";
// import VendingMachine from "./VendingMachine";
import TokenReader from "./TokenReader"; // <-- Импортируем новый компонент

const providerUrl = 'http://localhost:5173/rpc';
const provider = new ethers.JsonRpcProvider(providerUrl);
const network = await provider.getNetwork();

function App() {
  console.log(network);
  return (
    <>
      <TokenReader provider={provider} />
    </>
  )
}

export default App;