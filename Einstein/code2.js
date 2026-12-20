gdjs.NivelBaseCode = {};
gdjs.NivelBaseCode.localVariables = [];
gdjs.NivelBaseCode.idToCallbackMap = new Map();


gdjs.NivelBaseCode.eventsList0 = function(runtimeScene) {

};

gdjs.NivelBaseCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();


gdjs.NivelBaseCode.eventsList0(runtimeScene);


return;

}

gdjs['NivelBaseCode'] = gdjs.NivelBaseCode;
