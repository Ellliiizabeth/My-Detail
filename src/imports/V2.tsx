import clsx from "clsx";

function Wrapper3({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="h-[15px] relative shrink-0 w-full">
      <p className="absolute font-['Times_New_Roman:Bold',sans-serif] inset-[0_0_6.67%_0] leading-[normal] not-italic text-[12px] text-black uppercase">{children}</p>
      <Helper />
    </div>
  );
}

function Wrapper2({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <ul className="block font-['Times_New_Roman:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[10px] text-black text-justify w-[537px]">{children}</ul>
    </div>
  );
}

function Wrapper1({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <ul className="block font-['Times_New_Roman:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[10px] text-black text-justify w-full">{children}</ul>
    </div>
  );
}

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <Wrapper1>
      <li className="leading-[normal] ms-[15px]">{children}</li>
    </Wrapper1>
  );
}
type Text1Props = {
  text: string;
};

function Text1({ text }: Text1Props) {
  return (
    <Wrapper2>
      <li className="ms-[15px]">
        <span className="leading-[normal]">{text}</span>
      </li>
    </Wrapper2>
  );
}
type Helper2Props = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function Helper2({ text, text1, additionalClassNames = "" }: Helper2Props) {
  return (
    <div className={clsx("content-stretch flex font-['Times_New_Roman:Italic',sans-serif] items-center justify-between relative shrink-0 w-full", additionalClassNames)}>
      <p className="leading-[1.215] relative shrink-0 tracking-[0.3px] w-[398px]">{text}</p>
      <p className="leading-[normal] relative shrink-0 text-nowrap text-right">{text1}</p>
    </div>
  );
}
type Helper1Props = {
  text: string;
  text1: string;
  additionalClassNames?: string;
};

function Helper1({ text, text1, additionalClassNames = "" }: Helper1Props) {
  return (
    <div className={clsx("content-stretch flex justify-between leading-[normal] not-italic relative shrink-0 text-black text-nowrap w-full", additionalClassNames)}>
      <p className="font-['Times_New_Roman:Bold',sans-serif] relative shrink-0 text-[12px]">{text}</p>
      <p className="font-['Times_New_Roman:Regular',sans-serif] relative shrink-0 text-[10px] text-right">{text1}</p>
    </div>
  );
}

function Helper() {
  return (
    <div className="absolute bottom-0 left-0 right-0 top-full">
      <div className="absolute inset-[-0.5px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 557 0.5">
          <line id="Line 4" stroke="var(--stroke-0, black)" strokeWidth="0.5" x2="557" y1="0.25" y2="0.25" />
        </svg>
      </div>
    </div>
  );
}
type TextProps = {
  text: string;
};

function Text({ text }: TextProps) {
  return <Wrapper3>{text}</Wrapper3>;
}

function Frame1() {
  return (
    <div className="content-stretch flex items-start justify-between leading-[normal] relative shrink-0 w-full">
      <p className="capitalize font-['Times_New_Roman:Bold',sans-serif] relative shrink-0 text-[12px]">
        Communication University<span>{` of China`}</span>
      </p>
      <p className="font-['Times_New_Roman:Regular',sans-serif] relative shrink-0 text-[10px] text-right">Beijing, China</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex font-['Times_New_Roman:Italic',sans-serif] items-start justify-between relative shrink-0 text-[10px] w-full">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0">
        <p className="leading-[normal] text-nowrap">Bachelor of Arts | Major: Data Journalism, Micro-major:International Brand Communication</p>
      </div>
      <p className="leading-[normal] relative shrink-0 text-right">Sep 2022 - Jun 2026</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-start justify-between leading-[normal] relative shrink-0 text-[10px] w-full">
      <p className="font-['Times_New_Roman:Regular',sans-serif] relative shrink-0">
        <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">{`GPA: `}</span>
        <span>{`3.81/4 | `}</span>
        <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">Average Score:</span>
        <span>{` 92/100`}</span>
      </p>
      <p className="font-['Times_New_Roman:Italic',sans-serif] relative shrink-0 text-right"> </p>
    </div>
  );
}

