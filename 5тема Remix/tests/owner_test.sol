// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.7.0 <0.9.0;

import "remix_tests.sol"; 
import "../contracts/2_Owner.sol";

contract OwnerTest {
    Owner ownerToTest;
    address acc_0;
    address acc_1;

    function beforeAll () public {
        ownerToTest = new Owner();
        acc_0 = address(this);
        acc_1 = address(0x123);
    }

    function checkInitialOwner () public {
        Assert.equal(ownerToTest.getOwner(), acc_0, "Initial owner should be the deployer");
    }

    function checkChangeOwner () public {
        ownerToTest.changeOwner(acc_1);
        Assert.equal(ownerToTest.getOwner(), acc_1, "Owner should be changed to acc_1");
    }
}