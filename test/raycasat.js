class RayCast {


    constructor() {

        this.slctObj = [];
        this.this.cam1 = createCamera();

        //Add spheres to objects array
        objects.push(slct(0, 0, 0, "#FFFF00"))
        objects.push(slct(100, -50, 50, "#9C27B0"))
        objects.push(slct(-100, -50, -50, "#2196F3"))
        objects.push(slct(0, -75, 100, "#4CAF50"))
    }

    rayCast() {
        // Pan: Cam rotation about y-axis (Left Right)
        let azimuth = -atan2(this.cam1.eyeZ - this.cam1.centerZ, this.cam1.eyeX - this.cam1.centerX);

        // Tilt: Cam rotation about z-axis (Up Down)
        let zenith = -atan2(this.cam1.eyeY - this.cam1.centerY, dist(this.cam1.eyeX, this.cam1.eyeZ, this.cam1.centerX, this.cam1.centerZ));

        // f is a scaling factor (depends on canvas size and camera perspective settings)
        let f = height * 4.3 / 5;
        let x = [-1, (mouseY - height / 2) / f, -(mouseX - width / 2) / f]

        //console.log(Rz(-zenith));
        //let R = math.multiply(Rz(-zenith), Ry(azimuth))
        let R = Matrix3.Multiplication(Rz(-zenith), Ry(azimuth));

        x = Matrix3.Multiplication2(R, x);

        let xMag = dist(0, 0, 0, x[0], x[1], x[2]);

        for (let i = 0; i < objects.length; i++) {
            let dToObj = dist(this.cam1.eyeX, this.cam1.eyeY, this.cam1.eyeZ, objects[i].x, objects[i].y, objects[i].z);
            //console.log(i, dToObj);
            if (dist(this.cam1.eyeX + x[0] * dToObj / xMag,
                this.cam1.eyeY + x[1] * dToObj / xMag,
                this.cam1.eyeZ + x[2] * dToObj / xMag,
                objects[i].x, objects[i].y, objects[i].z) < 20) {
                fill(255, 140, 140)
                //console.log("hello");
                if (mouseIsPressed) {
                    fill(255, 0, 0)
                    objects[i].selected = true;
                    objects[i].x = this.cam1.eyeX + x[0] * dToObj / xMag;
                    //objects[i].y = this.cam1.eyeY + x[1] * dToObj / xMag;
                    //objects[i].z = this.cam1.eyeZ + x[2] * dToObj / xMag;
                } else {
                    objects[i].selected = false
                    // objSelected = false;
                }
            } else {
                fill(objects[i].color)
                objects[i].selected = false
            }
            push()
            angleMode(DEGREES);
            translate(objects[i].x, objects[i].y, objects[i].z)
            rotateZ(-90);
            //cone(20,40);
            sphere(20);
            angleMode(RADIANS);
            pop()
        }
    }

    static slct(x, y, z, c) {
        return (
            {
                x: x,
                y: y,
                z: z,
                selected: false,
                color: c
            }
        )
    }

    static  Rx(th) {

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