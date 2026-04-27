sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"changelogfiori/test/integration/pages/DepartmentsList",
	"changelogfiori/test/integration/pages/DepartmentsObjectPage"
], function (JourneyRunner, DepartmentsList, DepartmentsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('changelogfiori') + '/test/flp.html#app-preview',
        pages: {
			onTheDepartmentsList: DepartmentsList,
			onTheDepartmentsObjectPage: DepartmentsObjectPage
        },
        async: true
    });

    return runner;
});

