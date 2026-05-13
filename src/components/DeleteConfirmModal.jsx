"use client";

import React from "react";

export const DeleteDestinationModal = ({ destination }) => {
  const modalId = `delete_destination_modal_${destination?._id}`;

  const handleDelete = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:4000/destinations/${destination._id}`,
        {
          method: "DELETE",
        },
      );

      if (response.ok) {
        alert("Destination deleted successfully! 🗑️");
        document.getElementById(modalId).close();
        window.location.reload();
      } else {
        alert("Something went wrong on the server!");
      }
    } catch (error) {
      console.error("Error deleting destination:", error);
      alert("Could not connect to the server!");
    }
  };

  return (
    <>
      <button
        onClick={() => document.getElementById(modalId).showModal()}
        className="text-red-500 hover:text-red-700 p-1 transition-colors"
        title="Delete"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
          />
        </svg>
      </button>

      {/* Delete Confirmation Modal */}
      <dialog id={modalId} className="modal modal-bottom sm:modal-middle">
        <div className="modal-box max-w-md bg-white p-0 overflow-hidden rounded-3xl text-left">
          {/* Header */}
          <div className="bg-red-500 p-6 flex justify-between items-center text-white">
            <h3 className="font-bold text-2xl">Delete Destination</h3>
            <form method="dialog">
              <button className="btn btn-sm btn-circle btn-ghost text-white">
                ✕
              </button>
            </form>
          </div>

          {/* Body */}
          <form onSubmit={handleDelete} className="p-8 space-y-6">
            <div className="text-center space-y-3">
              <h4 className="text-xl font-bold text-gray-800">Are you sure?</h4>
              <p className="text-gray-600">
                You are about to delete{" "}
                <span className="font-semibold text-red-500">
                  {destination?.destinationName}
                </span>
                .
              </p>
              <p className="text-sm text-gray-500">
                This action cannot be undone.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => document.getElementById(modalId).close()}
                className="btn flex-1 rounded-2xl"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn flex-1 bg-red-500 hover:bg-red-600 text-white border-none rounded-2xl font-bold"
              >
                Delete
              </button>
            </div>
          </form>
        </div>

        {/* Backdrop */}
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

export default DeleteDestinationModal;
