const penguin = [
    [4, 92, 142, 203, 0, 3.35, 0, 2.4, 4.9, 2.4, 0, 0, 0, false],
    [0, 255, 202, 0, 1.9, 1.5, 1.85, 1, 0.6, 1, 0, 0, 0, false],
    [0, 255, 202, 0, 1.9, 1.5, -1.85, 1, 0.6, 1, 0, 0, 0, false],
    [0, 92, 142, 203, 0, 5.75, 0, 2.4, 2.4, 2.4, 0, 0, 0, false],
    [0, 92, 142, 203, 0, 3.8, 2.55, 1, 0.85, 1.75, -48, 0, 0, false],
    [0, 92, 142, 203, 0, 3.8, -2.65, 1, 0.85, 1.75, -128, 0, 0, false],
    [2, 255, 255, 255, 2.3, 2.65, -0.8, 3.4, 1.8, 0.9, 20, 0, 90, false],
    [2, 255, 255, 255, 2.3, 2.65, 0.8, 3.4, 1.8, 0.9, -20, 0, 90, false],
    [8, 0, 0, 0, 2.5, 6.7, 2.4, 2.5, 5.2, 1.0, 2.5, 5.9, -0.4, false],
    [8, 0, 0, 0, 2.5, 6.7, -2.4, 2.5, 5.2, -1.0, 2.5, 5.9, 0.4, false],
    [8, 255, 202, 0, 3.0, 4.7, 0, 2.5, 5.2, -1.0, 2.5, 5.5, 0, false],
    [8, 255, 202, 0, 3.0, 4.7, 0, 2.5, 5.2, 1.0, 2.5, 5.5, 0, false]
];

const flag = [
    [4, 255, 255, 255, 0, 3.1414618, 0, 0.295951, 5.810975, 1, 0, 0, 0, false],
    [2, 255, 0, 0, 0.141481, 4.859142, 2.182132, 2.479858, 2.291139, 2.117727, 0, 0, -90, false]
]


class Maze {

    constructor() {
        this.data_csv = [];
        this.rangeMaze = 120; //???H??{??


        this.startId = new Vector3D();  //?X?^?[?g??C???f?b?N?X???i?[????
        this.goalId = new Vector3D();   //?S?[????C???f?b?N?X???i?[????

        this.obj = new object();
        this.obj.range_object = 15;
        this.obj.setData(penguin);

        this.flag = new object();
        this.flag.range_object = 15;
        this.flag.setData(flag);

        this.fieldWidth;    //???H?????
        this.fieldHeight;   //???H??c??

        //?`???}??
        this.drawer;
        var width = 5;
        this.drawer = createGraphics(this.rangeMaze, this.rangeMaze);
        this.drawer.background(200, 0, 0);
        this.drawer.noStroke();
        this.drawer.fill(250, 120, 0);
        this.drawer.rect(width, width, this.rangeMaze - width * 2, this.rangeMaze - width * 2);
    }

    //csv?f?[?^???Z?b?g????
    setData(data) {
        this.data_csv = data;
        this.fieldWidth = this.data_csv.length;
        this.fieldHeight = this.data_csv[0].length;
    }

    //???H??`??
    drawMaze() {

        for (let i = 0; i < this.data_csv.length; i++) {
            for (let j = 0; j < this.data_csv[0].length; j++) {

                push();

                //???H??id????????A????`??
                switch (this.data_csv[i][j]) {
                    //1????(??)
                    case 1:
                        noStroke();
                        texture(this.drawer);
                        translate((i - this.data_csv.length / 2 + 0.5) * this.rangeMaze, -this.rangeMaze / 2, (j - this.data_csv[0].length / 2 + 0.5) * this.rangeMaze);
                        box(this.rangeMaze, this.rangeMaze, this.rangeMaze);
                        pop();

                        push();
                        ambientMaterial(100, 20, 0);
                        this.drawFloor(i, j);
                        break;

                    //2????(?X?^?[?g)
                    case 2:
                        this.startId.x = i;
                        this.startId.z = j;
                        ambientMaterial(0, 255, 255);
                        this.drawFloor(i, j);
                        break;

                    //3????(?S?[??)
                    case 3:
                        ambientMaterial(255, 0, 0);
                        this.drawFloor(i, j);

                        pop();
                        push();
                        this.flag.setStartPosition((i - this.data_csv.length / 2 + 0.5) * this.rangeMaze, (j - this.data_csv[0].length / 2 + 0.5) * this.rangeMaze);
                        this.flag.position.y = 10;
                        this.flag.theta = 90;
                        this.flag.drawObjects();
                        
                        break;


                    //?y???M??
                    case 4:
                        noStroke();
                        ambientMaterial(38, 0, 255);
                        this.drawFloor(i, j);

                        pop();

                        push();
                        this.obj.setStartPosition((i - this.data_csv.length / 2 + 0.5) * this.rangeMaze, (j - this.data_csv[0].length / 2 + 0.5) * this.rangeMaze);
                        this.obj.position.y = 10;
                        this.obj.theta = 180;
                        this.obj.drawObjects();
                        
                        break;

                    default:
                        ambientMaterial(250, 120, 0);
                        this.drawFloor(i, j);
                        break;
                }

                pop();
            }
        }
    }

    drawFloor(i, j) {
        noStroke();
        translate((i - this.data_csv.length / 2 + 0.5) * this.rangeMaze, 0, (j - this.data_csv[0].length / 2 + 0.5) * this.rangeMaze);
        box(this.rangeMaze, 1, this.rangeMaze);
    }

    idToCoaX(i) {
        return (i - this.data_csv.length / 2 + 0.5) * this.rangeMaze;
    }

    idToCoaZ(j) {
        return (j - this.data_csv[0].length / 2 + 0.5) * this.rangeMaze;
    }

    //?C???f?b?N?X??????H??id????ｿｽ?ｿｽ
    getId(ix, iy) {
        return this.data_csv[ix][iy];
    }

    //???H???????????????
    judgeRange(x, z) {
        if (x <= -this.fieldWidth * this.rangeMaze / 2) return false;
        if (x >= this.fieldWidth * this.rangeMaze / 2) return false;
        if (z <= -this.fieldHeight * this.rangeMaze / 2) return false;
        if (z >= this.fieldHeight * this.rangeMaze / 2) return false;
        else return true;
    }

}