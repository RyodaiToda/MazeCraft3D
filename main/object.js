class object {

    constructor() {
        this.data_csv = [];     //htmlのtable からcsvのdataが入る
        this.range_object = 50; //オブジェクトの倍率

        this.aom = 0.05;        //一回当たりの移動量
        this.aoa = 1;   //回当たりの回転量


        this.theta = 0;//回転角
        this.position = new Vector3D(-200, 0, 0);//位置
        this.v = 2//速度
    }

    //csvデータを入力
    setData(data) {
        this.data_csv = data;
    }

    //初期位置を設定
    setStartPosition(x, z) {
        this.position.x = x;
        this.position.z = z;
    }


    //すべてのオブジェクト描画
    drawObjects() {
        // console.log("from draw_object");

        for (let i = 0; i < this.data_csv.length; i++) {

            push()

            translate(this.position.x, this.position.y, this.position.z);
            rotateY(this.theta + 90);

            noStroke();
            ambientMaterial(this.data_csv[i][1], this.data_csv[i][2], this.data_csv[i][3]);

            if (this.data_csv[i][0] == '三角形' || this.data_csv[i][0] == 8) {

                beginShape();
                vertex(this.range_object * this.data_csv[i][6], -this.range_object * this.data_csv[i][5], this.range_object * this.data_csv[i][4]);
                vertex(this.range_object * this.data_csv[i][9], -this.range_object * this.data_csv[i][8], this.range_object * this.data_csv[i][7]);
                vertex(this.range_object * this.data_csv[i][12], -this.range_object * this.data_csv[i][11], this.range_object * this.data_csv[i][10]);
                endShape(CLOSE);
                pop();
                continue;
            }

            translate(this.range_object * this.data_csv[i][6], - this.range_object * this.data_csv[i][5], this.range_object * this.data_csv[i][4]); //xとzを無理やり入れ替えている

            // translate(range * this.data_csv[i][4], - range * this.data_csv[i][5], range * this.data_csv[i][6]);
            rotateX(-this.data_csv[i][12]);
            rotateY(-this.data_csv[i][11]);
            rotateZ(-this.data_csv[i][10]);

            switch (this.data_csv[i][0]) {
                case '球':

                    //ellipsoid(range * this.data_csv[i][7], range * this.data_csv[i][8], range * this.data_csv[i][9]);
                    ellipsoid(this.range_object * this.data_csv[i][9], this.range_object * this.data_csv[i][8], this.range_object * this.data_csv[i][7]);
                    break;


                case '箱':
                    //box(2 * range * this.data_csvsvsvsvsv[i][7], 2 * range * this.data_csv[i][8], 2 * range * this.data_csv[i][9]);
                    box(2 * this.range_object * this.data_csv[i][9], 2 * this.range_object * this.data_csv[i][8], 2 * this.range_object * this.data_csv[i][7]);
                    break;

                case '板':
                    //box(2 * range * this.data_csv[i][7], 2 * range * this.data_csv[i][8], 1);
                    box(2 * this.range_object * this.data_csv[i][9], 1, this.range_object * this.data_csv[i][7]);
                    break;

                case '筒':
                    cylinder(this.range_object * this.data_csv[i][7], 2 * this.range_object * this.data_csv[i][8], 24, 24, false, false);
                    // ellipse(0, 0, this.range_object * this.data_csv[i][7], this.range_object * this.data_csv[i][], this.range_object * this.data_csv[i][9]);
                    break;

                case '柱':
                    cylinder(this.range_object * this.data_csv[i][7], this.range_object * this.data_csv[i][8], 24, 24, true, true);
                    break;

                case '円すい':
                    rotateX(180);
                    //translate(0, range, 0);
                    cone(this.range_object * this.data_csv[i][7], 2 * this.range_object * this.data_csv[i][8], 24, 24, false);
                    break;


                case '半球':

                    for (let j = -range; j <= range; j += 1) {
                        translate(0, 0, j);
                        arc(0, 0, 2 * this.data_csv[i][7] * Math.sqrt(range_object * this.range_object - j * j), 2 * this.data_csv[i][8] * Math.sqrt(this.range_object * this.range_object - j * j), -180, 0, PIE);
                        translate(0, 0, -j);
                    }

                    break;

                case '半円':
                    arc(0, 0, 2 * this.data_csv[i][7] * this.range_object, 2 * this.data_csv[i][8] * this.range_object, -180, 0, PIE);
                    break;


                case 0:
                    //ellipsoid(range * this.data_csv[i][7], range * this.data_csv[i][8], range * this.data_csv[i][9]);
                    ellipsoid(this.range_object * this.data_csv[i][9], this.range_object * this.data_csv[i][8], this.range_object * this.data_csv[i][7]);
                    break;


                case 1:
                    //box(2 * range * this.data_csvsvsvsvsv[i][7], 2 * range * this.data_csv[i][8], 2 * range * this.data_csv[i][9]);
                    box(2 * this.range_object * this.data_csv[i][9], 2 * this.range_object * this.data_csv[i][8], 2 * this.range_object * this.data_csv[i][7]);
                    break;

                case 2:
                    //box(2 * range * this.data_csv[i][7], 2 * range * this.data_csv[i][8], 1);
                    box(2 * this.range_object * this.data_csv[i][9], 1, this.range_object * this.data_csv[i][7]);
                    break;

                case 3:
                    cylinder(this.range_object * this.data_csv[i][7], 2 * this.range_object * this.data_csv[i][8], 24, 24, false, false);
                    // ellipse(0, 0, this.range_object * this.data_csv[i][7], this.range_object * this.data_csv[i][], this.range_object * this.data_csv[i][9]);
                    break;

                case 4:
                    cylinder(this.range_object * this.data_csv[i][7], this.range_object * this.data_csv[i][8], 24, 24, true, true);
                    break;

                case 5:
                    rotateX(180);
                    //translate(0, range, 0);
                    cone(this.range_object * this.data_csv[i][7], 2 * this.range_object * this.data_csv[i][8], 24, 24, false);
                    break;

                case 6:
                    for (let j = -range; j <= range; j += 1) {
                        translate(0, 0, j);
                        arc(0, 0, 2 * this.data_csv[i][7] * Math.sqrt(range_object * this.range_object - j * j), 2 * this.data_csv[i][8] * Math.sqrt(this.range_object * this.range_object - j * j), -180, 0, PIE);
                        translate(0, 0, -j);
                    }
                    break;

                case 7:
                    arc(0, 0, 2 * this.data_csv[i][7] * this.range_object, 2 * this.data_csv[i][8] * this.range_object, -180, 0, PIE);
                    break;

                default:

                    break;
            }

            pop();

            //if (this.data_csv[i][13]) this.drawArrow(i);

        }

    }

    //y軸方向に回転
    rotateY(dir) {
        if (dir) this.theta += this.aoa;
        else this.theta -= this.aoa;
        //console.log(this.theta);
    }
}


function resetAngle() {
    obj.resetAngle();
}

function resetLocate() {
    obj.resetLocate();
}