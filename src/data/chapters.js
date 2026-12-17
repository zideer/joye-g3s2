export const chapters = [
  {
    id: 1,
    title: '开学了，肚子藏不住了',
    range: '01—07',
    storyIds: [1, 2, 3, 4, 5, 6, 7],
    dateRange: '2 月—3 月',
    theme: '一个旅行包、一个倒计时、一盆薄荷',
    intro:
      '二月下旬开学，教室还是四楼那间，窗外的梧桐还光着。妈妈的肚子已经藏不住了，奶奶不再让她来接我。陈老师在黑板右上角写了一个数字：距离六月一日，还有多少天。从那天起，全班和我一起数。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '早春的四楼走廊，窗外的梧桐枝丫还光着，一个女孩背着书包走上楼梯，影子被晨光拉得很长',
    color: '#B98A3E',
    soft: '#FBF0D7'
  },
  {
    id: 2,
    title: '全家准备',
    range: '08—14',
    storyIds: [8, 9, 10, 11, 12, 13, 14],
    dateRange: '3 月—4 月',
    theme: '待产包、月子菜谱、一张假期申请',
    intro:
      '三月的一个周末，那个旅行包被放在了门口的柜子上。奶奶开始写月子菜谱，爸爸去单位交假期申请，爷爷的字典翻得起了毛边。清明我们去看太爷爷，把这件事告诉他；春游那天，油菜花开到了天边。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '春日的客厅，一个旅行包靠在门边的柜子上，旁边趴着一只小袜子，窗外是刚发芽的树',
    color: '#B56C67',
    soft: '#FAE8E5'
  },
  {
    id: 3,
    title: '五月，慢下来',
    range: '15—21',
    storyIds: [15, 16, 17, 18, 19, 20, 21],
    dateRange: '4 月—5 月',
    theme: '请假、立夏称人、四叶草小队的会',
    intro:
      '四月末，妈妈请了假，家里的钟好像跟着慢了。我学会煮挂面，奶奶在立夏那天给我们称体重，爸爸的手机二十四小时不静音。月底，四叶草小队开了一次会，议题只有一个：怎么当哥哥姐姐。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '五月的阳台，一盆薄荷长得正旺，晾衣绳上挂着两件小小的婴儿衣服，风把它们吹得轻轻晃',
    color: '#5E8B7D',
    soft: '#E9F2EF'
  },
  {
    id: 4,
    title: '六月一日',
    range: '22—28',
    storyIds: [22, 23, 24, 25, 26, 27, 28],
    dateRange: '5 月—6 月',
    theme: '倒计时、产房门口、一个名字',
    intro:
      '五月三十日，黑板上的数字只剩二。六月一日凌晨，电话响了，爸爸的拖鞋在走廊里来回响。中午的时候，他来了——很小，很红，哭声很大。全家为他起名字，爷爷翻到“水木清华”四个字，停住了。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '医院走廊的清晨，长椅旁放着一个旅行包，头顶的灯亮着，尽头一扇门上的小灯刚亮起',
    color: '#4F7FA6',
    soft: '#E8F1F8'
  },
  {
    id: 5,
    title: '我是姐姐了',
    range: '29—35',
    storyIds: [29, 30, 31, 32, 33, 34, 35],
    dateRange: '6 月—7 月',
    theme: '期末作文、满月、暑假的第一首诗',
    intro:
      '六月剩下的日子被哭声切成了一小块一小块。期末考试结束，作文题我写了他；满月那天，家里来了一屋子人。暑假计划表上多了一行：每天给他念一首诗。三年级结束的时候，我回头看，发现这个春天我一直在等——等到了。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '夏夜的房间，一张小床摆在窗边，一个小婴儿睡着，床边坐着一个女孩捧着一本诗集',
    color: '#7C649C',
    soft: '#F1EAF7'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
