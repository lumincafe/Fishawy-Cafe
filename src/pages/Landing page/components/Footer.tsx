import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FaLocationDot, FaSquareInstagram, FaSquareFacebook } from "react-icons/fa6";
import { IoCall } from "react-icons/io5";
import { PHONE } from "../../../shared/contactInfo";
import LocationCard from "./LocationCard";
import GoldDust from "../../../shared/motion/GoldDust";
import PatternParallax from "../../../shared/motion/PatternParallax";
import { ArchBand, Ornament } from "../../../shared/heritage";
import { AiFillTikTok } from "react-icons/ai";
import { FaSnapchatGhost } from "react-icons/fa";


export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="relative overflow-hidden w-full min-h-dvh lg:min-h-[50vh] px-4 py-8 lg:px-20 bg-[#1E4D4A] dark:bg-[#17403D]">
      <PatternParallax className="opacity-60" />
      <GoldDust count={18} />
      <ArchBand className="relative mb-4 opacity-80" />
      <Ornament className="mb-6" />
      {/* upper section */}
      <div className="w-full flex flex-col lg:flex-row justify-between items-center pb-5 gap-5">
        {/* about */}
        <div className="w-full lg:w-1/2 flex flex-col gap-5 items-center">
          <p className="text-2xl text-white">{t("Header_About")}</p>
          <p className="text-gray-400 text-sm text-center">
            {t("footer_about")}
          </p>
          <p className="text-gray-400 text-sm text-center flex items-center gap-2.5">
            <FaLocationDot />
            {t("footer_address")}
          </p>
          <div className="flex items-center gap-2.5">
            <IoCall className="text-[#C9A15B]" />
            <p
              dir="ltr" 
              className="text-[#C9A15B] hover:underline transition-all duration-100 cursor-pointer">
              {PHONE}
            </p>
          </div>
          <Link
            to={"/booking"}
            className="bg-[#C9A15B] text-[#2A1810] rounded-2xl hover:bg-[#DDBB82] transition-all duration-100 px-10 py-2.5"
          >
            {t("Header_Booking")}
          </Link>
        </div>
        {/* location */}
        <LocationCard/>
      </div>
      {/* lower section */}
      <div
        dir="ltr"
        className="w-full mt-4 pt-4 border-t-2 border-dotted border-gray-400 flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-4 text-center"
      >
        {/* social links */}
        <div className="flex items-center justify-center gap-3">
          <p className="text-sm text-gray-400">Follow Us :</p>
          <a
            href="https://www.tiktok.com/@fishawy.coffee?is_from_webapp=1&sender_device=pc"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
          >
            <AiFillTikTok className="text-2xl text-gray-200 hover:text-[#C9A15B] hover:-translate-y-1 hover:scale-125 transition-all duration-300" />
          </a>
          <a
            href="https://www.instagram.com/fishawycairocoffee?lqvp=aWZvb29jNmJndjJp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <FaSquareInstagram className="text-2xl text-gray-200 hover:text-[#C9A15B] transition-colors duration-200" />
          </a>
          <a
            href="https://www.snapchat.com/add/fishawy_coffe?share_id=nGSKa_Suttc&locale=en-SA"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Snapchat"
          >
            <FaSnapchatGhost className="text-2xl text-gray-200 hover:text-[#C9A15B] transition-colors duration-200" />
          </a>
                    <a
            href="https://www.facebook.com/share/16VV5rWcTsc/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <FaSquareFacebook className="text-2xl text-gray-200 hover:text-[#C9A15B] transition-colors duration-200" />
          </a>
        </div>

        {/* credits */}
        <div className="flex flex-col items-center lg:items-end gap-1">
          <p className="text-sm text-gray-400">
            <span className="text-amber-400">FISHAWY CAIRO COFFEE</span>
            {" - "}
            <span dir="rtl">قهوة فيشاوي القاهرة</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
