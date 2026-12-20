gdjs.Nivel1Code = {};
gdjs.Nivel1Code.localVariables = [];
gdjs.Nivel1Code.idToCallbackMap = new Map();
gdjs.Nivel1Code.GDEinsteinObjects1= [];
gdjs.Nivel1Code.GDEinsteinObjects2= [];
gdjs.Nivel1Code.GDParedFondoObjects1= [];
gdjs.Nivel1Code.GDParedFondoObjects2= [];
gdjs.Nivel1Code.GDpizarraObjects1= [];
gdjs.Nivel1Code.GDpizarraObjects2= [];
gdjs.Nivel1Code.GDPisoObjects1= [];
gdjs.Nivel1Code.GDPisoObjects2= [];
gdjs.Nivel1Code.GDFrenteObjects1= [];
gdjs.Nivel1Code.GDFrenteObjects2= [];


gdjs.Nivel1Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
}

}


};gdjs.Nivel1Code.eventsList1 = function(runtimeScene) {

{


gdjs.Nivel1Code.eventsList0(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.areSceneAssetsLoaded(runtimeScene, "Nivel1");
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "media/encuentros_cuencos_estereo.ogg", true, gdjs.evtTools.common.log10(10), 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Einstein"), gdjs.Nivel1Code.GDEinsteinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDEinsteinObjects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDEinsteinObjects1[i].getBehavior("TopDownMovement").isMoving() ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDEinsteinObjects1[k] = gdjs.Nivel1Code.GDEinsteinObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDEinsteinObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDEinsteinObjects1.length;i<l;++i) {
    if ( !(gdjs.Nivel1Code.GDEinsteinObjects1[i].getBehavior("Animation").getAnimationName() == "ataque") ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDEinsteinObjects1[k] = gdjs.Nivel1Code.GDEinsteinObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDEinsteinObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDEinsteinObjects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDEinsteinObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDEinsteinObjects1[i].getBehavior("Animation").setAnimationName("caminata");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Einstein"), gdjs.Nivel1Code.GDEinsteinObjects1);
{for(var i = 0, len = gdjs.Nivel1Code.GDEinsteinObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDEinsteinObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Einstein"), gdjs.Nivel1Code.GDEinsteinObjects1);
{for(var i = 0, len = gdjs.Nivel1Code.GDEinsteinObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDEinsteinObjects1[i].getBehavior("Flippable").flipX(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Einstein"), gdjs.Nivel1Code.GDEinsteinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDEinsteinObjects1.length;i<l;++i) {
    if ( !(gdjs.Nivel1Code.GDEinsteinObjects1[i].getBehavior("TopDownMovement").isMoving()) ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDEinsteinObjects1[k] = gdjs.Nivel1Code.GDEinsteinObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDEinsteinObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDEinsteinObjects1.length;i<l;++i) {
    if ( !(gdjs.Nivel1Code.GDEinsteinObjects1[i].getBehavior("Animation").getAnimationName() == "ataque") ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDEinsteinObjects1[k] = gdjs.Nivel1Code.GDEinsteinObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDEinsteinObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDEinsteinObjects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDEinsteinObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDEinsteinObjects1[i].getBehavior("Animation").setAnimationName("Idle");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Einstein"), gdjs.Nivel1Code.GDEinsteinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "f");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(10602892);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDEinsteinObjects1.length;i<l;++i) {
    if ( !(gdjs.Nivel1Code.GDEinsteinObjects1[i].getBehavior("Animation").getAnimationName() == "ataque") ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDEinsteinObjects1[k] = gdjs.Nivel1Code.GDEinsteinObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDEinsteinObjects1.length = k;
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDEinsteinObjects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDEinsteinObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDEinsteinObjects1[i].getBehavior("Animation").setAnimationName("ataque");
}
}
{gdjs.evtTools.sound.playMusic(runtimeScene, "media/sablelaser1s.ogg", false, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Einstein"), gdjs.Nivel1Code.GDEinsteinObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDEinsteinObjects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDEinsteinObjects1[i].getBehavior("Animation").getAnimationName() == "ataque" ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDEinsteinObjects1[k] = gdjs.Nivel1Code.GDEinsteinObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDEinsteinObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Nivel1Code.GDEinsteinObjects1.length;i<l;++i) {
    if ( gdjs.Nivel1Code.GDEinsteinObjects1[i].getBehavior("Animation").hasAnimationEnded() ) {
        isConditionTrue_0 = true;
        gdjs.Nivel1Code.GDEinsteinObjects1[k] = gdjs.Nivel1Code.GDEinsteinObjects1[i];
        ++k;
    }
}
gdjs.Nivel1Code.GDEinsteinObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Nivel1Code.GDEinsteinObjects1 */
{for(var i = 0, len = gdjs.Nivel1Code.GDEinsteinObjects1.length ;i < len;++i) {
    gdjs.Nivel1Code.GDEinsteinObjects1[i].getBehavior("Animation").setAnimationName("Idle");
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Einstein"), gdjs.Nivel1Code.GDEinsteinObjects1);
{gdjs.evtTools.camera.setCameraX(runtimeScene, gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getCameraX(runtimeScene, "", 0), (( gdjs.Nivel1Code.GDEinsteinObjects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDEinsteinObjects1[0].getPointX("")), 0.05), "", 0);
}
{gdjs.evtTools.camera.setCameraY(runtimeScene, gdjs.evtTools.common.lerp(gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0), (( gdjs.Nivel1Code.GDEinsteinObjects1.length === 0 ) ? 0 :gdjs.Nivel1Code.GDEinsteinObjects1[0].getPointY("")), 0.05), "", 0);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Nivel1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Nivel1Code.GDEinsteinObjects1.length = 0;
gdjs.Nivel1Code.GDEinsteinObjects2.length = 0;
gdjs.Nivel1Code.GDParedFondoObjects1.length = 0;
gdjs.Nivel1Code.GDParedFondoObjects2.length = 0;
gdjs.Nivel1Code.GDpizarraObjects1.length = 0;
gdjs.Nivel1Code.GDpizarraObjects2.length = 0;
gdjs.Nivel1Code.GDPisoObjects1.length = 0;
gdjs.Nivel1Code.GDPisoObjects2.length = 0;
gdjs.Nivel1Code.GDFrenteObjects1.length = 0;
gdjs.Nivel1Code.GDFrenteObjects2.length = 0;

gdjs.Nivel1Code.eventsList1(runtimeScene);
gdjs.Nivel1Code.GDEinsteinObjects1.length = 0;
gdjs.Nivel1Code.GDEinsteinObjects2.length = 0;
gdjs.Nivel1Code.GDParedFondoObjects1.length = 0;
gdjs.Nivel1Code.GDParedFondoObjects2.length = 0;
gdjs.Nivel1Code.GDpizarraObjects1.length = 0;
gdjs.Nivel1Code.GDpizarraObjects2.length = 0;
gdjs.Nivel1Code.GDPisoObjects1.length = 0;
gdjs.Nivel1Code.GDPisoObjects2.length = 0;
gdjs.Nivel1Code.GDFrenteObjects1.length = 0;
gdjs.Nivel1Code.GDFrenteObjects2.length = 0;


return;

}

gdjs['Nivel1Code'] = gdjs.Nivel1Code;
