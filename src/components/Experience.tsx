import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

interface ExperienceProps {
  language: 'zh' | 'en';
  onBack?: () => void;
}

interface TimelineEvent {
  startDate: string;
  endDate: string;
  startYear: number;
  startMonth: number;
  endYear: number;
  endMonth: number;
  title: string;
  subtitle?: string;
  location: string;
  description?: string[];
  type: 'education' | 'work' | 'research';
  column: number;
}

export function Experience({ language, onBack }: ExperienceProps) {
  const content = {
    zh: {
      title: '我的经历',
      timelineTitle: '时间轴',
      events: [
        {
          startDate: '2022.09',
          endDate: '2026.06',
          startYear: 2022,
          startMonth: 9,
          endYear: 2026,
          endMonth: 6,
          title: '中国传媒大学',
          subtitle: '新闻学（数据新闻方向）',
          location: '北京',
          description: [
            '主修',
            'GPA: 3.81/4.0',
            '京东新闻奖学金：国际交流奖'
          ],
          type: 'education' as const,
          column: 0
        },
        {
          startDate: '2023.06',
          endDate: '2023.07',
          startYear: 2023,
          startMonth: 6,
          endYear: 2023,
          endMonth: 7,
          title: '2023“南风窗”社会调研',
          subtitle: '',
          location: '浙江',
          description: [
            '数字游民公社实地研究',
            '纪录片制作',
            '获评Top30团队'
          ],
          type: 'research' as const,
          column: 1
        },
        {
          startDate: '2023.07',
          endDate: '2023.08',
          startYear: 2023,
          startMonth: 7,
          endYear: 2023,
          endMonth: 8,
          title: '2023“子牛杯”社会调查',
          subtitle: '',
          location: '河南',
          description: [
            '社会调查研究',
            '2w+字报告撰写',
            '社会调研报告优秀奖'
          ],
          type: 'research' as const,
          column: 4
        },
        {
          startDate: '2023.09',
          endDate: '2024.06',
          startYear: 2023,
          startMonth: 9,
          endYear: 2024,
          endMonth: 6,
          title: '中国传媒大学',
          subtitle: '国际品牌传播',
          location: '北京',
          description: [
            '微专业',
            '学习与实践项目结合'
          ],
          type: 'education' as const,
          column: 2
        },
        {
          startDate: '2024.07',
          endDate: '2024.12',
          startYear: 2024,
          startMonth: 7,
          endYear: 2024,
          endMonth: 12,
          title: '中国欧盟商会',
          subtitle: '市场助理',
          location: '北京',
          description: [
            '运营官方微信公众号',
            '数据视频制作',
            '创作"中国免签政策"系列内容'
          ],
          type: 'work' as const,
          column: 1
        },
        {
          startDate: '2025.02',
          endDate: '2025.12',
          startYear: 2025,
          startMonth: 2,
          endYear: 2025,
          endMonth: 12,
          title: '媒体融合与传播国家重点实验室',
          subtitle: '研究助理',
          location: '北京',
          description: [
            '设计舆情分析系统、指标推荐系统等',
            '数据可视化',
            '参与3篇学术文章撰写'
          ],
          type: 'work' as const,
          column: 2
        },
        {
          startDate: '2025.04',
          endDate: '2025.04',
          startYear: 2025,
          startMonth: 4,
          endYear: 2025,
          endMonth: 4,
          title: 'IAMCR-SJTU 新兴媒体论坛',
          subtitle: 'Emerging Media Forum',
          location: '上海交通大学',
          description: [
            'AI生成内容对一线记者的影响',
            '汇报研究成果'
          ],
          type: 'research' as const,
          column: 4
        },
        {
          startDate: '2025.06',
          endDate: '2025.06',
          startYear: 2025,
          startMonth: 6,
          endYear: 2025,
          endMonth: 6,
          title: 'ICA-CUC 夏季会议',
          subtitle: 'ICA-CUC Summer Conference',
          location: '中国传媒大学',
          description: [
            '海报展示',
            '学术交流与研讨'
          ],
          type: 'research' as const,
          column: 5
        },
        {
          startDate: '2025.06',
          endDate: '2025.09',
          startYear: 2025,
          startMonth: 6,
          endYear: 2025,
          endMonth: 9,
          title: 'CGTN',
          subtitle: '新媒体实习生',
          location: '北京',
          description: [
            '每周核查15+选题',
            '数据可视化图表网站',
            '内容发表于CGTN Technology'
          ],
          type: 'work' as const,
          column: 3
        },
        {
          startDate: '2025.10',
          endDate: '2026.01',
          startYear: 2025,
          startMonth: 10,
          endYear: 2026,
          endMonth: 1,
          title: '百度百科',
          subtitle: '“秒懂艺术"账号共创',
          location: '创作者',
          description: [
            'AIGC视频创作',
            '古画新作，知识科普',
          ],
          type: 'work' as const,
          column: 1
        }
      ] as TimelineEvent[]
    },
    en: {
      title: 'Experience',
      timelineTitle: 'Timeline',
      events: [
        {
          startDate: 'Sep 2022',
          endDate: 'Jun 2026',
          startYear: 2022,
          startMonth: 9,
          endYear: 2026,
          endMonth: 6,
          title: 'Communication University of China',
          subtitle: 'B.A. in Data Journalism',
          location: 'Beijing',
          description: [
            'GPA: 3.81/4.0',
            'International Exchange Scholarship'
          ],
          type: 'education' as const,
          column: 0
        },
        {
          startDate: 'Jun 2023',
          endDate: 'Jul 2023',
          startYear: 2023,
          startMonth: 6,
          endYear: 2023,
          endMonth: 7,
          title: 'Southern Weekly Social Research',
          subtitle: 'Team Leader',
          location: 'Zhejiang',
          description: [
            'Digital Nomad Commune field research',
            'Co-authored 25,000-word report'
          ],
          type: 'research' as const,
          column: 1
        },
        {
          startDate: 'Jul 2023',
          endDate: 'Aug 2023',
          startYear: 2023,
          startMonth: 7,
          endYear: 2023,
          endMonth: 8,
          title: 'ZiNiu Cup Social Research',
          subtitle: 'Research Project',
          location: 'National',
          description: [
            'Social survey about flood in Henan',
            'In-Depth interview and reporting'
          ],
          type: 'research' as const,
          column: 4
        },
        {
          startDate: 'Sep 2023',
          endDate: 'Jun 2024',
          startYear: 2023,
          startMonth: 9,
          endYear: 2024,
          endMonth: 6,
          title: 'International Brand Communication',
          subtitle: 'Micro-major',
          location: 'CUC',
          description: [
            'Interdisciplinary study'
          ],
          type: 'education' as const,
          column: 2
        },
        {
          startDate: 'Jul 2024',
          endDate: 'Dec 2024',
          startYear: 2024,
          startMonth: 7,
          endYear: 2024,
          endMonth: 12,
          title: 'EU Chamber of Commerce in China',
          subtitle: 'Marketing Assistant',
          location: 'Beijing',
          description: [
            'Social media account operation',
            'Gained over 15,000+ followers during my internship',
            'Visa-free Policies content series'
          ],
          type: 'work' as const,
          column: 1
        },
        {
          startDate: 'Feb 2025',
          endDate: 'Dec 2025',
          startYear: 2025,
          startMonth: 2,
          endYear: 2025,
          endMonth: 12,
          title: 'State Key Laboratory',
          subtitle: 'Research Assistant',
          location: 'Beijing',
          description: [
            'Interactive data analysis system',
            'System Design and Implementation',
            'Contributed to 3 articles'
          ],
          type: 'work' as const,
          column: 2
        },
        {
          startDate: 'Apr 2025',
          endDate: 'Apr 2025',
          startYear: 2025,
          startMonth: 4,
          endYear: 2025,
          endMonth: 4,
          title: 'IAMCR-SJTU Forum',
          subtitle: 'Emerging Media Forum',
          location: 'Shanghai Jiao Tong University',
          description: [
            'Academic exchange and discussion',
            'Research presentation'
          ],
          type: 'research' as const,
          column: 4
        },
        {
          startDate: 'Jun 2025',
          endDate: 'Jun 2025',
          startYear: 2025,
          startMonth: 6,
          endYear: 2025,
          endMonth: 6,
          title: 'ICA-CUC Conference',
          subtitle: 'ICA Summer Conference',
          location: 'CUC',
          description: [
            'International communication conference',
            'Academic exchange'
          ],
          type: 'research' as const,
          column: 5
        },
        {
          startDate: 'Jun 2025',
          endDate: 'Sep 2025',
          startYear: 2025,
          startMonth: 6,
          endYear: 2025,
          endMonth: 9,
          title: 'CGTN',
          subtitle: 'New Media Intern',
          location: 'Beijing',
          description: [
            'Fact-checked 15+ topics weekly',
            'One Story published on CGTN Technology'
          ],
          type: 'work' as const,
          column: 3
        },
        {
          startDate: 'Oct 2025',
          endDate: 'Jan 2026',
          startYear: 2025,
          startMonth: 10,
          endYear: 2026,
          endMonth: 1,
          title: 'Baidu Baike',
          subtitle: 'Co-creation Account "Art at a Glance"',
          location: 'Content Creator',
          description: [
            'AI-generated Video',
            'Knowledge dissemination and visual presentation',
            'Cross-platform content operation'
          ],
          type: 'work' as const,
          column: 1
        }
      ] as TimelineEvent[]
    }
  };

  const currentContent = content[language];

  // Timeline calculations
  const TIMELINE_HEIGHT = 900;
  const TIMELINE_START = new Date(2022, 8);
  const TIMELINE_END = new Date(2026, 5);
  const TOTAL_DURATION = TIMELINE_END.getTime() - TIMELINE_START.getTime();

  const getEventPosition = (year: number, month: number) => {
    const date = new Date(year, month - 1);
    const duration = date.getTime() - TIMELINE_START.getTime();
    return (duration / TOTAL_DURATION) * TIMELINE_HEIGHT;
  };

  const getEventHeight = (event: TimelineEvent) => {
    const startPos = getEventPosition(event.startYear, event.startMonth);
    const endPos = getEventPosition(event.endYear, event.endMonth);
    return Math.max(endPos - startPos, 50);
  };

  const yearMarkers = [
    { year: 2023, label: '2023' },
    { year: 2024, label: '2024' },
    { year: 2025, label: '2025' },
    { year: 2026, label: '2026' }
  ];

  return (
    <section className="min-h-screen bg-[#1b1b1b]">
      <div className="container mx-auto px-6 md:px-12 py-12 max-w-[1200px]">
        {onBack && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={onBack}
            className="flex items-center gap-2 text-[#aaa] hover:text-[#dbdbdb] mb-16 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">{language === 'zh' ? '返回' : 'Back'}</span>
          </motion.button>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <h1 className="text-4xl md:text-6xl text-[#dbdbdb] tracking-tight">
            {currentContent.title}
          </h1>
        </motion.div>

        {/* Desktop & Tablet Layout (> 500px) */}
        <div className="hidden min-[500px]:block">
          <h2 className="text-2xl md:text-3xl text-[#dbdbdb] tracking-tight mb-12">
            {currentContent.timelineTitle}
          </h2>
          
          <div className="flex gap-12">
            {/* Year labels column */}
            <div className="relative w-16 flex-shrink-0" style={{ height: `${TIMELINE_HEIGHT}px` }}>
              {yearMarkers.map((marker) => {
                const position = getEventPosition(marker.year, 1);
                return (
                  <div
                    key={marker.year}
                    className="absolute left-0 -translate-y-1/2"
                    style={{ top: `${position}px` }}
                  >
                    <span className="text-sm text-[#666] font-light tracking-wide">
                      {marker.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Timeline visualization */}
            <div className="flex-1 relative" style={{ height: `${TIMELINE_HEIGHT}px` }}>
              {/* Background reference lines */}
              {yearMarkers.map((marker) => {
                const position = getEventPosition(marker.year, 1);
                return (
                  <div
                    key={marker.year}
                    className="absolute left-0 right-0 h-px bg-[#2a2a2a]"
                    style={{ top: `${position}px` }}
                  />
                );
              })}

              {/* Events by columns */}
              <div className="flex gap-8 h-full">
                {[0, 1, 2, 3, 4, 5].map((colIndex) => {
                  const columnEvents = currentContent.events.filter(e => e.column === colIndex);
                  if (columnEvents.length === 0) return null;

                  return (
                    <div key={colIndex} className="relative flex-1">
                      {columnEvents.map((event, eventIndex) => {
                        const topPosition = getEventPosition(event.startYear, event.startMonth);
                        const height = getEventHeight(event);
                        const isEducation = event.type === 'education';
                        const isResearch = event.type === 'research';

                        return (
                          <motion.div
                            key={eventIndex}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: eventIndex * 0.15 }}
                            className="absolute left-0 right-0 group"
                            style={{ top: `${topPosition}px` }}
                          >
                            <div className="flex items-start gap-3">
                              {/* Render as dot for research, bar for others */}
                              {isResearch ? (
                                <div className="flex-shrink-0 pt-1">
                                  <div className="w-3 h-3 rounded-full bg-[#888] group-hover:bg-[#aaa] transition-all duration-300" />
                                </div>
                              ) : (
                                <div
                                  className={`w-[8px] flex-shrink-0 transition-all duration-300 ${
                                    isEducation
                                      ? 'bg-[#dbdbdb] group-hover:bg-white group-hover:shadow-lg'
                                      : 'bg-[#555] group-hover:bg-[#777]'
                                  }`}
                                  style={{ height: `${height}px` }}
                                />
                              )}

                              {/* Content beside the bar/dot */}
                              <div className="flex-1 pt-1 min-w-0">
                                <h3 className="text-sm font-bold text-[#dbdbdb] leading-tight mb-1 group-hover:text-white transition-colors">
                                  {event.title}
                                </h3>
                                <p className="text-xs text-[#888] mb-1 leading-snug">
                                  {event.subtitle}
                                </p>
                                <p className="text-[10px] text-[#666] mb-2">
                                  {event.startDate} - {event.endDate}
                                </p>
                                
                                {/* Show descriptions on hover */}
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                  <ul className="space-y-1">
                                    {event.description?.map((desc, i) => (
                                      <li key={i} className="text-[10px] text-[#999] leading-relaxed flex gap-1.5">
                                        <span className="text-[#555] shrink-0">·</span>
                                        <span className="flex-1">{desc}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-8 mt-16 ml-28">
            <div className="flex items-center gap-2">
              <div className="w-8 h-[3px] bg-[#dbdbdb]" />
              <span className="text-xs text-[#666] font-light">
                {language === 'zh' ? '教育' : 'Education'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-[3px] bg-[#555]" />
              <span className="text-xs text-[#666] font-light">
                {language === 'zh' ? '工作' : 'Work'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#888]" />
              <span className="text-xs text-[#666] font-light">
                {language === 'zh' ? '研究' : 'Research'}
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Layout (≤ 500px) - Simplified list */}
        <div className="block min-[500px]:hidden">
          <div className="space-y-8">
            {currentContent.events.map((event, index) => {
              const isEducation = event.type === 'education';
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="flex gap-4 items-start"
                >
                  <div className="flex-shrink-0 pt-1.5">
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        isEducation ? 'bg-[#dbdbdb]' : 'bg-[#555]'
                      }`}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-[#dbdbdb] leading-tight mb-0.5">
                      {event.title}
                    </h3>
                    <p className="text-xs text-[#888] mb-1">
                      {event.subtitle}
                    </p>
                    <p className="text-[10px] text-[#666]">
                      {event.startDate} - {event.endDate}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Publication Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 pt-16 border-t border-[#2a2a2a]"
        >
          <h2 className="text-2xl md:text-3xl text-[#dbdbdb] tracking-tight mb-12">
            {language === 'zh' ? '论文与会议' : 'Publication & Conference'}
          </h2>

          <div className="space-y-6">
            {[
              {
                text: language === 'zh'
                  ? 'Li, M. & Ma, X. 生成式AI影响下的新闻写作实践：基于知识视角的实证研究. NCA-CUC 夏季会议, 2025.'
                  : 'Li, M. & Ma, X. News Writing Practices Under the Influence of Generative AI: An Empirical Study from a Knowledge Perspective. Presented at NCA-CUC Summer Conference, 2025.'
              },
              {
                text: language === 'zh'
                  ? 'Ma, X., & Li, M. 何以为人：AI生成文本对新闻写作及一线记者专业实践的影响. STJU-IAMCR 新兴媒体论坛, 2025.'
                  : 'Ma, X., & Li, M. What it Means to Be Human: The Impact of AI-Generated Text on News Writing and Professional Practices of Frontline Journalists. Presented at SJTU-IAMCR Emerging Media Forum, 2025.'
              },
              {
                text: language === 'zh'
                  ? 'Li, Z., Liu, Y., Li, M. POReviewer: 舆情演变回顾性可视分析系统. Journal of Visualization, under review.'
                  : 'Li, Z., Liu, Y., Li, M. POReviewer: A Retrospective Visual Analysis System for Public Opinion Evolution. Submitted to Journal of Visualization, under review.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex gap-6 items-baseline"
              >
                <span className="text-xs text-[#555] font-light tracking-wide min-w-[20px]">
                  {index + 1}.
                </span>
                <p className="flex-1 text-sm text-[#aaa] font-light leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Awards Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 pt-16 border-t border-[#2a2a2a]"
        >
          <h2 className="text-2xl md:text-3xl text-[#dbdbdb] tracking-tight mb-12">
            {language === 'zh' ? '项目与竞赛' : 'Awards'}
          </h2>

          <div className="space-y-6">
            {[
              { 
                text: language === 'zh' 
                  ? '第九、十届全国数据新闻大赛. 三等奖, 2024 & 2025.' 
                  : '9 & 10th National Data Journalism Competition. Third Prize, 2024 & 2025.'
              },
              { 
                text: language === 'zh' 
                  ? '“岁时新令”AIGC视频创意大赛. 最佳创意奖, 2025.' 
                  : 'Seasons of China AIGC Creative Contest. Best Creativity Award, 2025.'
              },
              { 
                text: language === 'zh' 
                  ? '京东新闻奖学金. 国际交流奖, 2024.' 
                  : 'JD News Scholarship. International Exchange Award, 2024.'
              },
              { 
                text: language === 'zh' 
                  ? '“我AI北京”城市形象征集. 图片组优秀奖, 2024.' 
                  : 'I AI Beijing City Image Collection. Outstanding Award, 2024.'
              },
              { 
                text: language === 'zh' 
                  ? '“调研中国”社会调研. 年度三十强, 2023.' 
                  : 'Research China Social Survey. Top 30 Teams, 2023.'
              },
              { 
                text: language === 'zh' 
                  ? '大学生创新创业项目. 北京市级立项, 2023 & 2025.' 
                  : 'Student Innovation and Entrepreneurship Project. Beijing Municipal Grants, 2023 & 2025.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex gap-6 items-baseline"
              >
                <span className="text-xs text-[#555] font-light tracking-wide min-w-[20px]">
                  {index + 1}.
                </span>
                <p className="flex-1 text-sm text-[#aaa] font-light leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}