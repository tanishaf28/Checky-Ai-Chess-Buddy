import { useNavigate } from 'react-router-dom'; // useNavigate hook is a built-in feature of React Router (v6+) that returns a function allowing you to navigate programmatically within your browser. Basically navigation to a desired end-point of the URL.

function GameMenuList({menuItems, listStyle, handleMenuClick}) { // This is a GameMenuList component that we have to create in order to prevent repeated use of list in the Main component
    return (
        <ul className="game-menu-list" style={listStyle}>
            {menuItems.map((item, index) => ( // map function can be looked to as a for loop which iterates through all the elements of the list/array where item is the value and index is the position
                <li key={index} className="game-menu-item" style={{fontSize: '2.5rem', paddingBottom: '10px', cursor: 'pointer', width: 'fit-content', margin: '0 auto'}} onClick={() => handleMenuClick(item)}>
                    {item}
                </li>
            ))}
        </ul>
    );
}

function Main() {
    const navigate = useNavigate();

    const handleMenuClick = (item) => { // A function that will handle the menu click having the particular item achieved via the iteration of list above
        if(item === "New Game") {
            navigate("/game");
        } else if(item === "How to Play") {
            navigate("/how-to-play");
        } else if(item === "Settings") {
            navigate("/settings");
        } else if(item === "Credits") {
            navigate("/credits");
        }
    };

    const menuItems = [ // The list that will be sent to the GameMenuItem Component as props
        "New Game",
        "How to Play",
        "Settings",
        "Credits"
    ];

    // CSS for the Main Component and its subcomponent (GameMenuList) in the react DOM Tree

    const listStyle = {
        listStyleType: "none",
        padding: 0,
        margin: 0,

    }

    const mainPageStyle = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexFlow: 'column nowrap',
        minHeight: '100vh',
        position: 'relative'
    };

    const colors = ['#dfc223ff', '#ceb235ff', '#ffdb0fff']
    const titleStyle = {
        position: 'absolute',
        top: 0,
        paddingTop: '40px',
        width: '100%',
        textAlign: 'center',
        fontSize: '3rem',
        background: `linear-gradient(to right, ${colors[0]}, ${colors[1]}, ${colors[2]})`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginRight: '5px'
    };
    const bgStyle = {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'url("/chess-board.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.15,
        zIndex: -1
    };

    return(
        <div className="main-page" style={mainPageStyle}>
            <div style={bgStyle}></div>
            <div className="main-page-title" style={titleStyle}>
                <h1>Crown Wars</h1>
            </div>
            <div>
                <GameMenuList menuItems={menuItems} listStyle={listStyle} handleMenuClick={handleMenuClick}/> {/* Accessing the subcomponent */}
            </div>
        </div>
    );
}

export default Main;
