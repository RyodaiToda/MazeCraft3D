class Vector3D {

    constructor(x = 0, y = 0, z = 0) {
        this.x = x;
        this.y = y;
        this.z = z;
    }

    set(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
        return this;
    }

    add(v) {
        this.x += v.x;
        this.y += v.y;
        this.z += v.z;
        return this;
    }

    times(num) {
        this.x *= num;
        this.y *= num;
        this.z *= num;
        return this;
    }

    get inverse() {
        return this.clone().times(-1);
    }

    get magnitude() {
        const { x, y, z } = this;
        return Math.sqrt(x ** 2 + y ** 2 + z ** 2);
    }

    get normalized() {
        const { x, y, z, magnitude } = this;
        return new Vector2(x / magnitude, y / magnitude, z / magnitude);

    }

    getDot(v) {
        return v.x * this.x + v.y * this.y + v.z * this.z;
    }

    static dot(v1, v2) {
        return (v1.x * v2.x + v1.y * v2.y + v1.z * v2.z);
    }

    static cross(v1, v2) {
        return (v1.x * v2.y - v1.y * v2.x);
    }
}