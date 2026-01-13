function Frame() {
  return (
    <div className="content-stretch flex gap-[5px] items-center leading-[normal] not-italic relative shrink-0 text-black w-full">
      <p className="font-['Times_New_Roman:Bold',sans-serif] relative shrink-0 text-[12px] text-nowrap">People’s Daily</p>
      <p className="font-['Times_New_Roman:Italic',sans-serif] relative shrink-0 text-[10px] text-nowrap text-right">Contributor</p>
      <p className="font-['Times_New_Roman:Italic',sans-serif] relative shrink-0 text-[10px] text-right w-[425px]">Jan – Mar 2024</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <ul className="block font-['Times_New_Roman:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[10px] text-black text-justify w-full">
        <li className="leading-[normal] ms-[15px]">
          <span>{`Participated in planning two photo story series, `}</span>
          <a className="[text-underline-position:from-font] cursor-pointer decoration-solid font-['Times_New_Roman:Italic',sans-serif] not-italic underline" href="https://www.peopleapp.com/rmhphotos/30002694589">
            <span className="[text-underline-position:from-font] decoration-solid leading-[normal]" href="https://www.peopleapp.com/rmhphotos/30002694589">
              The Builders of the City
            </span>
          </a>
          <span className="font-['Times_New_Roman:Italic',sans-serif] not-italic"> </span>and<span className="font-['Times_New_Roman:Italic',sans-serif] not-italic"> </span>
          <a className="[text-underline-position:from-font] cursor-pointer decoration-solid font-['Times_New_Roman:Italic',sans-serif] not-italic underline" href="https://www.peopleapp.com/rmhphotos/30043731161">
            <span className="[text-underline-position:from-font] decoration-solid leading-[normal]" href="https://www.peopleapp.com/rmhphotos/30043731161">
              Woman Who Hold Up Half the Workplace
            </span>
          </a>
          <span>{`; photographed and wrote two featured character stories for each series, reaching `}</span>
          <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">over 300K readers</span>
          <span>{` and reposted by national media.`}</span>
        </li>
      </ul>
    </div>
  );
}

export default function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative size-full">
      <Frame />
      <Frame1 />
    </div>
  );
}