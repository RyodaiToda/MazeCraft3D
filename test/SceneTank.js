class SceneTank extends MyScene {

    constructor() {
        super();

        this.mx;//マウスのｘ座標の定義
        this.my;//マウスのy座標の定義
    }

    Begin(data = []) {

        super.Begin();

        //カメラの設定
        this.camera.mode = CAMERA_THIRD_PERSON;
        this.camera.start = new Vector3D(240, 0, 0);
        this.camera.angle = new Vector3D(0, 135, -20);

        //オブジェクトの設定  
        this.obj.range_object = 15;
        this.obj.setData(data);

        this.mx = 0;//マウスのｘ座標の定義
        this.my = 0;//マウスのy座標の定義
    }

    Scene(flag_Key, mouseX, mouseY) {

        angleMode(DEGREES);
        //0キーの入力　デバッグ
        if (flag_Key['0'.charCodeAt(0)] == 1) {
            //console.log(this.camera.lookat);

            push();
            noStroke();
            plane(200, 200); // Back wall
            pop();

            const eyez = Math.sqrt(3) * (CANVAS_SIZE / 2);

            const x = (mouseX - CANVAS_SIZE / 2) / CANVAS_SIZE;
            const y = -(mouseY - CANVAS_SIZE / 2) / CANVAS_SIZE;

            const Q = new Vector3D(0, 0, eyez); // A point on the ray and the default position of the camera.
            const v = new Vector3D(x, y, -eyez * 0.1); // The direction vector of the ray.

            let intersect; // The point of intersection between the ray and a plane.
            let closestLambda = eyez * 10; // The draw distance.

            for (let x = 0; x < objects.length; x += 1) {
                let object = objects[x];
                let lambda = object.getLambda(Q, v); // The value of lambda where the ray intersects the object
                //console.log(lambda);

                if (lambda < closestLambda && lambda > 0) {
                    // Find the position of the intersection of the ray and the object.
                    intersect = Q.add(v.times(lambda));
                    console.log(intersect);
                    closestLambda = lambda;
                }
            }

            // Cursor
            if (closestLambda != eyez * 10) {
                console.log("Hello");
                push();
                noStroke();
                translate(intersect.x, intersect.y, intersect.z);
                fill(237, 34, 93);
                console.log(intersect.x, intersect.y, intersect.z);
                sphere(10);
                pop();
            }



        }

        if (flag_Key[' '.charCodeAt(0)]) {
            if (flag_Key['a'.charCodeAt(0)]) this.obj.SizeX(-1);
            else if (flag_Key['d'.charCodeAt(0)]) this.obj.SizeX(1);
            else if (flag_Key['w'.charCodeAt(0)]) this.obj.SizeY(1);
            else if (flag_Key['s'.charCodeAt(0)]) this.obj.SizeY(-1);
            else if (flag_Key['k'.charCodeAt(0)]) this.obj.SizeZ(-1);
            else if (flag_Key['m'.charCodeAt(0)]) this.obj.SizeZ(1);
            else if (flag_Key['x'.charCodeAt(0)]) this.obj.rotateX(1);
            else if (flag_Key['y'.charCodeAt(0)]) this.obj.rotateY(-1);
            else if (flag_Key['z'.charCodeAt(0)]) this.obj.rotateZ(-1);
        }
        else {
            if (flag_Key['a'.charCodeAt(0)]) this.obj.moveX(-1);
            else if (flag_Key['d'.charCodeAt(0)]) this.obj.moveX(1);
            else if (flag_Key['w'.charCodeAt(0)]) this.obj.moveY(1);
            else if (flag_Key['s'.charCodeAt(0)]) this.obj.moveY(-1);
            else if (flag_Key['k'.charCodeAt(0)]) this.obj.moveZ(-1);
            else if (flag_Key['m'.charCodeAt(0)]) this.obj.moveZ(1);
            else if (flag_Key['x'.charCodeAt(0)]) this.obj.rotateX(-1);
            else if (flag_Key['y'.charCodeAt(0)]) this.obj.rotateY(1);
            else if (flag_Key['z'.charCodeAt(0)]) this.obj.rotateZ(1);
        }

        //hキーの入力　カメラアングルの初期化
        if (flag_Key['h'.charCodeAt(0)] == 1) {
            //this.camera.angle = new Vector3D(0, 135, -10);
            //this.camera.start = new Vector3D(Math.sqrt(3) * CANVAS_SIZE / 2, 0, 0);
            this.camera.resetAngle();
            //this.camera.start = new Vector3D(240, 0, 0);
            //this.camera.setAngle(0, 0, 0);

        }

        //マウスが押されているとき
        if (mouseIsPressed) {
            this.camera.setAngle(mouseX - this.mx, mouseY - this.my);

        }

        //カメラの計算
        var temp = new Vector3D();
        this.camera.move(temp, 0);

        //オブジェクト描画
        this.obj.drawObjects();

        //マウスの座標を逐次格納
        this.mx = mouseX;
        this.my = mouseY;

        angleMode(RADIANS);
        return SCENE_TANK;
    }

    End() {
        super.End();
    }

    wheel(delta) {
        if (delta > 0) this.camera.start.x += 20;
        else this.camera.start.x -= 20;
    }
}