using {managed} from '@sap/cds/common';

namespace com.cy.demo;

@odata.draft.enabled
entity Departments : managed {
    key ID     : UUID;
        @changelog
        name   : String(100);
        @changelog
        budget : Decimal(15, 2);
        @changelog 
        manager : String(100);
         @changelog 
        location : String(100);


}
