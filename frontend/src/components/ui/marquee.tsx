import { defaultData } from "@/constants/marquee-data";
import { MarqueeItem } from "@/types/marquee";

const Marquee = ({ customData }: { customData?: MarqueeItem[] }) => {
  // Gunakan customData jika ada, jika tidak pakai defaultData
  const marqueeData = customData || defaultData;

  const renderContent = () => (
    <div className="flex items-center space-x-8 px-4">
      {marqueeData.map((item, index) => (
        <span
          key={index}
          className={`text-xs md:text-sm tracking-[0.2em] whitespace-nowrap uppercase transition-colors ${
            item.isBrand
              ? "font-extrabold text-primary-foreground font-playfair italic underline decoration-wavy decoration-1 underline-offset-4"
              : item.isSeparator
                ? "text-primary-foreground/40 font-light text-xs"
                : "font-semibold text-primary-foreground/90 font-inter"
          }`}
        >
          {item.text}
        </span>
      ))}
    </div>
  );

  return (
    <section className="w-full bg-primary py-4 overflow-hidden shadow-sm select-none">
      <div
        className="flex w-max animate-marquee"
        style={{ animationDuration: "35s" }}
      >
        {/* Track 1 */}
        <div className="flex shrink-0 items-center">{renderContent()}</div>
        {/* Track 2 (Duplicate untuk looping seamless) */}
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {renderContent()}
        </div>
      </div>
    </section>
  );
};

export default Marquee;
