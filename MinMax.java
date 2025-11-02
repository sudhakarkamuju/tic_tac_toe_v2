
import java.util.Arrays;

class MinMax{

    public static int[][] copy(int[][] state){
        int[][] copy = new int[3][3];

        for (int i=0; i<3; i++){
            for (int j=0; j<3; j++){
                copy[i][j] = state [i][j];
            }
        }

        return copy;
    }

    public static void print(int[][] board){
        for (int[] row: board){
            System.out.println(Arrays.toString(row));
        }
    }

    public static boolean isGoal(int[][] board){

        for (int i=0; i<3; i++) {
            
            if (board[i][0] != 0 && board[i][0] == board[i][1] && board[i][1] == board[i][2])
                return true;

            if (board[0][i] != 0 && board[0][i] == board[1][i] && board[1][i] == board[2][i])
                return true;
        }

        if (board[0][0] != 0 && board[0][0] == board[1][1] && board[1][1] == board[2][2]) 
            return true;

        return board[2][0] != 0 && board[0][2] == board[1][1] && board[1][1] == board[2][0];
    }

    public static int moves(int[][] board){

        int sum = 0;
        for (int row[]: board) {
            for (int i: row) {
                if (i != 0) sum++;
            }
        }

        return sum;
    }

    public static boolean isDraw(int[][] board) {

        return moves(board) == 9;
    }

    public static int score(int[][] board){

        int moves = moves(board);

        if (moves%2 != 0) return 1;
        return -1;
    }

    public static int[][] result(int[][] state, int[] action) {

        int[][] result = copy(state);

        int val = 1;

        // score will return the last played value
        if (score(state) == 1) val = 2;

        result[action[0]][action[1]] = val;

        return result;
    }

    public static int[] maxVal(int[][] state){

        int[] result = new int[3];

        if (isGoal(state)){
            result[0] = score(state);
            return result;
        }

        if (isDraw(state)) {
            result[0] = 0;
            return result;
        }

        int val = -2;

        for (int i=0; i<3; i++) {
            for (int j=0; j<3; j++) {

                if (state[i][j] != 0) continue;

                int curScore = minVal(result(state, new int[]{i,j}))[0];
                if (val < curScore){
                    val = curScore;
                    result[0] = val;
                    result[1] = i;
                    result[2] = j;
                }
            }
        }

        return result;

    } 

    public static int[] minVal(int[][] state){

        int[] result = new int[3];

        if (isGoal(state)){
            result[0] = score(state);
            return result;
        }

        if (isDraw(state)) {
            result[0] = 0;
            return result;
        }

        int val = 2;

        for (int i=0; i<3; i++) {
            for (int j=0; j<3; j++) {

                if (state[i][j] != 0) continue;

                int curScore = maxVal(result(state, new int[]{i,j}))[0];
                if (val > curScore){
                    val = curScore;
                    result[0] = val;
                    result[1] = i;
                    result[2] = j;
                }
            }
        }

        return result;

    } 



    public static void main(String[] args) {
        
        int[][] board = {
            {1,1,2},
            {2,1,1},
            {0,0,2}
        };

        System.out.println(isGoal(board));

        int[] move = minVal(board);

        System.out.println(Arrays.toString(move));

        print(board);



    }
}