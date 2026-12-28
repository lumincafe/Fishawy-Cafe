import GoldDust from "./GoldDust";

/** طبقة تأثيرات لبانرات الصفحات: فينييت + ذرات ذهبية + نقشة */
export default function BannerFX() {
  return (
    <>
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(42,24,16,0.55)_100%)]" />
      <div className="pattern-star absolute inset-0 pointer-events-none opacity-40" />
      <GoldDust count={16} />
    </>
  );
}
