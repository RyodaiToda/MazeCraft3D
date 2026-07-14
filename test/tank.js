// Tutorial: https://www.youtube.com/watch?v=0PCNSK5FuAg

let cam1;

function slct(x, y, z, c) {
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

let objects = []

function setup() {
    createCanvas(600, 800, WEBGL)
    cam1 = createCamera()
    //perspective(PI / 3, width / height, ((height / 2) / tan(PI / 6)) / 10, ((height / 2) / tan(PI / 6)) * 100)

    // Add spheres to objects array
    objects.push(slct(0, 0, 0, "#FFFF00"))
    objects.push(slct(100, -50, 50, "#9C27B0"))
    objects.push(slct(-100, -50, -50, "#2196F3"))
    objects.push(slct(0, -75, 100, "#4CAF50"))
}

function draw() {
    background(240);
    noStroke()

    // Disable orbit control when clicking and dragging objects
    let objSelected = false;
    for (let i = 0; i < objects.length; i++) {
        if (objects[i].selected) {
            objSelected = true;
        }
    }
    if (!objSelected) {
        orbitControl(3)
    }

    // Lighting
    lights()
    lights()
    pointLight(200, 200, 200, -2101, -100, 360)
    pointLight(255, 255, 255, 200, -100, -360)

    // Draw 3D Coordinates
    gizmo()


    // Pan: Cam rotation about y-axis (Left Right)
    let azimuth = -atan2(cam1.eyeZ - cam1.centerZ, cam1.eyeX - cam1.centerX);

    // Tilt: Cam rotation about z-axis (Up Down)
    let zenith = -atan2(cam1.eyeY - cam1.centerY, dist(cam1.eyeX, cam1.eyeZ, cam1.centerX, cam1.centerZ));

    // f is a scaling factor (depends on canvas size and camera perspective settings)
    let f = height * 4.3 / 5;
    let x = [-1, (mouseY - height / 2) / f, -(mouseX - width / 2) / f]

    //console.log(Rz(-zenith));
    //let R = math.multiply(Rz(-zenith), Ry(azimuth))
    let R = Matrix3.Multiplication(Rz(-zenith), Ry(azimuth));

    //console.log(Rz(-zenith), Ry(azimuth));

    //console.log(x);


    //x = math.multiply(x, R)
    x = Matrix3.Multiplication2(R, x);


    let xMag = dist(0, 0, 0, x[0], x[1], x[2]);
    //console.log(xMag);


    for (let i = 0; i < objects.length; i++) {
        let dToObj = dist(cam1.eyeX, cam1.eyeY, cam1.eyeZ, objects[i].x, objects[i].y, objects[i].z);
        //console.log(i, dToObj);
        if (dist(cam1.eyeX + x[0] * dToObj / xMag,
            cam1.eyeY + x[1] * dToObj / xMag,
            cam1.eyeZ + x[2] * dToObj / xMag,
            objects[i].x, objects[i].y, objects[i].z) < 30) {
            fill(255, 140, 140)
            //console.log("hello");
            if (mouseIsPressed) {
                fill(255, 0, 0)
                objects[i].selected = true;
                objects[i].x = cam1.eyeX + x[0] * dToObj / xMag;
                //objects[i].y = cam1.eyeY + x[1] * dToObj / xMag;
                //objects[i].z = cam1.eyeZ + x[2] * dToObj / xMag;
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
        cone(20, 40);
        //sphere(20);
        angleMode(RADIANS);
        pop()
    }
}


// Rotation matrix for rotation about x-axis
function Rx(th) {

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
function Ry(th) {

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
function Rz(th) {

    let mat = new Matrix3();
    mat.setValue([cos(th), sin(th), 0],
        [-sin(th), cos(th), 0],
        [0, 0, 1]);

    // return math.matrix([[cos(th), sin(th), 0],
    // [-sin(th), cos(th), 0],
    // [0, 0, 1]])

    return mat.matrix;
}

function gizmo() {
    // 3D Coordinates
    push()
    stroke(255, 0, 0)
    line(0, 0, 0, 150, 0, 0)
    stroke(0, 255, 0)
    line(0, 0, 0, 0, 150, 0)
    stroke(0, 0, 255)
    line(0, 0, 0, 0, 0, 150)
    stroke(0);
    pop()
}