class object {

    constructor() {
        this.data_csv = [];     //htmlのtable からcsvのdataが入る
        this.vector = [0, 0, 0, 1];
        this.range_object = 50; //オブジェクトの倍率

        this.aom = 0.05;        //呼び出し一回当たりの移動量
        this.aoa = 360 / 180;   //呼び出し一回当たりの回転量

        this.slctobj = [];
    }

    setData(data) {
        this.data_csv = data;
    }

    SetAffine(mat) {
        this.vector = Matrix.Multiplication2(mat, this.vector);
    }


    //すべてのオブジェクト描画
    drawObjects(x = 0, y = 0, z = 0, rotx = 0, roty = 0, rotz = 0) {
        // console.log("from draw_object");

        this.slctobj = [];
        angleMode(DEGREES);

        for (let i = 0; i < this.data_csv.length; i++) {

            push()

            rotateX(-rotz);
            rotateY(-roty);
            rotateZ(-rotx);
            translate(z, y, x);

            noStroke();
            ambientMaterial(this.data_csv[i][1], this.data_csv[i][2], this.data_csv[i][3]);

            if (this.data_csv[i][0] == '三角形' || this.data_csv[i][0] == 8) {

                beginShape();
                vertex(this.range_object * this.data_csv[i][4], -this.range_object * this.data_csv[i][5], this.range_object * this.data_csv[i][6]);
                vertex(this.range_object * this.data_csv[i][7], -this.range_object * this.data_csv[i][8], this.range_object * this.data_csv[i][9]);
                vertex(this.range_object * this.data_csv[i][10], -this.range_object * this.data_csv[i][11], this.range_object * this.data_csv[i][12]);
                endShape(CLOSE);
                pop();
                continue;
            }

            translate(this.range_object * this.data_csv[i][4], - this.range_object * this.data_csv[i][5], this.range_object * this.data_csv[i][6]);

            // translate(range * this.data_csv[i][4], - range * this.data_csv[i][5], range * this.data_csv[i][6]);
            rotateX(-this.data_csv[i][10]);
            rotateY(-this.data_csv[i][11]);
            rotateZ(-this.data_csv[i][12]);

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
                    arc(0, 0, 2 * this.data_csv[i][9] * this.range_object, 2 * this.data_csv[i][8] * this.range_object, -180, 0, PIE);
                    break;


                case 0:
                    //ellipsoid(range * this.data_csv[i][7], range * this.data_csv[i][8], range * this.data_csv[i][9]);
                    ellipsoid(this.range_object * this.data_csv[i][7], this.range_object * this.data_csv[i][8], this.range_object * this.data_csv[i][9]);
                    break;


                case 1:
                    //box(2 * range * this.data_csvsvsvsvsv[i][7], 2 * range * this.data_csv[i][8], 2 * range * this.data_csv[i][9]);
                    box(2 * this.range_object * this.data_csv[i][7], 2 * this.range_object * this.data_csv[i][8], 2 * this.range_object * this.data_csv[i][9]);
                    break;

                case 2:
                    //box(2 * range * this.data_csv[i][7], 2 * range * this.data_csv[i][8], 1);
                    box(2 * this.range_object * this.data_csv[i][7], 1, this.range_object * this.data_csv[i][9]);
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

    //指定されたインデックスの矢印描画
    drawArrow(i) {

        push();//x軸の矢印
        ambientMaterial(255, 0, 0);

        translate(this.range_object * this.data_csv[i][4], - this.range_object * this.data_csv[i][5], this.range_object * this.data_csv[i][6]);
        translate(0, 0, this.range_object);
        rotateX(90);
        cylinder(this.range_object * 0.03, this.range_object * 2, 24, 24, true, true);

        pop();

        push();
        ambientMaterial(255, 0, 0);
        translate(this.range_object * this.data_csv[i][6], - this.range_object * this.data_csv[i][5], this.range_object * this.data_csv[i][4]);
        translate(0, 0, this.range_object * 2.5);
        rotateX(90);
        //cone(this.range_object * 0.2, this.range_object * 1.3, 24, 24, false);
        //this.slctobj.push([this.range_object * this.data_csv[i][6], - this.range_object * this.data_csv[i][5], this.range_object * this.data_csv[i][4] + this.range_object * 2.5, 2]);
        pop();


        push();//y軸の矢印
        ambientMaterial(0, 255, 0);
        translate(this.range_object * this.data_csv[i][6], - this.range_object * this.data_csv[i][5], this.range_object * this.data_csv[i][4]);
        translate(0, -this.range_object, 0);
        cylinder(this.range_object * 0.03, this.range_object * 2, 24, 24, true, true);
        pop();

        push();
        ambientMaterial(0, 255, 0);
        translate(this.range_object * this.data_csv[i][6], - this.range_object * this.data_csv[i][5], this.range_object * this.data_csv[i][4]);
        translate(0, -this.range_object * 2.5, 0);
        rotateX(180);
        //cone(this.range_object * 0.2, this.range_object * 1.3, 24, 24, false);
        //this.slctobj.push([this.range_object * this.data_csv[i][6], - this.range_object * this.data_csv[i][5] - this.range_object * 2.5, this.range_object * this.data_csv[i][4], 1]);
        pop();



        push();//z軸の矢印
        ambientMaterial(0, 0, 255);
        translate(this.range_object * this.data_csv[i][6], - this.range_object * this.data_csv[i][5], this.range_object * this.data_csv[i][4]);
        translate(this.range_object, 0, 0);
        rotateZ(90);
        cylinder(this.range_object * 0.03, this.range_object * 2, 24, 24, true, true);
        pop();

        push();
        ambientMaterial(0, 0, 255);
        translate(this.range_object * this.data_csv[i][6], - this.range_object * this.data_csv[i][5], this.range_object * this.data_csv[i][4]);
        translate(this.range_object * 2.5, 0, 0);
        rotateX(180);
        rotateZ(-90);
        //cone(this.range_object * 0.2, this.range_object * 1.3, 24, 24, false);
        //this.slctobj.push([this.range_object * this.data_csv[i][6] + this.range_object * 2.5, - this.range_object * this.data_csv[i][5], this.range_object * this.data_csv[i][4], 0]);
        pop();




    }

    //指定されたインデックスのオブジェクト描画
    Draw_object(i = 0) {
        push()

        noStroke();
        ambientMaterial(this.data_csv[i][1], this.data_csv[i][2], this.data_csv[i][3]);

        if (this.data_csv[i][0] == '三角形') {

            beginShape();
            vertex(this.range_object * this.data_csv[i][6], -this.range_object * this.data_csv[i][5], this.range_object * this.data_csv[i][4]);
            vertex(this.range_object * this.data_csv[i][9], -this.range_object * this.data_csv[i][8], this.range_object * this.data_csv[i][7]);
            vertex(this.range_object * this.data_csv[i][12], -this.range_object * this.data_csv[i][11], this.range_object * this.data_csv[i][10]);
            endShape(CLOSE);
            pop();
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
                cone(this.range_object * this.data_csv[i][7], 2 * this.range_object * this.data_csv[i][9], 24, 24, false);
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


            default:

                break;
        }

        pop();

    }


    getX(i) {
        return this.data_csv[i][4];
    }

    getY(i) {
        return this.data_csv[i][5];
    }

    getZ(i) {
        return this.data_csv[i][6];
    }

    getSizeX(i) {
        return this.data_csv[i][7];
    }

    getSizeY(i) {
        return this.data_csv[i][8];
    }
    
    getSizeZ(i) {
        return this.data_csv[i][9];
    }

    setX(i, x) {
        this.data_csv[i][4] = x;
    }

    setY(i, y) {
        this.data_csv[i][5] = y;
    }

    setZ(i, z) {
        this.data_csv[i][6] = z;
    }

    //リサイズ
    sizeX(i, x) {
        this.data_csv[i][7] = x;
    }

    sizeY(i, x) {
        this.data_csv[i][8] = x;
    }

    sizeZ(i, x) {
        this.data_csv[i][9] = x;
    }

    moveY(i, vy) {

        if (vy > 0) this.data_csv[i][5] += 0.05;
        else if (vy < 0) this.data_csv[i][5] -= 0.05;

        this.Draw_object(i);
        this.drawArrow(i);

        // console.log(this.data_csv);
    }

    moveZ(i, vz) {

        if (vz > 0) this.data_csv[i][4] += 0.05;
        else if (vz < 0) this.data_csv[i][4] -= 0.05;

        this.Draw_object(i);
        this.drawArrow(i);

        //console.log(this.data_csv);
    }



    moveY(vy) {

        for (let i = 0; i < this.data_csv.length; i++) {

            if (this.data_csv[i][13] == false) continue;
            if (vy > 0) this.data_csv[i][5] += this.aom;
            else if (vy < 0) this.data_csv[i][5] -= this.aom;

            // this.Draw_object(i);
            //this.drawArrow(i);

        }

    }

    moveZ(vz) {

        for (let i = 0; i < this.data_csv.length; i++) {

            if (this.data_csv[i][13] == false) continue;
            if (vz > 0) this.data_csv[i][4] += this.aom;
            else if (vz < 0) this.data_csv[i][4] -= this.aom;

            //this.Draw_object(i);
            //this.drawArrow(i);

        }

    }


    //リサイズ
    SizeX(vx) {
        for (let i = 0; i < this.data_csv.length; i++) {

            if (this.data_csv[i][13] == false) continue;
            if (vx > 0) this.data_csv[i][9] += this.aom;
            else if (vx < 0) this.data_csv[i][9] -= this.aom;

            //this.Draw_object(i);
            //this.drawArrow(i);

        }
    }

    SizeY(vx) {
        for (let i = 0; i < this.data_csv.length; i++) {

            if (this.data_csv[i][13] == false) continue;
            if (vx > 0) this.data_csv[i][8] += this.aom;
            else if (vx < 0) this.data_csv[i][8] -= this.aom;

            //this.Draw_object(i);
            //this.drawArrow(i);

        }
    }

    SizeZ(vx) {
        for (let i = 0; i < this.data_csv.length; i++) {

            if (this.data_csv[i][13] == false) continue;
            if (vx > 0) this.data_csv[i][7] += this.aom;
            else if (vx < 0) this.data_csv[i][7] -= this.aom;

            //this.Draw_object(i);
            //this.drawArrow(i);

        }
    }


    //回転
    rotateX(vx) {
        for (let i = 0; i < this.data_csv.length; i++) {

            if (this.data_csv[i][13] == false) continue;
            if (vx > 0) this.data_csv[i][10] += this.aoa;
            else if (vx < 0) this.data_csv[i][10] -= this.aoa;

            //this.Draw_object(i);
            //this.drawArrow(i);

        }
    }

    rotateY(vx) {
        for (let i = 0; i < this.data_csv.length; i++) {

            if (this.data_csv[i][13] == false) continue;
            if (vx > 0) this.data_csv[i][11] += this.aoa;
            else if (vx < 0) this.data_csv[i][11] -= this.aoa;

            //this.Draw_object(i);
            //this.drawArrow(i);

        }
    }

    rotateZ(vx) {
        for (let i = 0; i < this.data_csv.length; i++) {

            if (this.data_csv[i][13] == false) continue;
            if (vx > 0) this.data_csv[i][12] += this.aoa;
            else if (vx < 0) this.data_csv[i][12] -= this.aoa;

            //this.Draw_object(i);
            //this.drawArrow(i);

        }
    }

    //リセット
    resetAngle() {
        for (let i = 0; i < this.data_csv.length; i++) {

            if (this.data_csv[i][13] == false) continue;

            this.data_csv[i][10] = 0;
            this.data_csv[i][11] = 0;
            this.data_csv[i][12] = 0;


            this.Draw_object(i);

        }
    }

    resetLocate() {
        for (let i = 0; i < this.data_csv.length; i++) {

            if (this.data_csv[i][13] == false) continue;

            this.data_csv[i][4] = 0;
            this.data_csv[i][5] = 0;
            this.data_csv[i][6] = 0;


            this.Draw_object(i);

        }
    }

    uncheck() {
        for (let i = 0; i < this.data_csv.length; i++) {
            this.data_csv[i][13] = false;
        }
    }

}
