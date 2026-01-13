import clsx from "clsx";
type Wrapper2Props = {
  additionalClassNames?: string;
};

function Wrapper2({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper2Props>) {
  return (
    <div style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties} className={additionalClassNames}>
      {children}
    </div>
  );
}
type Wrapper1Props = {
  additionalClassNames?: string;
};

function Wrapper1({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper1Props>) {
  return (
    <Wrapper2 additionalClassNames={additionalClassNames}>
      <div className="flex-none rotate-[90deg]">{children}</div>
    </Wrapper2>
  );
}
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return <Wrapper1 additionalClassNames={clsx("absolute flex items-center justify-center left-[913px] w-[96px]", additionalClassNames)}>{children}</Wrapper1>;
}
type LifeTimelineHelper4Props = {
  additionalClassNames?: string;
};

function LifeTimelineHelper4({ additionalClassNames = "" }: LifeTimelineHelper4Props) {
  return (
    <Wrapper1 additionalClassNames={clsx("absolute flex h-[35px] items-center justify-center left-[913px] w-[96px]", additionalClassNames)}>
      <Rectangle11 />
    </Wrapper1>
  );
}
type LifeTimelineHelper3Props = {
  additionalClassNames?: string;
};

function LifeTimelineHelper3({ additionalClassNames = "" }: LifeTimelineHelper3Props) {
  return (
    <Wrapper1 additionalClassNames={clsx("absolute flex h-[34px] items-center justify-center left-[913px] w-[96px]", additionalClassNames)}>
      <Rectangle10 />
    </Wrapper1>
  );
}
type LifeTimelineHelper2Props = {
  additionalClassNames?: string;
};

function LifeTimelineHelper2({ additionalClassNames = "" }: LifeTimelineHelper2Props) {
  return (
    <Wrapper2 additionalClassNames={clsx("absolute flex h-[35px] items-center justify-center left-[913px] w-[96px]", additionalClassNames)}>
      <div className="flex-none rotate-[90deg]" />
    </Wrapper2>
  );
}
type LifeTimelineHelper1Props = {
  additionalClassNames?: string;
};

function LifeTimelineHelper1({ additionalClassNames = "" }: LifeTimelineHelper1Props) {
  return (
    <Wrapper1 additionalClassNames={clsx("absolute flex h-[35px] items-center justify-center left-[913px] w-[96px]", additionalClassNames)}>
      <Rectangle2 />
    </Wrapper1>
  );
}
type LifeTimelineHelperProps = {
  additionalClassNames?: string;
};

function LifeTimelineHelper({ additionalClassNames = "" }: LifeTimelineHelperProps) {
  return (
    <Wrapper1 additionalClassNames={clsx("absolute flex h-[34px] items-center justify-center left-[913px] w-[96px]", additionalClassNames)}>
      <Rectangle1 />
    </Wrapper1>
  );
}
type HelperProps = {
  additionalClassNames?: string;
};

function Helper({ additionalClassNames = "" }: HelperProps) {
  return (
    <div className={clsx("absolute inset-0", additionalClassNames)}>
      <div aria-hidden="true" className="absolute border-[#1b1b1b] border-[7px] border-solid inset-[-3.5px] pointer-events-none" />
    </div>
  );
}

function Rectangle() {
  return (
    <div className="h-[96px] relative w-[35px]">
      <Helper additionalClassNames="bg-[#af50ff]" />
    </div>
  );
}

function Rectangle1() {
  return (
    <div className="h-[96px] relative w-[34px]">
      <Helper additionalClassNames="bg-[#00beff]" />
    </div>
  );
}

function Rectangle2() {
  return (
    <div className="h-[96px] relative w-[35px]">
      <Helper additionalClassNames="bg-[#00beff]" />
    </div>
  );
}

function Rectangle3() {
  return (
    <div className="h-[96px] relative w-[34px]">
      <Helper additionalClassNames="bg-[#ff685f]" />
    </div>
  );
}

function Rectangle4() {
  return (
    <div className="h-[96px] relative w-[35px]">
      <Helper additionalClassNames="bg-[#ff685f]" />
    </div>
  );
}

function Rectangle5() {
  return (
    <div className="h-[96px] relative w-[35px]">
      <Helper additionalClassNames="bg-[#ff3e0d]" />
    </div>
  );
}

function Rectangle6() {
  return (
    <div className="h-[96px] relative w-[34px]">
      <Helper additionalClassNames="bg-[#ff3e0d]" />
    </div>
  );
}

function Rectangle7() {
  return (
    <div className="h-[96px] relative w-[35px]">
      <Helper additionalClassNames="bg-[#fd9540]" />
    </div>
  );
}

function Rectangle8() {
  return (
    <div className="h-[96px] relative w-[34px]">
      <Helper additionalClassNames="bg-[#fd9540]" />
    </div>
  );
}

function Rectangle9() {
  return (
    <div className="h-[96px] relative w-[35px]">
      <Helper additionalClassNames="bg-[#f7c839]" />
    </div>
  );
}

function Rectangle10() {
  return (
    <div className="h-[96px] relative w-[34px]">
      <Helper additionalClassNames="bg-[#00d37e]" />
    </div>
  );
}

function Rectangle11() {
  return (
    <div className="h-[96px] relative w-[35px]">
      <Helper additionalClassNames="bg-[#00d37e]" />
    </div>
  );
}

