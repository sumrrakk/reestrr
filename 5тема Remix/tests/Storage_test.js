const { expect } = require("chai");

describe("Storage", function () {
  it("test initial value", async function () {
    // Читаем артефакт из корневой папки artifacts
    const metadata = JSON.parse(await remix.call('fileManager', 'getFile', 'artifacts/Storage.json'));
    
    // Получаем signer из текущего окружения (Remix VM)
    const signer = (new ethers.providers.Web3Provider(web3Provider)).getSigner();
    
    // Создаем фабрику контракта и деплоим
    let Storage = new ethers.ContractFactory(metadata.abi, metadata.data.bytecode.object, signer);
    let storage = await Storage.deploy();
    await storage.deployed();
    
    // Проверяем начальное значение
    expect((await storage.retrieve()).toNumber()).to.equal(0);
  });

  it("test updating and retrieving updated value", async function () {
    // Снова читаем артефакт
    const metadata = JSON.parse(await remix.call('fileManager', 'getFile', 'artifacts/Storage.json'));
    const signer = (new ethers.providers.Web3Provider(web3Provider)).getSigner();
    
    // Деплоим новый экземпляр для второго теста
    let Storage = new ethers.ContractFactory(metadata.abi, metadata.data.bytecode.object, signer);
    let storage = await Storage.deploy();
    await storage.deployed();
    
    // Вызываем store и ждем завершения транзакции
    const setValue = await storage.store(56);
    await setValue.wait();
    
    // Проверяем, что значение обновилось
    expect((await storage.retrieve()).toNumber()).to.equal(56);
  });
});