function Component() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start not-italic relative shrink-0 text-black text-nowrap w-full" data-name="Component 5">
      <Frame1 />
      <Frame2 />
      <Frame3 />
      <p className="font-['Times_New_Roman:Regular',sans-serif] leading-[normal] relative shrink-0 text-[10px] text-justify">
        <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">Honors:</span>
        <span>{` International Exchange Scholarship, University First-class Scholarship`}</span>
      </p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Component />
    </div>
  );
}

function Education() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full" data-name="Education">
      <Text text="EDUCATION" />
      <Frame12 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
      <Text text="research EXPERIENCE" />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0 text-[10px] text-black w-full">
      <Helper2 text="Research Assistant" text1="Jan – Oct 2025" />
      <ul className="block font-['Times_New_Roman:Regular',sans-serif] leading-[0] relative shrink-0 text-justify w-full">
        <li className="leading-[normal] mb-0 ms-[15px]">
          <span>{`Conducted `}</span>
          <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">{`user research `}</span>
          <span>{`and designed interactive systems for public opinion analysis to help users `}</span>
          <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">explore large-scale textual data</span>
          <span>{` intuitively and effectively.`}</span>
        </li>
        <li className="leading-[normal] mb-0 ms-[15px]">
          <span>{`Developed `}</span>
          <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">an AI assistan</span>t using RAG architecture for a government key-person network analysis system, reducing hallucinations.
        </li>
        <li className="leading-[normal] mb-0 ms-[15px]">
          <span>{`Built 5 interactive dashboards using D3 and E-Charts, strengthening skills in `}</span>
          <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">data analysis and visualization</span>.
        </li>
        <li className="leading-[normal] ms-[15px]">
          <span>{`Contributed to 3 `}</span>
          <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">academic articles</span>
          <span>{` (in preparation), gaining hands-on experience in research and scholarly writing.`}</span>
        </li>
      </ul>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full">
      <Helper1 text="State Key Laboratory of Media Convergence and Communication" text1="Beijing, China" additionalClassNames="items-center" />
      <Frame4 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0 text-[10px] text-black w-full">
      <Helper2 text="Team Leader" text1="Jun – July 2023" />
      <ul className="block font-['Times_New_Roman:Regular',sans-serif] leading-[0] relative shrink-0 text-justify w-full">
        <li className="leading-[normal] mb-0 ms-[15px]">
          <span>{`Conducted on-site research on the DN-Yucun Digital Nomad Commune, using `}</span>
          <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">qualitative</span>
          <span>{` methods (in-depth interviews) and `}</span>
          <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">quantitative</span>
          <span>{` methods (web scraping and content analysis); co-authored a `}</span>
          <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">25,000-word research report</span>.
        </li>
        <li className="leading-[normal] ms-[15px]">
          Selected as one of the<span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">{` Top 30 teams`}</span>
          <span>{` of the year.`}</span>
        </li>
      </ul>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full">
      <Helper1 text="“Research China” Youth Leadership Public Program" text1="Zhejiang, China" additionalClassNames="items-center" />
      <Frame5 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame10 />
    </div>
  );
}

function Research() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full" data-name="Research">
      <Frame6 />
      <Frame7 />
      <Frame14 />
    </div>
  );
}

function Heading() {
  return <Wrapper3>{`Publication & Conference`}</Wrapper3>;
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Heading />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <ol className="block font-['Times_New_Roman:Regular',sans-serif] leading-[0] list-decimal not-italic relative shrink-0 text-[10px] text-black text-justify w-full" start="1">
        <li className="leading-[normal] mb-0 ms-[15px]">
          <span>{`Li, M. (2025). `}</span>
          <span className="font-['Times_New_Roman:Italic',sans-serif] not-italic">{`News Writing Practices Under the Influence of Generative AI: An Empirical Study from a Knowledge Perspective. `}</span>Presented at NCA-CUC Summer Conference, 2025.
        </li>
        <li className="leading-[normal] mb-0 ms-[15px]">
          <span>{`Ma, X., & Li, M. (2025). `}</span>
          <span className="font-['Times_New_Roman:Italic',sans-serif] not-italic">What it Means to Be Human: The Impact of AI-Generated Text on News Writing and Professional Practices of Frontline Journalists.</span>
          <span>{` Presented at SJTU-IAMCR Emerging Media Forum, 2025.`}</span>
        </li>
        <li className="leading-[normal] ms-[15px]">
          <span>{`Li, Z., Liu, Y., Li, M. `}</span>
          <span className="font-['Times_New_Roman:Italic',sans-serif] not-italic">POReviewer: A Retrospective Visual Analysis System for Public Opinion Evolution.</span>
          <span>{` (under review)`}</span>
        </li>
      </ol>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame15 />
    </div>
  );
}

