class SceneTank {

    constructor() {
        //オブジェクトの定義
        this.obj;


        this.raycast = new RayCast();

        this.mx;//マウスのｘ座標の定義
        this.my;//マウスのy座標の定義

        this.flagClicked = false;
    }

    Begin(data = []) {

        //オブジェクトの設定
        this.obj = new object();

        //オブジェクトの設定  
        this.obj.range_object = 15;
        this.obj.setData(data);

        this.raycast.obj = this.obj;

    }

    Scene(flag_Key) {

        //0キーの入力　デバッグ
        if (flag_Key['0'.charCodeAt(0)] == 1) {
            //console.log(this.camera.lookat);
            console.log(this.raycast.slctObj);
        }

        if (flag_Key['o'.charCodeAt(0)] == 1) {
            console.log(this.obj.data_csv);
        }

        this.raycast.calcValue();

        if (flag_Key['a'.charCodeAt(0)] == 1) {
            this.raycast.rayCastSize();//レイキャストでのリサイズ
        } else {
            this.raycast.setFlagClicked(false);
            this.raycast.rayCastMove();//レイキャストでの移動
        }

        if (flag_Key['x'.charCodeAt(0)]) this.obj.rotateX(1);
        else if (flag_Key['y'.charCodeAt(0)]) this.obj.rotateY(-1);
        else if (flag_Key['z'.charCodeAt(0)]) this.obj.rotateZ(1);

        //オブジェクトを描画する
        this.obj.drawObjects();

        //矢印の描画
        this.raycast.drawCone();
        return SCENE_TANK;
    }

    End() {
        this.obj = null;
    }

    //カーソルを合わせる円錐描画
    setCone() {

        this.raycast.slctObj = [];
        //console.log(this.obj.data_csv.length);

        //チェックがついているオブジェクトだけに円錐描画
        for (let i = 0; i < this.obj.data_csv.length; i++) {
            if (this.obj.data_csv[i][13] == false) continue;
            this.raycast.addSlctObj([(this.obj.getX(i) + this.obj.getSizeX(i) + this.raycast.coneToObj) * this.obj.range_object, - this.obj.range_object * this.obj.getY(i), this.obj.range_object * this.obj.getZ(i), 0, i]);
            this.raycast.addSlctObj([this.obj.range_object * this.obj.getX(i), (- this.obj.getY(i) - this.obj.getSizeY(i) - this.raycast.coneToObj) * this.obj.range_object, this.obj.range_object * this.obj.getZ(i), 1, i]);
            this.raycast.addSlctObj([this.obj.range_object * this.obj.getX(i), - this.obj.range_object * this.obj.getY(i), (this.obj.getZ(i) + this.obj.getSizeZ(i) + this.raycast.coneToObj) * this.obj.range_object, 2, i]);
        }
    }

    wheel(delta) {
        if (delta > 0) this.camera.start.x += 20;
        else this.camera.start.x -= 20;
    }
}