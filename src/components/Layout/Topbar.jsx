import { TbBrandInstagram, TbBrandMeta, TbBrandTwitter } from "react-icons/tb";

export default function Topbar() {
  return (
    <div className="bg-[#ea2e0e] text-white">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center py-2 px-4 space-y-2 md:space-y-0">
        <div className="flex items-center space-x-4">
          <a href="#" className="hover:text-gray-300">
            <TbBrandMeta size={25} />
          </a>
          <a href="#" className="hover:text-gray-300">
            <TbBrandInstagram size={25} />
          </a>
          <a href="#" className="hover:text-gray-300">
            <TbBrandTwitter size={16} />
          </a>
        </div>
        <div className="text-center text-sm w-full md:w-auto">
          <span>We ship worldwide - fast reliable shipping</span>
        </div>
        <div className="w-full md:w-auto text-center md:text-right">
          <a href="tel:+123567890">+1 (234) 567-890</a>
        </div>
      </div>
    </div>
  );
}
