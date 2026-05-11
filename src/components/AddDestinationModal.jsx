"use client";
import React from "react";

const AddDestinationModal = () => {
  const modalId = "add_destination_modal";

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted");
    document.getElementById(modalId).close();
  };

  return (
    <>
      {/* TRIGGER BUTTON: Eita modaler bhetorei thaka bhalo */}
      <button
        className="btn btn-primary gap-2 normal-case font-semibold px-6 rounded-xl shadow-md"
        onClick={() => document.getElementById(modalId).showModal()}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4.5v15m7.5-7.5h-15"
          />
        </svg>
        Add Destination
      </button>

      <dialog id={modalId} className="modal modal-bottom sm:modal-middle">
        <div className="modal-box max-w-3xl bg-white p-0 overflow-hidden rounded-3xl text-left">
          <div className="bg-cyan-500 p-6 flex justify-between items-center text-white">
            <h3 className="font-bold text-2xl">Add New Travel Package</h3>
            <form method="dialog">
              <button className="btn btn-sm btn-circle btn-ghost text-white">
                ✕
              </button>
            </form>
          </div>

          <form onSubmit={handleFormSubmit} className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="md:col-span-2 form-control">
                <label className="label font-semibold text-gray-700">
                  Destination Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Bali Paradise"
                  className="input input-bordered rounded-2xl"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label font-semibold text-gray-700">
                  Country
                </label>
                <input
                  type="text"
                  placeholder="Indonesia"
                  className="input input-bordered rounded-2xl"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label font-semibold text-gray-700">
                  Category
                </label>
                {/* defaultValue use kore warning-ti solve kora holo */}
                <select
                  className="select select-bordered rounded-2xl"
                  defaultValue="default"
                  required
                >
                  <option value="default" disabled>
                    Select category
                  </option>
                  <option value="Beach">Beach</option>
                  <option value="Mountain">Mountain</option>
                  <option value="City">City</option>
                  <option value="Adventure">Adventure</option>
                  <option value="Cultural">Cultural</option>
                  <option value="Luxury">Luxury</option>
                </select>
              </div>

              <div className="form-control">
                <label className="label font-semibold text-gray-700">
                  Price (USD)
                </label>
                <input
                  type="number"
                  placeholder="1299"
                  className="input input-bordered rounded-2xl"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label font-semibold text-gray-700">
                  Duration
                </label>
                <input
                  type="text"
                  placeholder="7 Days / 6 Nights"
                  className="input input-bordered rounded-2xl"
                  required
                />
              </div>

              <div className="md:col-span-2 form-control text-left">
                <label className="label font-semibold text-gray-700">
                  Departure Date
                </label>
                <input
                  type="date"
                  className="input input-bordered rounded-2xl w-full"
                  required
                />
              </div>

              <div className="md:col-span-2 form-control">
                <label className="label font-semibold text-gray-700">
                  Image URL
                </label>
                <input
                  type="url"
                  placeholder="https://example.com/bali.jpg"
                  className="input input-bordered rounded-2xl"
                  required
                />
              </div>

              <div className="md:col-span-2 form-control">
                <label className="label font-semibold text-gray-700">
                  Description
                </label>
                <textarea
                  placeholder="Describe the travel experience..."
                  className="textarea textarea-bordered h-24 rounded-2xl"
                  required
                ></textarea>
              </div>
            </div>

            <button
              type="submit"
              className="btn w-full bg-cyan-500 hover:bg-cyan-600 text-white border-none rounded-2xl text-lg font-bold shadow-lg"
            >
              Add Travel Package
            </button>
          </form>
        </div>
        <form
          method="dialog"
          className="modal-backdrop bg-black/40 backdrop-blur-sm"
        >
          <button>close</button>
        </form>
      </dialog>
    </>
  );
};

export default AddDestinationModal;
