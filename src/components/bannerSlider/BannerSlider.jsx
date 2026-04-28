import sliderPhoto from "../../assets/sliderPhoto.png";

const BannerSlider = () => {
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-5">
      <img
        className="w-full h-auto rounded-2xl object-cover"
        src={sliderPhoto}
        alt="Banner"
      />
    </div>
  );
};

export default BannerSlider;