function Publication() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full" data-name="Publication">
      <Frame11 />
      <Frame16 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full">
      <Text text="Professional EXPERIENCE" />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0 text-[10px] text-black w-full">
      <Helper2 text="New Media Intern" text1="Jun – Sep 2025" />
      <ul className="block font-['Times_New_Roman:Regular',sans-serif] leading-[0] relative shrink-0 text-justify w-full">
        <li className="leading-[normal] mb-0 ms-[15px]">
          <span>{`Fact-checked 15+ topics weekly for CGTN’s new media brand `}</span>
          <span className="font-['Times_New_Roman:Italic',sans-serif] not-italic">{`Fact Hunter `}</span>using Google Reverse Search and AI detection tools.
        </li>
        <li className="leading-[normal] ms-[15px]">
          <span>{`Produced 2 interactive `}</span>pages<span>{` and 5 fact-checking `}</span>
          <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">{`posts (text and graphics) `}</span>
          <span>{`for `}</span>
          <span className="font-['Times_New_Roman:Italic',sans-serif] not-italic">Fact Hunter’s</span>{" "}
          <a className="[text-underline-position:from-font] cursor-pointer decoration-solid underline" href="http://www.therealfacthunter.com/">
            <span className="[text-underline-position:from-font] decoration-solid leading-[normal]" href="http://www.therealfacthunter.com/">
              website
            </span>
          </a>
          <span>{` and social media accounts, including `}</span>
          <a className="[text-underline-position:from-font] cursor-pointer decoration-solid underline" href="https://x.com/FactHunter_01">
            <span className="[text-underline-position:from-font] decoration-solid leading-[normal]" href="https://x.com/FactHunter_01">
              X
            </span>
          </a>
          <span>{` and `}</span>
          <a className="[text-underline-position:from-font] cursor-pointer decoration-solid underline" href="https://www.facebook.com/p/Fact-Hunter-61575616095286/">
            <span className="[text-underline-position:from-font] decoration-solid leading-[normal]" href="https://www.facebook.com/p/Fact-Hunter-61575616095286/">
              Facebook
            </span>
          </a>
          <span>{`, with one post published on `}</span>
          <a className="[text-underline-position:from-font] cursor-pointer decoration-solid font-['Times_New_Roman:Regular',sans-serif] not-italic text-black underline" href="https://news.cgtn.com/news/2025-07-16/-China-s-Drone-Man-How-AI-manipulated-video-fooled-the-internet--1F3R5ld5gNq/p.html?clienttype=8&version=7.61.0.105&from=win32_yunguanjia&channel=00000000000000000000000013000001&privilege=&pri_extra=">
            <span className="[text-underline-position:from-font] decoration-solid leading-[normal]" href="https://news.cgtn.com/news/2025-07-16/-China-s-Drone-Man-How-AI-manipulated-video-fooled-the-internet--1F3R5ld5gNq/p.html?clienttype=8&version=7.61.0.105&from=win32_yunguanjia&channel=00000000000000000000000013000001&privilege=&pri_extra=">
              CGTN Technology.
            </span>
          </a>
        </li>
      </ul>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full">
      <Helper1 text="China Global Television Network (CGTN)" text1="Beijing, China" additionalClassNames="items-center" />
      <Frame18 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex items-center justify-between leading-[normal] not-italic relative shrink-0 text-black w-full">
      <p className="font-['Times_New_Roman:Bold',sans-serif] relative shrink-0 text-[12px] w-[253px]">European Union Chamber of commerce in China</p>
      <p className="font-['Times_New_Roman:Regular',sans-serif] relative shrink-0 text-[10px] text-nowrap text-right">Beijing, China</p>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0 text-black w-full">
      <Helper2 text="Marketing Assistant" text1="Jul – Dec 2024" additionalClassNames="text-[10px]" />
      <ul className="block font-['Times_New_Roman:Regular',sans-serif] leading-[0] relative shrink-0 text-[0px] text-justify w-full">
        <li className="leading-[normal] mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)] text-[10px]">
          Managed content and tracked performance data on the Chamber’s Chinese social media, gaining <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">{`over `}</span>
          <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">15,000 new followers.</span>
        </li>
        <li className="leading-[normal] mb-0 ms-[calc(var(--list-marker-font-size,0)*1.5*1)] text-[10px]">
          <span>{`Created `}</span>
          <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">diverse content</span>
          <span>{` (posts, short videos, and data visuals) for WeChat Channels, highlighting the `}</span>{" "}
          <a className="[text-underline-position:from-font] cursor-pointer decoration-solid font-['Times_New_Roman:Italic',sans-serif] not-italic underline" href="https://mp.weixin.qq.com/s/1gt6LzauOPhGlOUZr6PbKg">
            <span className="[text-underline-position:from-font] decoration-solid leading-[normal] text-[10px]" href="https://mp.weixin.qq.com/s/1gt6LzauOPhGlOUZr6PbKg">
              China’s Visa-free Policies
            </span>
          </a>
          <span>{` series as a representative project.`}</span>
        </li>
        <li className="leading-[normal] ms-[calc(var(--list-marker-font-size,0)*1.5*1)] text-[10px]">
          Supported the<span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">{` launch and media promotion `}</span>
          <span>{`of the `}</span>
          <span className="font-['Times_New_Roman:Italic',sans-serif] not-italic">2024/25 European Business in China Position Paper.</span>
        </li>
      </ul>
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full">
      <Frame20 />
      <Frame21 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame22 />
    </div>
  );
}

