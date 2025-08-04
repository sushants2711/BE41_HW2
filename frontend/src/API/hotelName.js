

export const hotelName = async (name) => {
    const url = `http://localhost:3000/hotels/${name}`;
    const response = await fetch(url, {
        method: "GET",
        credentials: "include"
    });
    const result = await response.json();
    return result;
}