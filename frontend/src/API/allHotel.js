

export const allHotel = async () => {
    const url = "http://localhost:3000/hotels";
    const respoonse = await fetch(url, {
        method: "GET",
        credentials: "include"
    });
    const result = await respoonse.json();
    return result;
}