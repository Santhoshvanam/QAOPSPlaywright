Feature: Ecommerce Validations
  @Regression
  Scenario: Place the order
    Given a login to Ecommerce application with "vanamsanthosh15@gmail.com" and "Test@123"
    When Add "ZARA COAT 3" to cart
    Then Verify "ZARA COAT 3" is displayed in the cart
    When Enter Valid details and place the order
    Then Verify order in present in the order history

  @Validation
  Scenario Outline: Place the order
    Given a login to Ecommerce2 application with "<username>" and "<password>"
    Then Verify Error message is displayed
    

    Examples:
        | username                   |  password    |
        | vanamsanthosh15@gmail.com  | Test@123     |
        | vanamsanthosh615@gmail.com  | Test@12344  |