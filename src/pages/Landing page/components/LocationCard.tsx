import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function LocationCard() {
    const mapUrl = "https://maps.app.goo.gl/Bcadvih3wq5iwR8K8";
    const embedUrl =
    "https://www.google.com/maps?output=embed&q=" +
    encodeURIComponent("قهوة الفيشاوي المدينة العالمية الدمام");

  const handleOpenMap = () => {
    window.open(mapUrl, "_blank");
  };

  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";
  const [showMap, setShowMap] = useState(false);
const mapRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  const el = mapRef.current;
  if (!el) return;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setShowMap(true);
        observer.disconnect();
      }
    },
    { rootMargin: "200px" }
  );
  observer.observe(el);
  return () => observer.disconnect();
}, []);

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleOpenMap}
      className="cursor-pointer"
    >
      <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-md hover:shadow-lg overflow-hidden transition-all duration-300">
        {/* Map */}
      <div ref={mapRef} className="relative w-full h-48 bg-gray-200 dark:bg-neutral-700">
        {showMap && (
          <iframe
            src={embedUrl}
            title={isArabic ? "موقع قهوة فيشاوي القاهرة على خرائط جوجل" : "Fishawy Cairo Coffee location on Google Maps"}
            width="100%"
            height="100%"
            referrerPolicy="no-referrer-when-downgrade"
            className="border-0 pointer-events-none dark:[filter:invert(90%)_hue-rotate(180deg)_contrast(0.9)]"
          ></iframe>
        )}
      </div>

        {/* Info */}
        <div className="p-5 text-center">
          <MapPin className="w-8 h-8 text-amber-900 dark:text-amber-400 mx-auto mb-2" />
          <h2 className="text-xl font-semibold mb-1">
            {isArabic ? "موقعنا" : "Our Location"}
          </h2>
          <p className="text-gray-600 dark:text-gray-300">{t("footer_address")}</p>
        </div>
      </div>
    </motion.div>
  );
}
