class SceneGame extends MyScene {

    constructor() {

        super();

        this.road;

        //オブジェクトの当たり判定の大きさ
        this.OBJ_SIZE = 7;

        //ゲームオーバーのフラグ
        this.flagOver;

        this.Time;

        //時間の計測
        this.startTime;
        this.nowTime;

        this.flag = false;

        //メッセージ描画マン
        this.message;

        //スコア
        this.score;

        this.count;

    }

    Begin() {

        super.Begin();

        this.road = new Road();
        this.road.setInitRoad();

        //カメラの設定
        this.camera.mode = CAMERA_THIRD_PERSON;
        this.camera.camera.setPosition(0, -200, 600);
        this.camera.camera.lookAt(0, 0, 0);

        //オブジェクトの設定  
        this.obj.range_object = 20;
        this.obj.setData(dataObject);
        this.obj.setStartPosition(0, 300);
        this.obj.theta = 90;

        //テキスト描画用
        this.message = createGraphics(400, 150);
        this.message.background(100, 100, 255);
        this.message.fill(255, 255, 255);
        this.message.textAlign(CENTER);
        this.message.textSize(75);
        //this.message.text('The Dash', 200, 80);

        //道の計算の呼び出し周期
        this.count = 0;

        this.flagOver = false;
        this.score = 0;



    }

    Scene(flag_Key) {

        //0キーの入力　デバッグ
        if (flag_Key['0'.charCodeAt(0)] == 1) console.log(this.obj.data_csv);

        //cキーの入力　カメラ切り替え
        if (flag_Key['c'.charCodeAt(0)] == 1) {
            this.flag = true;
        }

        if (flag_Key['c'.charCodeAt(0)] == 0 && this.flag) {
            this.camera.mode = 1 - this.camera.mode;
            console.log(this.camera.mode);
            this.flag = false;
        }

        //eキーの入力 次の画面へ
        if (flag_Key['e'.charCodeAt(0)] == 1) return SCENE_TITLE;

        //dキーの入力　右回転
        if (flag_Key['d'.charCodeAt(0)] == 1 && !this.flagOver) this.obj.position.x += 2.5;
        //aキーの入力　左回転
        if (flag_Key['a'.charCodeAt(0)] == 1 && !this.flagOver) this.obj.position.x -= 2.5;


        if (this.road.judgeCol(this.obj.position.x)) {
            this.flagOver = true;
        }

        //ゲームオーバー時の処理
        if (!this.flagOver) {


            //道の更新
            // if (this.count % 4 == 0) this.road.calcRoad();
            this.road.calcRoad(this.count);

            this.road.changnLevel(this.score);

            //Max 2^53
            this.count++;
            //スコア計算(生存時間(秒)をスコアとする)
            this.score = parseInt(this.count / 60);
            //console.log((this.road.data[1] + this.road.width / 2) * this.road.obj.range_object)


        } else {
            this.nowTime = Date.now();
            this.drawGameOver();
        }

        //drawingContext.fillRect(100, 10, 700, 100);

        //オブジェクト描画
        this.obj.drawObjects();

        //道の描画
        this.road.drawRoad();

        //地面描画
        this.road.drarwGround();

        //スコア表示
        this.drawText();

        return SCENE_GAME;
    }

    End() {
        super.End();
        this.maze = null;
        this.Time = null;
        this.road = null;
    }

    wheel(delta) {
        if (delta > 0) this.camera.start.x += 20;
        else this.camera.start.x -= 20;
    }

    //スコア表示
    drawText() {
        //スコア
        push();
        noStroke();
        translate(480, -300, -500);
        this.message = createGraphics(400, 150);
        this.message.background(100, 100, 255);
        this.message.fill(255, 255, 255);
        this.message.textSize(100);
        this.message.text(this.score, 140, 120);
        texture(this.message);
        rotateX(18.4);
        plane(400, 150);
        pop();

        push();
        noStroke();
        ambientMaterial(255, 255, 255);
        translate(480, -300, -500 - 1);
        rotateX(18.4);
        plane(400 + 20, 150 + 20);
        pop();
    }

    //ゲームオーバーの表示
    drawGameOver() {
        //スコア
        push();
        noStroke();
        translate(0, -200, 100);
        this.message = createGraphics(400, 150);
        this.message.textAlign(CENTER);
        this.message.background(100, 100, 255);
        this.message.fill(255, 255, 255);
        this.message.textSize(65);
        this.message.text("GameOver", 200, 80);
        texture(this.message);
        this.message.textSize(30);
        this.message.text("¥nPress E key", 200, 80);
        texture(this.message);
        rotateX(18.4);
        plane(400, 150);
        pop();

        push();
        noStroke();
        ambientMaterial(255, 255, 255);
        translate(0, -200, 100 - 1);
        rotateX(18.4);
        plane(400 + 20, 150 + 20);
        pop();
    }

    //難易度アップ
    changeLevel() {

    }

}