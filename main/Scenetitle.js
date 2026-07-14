class SceneTitle extends MyScene {

    constructor() {
        super();
        this.message;
    }

    Begin() {
        super.Begin();
        this.camera.camera.setPosition(0, -200, 600);

        this.obj.range_object = 30;
        this.obj.setData(dataObject);
        this.obj.setStartPosition(0, 0, 0);

        this.message = createGraphics(400, 150);
        this.message.background(100, 255, 100);
        this.message.fill(255, 255, 255);
        this.message.textAlign(CENTER);
        this.message.textSize(75);
        this.message.text('The Maze', 200, 80);

    }

    Scene(flag_Key) {

        if (flag_Key['s'.charCodeAt(0)] == 1) return SCENE_GAME;

        this.obj.theta += 1;
        if (flag_Key[' '.charCodeAt(0)] == 1) this.obj.theta += 9;
        this.obj.drawObjects();

        var temp = new Vector3D();
        //this.camera.move(temp, 0);

        //�^�C�g���`��
        push();
        noStroke();
        translate(0, -350, 100);
        texture(this.message);
        this.message.textSize(30);
        this.message.text('Press S key', 200, 125);
        texture(this.message);
        plane(400, 150);
        pop();

        push();
        noStroke();
        ambientMaterial(255, 255, 255);
        translate(0, -350, 100-1);
        plane(400 + 20, 150 + 20);
        pop();

        // drawingContext.font = 'italic bold 35px serif';
        // drawingContext.fillStyle = 'rgba(255, 255, 255)';
        // drawingContext.fillText("hoksrmtohkmseorthmkoepk", 400, 400);
        // drawingContext.fillRect(0, 0, 200, 200);
        // drawingContext.fillText("Hello", 100, 100);

        // drawingContext.save();

        // drawingContext.fillRect(100, 10, 700, 100);
        // drawingContext.fillRect(100, 10, 700, 100);
        // console.log(drawingContext);

        return SCENE_TITLE;
    }

    End() {
        super.End();
        this.message = null;
    }
}