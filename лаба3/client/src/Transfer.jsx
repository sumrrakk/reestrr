import { useState } from "react";
import server from "./server";
import { keccak256 } from "ethereum-cryptography/keccak.js";
import { utf8ToBytes } from "ethereum-cryptography/utils"; 
import * as secp from "ethereum-cryptography/secp256k1";

function Transfer({ address, setBalance, privateKey }) {
  const [sendAmount, setSendAmount] = useState("");
  const [recipient, setRecipient] = useState("");

  const setValue = (setter) => (evt) => setter(evt.target.value);

  async function transfer(evt) {
    evt.preventDefault();

    try {
      // 1. Собираем строку
      const transactionString = `${address}-${recipient}-${sendAmount}`;
      
      // 2. Хешируем
      const transactionHash = keccak256(utf8ToBytes(transactionString));

      // 3. Подписываем. Убираем Uint8Array.from, просто передаем строку (но без лишних пробелов)
      const signature = secp.secp256k1.sign(transactionHash, privateKey.trim());

      // 4. Формируем транзакцию
      const transaction = {
        sender: address,
        amount: parseInt(sendAmount),
        recipient: recipient,
        hexSign: signature.toCompactHex()
      };
      
      console.log("trx: ", transaction);

      // 5. Отправляем на сервер
      const {
        data: { balance },
      } = await server.post(`send`, transaction );
      
      setBalance(balance);

    } catch (ex) {
      // Обработка ошибок (если сервер вернул ошибку)
      if (ex.response && ex.response.data && ex.response.data.message) {
        alert(ex.response.data.message);
      } else {
        console.error(ex);
        alert("Ошибка при отправке транзакции");
      }
    }
  }

  return (
    <form className="container transfer" onSubmit={transfer}>
      <h1>Send Transaction</h1>

      <label>
        Send Amount
        <input
          placeholder="1, 2, 3..."
          value={sendAmount}
          onChange={setValue(setSendAmount)}
        ></input>
      </label>

      <label>
        Recipient
        <input
          placeholder="Type an address, for example: 0x2"
          value={recipient}
          onChange={setValue(setRecipient)}
        ></input>
      </label>

      <input type="submit" className="button" value="Transfer" />
    </form>
  );
}

export default Transfer;
