"use client";

import React from "react";

export const EditDestinationModal = ({ destination }) => {
  const modalId = `edit_destination_modal_${destination?._id}`;

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    data.price = Number(data.price);

    try {
      const response = await fetch(
        `http://localhost:4000/destinations/${destination._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      if (response.ok) {
        alert("Destination updated successfully! 🎉");
        document.getElementById(modalId).close();
        window.location.reload();
      } else {
        alert("Something went wrong!");
      }
    } catch (error) {
      console.error("Update error:", error);
      alert("Could not connect to server!");
    }
  };

  return (
    <>
      <button
        onClick={() => document.getElementById(modalId).showModal()}
        className="text-blue-500 hover:text-blue-700 p-1"
      >
        Edit
      </button>

      <dialog id={modalId} className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-xl mb-4">Edit Destination</h3>

          <form onSubmit={handleFormSubmit} className="space-y-4">
            <input
              name="destinationName"
              defaultValue={destination?.destinationName}
              className="input input-bordered w-full"
              required
            />

            <input
              name="country"
              defaultValue={destination?.country}
              className="input input-bordered w-full"
              required
            />

            <input
              name="price"
              type="number"
              defaultValue={destination?.price}
              className="input input-bordered w-full"
              required
            />

            <input
              name="duration"
              defaultValue={destination?.duration}
              className="input input-bordered w-full"
              required
            />

            <input
              name="departureDate"
              type="date"
              defaultValue={destination?.departureDate?.split("T")[0]}
              className="input input-bordered w-full"
              required
            />

            <input
              name="imageUrl"
              type="url"
              defaultValue={destination?.imageUrl}
              className="input input-bordered w-full"
              required
            />

            <textarea
              name="description"
              defaultValue={destination?.description}
              className="textarea textarea-bordered w-full"
              required
            />

            <select
              name="category"
              defaultValue={destination?.category}
              className="select select-bordered w-full"
              required
            >
              <option value="Beach">Beach</option>
              <option value="Mountain">Mountain</option>
              <option value="City">City</option>
              <option value="Adventure">Adventure</option>
              <option value="Cultural">Cultural</option>
              <option value="Luxury">Luxury</option>
            </select>

            <button type="submit" className="btn btn-primary w-full">
              Update Destination
            </button>
          </form>
        </div>

        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </>
  );
};

export default EditDestinationModal;
