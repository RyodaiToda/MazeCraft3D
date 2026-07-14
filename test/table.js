// script.js
var tableData = [];
tableData[0] = [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, true];

let countTable = 0;//カラーピッカーをカウントする

//tableの行を追加する
function addRow() {

    countTable++;

    //console.log("Count  "+countTable);
    //htmlの表を追加
    addTable(countTable);

    // 新しい行のデータを2次元配列に追加
    var rowData = [];

    rowData.push(0);
    rowData.push(0);
    rowData.push(0);
    rowData.push(0);
    rowData.push(0);
    rowData.push(0);
    rowData.push(0);
    rowData.push(1);
    rowData.push(1);
    rowData.push(1);
    rowData.push(0);
    rowData.push(0);
    rowData.push(0);
    rowData.push(true);

    tableData.push(rowData);


    tableToArray();
    inputData();
}

//チェックがついた表をコピーする
function addRowCopy() {

    //const table = document.getElementById("Mytable");
    const inputElements1 = document.querySelectorAll('input[type="checkbox"]');

    inputElements1.forEach(function (input) {

        if (!input.checked) return;//checkされてないときはcontinue

        input.checked = false;

        //idからインデックスを抽出
        const regex = /[^0-9]/g;
        const i = parseInt(input.id.replace(regex, ""));

        countTable++;

        //htmlの表を追加
        addTable(countTable, data_object[i][0]);

        const colorPicker = document.getElementById("colorPicker" + countTable);
        colorPicker.value = rgbTohex([data_object[i][1], data_object[i][2], data_object[i][3]]);

        var rowData = [];
        for (j = 0; j < data_object[0].length - 1; j++) {
            rowData.push(data_object[i][j]);
        }
        rowData.push(true);

        tableData.push(rowData);

    });

    tableToArray();
    inputData();

}

//tableの表を削除する
function deleteRow() {
    if (countTable < 0) return;
    countTable--;
    //console.log("Count = ",countTable);
    var table = document.getElementById("Mytable");
    var rowCount = table.rows.length;
    if (rowCount > 1) { // ヘッダ行と少なくとも1つのデータ行がある場合にのみ削除
        table.deleteRow(rowCount - 1); // 最後の行を削除
    }

    tableToArray();
    inputData();
}

function deleteRowCheck() {
    const inputElements1 = document.querySelectorAll('input[type="checkbox"]');

    var checkedRow = [];

    inputElements1.forEach(function (input) {

        if (!input.checked) return;//checkされてないときはcontinue

        input.checked = false;

        //idからインデックスを抽出
        const regex = /[^0-9]/g;
        const i = parseInt(input.id.replace(regex, ""));

        checkedRow.push(i);

    });


    var table = document.getElementById("Mytable");

    for (let i = checkedRow.length - 1; i >= 0; i--) {

        table.deleteRow(checkedRow[i] + 1);

        //idの変更がうまくいっていない  
        for (let j = checkedRow[i] + 1; j <= countTable; j++) {
            const colorPicker = document.getElementById("colorPicker" + j.toString());
            colorPicker.id = "colorPicker" + j - 1;

            const selectBox = document.getElementById('select' + j.toString());
            selectBox.id = 'select' + j - 1;

            const checkBox = document.getElementById("checkbox" + j.toString());
            checkBox.id = "checkbox" + j - 1;

        }
        countTable--;



    }


    console.log(checkedRow, countTable);


    tableToArray();
    inputData();

}

//カラーピッカーを作る
function createColorPicker(Elementname, id, r, g, b) {
    Elementname.type = "color";
    Elementname.id = "colorPicker" + id;
    Elementname.value = rgbTohex([r, g, b]);
    Elementname.addEventListener("input", function () {
        tableToArray();
        inputData();
    });
}

//チェックボックスを作る
function createCheckBox(Elementname, id) {
    Elementname.type = "checkbox";
    Elementname.id = "checkbox" + id;
    Elementname.checked = true;
    Elementname.addEventListener("input", function () {
        tableToArray();
        inputData();
    });
}

//セレクトボックスを作る
function createSelectBox(Elementname, id, shape) {

    Elementname.id = 'select' + id;
    Elementname.options[shape].selected = true;
    Elementname.style = "display:block"
    Elementname.addEventListener("input", function () {
        tableToArray();
        inputData();
    });

}

//表を追加する
function addTable(id, shape = 0, r = 0, g = 0, b = 0) {

    var table = document.getElementById("Mytable");
    table.contentEditable = true;
    var row = table.insertRow(-1); // 最後に行を追加

    var array = [];

    // 新しい行にセルを追加
    for (let i = 0; i < 3; i++) {
        array[i] = row.insertCell(i);
    }

    //カラーピッカーの設定
    const colorPicker = document.createElement("input");
    createColorPicker(colorPicker, id, r, g, b);

    //チェックボックスの設定
    const checkbox = document.createElement("input");
    createCheckBox(checkbox, id);

    //セレクトボックスの設定
    const originalSelect = document.getElementById('selecta');
    const selectBox = originalSelect.cloneNode(true);
    createSelectBox(selectBox, id, shape);

    //追加する表を作成
    array[0].appendChild(checkbox);
    array[1].appendChild(selectBox);
    array[2].appendChild(colorPicker);
}

function uncheckTable() {

    const inputElements = document.querySelectorAll('input[type="checkbox"]');

    inputElements.forEach(function (input) {
        input.checked = false;
    });

}

