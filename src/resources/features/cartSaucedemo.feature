@completo
Feature: Carrito de compras

    @añadirCarrito
    Scenario: Añadir un artículo al carrito de compras
        Given que estoy en el inventario de productos de SauceDemo
        When selecciono un producto
        Then el contador del carrito debe mostrar uno

    @visualizacionDeCarrito
    Scenario: Visualizar el carrito de compras
        Given que seleccione un producto en el inventario de SauceDemo
        When hago clic en el icono del carrito
        Then debería ver los artículos en mi carrito


    @finalizarCompra
    Scenario: Finalizar la compra
        Given que estoy en el carrito de compras
        And ingreso los valores correspondientes y hago click en continuar
        When hago clic en el botón de finalizar compra
        Then debería ver la página de confirmación de compra