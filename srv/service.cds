using com.cy.demo as demo from '../db/schema';

service service {
    entity Departments as projection on demo.Departments;
}
