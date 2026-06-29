import React from 'react'; // Mandatory react header file/library
import ReactDOM from 'react-dom/client'; // Mandatory line of code for the same as above
import './App.css'; // App.js has a App.css file to give relevant styling such as widhth height in body
import App from './App'; // App is a component that has an App function to it, which gets exported in the App.js and later on used here, by importing it's properties/behaviours

const root = ReactDOM.createRoot(document.getElementById('root')); // root variable having datatype const(constant i.e., cannot be altered) containg the DOM manipulation(here we are getting that particular html element/tag having id of root)
root.render(
  <React.StrictMode>
    <App /> {/*rendering the root component*/}
  </React.StrictMode>
);
