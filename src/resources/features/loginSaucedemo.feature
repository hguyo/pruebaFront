@login
Feature: Login en SauceDemo

  @loginExitoso
  Scenario: Login exitoso en SauceDemo
    Given que estoy en la pagina de inicio de sesión de SauceDemo
    When ingreso el usuario "standard_user" y la contraseña "secret_sauce"
    Then debería ver la pagina principal de productos

  @loginFallido
  Scenario: Login fallido en SauceDemo con credenciales incorrectas
    Given que estoy en la página de inicio de sesión de SauceDemo
    When ingreso el usuario erroneo "usuario_invalido" y la contraseña "clave_invalida"
    Then debería ver un mensaje de error de login

  
