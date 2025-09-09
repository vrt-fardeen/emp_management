import React from "react";
import { useState } from "react";
import { setLocalStorage } from "../../utils/localStorage";

const Header = (props) => {

    // const [userName, setUserName] = useState('');
    // if(!data){
    //     setUserName('Admin');

    // }else{
    //     setUserName(data.firstName);
    // }

    const logOutUser = () => {
        localStorage.setItem('loggedInUser', '');
        props.changeUser('');
        // window.location.reload();
    }

    return (
        <div className="flex justify-between items-end ">
            <h1 className="text-2xl ">hello <br></br> <span className="text-3xl font-semibold"> User👋</span> </h1>
            <button onClick={logOutUser} className="bg-red-600 text-lg font-medium text-white px-5 py-2 rounded-sm">Log out</button>
        </div>
    )
}

export default Header;