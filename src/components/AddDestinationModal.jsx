"use client";
import React from "react";

export const AddDestinationModal = () => {
  const modalId = "add_destination_modal";

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const form = e.target; // ফর্মের রেফারেন্স নিলাম
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // প্রাইস ইনপুট নাম্বার হিসেবে পাঠানোর জন্য কনভার্ট করে নিলাম (ভালো প্র্যাকটিস)
    data.price = Number(data.price);
    data.rating = 0; // নতুন ডেস্টিনেশনের ডিফল্ট রেটিং ০ সেট করলাম

    try {
      const response = await fetch("http://localhost:4000/destinations", {
        method: "POST", // এখানে অবশ্যই কোটেশন ("") দিতে হবে
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert("Destination added successfully! 🎉");
        form.reset(); // ১. এটি করলে ফর্মের সব ইনপুট খালি হয়ে যাবে
        document.getElementById(modalId).close();
        window.location.reload();
      } else {
        alert("Something went wrong on the server!");
      }
    } catch (error) {
      console.error("Error adding destination:", error);
      alert("Could not connect to the server!");
    }
  };

  return (
    <>
      <button
        className="btn btn-primary gap-2 normal-case font-semibold px-6 rounded-xl shadow-md"
        onClick={() => document.getElementById(modalId).showModal()}
      >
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
              {/* ১. Destination Name - name="destinationName" যোগ করা হয়েছে */}
              <div className="md:col-span-2 form-control">
                <label className="label font-semibold text-gray-700">
                  Destination Name
                </label>
                <input
                  name="destinationName"
                  type="text"
                  placeholder="e.g. Bali Paradise"
                  className="input input-bordered rounded-2xl"
                  required
                />
              </div>

              {/* ২. Country - name="country" যোগ করা হয়েছে */}
              <div className="form-control">
                <label className="label font-semibold text-gray-700">
                  Country
                </label>
                <input
                  name="country"
                  type="text"
                  placeholder="Indonesia"
                  className="input input-bordered rounded-2xl"
                  required
                />
              </div>

              {/* ৩. Category - name="category" যোগ করা হয়েছে */}
              <div className="form-control">
                <label className="label font-semibold text-gray-700">
                  Category
                </label>
                <select
                  name="category"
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

              {/* ৪. Price - name="price" যোগ করা হয়েছে */}
              <div className="form-control">
                <label className="label font-semibold text-gray-700">
                  Price (USD)
                </label>
                <input
                  name="price"
                  type="number"
                  placeholder="1299"
                  className="input input-bordered rounded-2xl"
                  required
                />
              </div>

              {/* ৫. Duration - name="duration" যোগ করা হয়েছে */}
              <div className="form-control">
                <label className="label font-semibold text-gray-700">
                  Duration
                </label>
                <input
                  name="duration"
                  type="text"
                  placeholder="7 Days / 6 Nights"
                  className="input input-bordered rounded-2xl"
                  required
                />
              </div>

              {/* ৬. Departure Date - name="departureDate" যোগ করা হয়েছে */}
              <div className="md:col-span-2 form-control">
                <label className="label font-semibold text-gray-700">
                  Departure Date
                </label>
                <input
                  name="departureDate"
                  type="date"
                  className="input input-bordered rounded-2xl w-full"
                  required
                />
              </div>

              {/* ৭. Image URL - name="imageUrl" যোগ করা হয়েছে */}
              <div className="md:col-span-2 form-control">
                <label className="label font-semibold text-gray-700">
                  Image URL
                </label>
                <input
                  name="imageUrl"
                  type="url"
                  placeholder="https://example.com/bali.jpg"
                  className="input input-bordered rounded-2xl"
                  required
                />
              </div>

              {/* ৮. Description - name="description" যোগ করা হয়েছে */}
              <div className="md:col-span-2 form-control">
                <label className="label font-semibold text-gray-700">
                  Description
                </label>
                <textarea
                  name="description"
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
