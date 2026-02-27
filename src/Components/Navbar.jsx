import { MdOutlineMenu } from "react-icons/md";

const Navbar = () => {
  return (
    <div className="bg-purple-100 shadow-md border-b border-gray-300">
      <nav className="px-8 py-4 w-5xl mx-auto  flex justify-between items-center">
        <h1 className="md:text-xl text-sm font-bold">PH University</h1>

        <div className="md:flex hidden items-center gap-6">
          <a href="#" className="text-gray-600">Home</a>
          <a href="#" className="text-gray-600">Faculty</a>
          <a href="#" className="text-gray-600">Students</a>
          <a href="#" className="text-gray-600">Contact</a>

          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:cursor-pointer">
            + New Assignment
          </button>
        </div>

        <div className="block md:hidden">
          <MdOutlineMenu size={24} />
        </div>
      </nav>
    </div>
  );
};

export default Navbar;