export default function LifeTimeline() {
  return (
    <div className="bg-[#1b1b1b] relative shadow-[0px_20px_80px_0px_rgba(0,0,0,0.2)] size-full" data-name="life timeline">
      <p className="absolute font-['Raleway:SemiBold',sans-serif] font-semibold leading-[normal] left-[106px] text-[36px] text-nowrap text-white top-[97px]">My Life</p>
      <p className="absolute font-['Raleway:ExtraBold',sans-serif] font-extrabold leading-[normal] left-[106px] text-[72px] text-white top-[455px] w-[416px]">Always be moving.</p>
      <Wrapper additionalClassNames="h-[35px] top-[3px]">
        <Rectangle />
      </Wrapper>
      <LifeTimelineHelper additionalClassNames="top-[38px]" />
      <LifeTimelineHelper1 additionalClassNames="top-[72px]" />
      <LifeTimelineHelper1 additionalClassNames="top-[107px]" />
      <LifeTimelineHelper1 additionalClassNames="top-[142px]" />
      <Wrapper additionalClassNames="h-[34px] top-[177px]">
        <Rectangle3 />
      </Wrapper>
      <Wrapper additionalClassNames="h-[35px] top-[211px]">
        {[...Array(2).keys()].map((_, i) => (
          <Rectangle4 key={i} />
        ))}
      </Wrapper>
      <LifeTimelineHelper2 additionalClassNames="top-[246px]" />
      <LifeTimelineHelper1 additionalClassNames="top-[281px]" />
      <LifeTimelineHelper additionalClassNames="top-[316px]" />
      <LifeTimelineHelper1 additionalClassNames="top-[350px]" />
      <LifeTimelineHelper1 additionalClassNames="top-[385px]" />
      <LifeTimelineHelper1 additionalClassNames="top-[420px]" />
      <LifeTimelineHelper additionalClassNames="top-[455px]" />
      <Wrapper additionalClassNames="h-[35px] top-[489px]">
        {[...Array(3).keys()].map((_, i) => (
          <Rectangle5 key={i} />
        ))}
      </Wrapper>
      <LifeTimelineHelper2 additionalClassNames="top-[524px]" />
      <LifeTimelineHelper2 additionalClassNames="top-[559px]" />
      <Wrapper additionalClassNames="h-[34px] top-[594px]">
        <Rectangle6 />
      </Wrapper>
      <Wrapper additionalClassNames="h-[35px] top-[628px]">
        {[...Array(3).keys()].map((_, i) => (
          <Rectangle7 key={i} />
        ))}
      </Wrapper>
      <LifeTimelineHelper2 additionalClassNames="top-[663px]" />
      <LifeTimelineHelper2 additionalClassNames="top-[698px]" />
      <Wrapper additionalClassNames="h-[34px] top-[733px]">
        <Rectangle8 />
      </Wrapper>
      <Wrapper additionalClassNames="h-[35px] top-[767px]">
        {[...Array(3).keys()].map((_, i) => (
          <Rectangle9 key={i} />
        ))}
      </Wrapper>
      <LifeTimelineHelper2 additionalClassNames="top-[802px]" />
      <LifeTimelineHelper2 additionalClassNames="top-[837px]" />
      <LifeTimelineHelper3 additionalClassNames="top-[872px]" />
      <LifeTimelineHelper4 additionalClassNames="top-[906px]" />
      <LifeTimelineHelper4 additionalClassNames="top-[941px]" />
      <LifeTimelineHelper4 additionalClassNames="top-[976px]" />
      <LifeTimelineHelper3 additionalClassNames="top-[1011px]" />
      <LifeTimelineHelper4 additionalClassNames="top-[1045px]" />
      <p className="absolute font-['Raleway:ExtraBold',sans-serif] font-extrabold h-[29px] leading-[normal] left-[1029px] text-[#af50ff] text-[24px] top-[6px] w-[145px]">Los Angeles</p>
      <p className="absolute font-['Raleway:ExtraBold',sans-serif] font-extrabold h-[28px] leading-[normal] left-[1029px] text-[#00beff] text-[24px] top-[90px] w-[70px]">Tokyo</p>
      <p className="absolute font-['Raleway:ExtraBold',sans-serif] font-extrabold h-[28px] leading-[normal] left-[1029px] text-[#00beff] text-[24px] top-[371px] w-[70px]">Tokyo</p>
      <p className="absolute font-['Raleway:ExtraBold',sans-serif] font-extrabold h-[28px] leading-[normal] left-[1029px] text-[#ff685f] text-[24px] top-[215px] w-[122px]">Singapore</p>
      <p className="absolute font-['Raleway:ExtraBold',sans-serif] font-extrabold h-[28px] leading-[normal] left-[1029px] text-[#ff3e0d] text-[24px] top-[545px] w-[80px]">Manila</p>
      <p className="absolute font-['Raleway:ExtraBold',sans-serif] font-extrabold h-[28px] leading-[normal] left-[1029px] text-[#fd9540] text-[24px] top-[684px] w-[84px]">Boston</p>
      <p className="absolute font-['Raleway:ExtraBold',sans-serif] font-extrabold h-[29px] leading-[normal] left-[1029px] text-[#f7c839] text-[24px] top-[805px] w-[88px]">Seattle</p>
      <p className="absolute font-['Raleway:ExtraBold',sans-serif] font-extrabold h-[29px] leading-[normal] left-[1029px] text-[#00d37e] text-[24px] top-[961px] w-[165px]">San Francisco</p>
    </div>
  );
}