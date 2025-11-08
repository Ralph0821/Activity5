sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/resource/ResourceModel",
    "sapips/training/jsonbinding/model/formatter"
], (Controller, JSONModel, ResourceModel, formatter) => {
    "use strict";

    return Controller.extend("sapips.training.jsonbinding.controller.MainView", {
        formatter: formatter,

        onInit() {
            // --- Main Model (Employee Info) ---
            const oData = {
                Eid: "ralph.rene.baraquiel",
                Enabled: true,
                Address: {
                    Street: "123 Main St",
                    City: "Makati",
                    Zip: "1200",
                    Country: "Philippines"
                },
                SalesAmount: 10000,
                CurrencyCode: "PHP"
            };

            const oModel = new JSONModel(oData);
            this.getView().setModel(oModel, "myModel");

            // --- i18n Model ---
            const i18nModel = new ResourceModel({
                bundleName: "sapips.training.jsonbinding.i18n.i18n"
            });
            this.getView().setModel(i18nModel, "i18n");
            this.oBundle = i18nModel.getResourceBundle();

            // --- Product Model (JSON file) ---
            const oProductModel = new JSONModel();
            oProductModel.loadData("model/products.json"); // <-- make sure this file exists
            this.getView().setModel(oProductModel, "ProductModel");
        },

        // --- When product is selected from the list ---
        onListItemPress(oEvent) {
            const oSelectedItem = oEvent.getSource();
            const oContext = oSelectedItem.getBindingContext("ProductModel");

            // Automatically bind details form to the selected product
            this.byId("form02").bindElement({
                path: oContext.getPath(),
                model: "ProductModel"
            });
        },

        // --- Send email using formatter ---
        onSendEmail() {
            const sEmployeeId = this.getView().getModel("myModel").getProperty("/Eid");
            const sMailLink = formatter.formatMail(sEmployeeId, this.oBundle);

            // Open the email client with generated mailto link
            window.location.href = sMailLink;
        }
    });
});