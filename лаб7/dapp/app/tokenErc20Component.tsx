"use client";
import { getContract, Address } from "viem";
import { erc20Abi } from "./erc20Abi"; // Импорт вашего нового файла
import { ConnectWalletClient } from "./client";
import { useState } from "react";

export default function TokenErc20Component() {
  const [contractAddress, setContractAddress] = useState("");
  const setValue = (setter: any) => (evt: any) => setter(evt.target.value);
  const walletClient = ConnectWalletClient();

  async function buttonClick() {
    try {
      const checkedAddress = contractAddress as Address;
      const contract = getContract({
        address: checkedAddress,
        abi: erc20Abi,
        client: walletClient,
      });

      console.log("Connected to ERC-20 Contract: ", contract);

      const symbol = await contract.read.symbol();
      const name = await contract.read.name();
      const totalSupply = await contract.read.totalSupply();

      alert(`Symbol: ${symbol}\nName: ${name}\nTotal Supply: ${totalSupply.toString()}`);
    } catch (error) {
      alert(`Error reading contract: ${error}`);
    }
  }

  return (
    <div className="card">
      <label>
        ERC-20 Contract Address:
        <input
          placeholder="Smart Contract Instance"
          value={contractAddress}
          onChange={setValue(setContractAddress)}
        ></input>
      </label>
      <br />
      <button
        className="px-8 py-2 rounded-md flex flex-row items-center justify-center border border-[#1e2124] hover:border hover:border-indigo-600 shadow-md shadow-indigo-500/10"
        onClick={buttonClick}>
        <h1 className="text-center">Get ERC-20 Info</h1>
      </button>
    </div>
  );
}