function Professional() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full" data-name="Professional">
      <Frame17 />
      <Frame19 />
      <Frame13 />
    </div>
  );
}

function Heading1() {
  return <Wrapper3>{`Projects & Competitions`}</Wrapper3>;
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Heading1 />
    </div>
  );
}

function Frame24() {
  return (
    <Wrapper1>
      <li className="leading-[normal] mb-0 ms-[15px]">
        <span>{`Participated in `}</span>
        <a className="[text-underline-position:from-font] cursor-pointer decoration-solid underline" href="https://syy404.github.io/infofy/">
          <span className="[text-underline-position:from-font] decoration-solid leading-[normal]" href="https://syy404.github.io/infofy/">
            a data story on information cocoons
          </span>
        </a>
        <span>{` in digital media`}</span>
      </li>
      <li className="leading-[normal] ms-[15px]">
        led a separate{" "}
        <a className="[text-underline-position:from-font] cursor-pointer decoration-solid underline" href="https://polar-region.github.io/my-node-ui">
          <span className="[text-underline-position:from-font] decoration-solid leading-[normal]" href="https://polar-region.github.io/my-node-ui">
            project
          </span>
        </a>
        <span>{` analyzing implicit gender bias in female-oriented online literature.`}</span>
      </li>
    </Wrapper1>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full">
      <Helper1 text="10th National Data Journalism Competition" text1="Third Prize 2025" additionalClassNames="items-center" />
      <Frame24 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame25 />
    </div>
  );
}

function Frame27() {
  return (
    <Wrapper>
      <span>{`Produced `}</span>
      <a className="[text-underline-position:from-font] cursor-pointer decoration-solid underline" href="https://www.aitop100.cn/aicreation/detail/7803.html?cid=34">
        <span className="[text-underline-position:from-font] decoration-solid leading-[normal]" href="https://www.aitop100.cn/aicreation/detail/7803.html?cid=34">
          AI-generated short videos
        </span>
      </a>
      <span>{` personifying daily life and the Spring Festival, encouraging people to cherish every day.`}</span>
    </Wrapper>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full">
      <Helper1 text="“Seasons of China” AIGC Creative Contest" text1="Best Creativity Award 2025" additionalClassNames="items-center" />
      <Frame27 />
    </div>
  );
}

