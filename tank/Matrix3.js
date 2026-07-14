class Matrix3 {

    constructor() {

        this.matrix = [
            [1, 0, 0],
            [0, 1, 0],
            [0, 0, 1]
        ];

    }


    setValue(a, b, c) {
        this.matrix = [a, b, c];
    }

    SetAllZero() {
        this.matrix = [
            [0, 0, 0],
            [0, 0, 0],
            [0, 0, 0]
        ];
    }

    static Addition(mat1, mat2) {

        var mat = [
            [0, 0, 0],
            [0, 0, 0],
            [0, 0, 0]
        ];


        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                mat[i][j] = mat1[i][j] + mat2[i][j];
            }
        }
        return mat;

    }

    static Multiplication(mat1, mat2) {

        var mat = [
            [0, 0, 0],
            [0, 0, 0],
            [0, 0, 0]
        ];
        //mat.SetAllZero();

        var sum;

        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                sum = 0;

                for (let k = 0; k < 3; k++) {
                    sum += mat1[i][k] * mat2[k][j];
                }

                mat[i][j] = sum;

            }
        }

        return mat;

    }

    static Multiplication2(mat, vector) {


        var vec = [0, 0, 0];
        var sum;

        for (let i = 0; i < 3; i++) {
            sum = 0;
            for (let j = 0; j < 3; j++) {
                sum += mat[j][i] * vector[j];
            }

            vec[i] = sum;
        }

        //console.log(vec);

        return vec;

    }

    Show() {
        console.log(this.matrix);
    }

}