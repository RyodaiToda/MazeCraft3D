var canvas;//?L?????o?X
const CANVAS_SIZE = 800; //canvas??T?C?Y

const SCENE_TITLE = 1;
const SCENE_GAME = 2;


var flag_Key = [...Array(256)].map(() => 0);

//?V?[???????
var Scene;

//?V?[?????
var Scene_title;
var Scene_game;

let img;
let customFont;


function setup() {

    //???[?J???X?g???[?W????I?u?W?F?N?g??f?[?^???擾????
    const stroredObjectData = JSON.parse(sessionStorage.getItem('objectData'));
    //?f?[?^????????????g?? ????????????f?[?^???g??(?p???_)
    if (stroredObjectData != null) dataObject = stroredObjectData;
    else sessionStorage.setItem('objectData', JSON.stringify(dataObject));


    //???[?J???X?g???[?W??????H??f?[?^???擾????
    const stroredMazeData = JSON.parse(sessionStorage.getItem('mazeData'));
    //?f?[?^????????????g?? ????????????f?[?^???g??
    if (stroredMazeData != null) dataMaze = stroredMazeData;
    else sessionStorage.setItem('mazeData', JSON.stringify(dataMaze));

    //?L?????o?X????
    canvas = createCanvas(CANVAS_SIZE, CANVAS_SIZE, WEBGL);
    canvas.parent('p5canvas');

    angleMode(DEGREES);

    //?V?[??????
    Scene = SCENE_TITLE;
    Scene_title = new SceneTitle();
    Scene_game = new SceneGame();

    Scene_title.Begin();

    //?J????????
    setCamera(Scene_title.camera.camera);

    ambientLight(200, 200, 200);
    const v = createVector(0, 1, -1);
    directionalLight(255, 255, 255, v);

    //debugMode();

}

//1?b??60???яo???????
function draw() {

    background(0, 0, 50);

    ambientLight(100);
    directionalLight(255, 255, 255, 0, 1, -1);

    var next;

    //Scene
    switch (Scene) {
        //?^?C?g?????
        case SCENE_TITLE:
            next = Scene_title.Scene(flag_Key);
            if (next != SCENE_TITLE) {
                Scene_title.End();
            }
            break;

        //?Q?[?????
        case SCENE_GAME:
            next = Scene_game.Scene(flag_Key, mouseX, mouseY);
            if (next != SCENE_GAME) {
                Scene_game.End();
            }
            break;

        default:
            break;
    }

    //??????????????????A????????????????????????
    if (Scene != next) {
        switch (next) {
            case SCENE_TITLE:
                Scene_title.Begin();
                setCamera(Scene_title.camera.camera);
                break;

            case SCENE_GAME:
                Scene_game.Begin();
                //setCamera(Scene_game.camera.camera);
                break;
        }

        Scene = next;
    }


}

function keypress_ivent(e) {
    flag_Key[e.key.charCodeAt(0)] = 1;
}

function keyup_ivent(e) {
    flag_Key[e.key.charCodeAt(0)] = 0;
}

function mouseWheel(event) {
	if(Scene == SCENE_GAME)Scene_game.wheel(event.delta);
}