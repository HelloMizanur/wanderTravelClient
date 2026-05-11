export const FilterDropdown = ({ label }) => (
  <div className="dropdown dropdown-bottom w-full md:w-auto">
    <div
      tabIndex={0}
      role="button"
      className="btn btn-ghost btn-md w-full md:w-auto border border-gray-300 flex justify-between gap-4 normal-case font-medium text-gray-700 bg-white"
    >
      {label}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-5 h-5 opacity-60"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
        />
      </svg>
    </div>
    <ul
      tabIndex={0}
      className="dropdown-content z-1 menu p-2 shadow bg-base-100 rounded-box w-full md:w-52 mt-1"
    >
      <li>
        <a>Option 1</a>
      </li>
      <li>
        <a>Option 2</a>
      </li>
    </ul>
  </div>
);
