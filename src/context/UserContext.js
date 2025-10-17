import axios from "axios";
import React, { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const UserContext = createContext();

function UserProvider({ children }) {
    const [userData, setUserData] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        getAllData();
    }, []);

    const getAllData = () => {
        axios.get('http://localhost:3001/users')
            .then(res => setUserData(res.data))
            .catch(err => console.log(err));
    }

    const addData = (value) => {
        axios.post('http://localhost:3001/users', value)
            .then(res => {
                console.log(res)
                navigate("/")
                getAllData();
            })
            .catch(err => console.log(err))
    }

    const updateData = (id, value) => {
        axios.put('http://localhost:3001/users/' + id, value)
            .then(res => {
                console.log(res)
                navigate("/")
                getAllData();
            })
            .catch(err => console.log(err))
    }

    const deleteData = (id) => {
        axios.delete("http://localhost:3001/users/" + id)
            .then(res => {
                getAllData();
            }).catch(err => {
                console.log(err)
            })
    }

    return (
        <UserContext.Provider value={{ userData, setUserData, addData, getAllData, updateData, deleteData }}>
            {children}
        </UserContext.Provider>
    );
}

export { UserProvider, UserContext };