function Frame29() {
  return (
    <Wrapper>
      <span>{`Created `}</span>
      <a className="[text-underline-position:from-font] cursor-pointer decoration-solid underline" href="https://woaibeijing.takefoto.cn/">
        <span className="[text-underline-position:from-font] decoration-solid leading-[normal]" href="https://woaibeijing.takefoto.cn/">
          a photo series
        </span>
      </a>{" "}
      <span className="font-['Times_New_Roman:Italic',sans-serif] not-italic">Elegance of Beijing Rhythms</span>
      <span>{` using Midjourney, exhibited in Beijing Subway.`}</span>
    </Wrapper>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full">
      <Helper1 text="“I AI Beijing” City Image Collection" text1="Outstanding Award 2024" additionalClassNames="items-start" />
      <Frame29 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame30 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full">
      <Helper1 text="Student Innovation and Entrepreneurship Project" text1="Beijing Municipal Grants 2023" additionalClassNames="items-center" />
      <Text1 text="Led market research and front-end interaction for urban city exploration app “WeWalk.”" />
    </div>
  );
}

function ProjectsCompetitions() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full" data-name="Projects&Competitions">
      <Frame23 />
      <Frame26 />
      <Frame28 />
      <Frame31 />
      <Frame32 />
    </div>
  );
}

function Heading2() {
  return <Wrapper3>{`Leadership & Volunteering`}</Wrapper3>;
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Heading2 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex gap-[5px] items-center justify-center leading-[normal] not-italic relative shrink-0 text-black w-full">
      <p className="font-['Times_New_Roman:Bold',sans-serif] relative shrink-0 text-[12px] text-nowrap">Student Union, School of Journalism</p>
      <p className="font-['Times_New_Roman:Italic',sans-serif] relative shrink-0 text-[10px] text-nowrap text-right">Director, Design Department</p>
      <p className="font-['Times_New_Roman:Italic',sans-serif] relative shrink-0 text-[10px] text-right w-[241px]">Sep 2022 – June 2024</p>
    </div>
  );
}

function Frame35() {
  return (
    <Wrapper2>
      <li className="leading-[normal] mb-0 ms-[15px]">
        Led a 12-member design team for<span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">{` 20+ campus events, `}</span>designing key visuals and collateral.
      </li>
      <li className="leading-[normal] ms-[15px]">
        <span>{`Served as `}</span>
        <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">Visual Design Director</span>
        <span>{` for the 2024 College Graduation Gala, involved in full event planning and execution.`}</span>
      </li>
    </Wrapper2>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full">
      <Frame34 />
      <Frame35 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame36 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex gap-[5px] items-center leading-[normal] not-italic relative shrink-0 text-black w-full">
      <p className="font-['Times_New_Roman:Bold',sans-serif] relative shrink-0 text-[12px] text-nowrap">People’s Daily</p>
      <p className="font-['Times_New_Roman:Italic',sans-serif] relative shrink-0 text-[10px] text-nowrap text-right">Contributor</p>
      <p className="font-['Times_New_Roman:Italic',sans-serif] relative shrink-0 text-[10px] text-right w-[425px]">Jan – Mar 2024</p>
    </div>
  );
}

function Frame39() {
  return (
    <Wrapper>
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
    </Wrapper>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full">
      <Frame38 />
      <Frame39 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex gap-[5px] items-center leading-[normal] not-italic relative shrink-0 text-black w-full">
      <p className="font-['Times_New_Roman:Bold',sans-serif] relative shrink-0 text-[12px] text-nowrap">“GLOBAL DAY” International Cultural Exchange Festival</p>
      <p className="font-['Times_New_Roman:Italic',sans-serif] relative shrink-0 text-[10px] text-nowrap text-right">Volunteer</p>
      <p className="basis-0 font-['Times_New_Roman:Italic',sans-serif] grow min-h-px min-w-px relative shrink-0 text-[10px] text-right">May 2024</p>
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full">
      <Frame41 />
      <Text1 text="Assisted in setup and management of 17 international exhibition booths, supporting students from multiple countries." />
    </div>
  );
}

