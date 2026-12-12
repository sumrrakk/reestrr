// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.7.0 <0.9.0;

import "remix_tests.sol"; 
import "../contracts/VendingMachine.sol"; // Проверьте, чтобы имя файла совпадало

contract VendingMachineTest {
    VendingMachine vendingToTest;

    function beforeAll() public {
        // Передаем "CUP" в конструктор, так как он теперь требует аргумент
        vendingToTest = new VendingMachine("CUP");
    }

    function checkInitialBalance() public {
        // Проверяем, что начальный баланс равен 100
        Assert.equal(vendingToTest.getVendingMachineBalance(), uint(100), "Initial balance should be 100");
    }

    function checkRefill() public {
        // Пополняем на 1
        vendingToTest.refill(1);
        // Проверяем, что баланс стал 101
        Assert.equal(vendingToTest.getVendingMachineBalance(), uint(101), "Balance should be 101 after refill");
    }
}