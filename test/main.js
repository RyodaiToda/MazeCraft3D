var canvas;//キャンバス
const CANVAS_SIZE = 800; //canvasのサイズ

const SCENE_TITLE = 1;
const SCENE_GAME = 2;


var flag_Key = [...Array(256)].map(() => 0);

//シーン状態変数
var Scene;

//シーン状態
var Scene_title;
var Scene_game;

let img;
let customFont;


function preload() {
    //img = loadImage('TheMaze.jpg');
    //myFont = loadFont("https://fonts.gstatic.com/ea/notosansjapanese/v6/NotoSansJP-Thin.otf");
}


//1度だけ呼び出される関数
function setup() {

    //ローカルストレージからオブジェクトのデータを取得する
    const stroredObjectData = JSON.parse(sessionStorage.getItem('objectData'));
    //データがあればそれを使う 無ければ初期のデータを使う(パンダ)
    if (stroredObjectData != null) dataObject = stroredObjectData;
    else sessionStorage.setItem('objectData', JSON.stringify(dataObject));


    //ローカルストレージから迷路のデータを取得する
    const stroredMazeData = JSON.parse(sessionStorage.getItem('mazeData'));
    //データがあればそれを使う 無ければ初期のデータを使う
    if (stroredMazeData != null) dataMaze = stroredMazeData;
    else sessionStorage.setItem('mazeData', JSON.stringify(dataMaze));

    //キャンバスを設定
    canvas = createCanvas(CANVAS_SIZE, CANVAS_SIZE, WEBGL);
    canvas.parent('p5canvas');

    angleMode(DEGREES);

    //シーンを設定
    Scene = SCENE_TITLE;
    Scene_title = new SceneTitle();
    Scene_game = new SceneGame();

    Scene_title.Begin();

    //カメラを設定
    setCamera(Scene_title.camera.camera);

    ambientLight(200, 200, 200);
    const v = createVector(0, 1, -1);
    directionalLight(255, 255, 255, v);


}

//1秒に60回呼び出される関数
function draw() {

    background(0, 0, 50);

    ambientLight(100);
    directionalLight(255, 255, 255, 0, 1, -1);
    ambientMaterial(255);

    var next;

    //Scene
    switch (Scene) {
        //タイトル画面
        case SCENE_TITLE:
            next = Scene_title.Scene(flag_Key);
            if (next != SCENE_TITLE) {
                Scene_title.End();
            }
            break;

        //ゲーム画面
        case SCENE_GAME:
            next = Scene_game.Scene(flag_Key, mouseX, mouseY);
            if (next != SCENE_GAME) {
                Scene_game.End();
            }
            break;

        default:
            break;
    }

    //もし次の画面が別の画面なら、その画面の準備をしなければならない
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