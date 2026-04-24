sap.ui.define([
    "sap/ui/core/UIComponent",
    "salesorder/model/models"
], (UIComponent, models) => {
    "use strict";

    return UIComponent.extend("salesorder.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // Force load the microchart library to bypass Fiori Sandbox manifest caching
            sap.ui.getCore().loadLibrary("sap.suite.ui.microchart");

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        }
    });
});