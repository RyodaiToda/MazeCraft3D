const MAX_ROAD = 15;

class Road {

    constructor() {
        this.data = [...Array(MAX_ROAD)].map(() => 0);
        this.obj = new object();
        this.obj.range_object = 10;
        this.obj.setStartPosition(0, 300);

        this.tree = new object();
        this.tree.range_object = 30;
        this.tree.setData(dataTree);

        //道幅
        this.width = 15;
        //道の奥行
        this.height = 10;
        //道のスピード
        this.speedRoad = 5;
        //道の曲がり具合
        this.curvature = 1;

        //木のz座標
        this.zTree = 0;

        this.rand = 0;
    }

    calcRoad(count) {

        if (count % this.speedRoad != 0) return;

        //道をずらす   
        for (let i = 0; i < this.data.length - 1; i++) {
            this.data[i] = this.data[i + 1];
        }

        this.zTree += this.height * this.obj.range_object;
        this.zTree = this.zTree % 2500;

        var k = this.getRandomInt(4);

        var vroad = 0;

        var VELOCITY = 1;


        switch (k) {
            // case 0:
            //     vroad = this.curvature * VELOCITY / 2;
            //     this.rand = k;
            //     break;

            // case 1:
            //     vroad = -this.curvature * VELOCITY / 2;
            //     this.rand = k;
            //     break;

            case 2:
                vroad = 0;
                this.rand = k;
                break;

            default:
                if (this.rand == 0) {
                    vroad = this.curvature * VELOCITY / 2;
                    this.rand = 0;
                }
                else if (this.rand == 1) {
                    vroad = -this.curvature * VELOCITY / 2;
                    this.rand = 1;
                } else this.rand = this.getRandomInt(2);
                break;

        }


        //一番遠い道　の位置を乱数から計算
        this.data[this.data.length - 1] = this.data[this.data.length - 2] + vroad;

        //道幅がずれすぎると修正
        if (this.data[this.data.length - 1] > 15 * VELOCITY) {
            console.log("RIGHT");
            this.data[this.data.length - 1] -= 1 * VELOCITY;
            this.rand = 1;
        }

        if (this.data[this.data.length - 1] < -15 * VELOCITY) {
            console.log("Left");
            this.data[this.data.length - 1] += 1 * VELOCITY;
            this.rand = 0;
        }

    }

    drawRoad() {
        this.setInitRoad();
        this.obj.drawObjects();
    }

    //地面描画 
    drarwGround() {
        //地面
        push();
        ambientMaterial(0, 255, 0);
        translate(0, 10, 0);
        box(1500, 1, 2500);
        pop();

        // 木の描画
        this.tree.setStartPosition(300, this.zTree - 1250);
        this.tree.drawObjects();

        this.tree.setStartPosition(-300, this.zTree - 1250);
        this.tree.drawObjects();

        this.tree.setStartPosition(300, (this.zTree + 1250) % 2500 - 1250);
        this.tree.drawObjects();

        this.tree.setStartPosition(-300, (this.zTree + 1250) % 2500 - 1250);
        this.tree.drawObjects();

    }

    setInitRoad() {

        var array = [];
        var row;

        for (let i = 0; i < this.data.length; i++) {
            row = [];

            row.push(2);

            row.push(255);
            row.push(255);
            row.push(255);

            row.push(this.data[i]);
            row.push(0);
            row.push(i * this.height);

            row.push(this.width);
            row.push(1);
            row.push(this.height);

            row.push(0);
            row.push(0);
            row.push(0);

            row.push(false);

            array.push(row);

        }

        //console.log(array);
        this.obj.setData(array);
    }

    getRandomInt(max) {
        return Math.floor(Math.random() * max);
    }

    changnLevel(score) {


        if (score < 5) {
            this.width = 20;
            this.speedRoad = 5;
            this.curvature = 1;
        }
        else if (score < 10) this.speedRoad = 4;
        else if (score < 15) this.curvature = 2;
        else if (score < 20) this.speedRoad = 4;
        else if (score < 25) this.curvature = 2;
        else if (score < 30) this.speedRoad = 3;
        else if (score < 35) this.curvature = 3;
        else if (score < 40) this.speedRoad = 3;
        else if (score < 45) this.speedRoad = 2;
        else if (score < 50) this.speedRoad = 1;

    }

    judgeCol(x) {

        if (x - (this.data[1] + this.width / 2) * this.obj.range_object > -20) return true;
        if (x - (this.data[1] - this.width / 2) * this.obj.range_object < 20) return true;

        return false;

    }

    abs(x) {
        if (x > 0) return x;
        return -x;
    }

}