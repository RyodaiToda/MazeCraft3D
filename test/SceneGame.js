class SceneGame extends MyScene {

    constructor() {

        super();

        //オブジェクトの当たり判定の大きさ
        this.OBJ_SIZE = 7;

        //迷路の定義
        this.maze;

        this.mx;//マウスのｘ座標の定義
        this.my;//マウスのy座標の定義

        //ゴールのフラグ
        this.isGoal;

        this.Time;

        //時間の計測
        this.startTime;
        this.nowTime;

        this.flag = false;

        //クリアタイム
        this.scoreTime;
    }

    Begin() {

        super.Begin();

        this.camera.mode = CAMERA_THIRD_PERSON;

        //迷路の設定
        this.maze = new Maze();
        this.maze.setData(dataMaze);

        //オブジェクトの設定  
        this.obj.range_object = 15;
        this.obj.setData(dataObject);


        this.mx = 0;//マウスのｘ座標の定義
        this.my = 0;//マウスのy座標の定義

        //ゴールのフラグの初期化
        this.isGoal = false;

        //Timeの初期化
        this.Time = new Date();

        //時間の初期化
        this.nowTime = 0;
        this.startTime = Date.now();

        //クリアタイムの初期化
        this.scoreTime = 0;


        //迷路を描画する
        this.maze.drawMaze();
        //オブジェクトを描画する初期値を計算する
        this.obj.setStartPosition(this.maze.idToCoaX(this.maze.startId.x), this.maze.idToCoaZ(this.maze.startId.z));
    }

    Scene(flag_Key, mouseX, mouseY) {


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


        //hキーの入力　カメラアングルの初期化
        if (flag_Key['h'.charCodeAt(0)] == 1) this.camera.resetAngle();

        //eキーの入力 次の画面へ
        if (flag_Key['e'.charCodeAt(0)] == 1) return SCENE_TITLE;

        //dキーの入力　右回転
        if (flag_Key['d'.charCodeAt(0)] == 1) this.obj.rotateY(false);

        //aキーの入力　左回転
        if (flag_Key['a'.charCodeAt(0)] == 1) this.obj.rotateY(true);

        //wキーの入力　前進
        if (flag_Key['w'.charCodeAt(0)] == 1) {

            //gotoの代わり
            try {
                //当たり判定用
                var next_x;
                var next_z;
                var ix;
                var iz;

                // for (let i = 1; i <= this.OBJ_SIZE; i++) {

                //     next_x = this.obj.position.x + (this.obj.v + i) * Math.cos(degTorad(this.obj.theta));
                //     next_z = this.obj.position.z - (this.obj.v + i) * Math.sin(degTorad(this.obj.theta));

                //     ix = Math.floor((next_x + this.maze.fieldWidth * this.maze.rangeMaze / 2) / this.maze.rangeMaze);
                //     iz = Math.floor((next_z + this.maze.fieldHeight * this.maze.rangeMaze / 2) / this.maze.rangeMaze);

                //     if (ix < 0 || iz < 0 || ix >= this.maze.fieldWidth || iz >= this.maze.fieldHeight) throw new Error('out of range');
                //     if (!this.maze.judgeRange(next_x, next_z)) throw new Error('out of range');
                //     if (this.maze.data_csv[ix][iz] == 1) throw new Error('out of range');
                // }

                //次に進もうとしている位置 を中心とする半径this.OBJ_SIZEの円周上 がすべて床なら移動可能
                for (let th = 0; th <= 360; th += 5) {
                    next_x = this.obj.position.x + this.obj.v * Math.cos(degTorad(this.obj.theta)) + this.OBJ_SIZE * Math.cos(degTorad(th));
                    next_z = this.obj.position.z - this.obj.v * Math.sin(degTorad(this.obj.theta)) + this.OBJ_SIZE * Math.sin(degTorad(th));

                    ix = Math.floor((next_x + this.maze.fieldWidth * this.maze.rangeMaze / 2) / this.maze.rangeMaze);
                    iz = Math.floor((next_z + this.maze.fieldHeight * this.maze.rangeMaze / 2) / this.maze.rangeMaze);

                    if (ix < 0 || iz < 0 || ix >= this.maze.fieldWidth || iz >= this.maze.fieldHeight) throw new Error('out of range');
                    if (!this.maze.judgeRange(next_x, next_z)) throw new Error('out of range');
                    if (this.maze.data_csv[ix][iz] == 1) throw new Error('out of range');
                }


                switch (this.maze.data_csv[ix][iz]) {
                    //床、スタート、ゴールの時は移動できる
                    case 0:
                    case 2:
                        next_x = this.obj.position.x + this.obj.v * Math.cos(degTorad(this.obj.theta));
                        next_z = this.obj.position.z - this.obj.v * Math.sin(degTorad(this.obj.theta));
                        this.obj.position.x = next_x;
                        this.obj.position.z = next_z;
                        break

                    case 3:
                        this.isGoal = true;
                        next_x = this.obj.position.x + this.obj.v * Math.cos(degTorad(this.obj.theta));
                        next_z = this.obj.position.z - this.obj.v * Math.sin(degTorad(this.obj.theta));
                        this.obj.position.x = next_x;
                        this.obj.position.z = next_z;
                        break

                    case 1:
                    default:
                        break;
                }

            } catch (e) {
                console.log(e.message);
            }
        }

        //マウスが押されているとき
        if (mouseIsPressed) {
            this.camera.setAngle(mouseX - this.mx, mouseY - this.my);
        }


        //カメラの計算
        this.camera.move(this.obj.position, this.obj.theta);

        //オブジェクト描画
        this.obj.drawObjects();

        //迷路の描画
        this.maze.drawMaze();

        //マウスの座標を逐次格納
        this.mx = mouseX;
        this.my = mouseY;

        //ゴールしたときの処理
        if (this.isGoal) {
            //console.log("Goal!!");
            this.scoreTime = parseInt((this.nowTime - this.startTime) / 10) / 100;
            console.log(this.scoreTime);
        } else {
            this.nowTime = Date.now();
        }

        return SCENE_GAME;
    }

    End() {
        super.End();
        this.maze = null;
        this.Time = null;
    }
}