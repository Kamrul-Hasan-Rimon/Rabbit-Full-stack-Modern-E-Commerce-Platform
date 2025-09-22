import { useState } from "react";
import { TbSearch } from "react-icons/tb";
import { RxCross1 } from "react-icons/rx";

export default function SearchBar() {
  const [searchBar, setSearchBar] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const users = [
    { name: "John", age: 23 },
    { name: "Doe", age: 25 },
    { name: "Smith", age: 30 },
    { name: "Jane", age: 22 },
    { name: "Emily", age: 28 },
  ];

  const handleSubmit = (event) => {
    event.preventDefault();
    const filteredUsers = users.filter((user) =>
      user.name.toLowerCase().includes(searchBar.toLowerCase())
    );
    console.log("Search results:", filteredUsers);
  };

  return (
    <div
      className={`flex items-center justify-center w-full transition-all duration-300 ${
        isOpen ? "absolute top-0 left-0 w-full bg-white h-24 z-50" : "w-auto"
      }`}
    >
      {isOpen ? (
        <form
          onSubmit={handleSubmit}
          className="relative flex items-center justify-center w-full"
        >
          <div className="flex items-center">
            <div className="relative">
              <input
                type="text"
                value={searchBar}
                // onChange={(e) => setSearchBar(e.target.value)}
                className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Search..."
              />
              <button type="submit" className="cursor-pointer">
                <TbSearch className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-red-600" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-1/2 cursor-pointer transform -translate-y-0.5 text-gray-600 hover:text-red-600"
            >
              <RxCross1 />
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="hover:text-red-600 cursor-pointer"
        >
          <TbSearch />
        </button>
      )}
    </div>
  );
}
