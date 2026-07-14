class RayCast {

    constructor() {

        this.slctObj = [];
        this.cam1 = createCamera();
        this.colldete = 15;//カーソルの当たり判定

        this.obj = new object();


        //カメラとカーソルから計算される係数
        this.xMag;
        this.x;

        //クリックされたときのマウスのx座標(ワールド座標系)
        this.vecCenter = new Vector3D();

        //クリックされたことを示すフラグ
        this.flagClicked = false;

        //円錐とオブジェクトの距離
        this.coneToObj = 1.5;

    }

    calcValue() {

        let azimuth = -atan2(this.cam1.eyeZ - this.cam1.centerZ, this.cam1.eyeX - this.cam1.centerX);
        // Tilt: Cam rotation about z-axis (Up Down)
        let zenith = -atan2(this.cam1.eyeY - this.cam1.centerY, dist(this.cam1.eyeX, this.cam1.eyeZ, this.cam1.centerX, this.cam1.centerZ));

        // f is a scaling factor (depends on canvas size and camera perspective settings)
        let f = height * 4.3 / 5;
        let x = [-1, (mouseY - height / 2) / f, -(mouseX - width / 2) / f]

        let R = Matrix3.Multiplication(RayCast.Rz(-zenith), RayCast.Ry(azimuth));
        this.x = Matrix3.Multiplication2(R, x);
        this.xMag = dist(0, 0, 0, x[0], x[1], x[2]);//三角錐と原点との距離

    }

    setFlagClicked(bool) {
        this.flagClicked = bool;
    }

    getFlagClicked() {
        return this.flagClicked;
    }

    rayCastSize() {

        let flag = false;

        for (let i = 0; i < this.slctObj.length; i++) {
            //カメラと三角錐との距離    
            let dToObj = dist(this.cam1.eyeX, this.cam1.eyeY, this.cam1.eyeZ, this.slctObj[i].x, this.slctObj[i].y, this.slctObj[i].z);

            //カーソルがあっているかどうか
            if (dist(this.cam1.eyeX + this.x[0] * dToObj / this.xMag,
                this.cam1.eyeY + this.x[1] * dToObj / this.xMag,
                this.cam1.eyeZ + this.x[2] * dToObj / this.xMag,
                this.slctObj[i].x, this.slctObj[i].y, this.slctObj[i].z) < this.colldete) {

                flag = true;

                if (!mouseIsPressed) {
                    this.flagClicked = false;
                    continue;
                }

                //クリックされていたらその位置にオブジェクトを移動する
                if (!this.flagClicked) this.vecCenter.set(this.obj.getX(this.slctObj[i].index), this.obj.getY(this.slctObj[i].index), this.obj.getZ(this.slctObj[i].index));
                this.flagClicked = true;
                this.slctObj[i].selected = true;

                if (this.slctObj[i].type == 0) {
                    this.slctObj[i].x = this.cam1.eyeX + this.x[0] * dToObj / this.xMag;
                    this.obj.sizeX(this.slctObj[i].index, this.slctObj[i].x / this.obj.range_object - this.coneToObj - this.vecCenter.x);
                }
                else if (this.slctObj[i].type == 1) {
                    this.slctObj[i].y = this.cam1.eyeY + this.x[1] * dToObj / this.xMag;
                    this.obj.sizeY(this.slctObj[i].index, -(this.slctObj[i].y / this.obj.range_object + this.coneToObj + this.vecCenter.y));
                }
                else if (this.slctObj[i].type == 2) {
                    this.slctObj[i].z = this.cam1.eyeZ + this.x[2] * dToObj / this.xMag;
                    this.obj.sizeZ(this.slctObj[i].index, this.slctObj[i].z / this.obj.range_object - this.coneToObj - this.vecCenter.z);
                }

            } else {
                this.slctObj[i].selected = false;
            }

        }

        if (!flag) orbitControl();
        //if (!this.flagClicked) orbitControl();
    }


    rayCastMove() {

        //カーソルが三角錐と交差するかどうか
        let flag = false;

        for (let i = 0; i < this.slctObj.length; i++) {
            //カメラと三角錐との距離    
            let dToObj = dist(this.cam1.eyeX, this.cam1.eyeY, this.cam1.eyeZ, this.slctObj[i].x, this.slctObj[i].y, this.slctObj[i].z);

            //カーソルがあっているかどうか
            if (dist(this.cam1.eyeX + this.x[0] * dToObj / this.xMag,
                this.cam1.eyeY + this.x[1] * dToObj / this.xMag,
                this.cam1.eyeZ + this.x[2] * dToObj / this.xMag,
                this.slctObj[i].x, this.slctObj[i].y, this.slctObj[i].z) < this.colldete) {

                if (!mouseIsPressed) continue;

                flag = true;

                //交差した三角錐が属するオブジェクトのインデックス
                let index = this.slctObj[i].index;


                let temp;
                switch (this.slctObj[i].type) {
                    case 0:
                        this.slctObj[i].x = this.cam1.eyeX + this.x[0] * dToObj / this.xMag;
                        temp = this.slctObj[i].x / this.obj.range_object - this.coneToObj - this.obj.getSizeX(index);
                        this.obj.setX(index, temp);
                        this.moveOtherConeX(i, temp * this.obj.range_object);
                        break;

                    case 1:
                        this.slctObj[i].y = this.cam1.eyeY + this.x[1] * dToObj / this.xMag;
                        temp = -this.slctObj[i].y / this.obj.range_object - this.coneToObj - this.obj.getSizeY(index);
                        this.obj.setY(index, temp);
                        this.moveOtherConeY(i, -temp * this.obj.range_object);
                        break;

                    case 2:
                        this.slctObj[i].z = this.cam1.eyeZ + this.x[2] * dToObj / this.xMag;
                        temp = this.slctObj[i].z / this.obj.range_object - this.coneToObj - this.obj.getSizeZ(index);
                        this.obj.setZ(index, temp);
                        this.moveOtherConeZ(i, temp * this.obj.range_object);
                        break;

                    default:
                        break;

                }

            } else this.slctObj[i].selected = false

        }

        if (!flag) orbitControl();//どの三角錐とも交差しなければorbitControl

    }

    //三角錐を描く
    drawCone() {

        for (let i = 0; i < this.slctObj.length; i++) {

            push()
            noStroke();
            angleMode(DEGREES);
            translate(this.slctObj[i].x, this.slctObj[i].y, this.slctObj[i].z);
            switch (this.slctObj[i].type) {
                case 0:
                    fill(255, 0, 0);
                    rotateZ(-90);
                    break;
                case 1:
                    fill(0, 255, 0);
                    rotateZ(-180);
                    break;
                case 2:
                    fill(0, 0, 255);
                    rotateX(90);
                    break;
            }

            cone(5, 20);
            angleMode(RADIANS);
            pop();

            push();
            line(this.slctObj[i].x, this.slctObj[i].y, this.slctObj[i].z,
                this.obj.getX(this.slctObj[i].index) * this.obj.range_object, -this.obj.getY(this.slctObj[i].index) * this.obj.range_object, this.obj.getZ(this.slctObj[i].index) * this.obj.range_object);
            pop();

        }
    }


    addSlctObj(vec) {
        this.slctObj.push(RayCast.slct(vec[0], vec[1], vec[2], "#FF0000", vec[3], vec[4]));
    }

    //選択した以外の三角錐を動かす
    moveOtherConeX(i, x) {

        for (let j = 0; j < this.slctObj.length; j++) {
            if (i != j && this.slctObj[i].index == this.slctObj[j].index) this.slctObj[j].x = x;
        }

    }

    moveOtherConeY(i, y) {
        for (let j = 0; j < this.slctObj.length; j++) {
            if (i != j && this.slctObj[i].index == this.slctObj[j].index) this.slctObj[j].y = y;
        }
    }

    moveOtherConeZ(i, z) {
        for (let j = 0; j < this.slctObj.length; j++) {
            if (i != j && this.slctObj[i].index == this.slctObj[j].index) this.slctObj[j].z = z;
        }
    }

    static slct(x, y, z, c, t, i) {
        return (
            {
                x: x,
                y: y,
                z: z,
                selected: false,
                color: c,
                type: t,
                index: i
            }
        )
    }

    static Rx(th) {

        let mat = new Matrix3();

        mat.setValue([1, 0, 0],
            [0, cos(th), -sin(th)],
            [0, sin(th), cos(th)]);

        return mat.matrix;

        // return math.matrix([[1, 0, 0],
        // [0, cos(th), -sin(th)],
        // [0, sin(th), cos(th)]
        // ])

    }

    // Rotation matrix for rotation about y-axis
    static Ry(th) {

        let mat = new Matrix3();
        mat.setValue([cos(th), 0, -sin(th)],
            [0, 1, 0],
            [sin(th), 0, cos(th)]);



        return mat.matrix;

        // return math.matrix([[cos(th), 0, -sin(th)],
        // [0, 1, 0],
        // [sin(th), 0, cos(th)]
        // ])

    }

    // Rotation matrix for rotation about z-axis
    static Rz(th) {

        let mat = new Matrix3();
        mat.setValue([cos(th), sin(th), 0],
            [-sin(th), cos(th), 0],
            [0, 0, 1]);

        // return math.matrix([[cos(th), sin(th), 0],
        // [-sin(th), cos(th), 0],
        // [0, 0, 1]])

        return mat.matrix;
    }

}