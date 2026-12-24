import{test as basetest } from '@playwright/test';
interface TestDataForOrder {
 username: string;
 password: string;
 productName: string;
}

export const customtest = basetest.extend<{testDataForOrder:TestDataForOrder}>(
{
 testDataForOrder : {
    username: "vanamsanthosh15@gmail.com",
    password: "Test@123",
    productName: "ZARA COAT 3"
                    }

}
)