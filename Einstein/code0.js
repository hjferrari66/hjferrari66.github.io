gdjs.IntroCode = {};
gdjs.IntroCode.localVariables = [];
gdjs.IntroCode.idToCallbackMap = new Map();
gdjs.IntroCode.GDTunelObjects1= [];
gdjs.IntroCode.GDTunelObjects2= [];
gdjs.IntroCode.GDTitEspObjects1= [];
gdjs.IntroCode.GDTitEspObjects2= [];
gdjs.IntroCode.GDTitInglObjects1= [];
gdjs.IntroCode.GDTitInglObjects2= [];


gdjs.IntroCode.mapOfGDgdjs_9546IntroCode_9546GDTitEspObjects1Objects = Hashtable.newFrom({"TitEsp": gdjs.IntroCode.GDTitEspObjects1});
gdjs.IntroCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("TitEsp"), gdjs.IntroCode.GDTitEspObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.IntroCode.mapOfGDgdjs_9546IntroCode_9546GDTitEspObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Nivel1", false);
}
}

}


};

gdjs.IntroCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.IntroCode.GDTunelObjects1.length = 0;
gdjs.IntroCode.GDTunelObjects2.length = 0;
gdjs.IntroCode.GDTitEspObjects1.length = 0;
gdjs.IntroCode.GDTitEspObjects2.length = 0;
gdjs.IntroCode.GDTitInglObjects1.length = 0;
gdjs.IntroCode.GDTitInglObjects2.length = 0;

gdjs.IntroCode.eventsList0(runtimeScene);
gdjs.IntroCode.GDTunelObjects1.length = 0;
gdjs.IntroCode.GDTunelObjects2.length = 0;
gdjs.IntroCode.GDTitEspObjects1.length = 0;
gdjs.IntroCode.GDTitEspObjects2.length = 0;
gdjs.IntroCode.GDTitInglObjects1.length = 0;
gdjs.IntroCode.GDTitInglObjects2.length = 0;


return;

}

gdjs['IntroCode'] = gdjs.IntroCode;
