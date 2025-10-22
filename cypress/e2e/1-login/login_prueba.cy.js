describe('Prueba de Login', () => {
  beforeEach(() => {
    // Asegúrate de que el servidor esté corriendo y visita la página de login
    cy.visit('http://localhost:4200/login'); // Cambia la URL si es necesario
  });

  it('Debería permitir el inicio de sesión con las credenciales correctas', () => {
    // Ingresa el correo electrónico
    cy.get('input[formControlName="Email"]').type('jsanchezm17@miumg.edu.gt');

    // Ingresa la contraseña
    cy.get('input[formControlName="password"]').type('Usuario1!');

    // Haz clic en el botón de inicio de sesión
    cy.get('button[type="submit"]').contains('Iniciar Sesión').click();

    cy.url().should('include', '/dashboard');  // Ajusta la URL si es necesario

  });

  it('Debería mostrar un mensaje de error con credenciales incorrectas', () => {
    // Ingresa un correo electrónico incorrecto
    cy.get('input[formControlName="Email"]').type('incorrect@example.com');

    // Ingresa una contraseña incorrecta
    cy.get('input[formControlName="password"]').type('IncorrectPassword');

    // Haz clic en el botón de inicio de sesión
    cy.get('button[type="submit"]').contains('Iniciar Sesión').click();

  });
});

