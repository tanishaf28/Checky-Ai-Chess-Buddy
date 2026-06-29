// As discussed earlier, it is now time to use the libraries to make our game work
import { useState, useEffect } from 'react'; // useState hook tracks local component data that triggers a UI re-render upon changing, while useEffect hook manages side effects like data fetching, manual DOM updates, and subscriptions outside the normal render flow
import { Chessboard } from 'react-chessboard';
import { Chess } from 'chess.js';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

function Game() {
    const navigate = useNavigate();
    const [game, setGame] = useState(new Chess()); // Initializes a piece of state to hold an instance of a Chess game engine
    const [playerColor, setPlayerColor] = useState(Math.random() < 0.5 ? 'white' : 'black'); // Math.random() will randomly pick colors so that we can assign the picked color to the player

    useEffect(() => {
        if (game.isGameOver() || game.isDraw()) return; // Checkmate/Stalemate condition

        function makeRandomMove() { // Fucntion to handle random moves by the computer/AI
            const possibleMoves = game.moves();
            if (possibleMoves.length === 0) return;
            const randomIndex = Math.floor(Math.random() * possibleMoves.length);
            
            const gameCopy = new Chess(game.fen()); // Creating a completely independent, duplicated clone of our current chess game state
            try {
                gameCopy.move(possibleMoves[randomIndex]);
                setGame(gameCopy);
            } catch (e) {
                console.log(e);
            }
        }

        const isAiTurn = (game.turn() === 'w' && playerColor === 'black') || (game.turn() === 'b' && playerColor === 'white');

        if (isAiTurn) {
            const timer = setTimeout(makeRandomMove, 300); // Important to add setTimeout since it will tell the computer/AI to wait for 300ms before moving a chess piece
            return () => clearTimeout(timer); // If we do not clearTimeout then the logic will break and wont let the user feel the smoothness of the game
        }
    }, [game, playerColor]);

    function makeAMove(move) {
        const gameCopy = new Chess(game.fen());
        try {
            const result = gameCopy.move(move);
            setGame(gameCopy);
            return result;
        } catch (e) {
            return null;
        }
    }

    function onDrop(sourceSquare, targetSquare) { // Function validates and executes a player's dragged chess move, returning true if successful or false if illegal or out of turn.

        if (game.turn() !== playerColor[0]) return false;

        const move = makeAMove({
            from: sourceSquare,
            to: targetSquare,
            promotion: 'q',
        });

        if (move === null) return false;

        return true;
    }

    const restartGame = () => {
        setGame(new Chess());
        setPlayerColor(Math.random() < 0.5 ? 'white' : 'black');
    }

    const handleBackToMenu = () => {
        navigate('/');
    }

    const mainDivStyle = {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minHeight: '100vh',
        justifyContent: 'center'
    };

    const titleStyle = {
        fontSize: '3rem',
        color: '#ffdb0fff',
        marginBottom: '10px'
    };

    const btnStyle = {
        padding: '10px 20px',
        fontSize: '1.2rem',
        cursor: 'pointer',
        marginRight: '10px',
        color: '#fff',
        border: 'none',
        borderRadius: '5px'
    }

    let gameStatus = null;
    if (game.isCheckmate()) {
        gameStatus = "Checkmate!";
    } else if (game.isDraw()) {
        gameStatus = "Draw!";
    }

    return (
        <div style={mainDivStyle}>
            <h2 style={titleStyle}>Chess Game</h2>
            <div style={{ color: 'white', marginBottom: '20px', fontSize: '1.2rem' }}>
                You are playing as: <strong>{playerColor.charAt(0).toUpperCase() + playerColor.slice(1)}</strong>
            </div>
            
            {gameStatus && (
                <div style={{ color: '#ff4444', fontSize: '2rem', fontWeight: 'bold', marginBottom: '15px' }}>
                    {gameStatus}
                </div>
            )}

            <div style={{ width: '600px', maxWidth: '100%' }}>
                <Chessboard 
                    position={game.fen()} 
                    onPieceDrop={onDrop} 
                    boardOrientation={playerColor}
                    boardWidth={600} 
                    customDarkSquareStyle={{ backgroundColor: '#779556' }} 
                    customLightSquareStyle={{ backgroundColor: '#ebecd0' }} 
                />
            </div>
            <div style={{ marginTop: '30px' }}>
                <Button onClick={handleBackToMenu} style={{...btnStyle, backgroundColor: '#333'}} className='back-to-menu'>
                    Back to Menu
                </Button>
                <Button onClick={restartGame} style={{...btnStyle, backgroundColor: '#dfc223ff'}}>
                    Restart Game
                </Button>
            </div>
        </div>
    );
}

export default Game;
