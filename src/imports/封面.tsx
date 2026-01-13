function Frame() {
  return (
    <div className="absolute bg-[#dbdbdb] content-stretch flex flex-col items-start justify-center leading-[normal] left-[10%] pb-[12px] pt-0 px-0 text-black top-[calc(50%+379.5px)] translate-x-[-50%] translate-y-[-50%]">
      <p className="font-['HYXinRenWenSongW:Regular',sans-serif] relative shrink-0 text-[50px] w-[161px]">李梦伊</p>
      <p className="font-['PingFang_SC:Regular',sans-serif] relative shrink-0 text-[40px] text-nowrap">Mengyi Li</p>
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#1b1b1b] not-italic relative size-full" data-name="封面">
      <div className="absolute font-['Poppins:ExtraBold',sans-serif] leading-[450px] left-[calc(20%+69px)] text-[#dbdbdb] text-[400px] text-nowrap top-[87px]">
        <p className="mb-0">PORTF</p>
        <p>OLIO</p>
      </div>
      <p className="absolute font-['Playfair_Display_SC:Bold',sans-serif] leading-[normal] left-[103px] text-[#dbdbdb] text-[60px] text-nowrap top-[73px]">2023 -</p>
      <p className="absolute font-['Playfair_Display_SC:Bold',sans-serif] leading-[normal] left-[calc(80%+38px)] text-[#dbdbdb] text-[60px] text-nowrap top-[922px]">- 2026</p>
      <Frame />
      <p className="absolute font-['PingFang_SC:Regular',sans-serif] leading-[1.1] left-[577px] text-[#dbdbdb] text-[40px] text-nowrap text-right top-[519px] translate-x-[-100%]">leeellliiizabeth@gmail.com</p>
    </div>
  );
}