//htmlのtableからデータを取得しtableDataに格納する
function tableToArray() {

    //console.log("---From tableToArray---");

    var table = document.getElementById("Mytable");
    var select = document.querySelectorAll('select[type="select"]');
    var data = [];

    for (var i = 1; i < table.rows.length; i++) {
        var rowData = [];

        select.forEach(function (input) {
            if (input.id == "select" + (i - 1)) {
                //console.log(input.value.replace(/”/g, ''));
                //rowData.push(input.value.replace(/'/g, ''));//部品
                rowData.push(parseInt(input.value));
                //console.log(input.value);
            }
        });

        const inputElements = document.querySelectorAll('input[type="color"]');
        // 抜き出した要素を処理
        inputElements.forEach(function (input) {
            if (input.id == "colorPicker" + (i - 1)) {
                const rgb = hexToRgb(input.value);
                rowData.push(rgb.r);
                rowData.push(rgb.g);
                rowData.push(rgb.b);
                //console.log(i-1 + " : "+rgb.r+","+rgb.g+","+rgb.b);
            }
        });

        rowData.push(data_object[i - 1][4]);//location x
        rowData.push(data_object[i - 1][5]);//location y
        rowData.push(data_object[i - 1][6]);//location z

        rowData.push(data_object[i - 1][7]);//size x
        rowData.push(data_object[i - 1][8]);//size y
        rowData.push(data_object[i - 1][9]);//size z

        rowData.push(data_object[i - 1][10]);//rotation x
        rowData.push(data_object[i - 1][11]);//rotation y
        rowData.push(data_object[i - 1][12]);//rotation z

        const inputElements1 = document.querySelectorAll('input[type="checkbox"]');
        // 抜き出した要素を処理
        inputElements1.forEach(function (input) {
            if (input.id == "checkbox" + (i - 1)) {
                rowData.push(input.checked);
            }
            //inputData();
        });

        data.push(rowData);
        //console.log(rowData[0]);
    }

    tableData = data;

    //console.log("---From tableToArray   end---");


}

function invereseX(num) {
    const inputElements1 = document.querySelectorAll('input[type="checkbox"]');

    inputElements1.forEach(function (input) {

        if (!input.checked) return;//checkされてないときはcontinue

        input.checked = false;

        //idからインデックスを抽出
        const regex = /[^0-9]/g;
        const i = parseInt(input.id.replace(regex, ""));

        countTable++;

        //htmlの表を追加
        addTable(countTable, data_object[i][0]);

        const colorPicker = document.getElementById("colorPicker" + countTable);
        colorPicker.value = rgbTohex([data_object[i][1], data_object[i][2], data_object[i][3]]);

        var rowData = [];
        for (j = 0; j < data_object[0].length - 1; j++) {
            if (j != num) rowData.push(data_object[i][j]);
            else rowData.push(-data_object[i][j]);
        }
        rowData.push(true);

        tableData.push(rowData);

    });

    tableToArray();
    inputData();
}

function convertToCSV(arr) {
    const separator = ',';
    return arr.map(row => row.map(item => `${item}`).join(separator)).join('\n');
}

function downloadCsv() {
    const csvContent = convertToCSV(tableData);
    const fileName = 'data.csv';
    downloadCSV(csvContent, fileName);
}

function downloadCSV(csvContent, filename) {

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', filename);
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

}

function uploadCsv() {
    document.getElementById('fileInput').click();
}


function handleFile(file) {
    if (file) {
        // FileReaderを使用してファイルを読み込む
        var reader = new FileReader();

        reader.onload = function (e) {
            // 読み込んだCSVデータを処理
            var csvContent = e.target.result;
            var csvRows = csvContent.split('\n');
            var csvArray = [];

            var rowData = [];
            for (var i = 0; i < csvRows.length; i++) {
                var row = csvRows[i].trim().split(',');
                csvArray.push(row);
            }
            console.log(csvArray);
            createTable(csvArray);           
            inputData();

        };

        // ファイルをテキストとして読み込む
        reader.readAsText(file);
    }
}

function createTable(csvArray) {

    //csv初期化
    tableData = [];
    data_object = [];

    while (countTable >= 0) {
        deleteRow();
    }

    var rowData;

    //tableDataに詰め込む
    for (var i = 0; i < csvArray.length; i++) {
        rowData = [];
        for (var j = 0; j < csvArray[0].length - 1; j++) {
            rowData.push(parseFloat(csvArray[i][j]));
        }
        rowData.push(false);
        console.log(rowData);
        tableData.push(rowData);

        countTable++;
        addTable(countTable, rowData[0], rowData[1], rowData[2], rowData[3]);

    }
}


function updateColor() {
    // 選択した色を取得します。
    console.log("テーブル要素が見つかりました。");
    const rgb = hexToRgb(this.value);
    //console.log(rgb.r+","+rgb.g+","+rgb.b);
}

function hexToRgb(hex) {
    // "#"を削除します。
    hex = hex.replace(/^#/, '');

    // 16進数の色コードを分解してR、G、Bの値に変換します。
    const bigint = parseInt(hex, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;

    return { r, g, b };
}

function rgbTohex(rgb) {
    return "#" + rgb.map(function (value) {
        return ("0" + value.toString(16)).slice(-2);
    }).join("");
}

function sendCSV() {
    //console.log("tableData", tableData);

    //console.log("dataObject", dataObject);
    //dataObjectf = tableData;
    console.log(tableData);
    sessionStorage.setItem('objectData', JSON.stringify(tableData));
}