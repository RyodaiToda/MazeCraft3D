var canvas;
var data_object = [];//csv??ｿｽ?ｿｽf??ｿｽ?ｿｽ[??ｿｽ?ｿｽ^??ｿｽ?ｿｽ??ｿｽ?ｿｽ??ｿｽ?ｿｽi??ｿｽ?ｿｽ[??ｿｽ?ｿｽ??ｿｽ?ｿｽ??ｿｽ?ｿｽ??ｿｽ?ｿｽP
data_object[0] = [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, true];

const CANVAS_SIZE = 600; //canvas??ｿｽ?ｿｽﾌサ??ｿｽ?ｿｽC??ｿｽ?ｿｽY
var num_axis = 5;//??ｿｽ?ｿｽO??ｿｽ?ｿｽ??ｿｽ?ｿｽ??ｿｽ?ｿｽb??ｿｽ?ｿｽh??ｿｽ?ｿｽﾌ撰ｿｽ

let cam;
let range = 200; //??ｿｽ?ｿｽT??ｿｽ?ｿｽC??ｿｽ?ｿｽY
let range_axis = 30;

const SCENE_TITLE = 1;
const SCENE_GAME = 2;
const SCENE_TANK = 3;

document.addEventListener('keypress', keypress_event);
document.addEventListener('keyup', keyup_event);

var flag_Key = [...Array(256)].map(() => 0);

var Scene;

var Scene_tank;


function setup() {

    canvas = createCanvas(CANVAS_SIZE, CANVAS_SIZE, WEBGL);
    canvas.parent('p5canvas');

    cam = createCamera();
    setCamera(cam);

    Scene = SCENE_TANK;
    Scene_tank = new SceneTank();
    Scene_tank.Begin(data_object);

    inputData();

}

function draw() {

    //??ｿｽ?ｿｽw??ｿｽ?ｿｽi??ｿｽ?ｿｽF
    background(120, 120, 255);

    ambientLight(100);
    directionalLight(255, 255, 255, 0, 1, -1);
    draw_axis();

    Scene_tank.Scene(flag_Key);

}

function keypress_event(e) {
    flag_Key[e.key.charCodeAt(0)] = 1;
}

function keyup_event(e) {
    flag_Key[e.key.charCodeAt(0)] = 0;
}

function mouseClicked() {
    this.Scene_tank.raycast.setFlagClicked(false);
}

function resetAngle() {
    Scene_tank.obj.resetAngle();
    Scene_tank.setCone();
}

function resetLocate() {
    Scene_tank.obj.resetLocate();
    Scene_tank.setCone();
}

function inputData() {
    data_object = tableData;
    //console.log(data_object);
    Scene_tank.obj.setData(data_object);
    Scene_tank.setCone();
    //console.log(Scene_tank.raycast.slctObj);

    clear();
    initKeyFlag();

}

function initKeyFlag() {
    for (var i = 0; i < flag_Key.length; i++) {
        flag_Key[i] = 0;
    }
}


//??ｿｽ?ｿｽ??ｿｽ?ｿｽ??ｿｽ?ｿｽW??ｿｽ?ｿｽ??ｿｽ?ｿｽ??ｿｽ?ｿｽ??ｿｽ?ｿｽ`??ｿｽ?ｿｽ謔ｷ??ｿｽ?ｿｽ??ｿｽ?ｿｽﾖ撰ｿｽ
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
    stroke(255, 0, 0);//blue
    //line(-canvas_size, 0, 0, canvas_size, 0, 0);
    line(0, 0, 0, CANVAS_SIZE, 0, 0);

    stroke(0, 255, 0);//green
    //line(0, -canvas_size, 0, 0, canvas_size, 0);
    line(0, 0, 0, 0, -CANVAS_SIZE, 0);

    stroke(0, 0, 255);//red
    //line(0, 0, -canvas_size, 0, 0, canvas_size);
    line(0, 0, 0, 0, 0, CANVAS_SIZE);
    pop();
}

