sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/routing/History"
], (Controller, JSONModel, History) => {
    "use strict";

    return Controller.extend("salesorder.controller.Attention", {
        onInit() {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("Attention").attachPatternMatched(this._onRouteMatched, this);
        },

        _onRouteMatched: function (oEvent) {
            var oView = this.getView();
            var oModel = new JSONModel();
            
            // Load JSON using absolute path relative to component to fix FLP sandbox paths
            var sUrl = sap.ui.require.toUrl("salesorder/data/Attention.json") + "?_=" + new Date().getTime();
            oModel.loadData(sUrl);
            oView.setModel(oModel);
        },

        onNavBack: function () {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();

            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                this.getOwnerComponent().getRouter().navTo("RouteView1", {}, true);
            }
        },

        onIssuePress: function () {
            this.getOwnerComponent().getRouter().navTo("Resolution");
        },

        // Formatter for row highlight state based on multiple statuses
        rowHighlight: function (s09, incomplete, credit, gts, sales, conf, warehouse) {
            var aStatuses = [s09, incomplete, credit, gts, sales, conf, warehouse];
            var iIssueCount = aStatuses.filter(function (s) { return s === "ISSUE"; }).length;
            
            // Return native UI5 states: Error = Red, Warning = Orange
            if (iIssueCount > 1) {
                return "Error";
            } else {
                return "Warning";
            }
        }
    });
});
