import React, { useState } from "react";

export const AddHotel = () => {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    location: "",
    rating: "",
    reviews: "",
    website: "",
    phoneNumber: "",
    checkInTime: "",
    checkOutTime: "",
    amenities: "",
    priceRange: "",
    reservationsNeeded: false,
    isParkingAvailable: false,
    isWifiAvailable: false,
    isPoolAvailable: false,
    isSpaAvailable: false,
    isRestaurantAvailable: false,
    photos: "",
  });

  const [successMessae, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  
  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = "http://localhost:3000/hotels/add";
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        credentials: "include",
      });

      const result = await response.json();

      const { success, message } = result;

      if (success) {
        setSuccessMessage(message);
        setTimeout(() => {
          setSuccessMessage("");
        }, 4000);
      } else {
        setErrorMessage(message);
        setTimeout(() => {
          setErrorMessage("");
        }, 4000);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      {successMessae && <p>{successMessae}</p>}
      {errorMessage && <p>{errorMessage}</p>}
      <h2>Add Hotel Form</h2>

      <form onSubmit={handleSubmit}>
        <p>Name: </p>
        <input type="text" name="name" onChange={handleChange} />

        <p>Category</p>
        <select name="category" onChange={handleChange}>
          <option value="Budget">Budget</option>
          <option value="Mid-Range">Mid-Range</option>
          <option value="Luxury">Luxury</option>
          <option value="Boutique">Boutique</option>
          <option value="Resort">Resort</option>
          <option value="Other">Other</option>
        </select>

        <p>Location:</p>
        <input type="text" name="location" onChange={handleChange} />

        <p>Rating: </p>
        <input type="number" name="rating" onChange={handleChange} />

        <p>Reviews: </p>
        <input type="text" name="reviews" onChange={handleChange} />

        <p>Website: </p>
        <input type="text" name="website" onChange={handleChange} />

        <p>PhoneNumber: </p>
        <input type="text" name="phoneNumber" onChange={handleChange} />

        <p>CheckInTime: </p>
        <input type="text" name="checkInTime" onChange={handleChange} />

        <p>checkOutTime: </p>
        <input type="text" name="checkOutTime" onChange={handleChange} />

        <p>Amenities: </p>
        <input type="text" name="amenities" onChange={handleChange} />

        <p>Price Range</p>
        <select name="priceRange" onChange={handleChange}>
          <option value="$$ (11-30)">$$ (11-30)</option>
          <option value="$$$ (31-60)">$$$ (31-60)</option>
          <option value="$$$$ (61+)">$$$$ (61+)</option>
          <option value="Other">Other</option>
        </select>
        <br />
        <br />

        <label htmlFor="reser">Reservation Needed: </label>
        <input
          type="checkbox"
          name="reservationsNeeded"
          id="reser"
          onChange={handleChange}
          value={formData.reservationsNeeded}
        />

        <br />
        <br />

        <label htmlFor="park">Is Parking Available: </label>
        <input
          type="checkbox"
          name="isParkingAvailable"
          id="park"
          value={formData.isParkingAvailable}
          onChange={handleChange}
        />

        <br />
        <br />

        <label htmlFor="wifi">Is Wifi Available: </label>
        <input
          type="checkbox"
          name="isWifiAvailable"
          id="wifi"
          value={formData.isWifiAvailable}
          onChange={handleChange}
        />

        <br />
        <br />

        <label htmlFor="pool">IsPoolAvailable</label>
        <input
          type="checkbox"
          name="isPoolAvailable"
          id="pool"
          value={formData.isPoolAvailable}
          onChange={handleChange}
        />

        <br />
        <br />

        <label htmlFor="spa">IsSpaAvailable</label>
        <input
          type="checkbox"
          name="isSpaAvailable"
          id="spa"
          value={formData.isSpaAvailable}
          onChange={handleChange}
        />

        <br />
        <br />

        <label htmlFor="rest">IsRestaurantAvailable</label>
        <input
          type="checkbox"
          name="isRestaurantAvailable"
          id="rest"
          value={formData.isRestaurantAvailable}
          onChange={handleChange}
        />

        <p>Photos: </p>
        <input type="text" name="photos" onChange={handleChange} />

        <br />
        <br />

        <button type="submit">Add Hotel</button>
      </form>
    </>
  );
};
