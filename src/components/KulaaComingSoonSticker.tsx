const KulaaComingSoonSticker = () => {
  return (
    <div
      className={
        'flex flex-row px-5 py-6 bg-purpleKulaa rounded-[24px] gap-3 items-center justify-center'
      }
    >
      <div className={'h-[83px] max-w-[69px] w-full'}>
        <img src={'kulaa-app-demo.png'} alt="kulaa-app-demo" className={''} />
      </div>
      <div className={'flex flex-col gap-4 grow font-montserrat text-white'}>
        <p className={'font-semibold text-lg'}>Kulaa App Coming Soon</p>
        <p className={'font-medium text-xs'}>Be the first to try it!</p>
      </div>
    </div>
  );
};
export default KulaaComingSoonSticker;
