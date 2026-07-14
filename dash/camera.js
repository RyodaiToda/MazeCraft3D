const CAMERA_FIRST_PERSON = 0;
const CAMERA_THIRD_PERSON = 1;


class MyCamera {
    constructor() {

        this.camera;

        this.eye = new Vector3D();      //カメラの位置
        this.lookat = new Vector3D();   //カメラの注視点

        this.start = new Vector3D();    //オブジェクトから見た相対位置
        this.start.x = 150;
        this.start.y = 0;
        this.start.z = 0;

        this.angle = new Vector3D();    //アングル

        this.r = 150;                   //オブジェクト???中??とのxz平面上での距離S

        this.ROTSTE_DEG = 0.2;


        this.mode = 1;
    }

    poleToxyz() {
        this.eye.x = this.r * Math.cos(degTorad(latitude)) * Math.cos(degTorad(longitude));
        this.eye.y = this.r * Math.sin(degTorad(latitude)) * Math.cos(degTorad(longitudeM));
        this.eye.z = this.r * Math.sin(degTorad(longitude));
    }

    move(position, theta) {

        var temp = new Vector3D();

        switch (this.mode) {

            //1人称
            case CAMERA_FIRST_PERSON:

                temp.x = this.start.x * Math.cos(degTorad(this.angle.z)) + this.start.y * Math.sin(degTorad(this.angle.z));
                temp.y = -this.start.x * Math.sin(degTorad(this.angle.z)) + this.start.y * Math.cos(degTorad(this.angle.z));
                temp.z = this.start.z;


                //カメラの位置計算
                this.eye.x = position.x;
                this.eye.y = position.y - 50;
                this.eye.z = position.z;

                //カメラの位置をセット
                this.camera.setPosition(this.eye.x, this.eye.y, this.eye.z);

                //カメラのアングル計算
                this.lookat.x = position.x + temp.x * Math.cos(degTorad(theta + this.angle.y)) + temp.z * Math.sin(degTorad(theta + this.angle.y));
                this.lookat.y = position.y + temp.y;
                this.lookat.z = position.z - temp.x * Math.sin(degTorad(theta + this.angle.y)) + temp.z * Math.cos(degTorad(theta + this.angle.y));

                //カメラの注視点をセット
                this.camera.lookAt(this.lookat.x, this.lookat.y, this.lookat.z);
                break;

            //3人称
            case CAMERA_THIRD_PERSON:

                temp.x = this.start.x * Math.cos(degTorad(this.angle.z)) + this.start.y * Math.sin(degTorad(this.angle.z));
                temp.y = -this.start.x * Math.sin(degTorad(this.angle.z)) + this.start.y * Math.cos(degTorad(this.angle.z));
                temp.z = this.start.z;


                //カメラの位置計??
                this.eye.x = position.x - temp.x * Math.cos(degTorad(theta + this.angle.y)) - temp.z * Math.sin(degTorad(theta + this.angle.y));
                this.eye.y = position.y - 150 - temp.y;
                this.eye.z = position.z + temp.x * Math.sin(degTorad(theta + this.angle.y)) - temp.z * Math.cos(degTorad(theta + this.angle.y));

                //カメラの位置をセ????
                this.camera.setPosition(this.eye.x, this.eye.y, this.eye.z);

                //カメラのアングル計??
                this.lookat.x = position.x + temp.x * Math.cos(degTorad(theta + this.angle.y)) + temp.z * Math.sin(degTorad(theta + this.angle.y));
                this.lookat.y = position.y + temp.y;
                this.lookat.z = position.z - temp.x * Math.sin(degTorad(theta + this.angle.y)) + temp.z * Math.cos(degTorad(theta + this.angle.y));

                //カメラの注視点をセ????
                this.camera.lookAt(this.lookat.x, this.lookat.y, this.lookat.z);
                break;

            default:
                break;
        }


    }

    //マウスの移動量からアングル計??
    setAngle(dx, dy) {
        this.angle.z -= this.ROTSTE_DEG * dy;
        if (this.angle.z > 89) this.angle.z = 89;
        if (this.angle.z < -89) this.angle.z = -89;

        this.angle.y += this.ROTSTE_DEG * dx;
    }

    rotateZ(dir) {
        if (dir) this.angle.z += 0.2;
        else this.angle.z -= 0.5;
    }

    resetAngle() {
        this.angle = new Vector3D();
    }
}


//degからradへ変換
function degTorad(deg) {
    return deg * Math.PI / 180;
}

