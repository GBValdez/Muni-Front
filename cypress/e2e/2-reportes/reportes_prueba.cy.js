describe('Prueba de navegación en el Sidebar y creación de Reporte', () => {
    beforeEach(() => {
    // Asegúrate de que el servidor esté corriendo y visita la página de login
    cy.visit('http://localhost:4200/login'); // Cambia la URL si es necesario
  });

  it('Debería permitir acceder a la sección de Reportes desde el Sidebar y crear un reporte', () => {

       // Ingresa el correo electrónico
    cy.get('input[formControlName="Email"]').type('jsanchezm17@miumg.edu.gt');

    // Ingresa la contraseña
    cy.get('input[formControlName="password"]').type('Usuario1!');

    // Haz clic en el botón de inicio de sesión
    cy.get('button[type="submit"]').contains('Iniciar Sesión').click();


    cy.url().should('include', '/dashboard');  // Ajusta la URL si es necesario

    // Verifica que el sidebar esté visible
    cy.get('.listOptions').should('be.visible');

    // Haz clic en el enlace de "Reportes" en el sidebar
    cy.get('[title="Reportes"]').click();  // Ajusta el texto si es diferente


    // Verifica que el botón de "Crear Reporte" esté visible
    cy.get('button').contains('Crear Reporte').should('be.visible');

    // Haz clic en el botón de "Crear Reporte"
    cy.get('button').contains('Crear Reporte').click();

    // Verifica que el formulario para crear un reporte aparezca
    cy.get('input[formcontrolname="title"]').should('be.visible');
    cy.get('textarea[formcontrolname="description"]').should('be.visible');
    cy.get('textarea[formcontrolname="location"]').should('be.visible');
    cy.get('mat-select[formcontrolname="typeId"]').click();
    cy.get('mat-option[ng-reflect-value="6"]').click();

    // Completa el formulario de creación de reporte
    cy.get('input[formcontrolname="title"]').type('Nuevo reporte de bache');
    cy.get('textarea[formcontrolname="description"]').type('Bache en la calle 10 necesita reparación urgente');
    cy.get('textarea[formcontrolname="location"]').type('Calle 10');



    // Haz clic en el botón de "Enviar Reporte"
    cy.get('button[type="submit"]').contains('Guardar').click();


    cy.get('.swal2-confirm').click();
    cy.get('.swal2-confirm').click();
  });
});

