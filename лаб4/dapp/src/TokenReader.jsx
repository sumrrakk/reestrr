import { useState, useEffect } from "react";
import { ethers } from "ethers";

// Адрес верифицированного токена LINK в Sepolia
const tokenAddress = "0x8418e84213c50e7f8411a3f6606d766ba581780d"; 

// Минимальный ABI для чтения данных токена
const abi = [
    "function name() view returns (string)",
    "function symbol() view returns (string)",
    "function decimals() view returns (uint8)",
    "function totalSupply() view returns (uint256)",
    "function balanceOf(address owner) view returns (uint256)"
];

function TokenReader({ provider }) {
    const [name, setName] = useState("");
    const [symbol, setSymbol] = useState("");
    const [decimals, setDecimals] = useState(0);
    const [totalSupply, setTotalSupply] = useState("");
    const [userAddress, setUserAddress] = useState("");
    const [userBalance, setUserBalance] = useState("");

    // Загружаем общую информацию о токене при монтировании
    useEffect(() => {
        async function fetchTokenInfo() {
            if (!provider) return;
            try {
                const contract = new ethers.Contract(tokenAddress, abi, provider);
                
                const [name, symbol, decimals, totalSupply] = await Promise.all([
                    contract.name(),
                    contract.symbol(),
                    contract.decimals(),
                    contract.totalSupply()
                ]);

                setName(name);
                setSymbol(symbol);
                setDecimals(decimals);
                // Форматируем totalSupply с учётом decimals для читаемого вида
                setTotalSupply(ethers.formatUnits(totalSupply, decimals));
            } catch (err) {
                console.error("Ошибка при чтении данных токена:", err);
            }
        }
        fetchTokenInfo();
    }, [provider]);

    // Обработчик для проверки баланса произвольного адреса
    const checkBalance = async (evt) => {
        evt.preventDefault();
        if (!userAddress || !provider) return;
        
        try {
            const contract = new ethers.Contract(tokenAddress, abi, provider);
            const balance = await contract.balanceOf(userAddress);
            // Форматируем баланс с учётом decimals
            setUserBalance(ethers.formatUnits(balance, decimals));
        } catch (err) {
            console.error("Ошибка при получении баланса:", err);
            setUserBalance("Ошибка: неверный адрес?");
        }
    };

    return (
        <div className="container wallet">
            <h1>Token Reader (ERC-20)</h1>
            
            <div className="balance">
                <p><strong>Название:</strong> {name}</p>
                <p><strong>Символ:</strong> {symbol}</p>
                <p><strong>Всего выпущено:</strong> {totalSupply} {symbol}</p>
            </div>

            <hr />

            <h2>Проверить баланс</h2>
            <form onSubmit={checkBalance}>
                <label>
                    Адрес кошелька:
                    <input
                        type="text"
                        placeholder="0x..."
                        value={userAddress}
                        onChange={(e) => setUserAddress(e.target.value)}
                    />
                </label>
                <input type="submit" className="button" value="Узнать баланс" />
            </form>

            {userBalance && (
                <div className="balance">
                    Баланс: {userBalance} {symbol}
                </div>
            )}
        </div>
    );
}

export default TokenReader;