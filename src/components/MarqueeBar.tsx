import { getISTDateParts } from "@/lib/data";

const MarqueeBar = () => {
  const currentYear = getISTDateParts().year;
  return (
    <div className="bg-primary text-primary-foreground overflow-hidden whitespace-nowrap py-1">
      <div className="animate-marquee inline-block font-bold text-sm">
        Lucky-matka is an informational satta matka website which publishes all luckymatka games results which includes LuckyMatka delhi bazar, sadar bazar satta king, lucky matka charts, dwarka satta, gali satta king {currentYear} and faridabad satta king {currentYear} and also ghaziabad {currentYear} satta charts are available on lucky-matka.com.
      </div>
    </div>
  );
};

export default MarqueeBar;
