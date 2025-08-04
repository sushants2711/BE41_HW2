import React, { useEffect, useState } from 'react'
import { hotelName } from '../API/hotelName'

export const HotelName = ({ name }) => {
    const [data, setData] = useState();

    const fetchData = async () => {
        const result = await hotelName(name);
        const { success, message, data, error } = result;
        if(success) {
            setData(data)
        }else {
            setData(error);
        };
    };

    useEffect(() => {
        fetchData();
    }, []);

  return (
   <>
   <h1>{name}</h1>
   <p><strong>Location: </strong>{data?.location}</p>
   <p><strong>Rating: </strong>{data?.rating}</p>
   <p><strong>Price Range: </strong>{data?.priceRange}</p>
   </>
  )
}
