class MyScene {
    constructor() {

        //カメラの定義
        this.camera;

        //オブジェクトの定義
        this.obj;
    }

    Begin() {
        //カメラの設定
        this.camera = new MyCamera();
        this.camera.camera = createCamera();

        //オブジェクトの設定
        this.obj = new object();
    }


    End() {
        this.camera = null;
        this.obj = null;
    }
}