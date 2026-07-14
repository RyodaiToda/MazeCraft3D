var cellStates = [0, 1, 2, 3, 4];
var cellTexts = ["道", "壁", "スタート", "ゴール", "ペンギン"]; // 各状態に対応する文字列

//マスの初期値
var initialRows = 4;
var initialColumns = 4;

// 2次元配列でテーブルの状態を管理
var tableState = [];

function initializeTable() {

    const storedMazeData = JSON.parse(sessionStorage.getItem('mazeData'));
    if (storedMazeData != null) {
        initialRows = storedMazeData.length;
        initialColumns = storedMazeData[0].length;

        tableState = [];

        for (let i = 0; i < initialRows; i++) {
            tableState.push(storedMazeData[initialRows - i - 1]);
        }
        // = storedMazeData;

        var table = document.getElementById("myTable");
        for (var i = 0; i < initialRows; i++) {
            var row = table.insertRow(-1);
            for (var j = 0; j < initialColumns; j++) {
                var cell = row.insertCell(-1);
                cell.onclick = function () {
                    changeCellState(this);
                };
                updateCellStyle(cell, tableState[i][j]);
                updateCellText(cell, tableState[i][j]);
            }
        }

        return;
    }

    var table = document.getElementById("myTable");
    for (var i = 0; i < initialRows; i++) {
        var row = table.insertRow(-1);
        tableState[i] = [];
        for (var j = 0; j < initialColumns; j++) {
            var cell = row.insertCell(-1);
            cell.onclick = function () {
                changeCellState(this);
            };
            updateCellStyle(cell);
            tableState[i][j] = cellStates.indexOf(parseInt(cell.className.replace("cell-state-", "")));
            updateCellText(cell, tableState[i][j]);
        }
    }
}

function addRow() {
    var table = document.getElementById("myTable");
    var newRow = table.insertRow(-1);
    tableState.push([]);
    for (var j = 0; j < table.rows[0].cells.length; j++) {
        var cell = newRow.insertCell(-1);
        cell.onclick = function () {
            changeCellState(this);
        };
        updateCellStyle(cell);
        tableState[table.rows.length - 1][j] = cellStates.indexOf(parseInt(cell.className.replace("cell-state-", "")));
        updateCellText(cell, tableState[table.rows.length - 1][j]);
    }
}

function removeRow() {
    var table = document.getElementById("myTable");
    if (table.rows.length > 1) {
        table.deleteRow(-1);
        tableState.pop();
    }
}

function addColumn() {
    var table = document.getElementById("myTable");
    for (var i = 0; i < table.rows.length; i++) {
        var newRow = table.rows[i];
        var newCell = newRow.insertCell(-1);
        newCell.onclick = function () {
            changeCellState(this);
        };
        updateCellStyle(newCell);
        tableState[i].push(cellStates.indexOf(parseInt(newCell.className.replace("cell-state-", ""))));
        updateCellText(newCell, tableState[i][tableState[i].length - 1]);
    }
}

function removeColumn() {
    var table = document.getElementById("myTable");
    if (table.rows[0].cells.length > 1) {
        for (var i = 0; i < table.rows.length; i++) {
            var row = table.rows[i];
            row.deleteCell(-1);
            tableState[i].pop();
        }
    }
}

function changeCellState(cell) {
    var currentState = parseInt(cell.className.replace("cell-state-", ""));
    var newState = (currentState + 1) % cellStates.length;
    cell.className = "cell-state-" + newState;
    var rowIndex = cell.parentElement.rowIndex;
    var cellIndex = cell.cellIndex;
    tableState[rowIndex][cellIndex] = cellStates.indexOf(newState);
    updateCellText(cell, tableState[rowIndex][cellIndex]);
}


function updateCellStyle(cell, num = 0) {
    //var randomInitialState = cellStates[Math.floor(Math.random() * cellStates.length)];
    var randomInitialState = cellStates[num];
    cell.className = "cell-state-" + randomInitialState;
}

function updateCellText(cell, stateIndex) {
    // ここでは各状態に対応する文字列を表示
    cell.innerText = cellTexts[stateIndex];
}


function getTableState() {
    var temp = [];

    for (let i = 0; i < tableState.length; i++) {
        temp.push(tableState[tableState.length - i - 1]);
    }

    console.log(tableState);
    console.log(temp);

    sessionStorage.setItem('mazeData', JSON.stringify(temp));
}