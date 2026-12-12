const express = require("express");

const keccak256 = require("ethereum-cryptography/keccak.js").keccak256;
const secp256k1 = require("ethereum-cryptography/secp256k1").secp256k1;

const app = express();
const cors = require("cors");
const { utf8ToBytes } = require("ethereum-cryptography/utils");
const port = 3042;

app.use(cors());
app.use(express.json());

const balances = {
  "03fe74d85c6bc0812d38ca1e3e401dcd6fd72a067bf54bd7ba2f38b6ce44a56f5b": 100,
  "033e8c0a85c79d133ee23e54619cfeac82de55ea6949a6c989ec7c0caafd526ef3": 50,
  "02445605a4de51a5f501ea6bf7d77c76e1ff3eb89b5efa7f47696b547d3993c35a": 75,
};

app.get("/balance/:address", (req, res) => {
  const { address } = req.params;
  const balance = balances[address] || 0;
  res.send({ balance });
});

app.post("/send", (req, res) => {

  const transaction = req.body;
  console.log(transaction);
 
  const { sender, recipient, amount, hexSign } = transaction;
  // 1. Собираем точно такую же строку, как на клиенте
  const transactionString = `${sender}-${recipient}-${amount}`;
  
  // 2. Хешируем её
  const transactionHash = keccak256(utf8ToBytes(transactionString));

  // 3. Проверяем подпись
  const isSigned = secp256k1.verify(hexSign, transactionHash, sender);
  console.log("Is signed: ", isSigned);

  if (isSigned){
    setInitialBalance(sender);
    setInitialBalance(recipient);

    if (balances[sender] < amount) {
      res.status(400).send({ message: "Not enough funds!" });
    } else {
      balances[sender] -= amount;
      balances[recipient] += amount;
      res.send({ balance: balances[sender] });
    }
  } else {
    res.status(400).send({ message: "Not signed!" });
  }  
});

app.listen(port, () => {
  console.log(`Listening on port ${port}!`);
});

function setInitialBalance(address) {
  if (!balances[address]) {
    balances[address] = 0;
  }
}
