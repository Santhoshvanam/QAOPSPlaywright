Feature: Ecommerce Validations
  @Validation
  @foo
  Scenario Outline: Place the order
    Given a login to Ecommerce2 application with "<username>" and "<password>"
    Then Verify Error message is displayed
    

    Examples:
        | username                   |  password    |
        | vanamsanthosh15@gmail.com  | Test@123     |
        | vanamsanthosh615@gmail.com  | Test@12344  |