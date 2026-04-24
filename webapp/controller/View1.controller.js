sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("salesorder.controller.View1", {
        onInit() {
            // Data is hardcoded in the view, no JSON model needed
        },

        onAfterRendering: function () {
            // VBox doesn't support a native 'press' event, so we attach a browser event
            var oAttentionCard = this.getView().byId("attentionCard");
            if (oAttentionCard) {
                oAttentionCard.attachBrowserEvent("click", this.onAttentionPress.bind(this));
            }
        },

        onAttentionPress: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("Attention");
        }
    });
});