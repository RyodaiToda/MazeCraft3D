var canvas;//?L?????o?X
const CANVAS_SIZE = 800; //canvas??T?C?Y

const SCENE_TITLE = 1;
const SCENE_GAME = 2;
let range_axis = 50;
let num_axis = 10;

var flag_Key = [...Array(256)].map(() => 0);

//?V?[???????
var Scene;

//?V?[?????
var Scene_title;
var Scene_game;


let img;
let customFont;


// function preload() {
//     //img = loadImage('TheMaze.jpg');
//     //myFont = loadFont("https://fonts.gstatic.com/ea/notosansjapanese/v6/NotoSansJP-Thin.otf");
// }


function setup() {

    const stroredObjectData = JSON.parse(sessionStorage.getItem('objectData'));
    if (stroredObjectData != null) dataObject = stroredObjectData;
    else sessionStorage.setItem('objectData', JSON.stringify(dataObject));

    const stroredMazeData = JSON.parse(sessionStorage.getItem('mazeData'));

    if (stroredMazeData != null) dataMaze = stroredMazeData;
    else sessionStorage.setItem('mazeData', JSON.stringify(dataMaze));

    canvas = createCanvas(CANVAS_SIZE, CANVAS_SIZE * 0.8, WEBGL);
    canvas.parent('p5canvas');

    angleMode(DEGREES);

    Scene = SCENE_TITLE;
    Scene_title = new SceneTitle();
    Scene_game = new SceneGame();

    Scene_title.Begin();

    setCamera(Scene_title.camera.camera);

    ambientLight(200, 200, 200);
    const v = createVector(0, 1, -1);
    directionalLight(255, 255, 255, v);

   //debugMode();

}

function draw() {

    background(0, 0, 50);

    ambientLight(100);
    directionalLight(255, 255, 255, 0, 1, -1);
    ambientMaterial(255);

    orbitControl(3, 3);

    //draw_axis();

    var next;

    //Scene
    switch (Scene) {

        case SCENE_TITLE:
            next = Scene_title.Scene(flag_Key);
            if (next != SCENE_TITLE) {
                Scene_title.End();
            }
            break;

        case SCENE_GAME:
            next = Scene_game.Scene(flag_Key);
            if (next != SCENE_GAME) {
                Scene_game.End();
            }
            break;

        default:
            break;
    }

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
    //console.log(count);

}

function keypress_ivent(e) {
    flag_Key[e.key.charCodeAt(0)] = 1;
}

function keyup_ivent(e) {
    flag_Key[e.key.charCodeAt(0)] = 0;
}

function mouseWheel(event) {
    if (Scene == SCENE_GAME) Scene_game.wheel(event.delta);
}

function draw_axis() {

    stroke(255, 255, 255);
    for (let j = 0; j < 1; j++) {
        for (let i = -num_axis; i <= num_axis; i++) {
            if (i != 0) {
                line(-range_axis * num_axis, -j * range_axis, range_axis * i, range_axis * num_axis, -j * range_axis, range_axis * i);  //x-z?????O???b?h?`??
                line(range_axis * i, -j * range_axis, -range_axis * num_axis, range_axis * i, -j * range_axis, range_axis * num_axis);
            }
        }
    }

    line(0, 0, 0, - num_axis * range_axis, 0, 0);
    line(0, 0, 0, 0, 0, - num_axis * range_axis);


    push();
    stroke(0, 0, 255);//blue
    //line(-canvas_size, 0, 0, canvas_size, 0, 0);
    line(0, 0, 0, CANVAS_SIZE, 0, 0);

    stroke(0, 255, 0);//green
    //line(0, -canvas_size, 0, 0, canvas_size, 0);
    line(0, 0, 0, 0, -CANVAS_SIZE, 0);

    stroke(255, 0, 0);//red
    //line(0, 0, -canvas_size, 0, 0, canvas_size);
    line(0, 0, 0, 0, 0, CANVAS_SIZE);
    pop();
}
