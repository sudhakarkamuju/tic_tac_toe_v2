let player=1;
const winsq=[
    [1,2,3],[4,5,6],
    [7,8,9],[1,4,7],
    [2,5,8],[3,6,9],
    [1,5,9],[3,5,7]
];

let board = [
    [0,0,0],
    [0,0,0],
    [0,0,0]
];

let winner=player;

let button=document.querySelector(".reset");

let boxes=document.querySelectorAll(".box");

let announcement=document.querySelector(".announce");
let winnerAnnounce=document.querySelector("#winner")
let Game=document.querySelector(".outer");

let X=document.querySelector("#X");
let O=document.querySelector("#O");

player1Move();

button.onclick=()=>{

    board = [
        [0,0,0],
        [0,0,0],
        [0,0,0]
    ];
    
    X.style.backgroundColor="grey";
    O.style.backgroundColor="black";

    announcement.id="hide";
    Game.id="";
    button.innerText="Reset";
    player=1;
    gameOver=false;

    for (box of boxes){
        box.disabled=false;
        box.innerHTML="";
    }

    player1Move();
}

boxes.forEach((box)=>{
    box.onclick=()=>{
        box.disabled=true;

        if (player==1){
            updateBoard(box.getAttribute("id"), player);
            box.innerHTML="X";
            X.style.backgroundColor="black";
            O.style.backgroundColor="grey";
            isWinner();
            player=2;
            // player2Move();

        }else if (player==2){
            updateBoard(box.getAttribute("id"), player);
            box.innerHTML="O";
            X.style.backgroundColor="grey";
            O.style.backgroundColor="black";
            isWinner();
            player=1;
            player1Move();
        }
    }
});

let isWinner=()=>{
    let count=0
    for (sq of winsq){
        let one=boxes[sq[0]-1].innerHTML;
        let two=boxes[sq[1]-1].innerHTML;
        let three=boxes[sq[2]-1].innerHTML;
        if(one==""||two==""||three=="") continue;
        if(one==two&&two==three){
            winner=player;

            boxes.forEach( box => {
                box.disabled = true;
            })
            setTimeout(function() {
                announce(one);
            }, 1000);
            return true;
        }
        count++;
    }
    if (count==8){
        setTimeout(function() {
            announce("draw");
        }, 1000);
        
    }
    return false;
};

function announce(one){
    X.style.backgroundColor="black";
    O.style.backgroundColor="black";
    announcement.id="";
    Game.id="hide";
    button.innerText="New Game";
    if (one=="draw"){
        winnerAnnounce.innerText=`Game is Draw`;
    }else{
        winnerAnnounce.innerText=`Congratulations, Winner is ${one}`;
    }
}

// 
// ****************** this is bot section *****************************


function isGoal(board){

    for (let i=0; i<3; i++) {
            
        if (board[i][0] != 0 && board[i][0] == board[i][1] && board[i][1] == board[i][2])
            return true;

        if (board[0][i] != 0 && board[0][i] == board[1][i] && board[1][i] == board[2][i])
            return true;
    }

    if (board[0][0] != 0 && board[0][0] == board[1][1] && board[1][1] == board[2][2]) 
        return true;

    return board[2][0] != 0 && board[0][2] == board[1][1] && board[1][1] == board[2][0];

}

function moves(board){

    let sum = 0;
    board.forEach( row => {
        row.forEach( i => {
            if (i != 0) sum++;
        });
    })

    return sum;
}

function isDraw(board) {
    return moves(board) == 9;
}

function score(board){

    if (moves(board)%2 != 0) return 1;
    return -1;
}

function nextState(state, action) {

    let result = copy(state);

    let val = 1;

    // score will return the last played value
    if (score(state) == 1) val = 2;

    result[action[0]][action[1]] = val;

    return result;
}

function copy(state){
    let copy = [
        [0,0,0],
        [0,0,0],
        [0,0,0]
    ];

    for (let i=0; i<3; i++){
        for (let j=0; j<3; j++){
            copy[i][j] = state [i][j];
        }
    }

    return copy;
}

function pickRandomly(list, val){

    let bestMoves = [];

    list.forEach( move => {
        if (move[0] == val){
            bestMoves.push(move);
        }
    });

    // console.log(bestMoves);
    let randomPick = Math.floor(Math.random() * bestMoves.length);

    return bestMoves[randomPick];
}

function maxVal(state){

    let result = [0,0,0];

    let list = [];
    
    if (isGoal(state)){
        result[0] = score(state);
        return result;
    }

    if (isDraw(state)) {
        return result;
    }

    let val = -2;

    for (let i=0; i<3; i++) {
        for (let j=0; j<3; j++) {

            if (state[i][j] != 0) continue;

            let curScore = minVal(nextState(state, [i,j]))[0];
            if (val <= curScore){
                val = curScore;
                // result[0] = val;
                // result[1] = i;
                // result[2] = j;
                let temp = [val, i, j];
                list.push(temp);
            }
        }
    }

    return pickRandomly(list, val);

    // return result;

} 

function minVal(state){

    let result = [0,0,0];

    let list = [];

    if (isGoal(state)){
        result[0] = score(state);
        return result;
    }

    if (isDraw(state)) {
        return result;
    }

    let val = 2;

    for (let i=0; i<3; i++) {
        for (let j=0; j<3; j++) {

            if (state[i][j] != 0) continue;

            let curScore = maxVal(nextState(state, [i,j]))[0];
            if (val >= curScore){
                val = curScore;
                // result[0] = val;
                // result[1] = i;
                // result[2] = j;
                let temp = [val, i, j];
                list.push(temp);
            }
        }
    }

    return pickRandomly(list, val);

    // return result;

} 

function updateBoard(id, player){
    
    let map = {
        1: [0,0],
        2: [0,1],
        3: [0,2],
        4: [1,0],
        5: [1,1],
        6: [1,2],
        7: [2,0],
        8: [2,1],
        9: [2,2]
    }

    board[map[id][0]][map[id][1]] = player;

    // console.log(board);
}

function getId(i, j) {
    let map = [
        [1,2,3],
        [4,5,6],
        [7,8,9]
    ]

    return map[i][j];
}

function player2Move(){
    let move = minVal(board);

    let box = document.getElementById(getId(move[1],move[2]))

    // console.log(box.getAttribute("id"));
    boxes.forEach(box => {
        box.style.pointerEvents = "none";  // Disable
    });

    setTimeout(function() {
        boxes.forEach(box => {
            box.style.pointerEvents = "auto"; // enabled
        });
        box.click();
    }, 750);

}

function player1Move(){
    let move = maxVal(board);

    let box = document.getElementById(getId(move[1],move[2]))

    // console.log(box.getAttribute("id"));
    boxes.forEach(box => {
        box.style.pointerEvents = "none";  // Disable
    });

    setTimeout(function() {
        boxes.forEach(box => {
            box.style.pointerEvents = "auto";  // Disable
        });
        box.click();
    }, 750);

}

// let move = minVal(board);

// console.log(isGoal(board));

// console.log(move);

// console.log(board);

// print([1,2]);