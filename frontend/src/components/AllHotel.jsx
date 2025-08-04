import React, { useEffect, useState } from 'react'
import { allHotel } from '../API/allHotel';

export const AllHotel = () => {
    const [hotel, setHotel] = useState([]);
    const [mes, setMes] = useState("");
    const [err, setErr] = useState("");


    const handleResult = async () => {
        const result = await allHotel();
        const {success, error, data, message } = result;

        if(success) {
            setHotel(data)
        }else {
            setHotel([])
        }
    }

    useEffect(() => {
        handleResult()
    }, [])

    const handleDelete = async (id) => {
        try {
            const url = `http://localhost:3000/hotels/delete/${id}`;
            const response = await fetch(url, {
                method: "DELETE",
                credentials: "include"
            });
            const result = await response.json();
            const { success, message } = result;

            if(success) {
                setMes(message)
                window.location.reload()
                setTimeout(() => {
                    setMes("")
                }, 2000)
            }else {
                setErr(message)
                setTimeout(() => {
                    setErr("")
                }, 2000);
            }
        } catch (error) {
            console.log(error)
        }
    }

  return (
    <div>
        <h2>All Hotels</h2>
        <ul>
            {
                hotel?.map((curr) => (
                   
                    <li key={curr._id}>{curr.name} {" "}
                    <button onClick={() => handleDelete(curr._id)}>Delete</button>
                    </li>
                
                ))
            }
        </ul>
    </div>
  )
}