function Leadership() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-full" data-name="Leadership">
      <Frame33 />
      <Frame37 />
      <Frame40 />
      <Frame42 />
    </div>
  );
}

function Heading3() {
  return (
    <Wrapper3>
      <span>{`Skills & Interests`}</span>
      <span className="font-['Times_New_Roman:Regular',sans-serif]"> </span>
    </Wrapper3>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex font-['Times_New_Roman:Regular',sans-serif] items-start justify-between leading-[0] not-italic relative shrink-0 text-[0px] text-black text-nowrap w-full">
      <div className="leading-[normal] relative shrink-0 text-[10px]">
        <p className="mb-0">
          <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">Language:</span>{" "}
        </p>
        <p className="mb-0">English: IELTS 7.0</p>
        <p>{`Chinese(Mandarin & Sichuanese): Native`}</p>
      </div>
      <div className="relative shrink-0">
        <p className="leading-[normal] mb-0 text-[10px]">
          <span className="font-['Times_New_Roman:Bold',sans-serif] not-italic">{`Skills: `}</span>Data<span className="font-['Times_New_Roman:Bold',sans-serif] not-italic"> </span>Analysis - Excel, SPSS
        </p>
        <p className="leading-[normal] mb-0 text-[10px]">Programming - Python, HTML, JS</p>
        <p className="leading-[normal] text-[10px]">
          Design<span>{` -`}</span>
          <span>{` Adobe Creative Suite, `}</span>
          <span>{`PowerPoint, `}</span>Figma, Canva
        </p>
      </div>
      <div className="relative shrink-0">
        <p className="font-['Times_New_Roman:Bold',sans-serif] leading-[normal] mb-0 not-italic text-[10px]">Interests:</p>
        <p className="leading-[normal] mb-0 text-[10px]">Art, Poetry, Writing</p>
        <p className="leading-[normal] text-[10px]">Swimming, Traveling</p>
      </div>
    </div>
  );
}

function Skills() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 w-[557px]" data-name="Skills">
      <Heading3 />
      <Frame43 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-center justify-center left-1/2 top-[calc(50%+12.5px)] translate-x-[-50%] translate-y-[-50%]">
      <Education />
      <Research />
      <Publication />
      <Professional />
      <ProjectsCompetitions />
      <Leadership />
      <Skills />
    </div>
  );
}

function Line1() {
  return (
    <div className="h-[14px] relative shrink-0 w-0">
      <div className="absolute inset-[0_-0.5px_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.5 14">
          <g id="Line 2">
            <line id="Line 1" stroke="var(--stroke-0, black)" strokeWidth="0.5" x1="0.25" x2="0.25" y2="14" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Line() {
  return (
    <div className="h-[14px] relative shrink-0 w-0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0 14">
        <g id="Line 1"></g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0">
      <p className="font-['Times_New_Roman:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black text-center text-nowrap">leeellliiizabeth@gmail.com</p>
      <Line1 />
      <p className="font-['Times_New_Roman:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black text-center text-nowrap">+86 18109054861</p>
      <Line />
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute content-stretch flex flex-col gap-px items-center justify-end left-1/2 top-[4px] translate-x-[-50%]">
      <p className="font-['Times_New_Roman:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black text-center text-nowrap">Mengyi Li</p>
      <Frame />
    </div>
  );
}

function ResumeTemplateIWithBulletPoints() {
  return (
    <div className="absolute bg-white h-[842px] left-0 overflow-clip top-0 w-[595px]" data-name="Resume Template I (with bullet points)">
      <Frame9 />
      <Frame8 />
    </div>
  );
}

export default function V() {
  return (
    <div className="relative size-full" data-name="V2">
      <ResumeTemplateIWithBulletPoints />
    </div>
  );
}