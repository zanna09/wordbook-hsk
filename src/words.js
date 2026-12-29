import { sixth } from './sixth.js'
import { foundation } from './foundation.js'
import { expanded } from './expanded.js'

// 기존 단어 목록: HSK 5급 단어 300개 (옛 시험과 새 시험 목록에 모두 5급으로 들어 있는 단어)
// 위에서부터 하루에 고른 개수(10개나 30개)만큼 열린다. 맨 아래에 줄을 더하면 배울 날이 늘어난다
// word 는 단어, pinyin 은 발음, meaning 은 뜻, example 은 예문, translation 은 예문 해석
const fifth = [
  // 1일째: 마음
  { word: '珍惜', pinyin: 'zhēnxī', meaning: '소중히 여기다', example: '我们要珍惜在一起的时间。', translation: '우리는 함께하는 시간을 소중히 여겨야 한다.' },
  { word: '期待', pinyin: 'qīdài', meaning: '기대하다', example: '我很期待下个月的旅行。', translation: '나는 다음 달 여행을 무척 기대하고 있다.' },
  { word: '遗憾', pinyin: 'yíhàn', meaning: '아쉽다, 유감이다', example: '没见到他，我觉得很遗憾。', translation: '그를 만나지 못해서 아쉽다.' },
  { word: '满足', pinyin: 'mǎnzú', meaning: '만족하다, 만족시키다', example: '有这样的朋友，我很满足。', translation: '이런 친구가 있어서 나는 만족스럽다.' },
  { word: '温暖', pinyin: 'wēnnuǎn', meaning: '따뜻하다', example: '她的话让我觉得很温暖。', translation: '그녀의 말에 마음이 따뜻해졌다.' },
  { word: '勇气', pinyin: 'yǒngqì', meaning: '용기', example: '他没有勇气说出真话。', translation: '그는 사실을 말할 용기가 없다.' },
  { word: '想念', pinyin: 'xiǎngniàn', meaning: '그리워하다', example: '我非常想念家乡的朋友。', translation: '나는 고향 친구들이 무척 그립다.' },
  { word: '情绪', pinyin: 'qíngxù', meaning: '기분, 감정', example: '他今天的情绪不太好。', translation: '그는 오늘 기분이 별로 좋지 않다.' },
  { word: '平静', pinyin: 'píngjìng', meaning: '차분하다, 고요하다', example: '听完音乐，我的心情平静了。', translation: '음악을 듣고 나니 마음이 차분해졌다.' },
  { word: '安慰', pinyin: 'ānwèi', meaning: '위로하다', example: '朋友们都来安慰她。', translation: '친구들이 모두 와서 그녀를 위로했다.' },

  // 2일째: 성격
  { word: '善良', pinyin: 'shànliáng', meaning: '착하다, 선량하다', example: '她是一个善良的人。', translation: '그녀는 착한 사람이다.' },
  { word: '坚强', pinyin: 'jiānqiáng', meaning: '굳세다, 강인하다', example: '虽然生活很难，她却很坚强。', translation: '사는 게 힘들어도 그녀는 굳세다.' },
  { word: '乐观', pinyin: 'lèguān', meaning: '낙관적이다', example: '他对未来很乐观。', translation: '그는 미래를 낙관적으로 본다.' },
  { word: '谨慎', pinyin: 'jǐnshèn', meaning: '신중하다', example: '做这个决定要谨慎。', translation: '이 결정은 신중하게 해야 한다.' },
  { word: '严肃', pinyin: 'yánsù', meaning: '엄숙하다, 진지하다', example: '校长的表情很严肃。', translation: '교장 선생님의 표정이 엄숙하다.' },
  { word: '好奇', pinyin: 'hàoqí', meaning: '궁금해하다', example: '孩子对什么都很好奇。', translation: '아이는 무엇이든 궁금해한다.' },
  { word: '沉默', pinyin: 'chénmò', meaning: '침묵하다', example: '听到这个消息，他沉默了。', translation: '그 소식을 듣고 그는 침묵했다.' },
  { word: '可靠', pinyin: 'kěkào', meaning: '믿을 만하다', example: '这个消息可靠吗？', translation: '이 소식은 믿을 만한가요?' },
  { word: '独特', pinyin: 'dútè', meaning: '독특하다', example: '这家店的风格很独特。', translation: '이 가게는 스타일이 독특하다.' },
  { word: '个性', pinyin: 'gèxìng', meaning: '개성, 성격', example: '她的衣服很有个性。', translation: '그녀의 옷은 개성이 있다.' },

  // 3일째: 사람 사이
  { word: '沟通', pinyin: 'gōutōng', meaning: '소통하다', example: '父母应该多跟孩子沟通。', translation: '부모는 아이와 더 많이 소통해야 한다.' },
  { word: '相处', pinyin: 'xiāngchǔ', meaning: '함께 지내다', example: '我和同事相处得很好。', translation: '나는 동료와 잘 지낸다.' },
  { word: '彼此', pinyin: 'bǐcǐ', meaning: '서로', example: '我们彼此都很了解。', translation: '우리는 서로를 잘 안다.' },
  { word: '对象', pinyin: 'duìxiàng', meaning: '대상, 결혼 상대', example: '他还没有结婚对象。', translation: '그는 아직 결혼 상대가 없다.' },
  { word: '恋爱', pinyin: 'liàn\'ài', meaning: '연애하다', example: '他们是在大学时恋爱的。', translation: '그들은 대학 때 연애했다.' },
  { word: '婚礼', pinyin: 'hūnlǐ', meaning: '결혼식', example: '我周末要参加朋友的婚礼。', translation: '나는 주말에 친구 결혼식에 간다.' },
  { word: '离婚', pinyin: 'líhūn', meaning: '이혼하다', example: '他们去年离婚了。', translation: '그들은 작년에 이혼했다.' },
  { word: '拥抱', pinyin: 'yōngbào', meaning: '포옹하다', example: '见面后，他们热情地拥抱。', translation: '만나자 그들은 반갑게 포옹했다.' },
  { word: '陌生', pinyin: 'mòshēng', meaning: '낯설다', example: '我对这个城市还很陌生。', translation: '나는 이 도시가 아직 낯설다.' },
  { word: '告别', pinyin: 'gàobié', meaning: '작별하다', example: '他跟大家告别后离开了。', translation: '그는 모두와 작별하고 떠났다.' },

  // 4일째: 학교와 배움
  { word: '论文', pinyin: 'lùnwén', meaning: '논문', example: '她正在准备毕业论文。', translation: '그녀는 졸업 논문을 준비하고 있다.' },
  { word: '提问', pinyin: 'tíwèn', meaning: '질문하다', example: '有不懂的地方可以提问。', translation: '모르는 게 있으면 질문해도 된다.' },
  { word: '概念', pinyin: 'gàiniàn', meaning: '개념', example: '这个概念有点儿难懂。', translation: '이 개념은 조금 이해하기 어렵다.' },
  { word: '实验', pinyin: 'shíyàn', meaning: '실험, 실험하다', example: '学生们在做化学实验。', translation: '학생들이 화학 실험을 하고 있다.' },
  { word: '化学', pinyin: 'huàxué', meaning: '화학', example: '我高中时最喜欢化学。', translation: '나는 고등학교 때 화학을 제일 좋아했다.' },
  { word: '文学', pinyin: 'wénxué', meaning: '문학', example: '他对中国文学很感兴趣。', translation: '그는 중국 문학에 관심이 많다.' },
  { word: '录取', pinyin: 'lùqǔ', meaning: '합격시키다, 뽑다', example: '她被北京大学录取了。', translation: '그녀는 베이징 대학에 합격했다.' },
  { word: '宿舍', pinyin: 'sùshè', meaning: '기숙사', example: '学校的宿舍又干净又便宜。', translation: '학교 기숙사는 깨끗하고 싸다.' },
  { word: '培养', pinyin: 'péiyǎng', meaning: '기르다, 키우다', example: '要培养读书的习惯。', translation: '책 읽는 습관을 길러야 한다.' },
  { word: '进步', pinyin: 'jìnbù', meaning: '발전하다, 늘다', example: '他的汉语进步得很快。', translation: '그의 중국어는 빠르게 늘었다.' },

  // 5일째: 생각하기
  { word: '思考', pinyin: 'sīkǎo', meaning: '깊이 생각하다', example: '我需要时间思考这个问题。', translation: '나는 이 문제를 생각할 시간이 필요하다.' },
  { word: '分析', pinyin: 'fēnxī', meaning: '분석하다', example: '请分析一下失败的原因。', translation: '실패한 원인을 분석해 주세요.' },
  { word: '观点', pinyin: 'guāndiǎn', meaning: '관점, 견해', example: '我同意你的观点。', translation: '나는 네 견해에 동의한다.' },
  { word: '理由', pinyin: 'lǐyóu', meaning: '이유', example: '你迟到的理由是什么？', translation: '네가 늦은 이유가 뭐니?' },
  { word: '结论', pinyin: 'jiélùn', meaning: '결론', example: '我们还没得出结论。', translation: '우리는 아직 결론을 내지 못했다.' },
  { word: '想象', pinyin: 'xiǎngxiàng', meaning: '상상하다', example: '很难想象没有手机的生活。', translation: '휴대폰 없는 생활은 상상하기 어렵다.' },
  { word: '逻辑', pinyin: 'luóji', meaning: '논리', example: '他说的话没有逻辑。', translation: '그의 말은 논리가 없다.' },
  { word: '道理', pinyin: 'dàoli', meaning: '이치, 일리', example: '妈妈说的话很有道理。', translation: '엄마 말씀은 일리가 있다.' },
  { word: '总之', pinyin: 'zǒngzhī', meaning: '한마디로, 아무튼', example: '总之，我们不能放弃。', translation: '아무튼 우리는 포기할 수 없다.' },
  { word: '忽视', pinyin: 'hūshì', meaning: '소홀히 하다', example: '不要忽视自己的健康。', translation: '자기 건강을 소홀히 하지 마라.' },

  // 6일째: 회사
  { word: '业务', pinyin: 'yèwù', meaning: '업무', example: '他对公司的业务很熟悉。', translation: '그는 회사 업무를 잘 안다.' },
  { word: '老板', pinyin: 'lǎobǎn', meaning: '사장', example: '老板同意了我的计划。', translation: '사장님이 내 계획에 동의했다.' },
  { word: '合同', pinyin: 'hétong', meaning: '계약서', example: '请在合同上签字。', translation: '계약서에 서명해 주세요.' },
  { word: '辞职', pinyin: 'cízhí', meaning: '사직하다, 그만두다', example: '他打算下个月辞职。', translation: '그는 다음 달에 그만둘 생각이다.' },
  { word: '退休', pinyin: 'tuìxiū', meaning: '은퇴하다', example: '爸爸明年就要退休了。', translation: '아버지는 내년이면 은퇴하신다.' },
  { word: '项目', pinyin: 'xiàngmù', meaning: '프로젝트, 항목', example: '这个项目下周开始。', translation: '이 프로젝트는 다음 주에 시작한다.' },
  { word: '担任', pinyin: 'dānrèn', meaning: '직책을 맡다', example: '他担任公司的经理。', translation: '그는 회사에서 매니저를 맡고 있다.' },
  { word: '待遇', pinyin: 'dàiyù', meaning: '대우', example: '这家公司的待遇很好。', translation: '이 회사는 대우가 좋다.' },
  { word: '资格', pinyin: 'zīgé', meaning: '자격', example: '你有资格参加这次比赛。', translation: '너는 이번 대회에 나갈 자격이 있다.' },
  { word: '失业', pinyin: 'shīyè', meaning: '일자리를 잃다', example: '他失业以后一直在找工作。', translation: '그는 실직한 뒤 계속 일을 찾고 있다.' },

  // 7일째: 일하기
  { word: '合作', pinyin: 'hézuò', meaning: '협력하다', example: '希望我们以后继续合作。', translation: '앞으로도 계속 협력하기를 바란다.' },
  { word: '处理', pinyin: 'chǔlǐ', meaning: '처리하다', example: '这件事由我来处理。', translation: '이 일은 내가 처리하겠다.' },
  { word: '配合', pinyin: 'pèihé', meaning: '협조하다, 호흡을 맞추다', example: '谢谢大家的配合。', translation: '모두 협조해 주셔서 감사합니다.' },
  { word: '承担', pinyin: 'chéngdān', meaning: '맡다, 책임지다', example: '我愿意承担全部责任。', translation: '내가 모든 책임을 지겠다.' },
  { word: '分配', pinyin: 'fēnpèi', meaning: '나누어 주다, 배분하다', example: '经理给大家分配了任务。', translation: '매니저가 모두에게 일을 나누어 줬다.' },
  { word: '调整', pinyin: 'tiáozhěng', meaning: '조정하다', example: '我们需要调整一下计划。', translation: '우리는 계획을 조정해야 한다.' },
  { word: '立即', pinyin: 'lìjí', meaning: '즉시', example: '请你立即给我回电话。', translation: '즉시 저에게 다시 전화해 주세요.' },
  { word: '面临', pinyin: 'miànlín', meaning: '직면하다', example: '公司正面临很多困难。', translation: '회사는 많은 어려움에 직면해 있다.' },
  { word: '挑战', pinyin: 'tiǎozhàn', meaning: '도전, 도전하다', example: '这份工作对我是个挑战。', translation: '이 일은 나에게 도전이다.' },
  { word: '方案', pinyin: 'fāng\'àn', meaning: '방안', example: '我们讨论了三个方案。', translation: '우리는 세 가지 방안을 논의했다.' },

  // 8일째: 돈과 경제
  { word: '价值', pinyin: 'jiàzhí', meaning: '가치', example: '这幅画很有价值。', translation: '이 그림은 가치가 크다.' },
  { word: '利润', pinyin: 'lìrùn', meaning: '이윤', example: '今年的利润比去年高。', translation: '올해 이윤은 작년보다 높다.' },
  { word: '销售', pinyin: 'xiāoshòu', meaning: '판매하다', example: '他负责产品的销售。', translation: '그는 제품 판매를 맡고 있다.' },
  { word: '产品', pinyin: 'chǎnpǐn', meaning: '제품', example: '我们的产品质量很好。', translation: '우리 제품은 품질이 좋다.' },
  { word: '消费', pinyin: 'xiāofèi', meaning: '소비하다', example: '年轻人的消费习惯变了。', translation: '젊은 사람들의 소비 습관이 달라졌다.' },
  { word: '账户', pinyin: 'zhànghù', meaning: '계좌', example: '我在银行开了一个账户。', translation: '나는 은행에서 계좌를 하나 만들었다.' },
  { word: '税', pinyin: 'shuì', meaning: '세금', example: '这个价格已经包括税了。', translation: '이 가격에는 세금이 이미 들어 있다.' },
  { word: '欠', pinyin: 'qiàn', meaning: '빚지다', example: '他还欠我一百块钱。', translation: '그는 아직 나에게 100위안을 빚지고 있다.' },
  { word: '涨', pinyin: 'zhǎng', meaning: '오르다', example: '最近水果又涨价了。', translation: '요즘 과일값이 또 올랐다.' },
  { word: '保险', pinyin: 'bǎoxiǎn', meaning: '보험', example: '旅行前最好买份保险。', translation: '여행 전에는 보험을 드는 게 좋다.' },

  // 9일째: 집과 생활
  { word: '公寓', pinyin: 'gōngyù', meaning: '아파트', example: '他在市中心租了一套公寓。', translation: '그는 도심에 아파트를 하나 빌렸다.' },
  { word: '卧室', pinyin: 'wòshì', meaning: '침실', example: '我的卧室朝南，很亮。', translation: '내 침실은 남향이라 밝다.' },
  { word: '玻璃', pinyin: 'bōli', meaning: '유리', example: '小心，地上有碎玻璃。', translation: '조심해, 바닥에 깨진 유리가 있어.' },
  { word: '锅', pinyin: 'guō', meaning: '솥, 냄비', example: '锅里的汤还很热。', translation: '냄비의 국이 아직 뜨겁다.' },
  { word: '锁', pinyin: 'suǒ', meaning: '자물쇠, 잠그다', example: '出门别忘了锁门。', translation: '나갈 때 문 잠그는 것 잊지 마.' },
  { word: '安装', pinyin: 'ānzhuāng', meaning: '설치하다', example: '工人正在安装空调。', translation: '기사가 에어컨을 설치하고 있다.' },
  { word: '装饰', pinyin: 'zhuāngshì', meaning: '장식하다', example: '她用花装饰房间。', translation: '그녀는 꽃으로 방을 장식한다.' },
  { word: '设施', pinyin: 'shèshī', meaning: '시설', example: '这家酒店的设施很新。', translation: '이 호텔은 시설이 새것이다.' },
  { word: '电池', pinyin: 'diànchí', meaning: '건전지, 배터리', example: '这个电池用了三年了。', translation: '이 배터리는 3년째 쓰고 있다.' },
  { word: '搞', pinyin: 'gǎo', meaning: '하다, 만들다', example: '房间被孩子搞得很乱。', translation: '아이가 방을 어질러 놓았다.' },

  // 10일째: 음식
  { word: '蔬菜', pinyin: 'shūcài', meaning: '채소', example: '多吃蔬菜对身体好。', translation: '채소를 많이 먹으면 몸에 좋다.' },
  { word: '玉米', pinyin: 'yùmǐ', meaning: '옥수수', example: '奶奶种的玉米很甜。', translation: '할머니가 기른 옥수수는 달다.' },
  { word: '口味', pinyin: 'kǒuwèi', meaning: '맛, 입맛', example: '这个菜很合我的口味。', translation: '이 요리는 내 입맛에 잘 맞는다.' },
  { word: '营养', pinyin: 'yíngyǎng', meaning: '영양', example: '鸡蛋的营养很丰富。', translation: '달걀은 영양이 풍부하다.' },
  { word: '炒', pinyin: 'chǎo', meaning: '볶다', example: '我最喜欢妈妈炒的菜。', translation: '나는 엄마가 볶아 준 요리를 제일 좋아한다.' },
  { word: '煮', pinyin: 'zhǔ', meaning: '삶다, 끓이다', example: '水开了再煮面条。', translation: '물이 끓으면 국수를 삶아라.' },
  { word: '淡', pinyin: 'dàn', meaning: '싱겁다, 연하다', example: '这个汤有点儿淡。', translation: '이 국은 조금 싱겁다.' },
  { word: '浓', pinyin: 'nóng', meaning: '진하다', example: '我不喜欢喝太浓的咖啡。', translation: '나는 너무 진한 커피는 좋아하지 않는다.' },
  { word: '醉', pinyin: 'zuì', meaning: '취하다', example: '他昨天晚上喝醉了。', translation: '그는 어젯밤에 취했다.' },
  { word: '臭', pinyin: 'chòu', meaning: '냄새가 고약하다', example: '这个豆腐闻起来很臭。', translation: '이 두부는 냄새가 고약하다.' },

  // 11일째: 몸과 건강
  { word: '呼吸', pinyin: 'hūxī', meaning: '호흡하다', example: '山上的空气让人想深呼吸。', translation: '산 공기를 맡으면 심호흡하고 싶어진다.' },
  { word: '肌肉', pinyin: 'jīròu', meaning: '근육', example: '运动以后肌肉很疼。', translation: '운동하고 나니 근육이 아프다.' },
  { word: '胃', pinyin: 'wèi', meaning: '위, 속', example: '我的胃不太舒服。', translation: '나는 속이 별로 좋지 않다.' },
  { word: '手术', pinyin: 'shǒushù', meaning: '수술', example: '手术进行了三个小时。', translation: '수술은 세 시간 동안 진행되었다.' },
  { word: '治疗', pinyin: 'zhìliáo', meaning: '치료하다', example: '医生正在给他治疗。', translation: '의사가 그를 치료하고 있다.' },
  { word: '诊断', pinyin: 'zhěnduàn', meaning: '진단하다', example: '医生诊断他得了感冒。', translation: '의사는 그가 감기에 걸렸다고 진단했다.' },
  { word: '恢复', pinyin: 'huīfù', meaning: '회복하다', example: '他的身体恢复得很快。', translation: '그의 몸은 빠르게 회복됐다.' },
  { word: '精力', pinyin: 'jīnglì', meaning: '기운, 정신과 체력', example: '他每天都很有精力。', translation: '그는 날마다 기운이 넘친다.' },
  { word: '身材', pinyin: 'shēncái', meaning: '몸매', example: '她一直保持着好身材。', translation: '그녀는 계속 좋은 몸매를 유지하고 있다.' },
  { word: '姿势', pinyin: 'zīshì', meaning: '자세', example: '坐的姿势不对，腰会疼。', translation: '앉는 자세가 나쁘면 허리가 아프다.' },

  // 12일째: 몸으로 하는 동작
  { word: '摇', pinyin: 'yáo', meaning: '흔들다', example: '他摇了摇头，没说话。', translation: '그는 고개를 젓고 말이 없었다.' },
  { word: '摸', pinyin: 'mō', meaning: '만지다', example: '请不要摸这些画。', translation: '이 그림들을 만지지 마세요.' },
  { word: '咬', pinyin: 'yǎo', meaning: '물다', example: '他被狗咬了一口。', translation: '그는 개에게 한 번 물렸다.' },
  { word: '抢', pinyin: 'qiǎng', meaning: '빼앗다', example: '弟弟抢走了我的玩具。', translation: '남동생이 내 장난감을 빼앗아 갔다.' },
  { word: '摔', pinyin: 'shuāi', meaning: '넘어지다, 떨어뜨리다', example: '他不小心把手机摔了。', translation: '그는 실수로 휴대폰을 떨어뜨렸다.' },
  { word: '捡', pinyin: 'jiǎn', meaning: '줍다', example: '我在路上捡到一个钱包。', translation: '나는 길에서 지갑을 주웠다.' },
  { word: '扶', pinyin: 'fú', meaning: '부축하다', example: '他扶着奶奶过马路。', translation: '그는 할머니를 부축해 길을 건넜다.' },
  { word: '伸', pinyin: 'shēn', meaning: '펴다, 내밀다', example: '他伸出手跟我握手。', translation: '그는 손을 내밀어 나와 악수했다.' },
  { word: '插', pinyin: 'chā', meaning: '꽂다, 끼우다', example: '她把花插在瓶子里。', translation: '그녀는 꽃을 병에 꽂았다.' },
  { word: '弯', pinyin: 'wān', meaning: '굽다, 굽히다', example: '他弯下腰捡东西。', translation: '그는 허리를 굽혀 물건을 주웠다.' },

  // 13일째: 여행과 교통
  { word: '驾驶', pinyin: 'jiàshǐ', meaning: '운전하다', example: '他第一次驾驶这种车。', translation: '그는 이런 차를 처음 운전한다.' },
  { word: '到达', pinyin: 'dàodá', meaning: '도착하다', example: '火车几点到达上海？', translation: '기차는 몇 시에 상하이에 도착하나요?' },
  { word: '运输', pinyin: 'yùnshū', meaning: '운송하다', example: '这些水果要用飞机运输。', translation: '이 과일은 비행기로 운송해야 한다.' },
  { word: '汽油', pinyin: 'qìyóu', meaning: '휘발유', example: '最近汽油越来越贵。', translation: '요즘 휘발유가 갈수록 비싸진다.' },
  { word: '博物馆', pinyin: 'bówùguǎn', meaning: '박물관', example: '博物馆星期一不开门。', translation: '박물관은 월요일에 열지 않는다.' },
  { word: '广场', pinyin: 'guǎngchǎng', meaning: '광장', example: '晚上很多人在广场跳舞。', translation: '저녁이면 많은 사람이 광장에서 춤춘다.' },
  { word: '酒吧', pinyin: 'jiǔbā', meaning: '술집, 바', example: '这条街上有很多酒吧。', translation: '이 거리에는 술집이 많다.' },
  { word: '石头', pinyin: 'shítou', meaning: '돌', example: '河边有很多漂亮的石头。', translation: '강가에 예쁜 돌이 많다.' },
  { word: '绕', pinyin: 'rào', meaning: '돌아가다, 감다', example: '前面修路，我们得绕过去。', translation: '앞길이 공사 중이라 돌아가야 한다.' },
  { word: '摄影', pinyin: 'shèyǐng', meaning: '사진을 찍다', example: '他的爱好是旅行和摄影。', translation: '그의 취미는 여행과 사진 촬영이다.' },

  // 14일째: 자연
  { word: '雾', pinyin: 'wù', meaning: '안개', example: '今天早上雾很大。', translation: '오늘 아침은 안개가 짙다.' },
  { word: '天空', pinyin: 'tiānkōng', meaning: '하늘', example: '秋天的天空特别蓝。', translation: '가을 하늘은 유난히 파랗다.' },
  { word: '土地', pinyin: 'tǔdì', meaning: '땅, 토지', example: '农民热爱自己的土地。', translation: '농민은 자기 땅을 무척 사랑한다.' },
  { word: '地震', pinyin: 'dìzhèn', meaning: '지진', example: '昨天这里发生了地震。', translation: '어제 이곳에서 지진이 일어났다.' },
  { word: '资源', pinyin: 'zīyuán', meaning: '자원', example: '我们应该节约水资源。', translation: '우리는 수자원을 아껴야 한다.' },
  { word: '晒', pinyin: 'shài', meaning: '햇볕을 쬐다, 말리다', example: '周末我喜欢在公园晒太阳。', translation: '주말에 나는 공원에서 햇볕 쬐기를 좋아한다.' },
  { word: '洞', pinyin: 'dòng', meaning: '구멍, 동굴', example: '我的袜子破了一个洞。', translation: '내 양말에 구멍이 났다.' },
  { word: '龙', pinyin: 'lóng', meaning: '용', example: '龙在中国文化中很重要。', translation: '용은 중국 문화에서 중요하다.' },
  { word: '蛇', pinyin: 'shé', meaning: '뱀', example: '我从小就怕蛇。', translation: '나는 어릴 때부터 뱀을 무서워했다.' },
  { word: '兔子', pinyin: 'tùzi', meaning: '토끼', example: '她养了一只白兔子。', translation: '그녀는 흰 토끼를 한 마리 키운다.' },

  // 15일째: 시간
  { word: '曾经', pinyin: 'céngjīng', meaning: '예전에, 일찍이', example: '我曾经在上海住过两年。', translation: '나는 예전에 상하이에서 2년 살았다.' },
  { word: '如今', pinyin: 'rújīn', meaning: '지금, 오늘날', example: '如今人人都用手机付款。', translation: '요즘은 누구나 휴대폰으로 돈을 낸다.' },
  { word: '至今', pinyin: 'zhìjīn', meaning: '지금까지', example: '他至今没有给我回信。', translation: '그는 지금까지 답장이 없다.' },
  { word: '随时', pinyin: 'suíshí', meaning: '언제든지', example: '有问题可以随时找我。', translation: '문제가 있으면 언제든 나를 찾아와.' },
  { word: '立刻', pinyin: 'lìkè', meaning: '곧바로, 당장', example: '接到电话，他立刻出门了。', translation: '전화를 받고 그는 곧바로 나갔다.' },
  { word: '时刻', pinyin: 'shíkè', meaning: '순간, 시각', example: '这是最重要的时刻。', translation: '지금이 가장 중요한 순간이다.' },
  { word: '阶段', pinyin: 'jiēduàn', meaning: '단계', example: '比赛进入了最后阶段。', translation: '시합이 마지막 단계에 들어섰다.' },
  { word: '期间', pinyin: 'qījiān', meaning: '기간', example: '春节期间商店不开门。', translation: '춘절 기간에는 가게가 문을 열지 않는다.' },
  { word: '时代', pinyin: 'shídài', meaning: '시대', example: '我们生活在网络时代。', translation: '우리는 인터넷 시대에 살고 있다.' },
  { word: '未来', pinyin: 'wèilái', meaning: '미래', example: '没有人知道未来会怎样。', translation: '미래가 어떨지는 아무도 모른다.' },

  // 16일째: 잇는 말
  { word: '以及', pinyin: 'yǐjí', meaning: '및, 그리고', example: '请写下姓名以及电话号码。', translation: '이름과 전화번호를 적어 주세요.' },
  { word: '毕竟', pinyin: 'bìjìng', meaning: '어쨌든, 결국', example: '别生气，他毕竟还是孩子。', translation: '화내지 마, 그래도 아직 아이잖아.' },
  { word: '居然', pinyin: 'jūrán', meaning: '뜻밖에, 놀랍게도', example: '他居然忘了自己的生日。', translation: '그는 놀랍게도 자기 생일을 잊었다.' },
  { word: '似乎', pinyin: 'sìhū', meaning: '~인 듯하다', example: '他似乎不太高兴。', translation: '그는 별로 기쁘지 않은 것 같다.' },
  { word: '反正', pinyin: 'fǎnzhèng', meaning: '어차피, 아무튼', example: '反正没事，一起去吧。', translation: '어차피 일도 없는데 같이 가자.' },
  { word: '一旦', pinyin: 'yīdàn', meaning: '일단 ~하면', example: '一旦决定了，就不要后悔。', translation: '일단 결정했으면 후회하지 마라.' },
  { word: '万一', pinyin: 'wànyī', meaning: '만일, 혹시라도', example: '带上伞吧，万一下雨呢。', translation: '우산 챙겨, 혹시 비가 올지도 모르잖아.' },
  { word: '哪怕', pinyin: 'nǎpà', meaning: '설령 ~라 해도', example: '哪怕再忙，也要吃早饭。', translation: '아무리 바빠도 아침은 먹어야 한다.' },
  { word: '反而', pinyin: 'fǎn\'ér', meaning: '오히려', example: '吃了药，反而更难受了。', translation: '약을 먹었더니 오히려 더 괴롭다.' },
  { word: '不然', pinyin: 'bùrán', meaning: '그렇지 않으면', example: '快走吧，不然会迟到的。', translation: '빨리 가자, 안 그러면 늦어.' },

  // 17일째: 정도를 나타내는 말
  { word: '的确', pinyin: 'díquè', meaning: '확실히, 정말', example: '这道题的确很难。', translation: '이 문제는 정말 어렵다.' },
  { word: '简直', pinyin: 'jiǎnzhí', meaning: '그야말로', example: '这里简直像画一样美。', translation: '이곳은 그야말로 그림처럼 아름답다.' },
  { word: '绝对', pinyin: 'juéduì', meaning: '절대로', example: '我绝对不会忘记你。', translation: '나는 절대 너를 잊지 않을 것이다.' },
  { word: '相当', pinyin: 'xiāngdāng', meaning: '상당히', example: '他的中文说得相当好。', translation: '그는 중국어를 상당히 잘한다.' },
  { word: '彻底', pinyin: 'chèdǐ', meaning: '철저하다, 완전하다', example: '问题已经彻底解决了。', translation: '문제는 이미 완전히 해결됐다.' },
  { word: '尽量', pinyin: 'jǐnliàng', meaning: '되도록, 최대한', example: '请尽量早点儿来。', translation: '되도록 일찍 와 주세요.' },
  { word: '依然', pinyin: 'yīrán', meaning: '여전히', example: '他依然住在那个小城市。', translation: '그는 여전히 그 작은 도시에 산다.' },
  { word: '始终', pinyin: 'shǐzhōng', meaning: '줄곧, 한결같이', example: '她始终相信自己的选择。', translation: '그녀는 줄곧 자기 선택을 믿었다.' },
  { word: '通常', pinyin: 'tōngcháng', meaning: '보통', example: '我通常七点起床。', translation: '나는 보통 7시에 일어난다.' },
  { word: '明显', pinyin: 'míngxiǎn', meaning: '뚜렷하다', example: '他最近明显瘦了。', translation: '그는 요즘 눈에 띄게 말랐다.' },

  // 18일째: 상태를 나타내는 말
  { word: '完美', pinyin: 'wánměi', meaning: '완벽하다', example: '世界上没有完美的人。', translation: '세상에 완벽한 사람은 없다.' },
  { word: '完整', pinyin: 'wánzhěng', meaning: '온전하다, 완전하다', example: '请用完整的句子回答。', translation: '완전한 문장으로 대답해 주세요.' },
  { word: '稳定', pinyin: 'wěndìng', meaning: '안정되다', example: '他想找一份稳定的工作。', translation: '그는 안정적인 일을 찾고 싶어 한다.' },
  { word: '糟糕', pinyin: 'zāogāo', meaning: '엉망이다', example: '今天的天气真糟糕。', translation: '오늘 날씨는 정말 엉망이다.' },
  { word: '巨大', pinyin: 'jùdà', meaning: '거대하다', example: '这里发生了巨大的变化。', translation: '이곳에 거대한 변화가 일어났다.' },
  { word: '舒适', pinyin: 'shūshì', meaning: '편안하다, 쾌적하다', example: '这个房间又安静又舒适。', translation: '이 방은 조용하고 쾌적하다.' },
  { word: '密切', pinyin: 'mìqiè', meaning: '밀접하다, 긴밀하다', example: '他们一直保持密切联系。', translation: '그들은 계속 긴밀하게 연락한다.' },
  { word: '薄', pinyin: 'báo', meaning: '얇다', example: '这件衣服太薄了。', translation: '이 옷은 너무 얇다.' },
  { word: '弱', pinyin: 'ruò', meaning: '약하다', example: '他小时候身体很弱。', translation: '그는 어릴 때 몸이 약했다.' },
  { word: '浅', pinyin: 'qiǎn', meaning: '얕다, 연하다', example: '这条河很浅，可以走过去。', translation: '이 강은 얕아서 걸어서 건널 수 있다.' },

  // 19일째: 말과 표현
  { word: '表情', pinyin: 'biǎoqíng', meaning: '표정', example: '她的表情有点儿奇怪。', translation: '그녀의 표정이 조금 이상하다.' },
  { word: '微笑', pinyin: 'wēixiào', meaning: '미소, 미소 짓다', example: '她微笑着跟我打招呼。', translation: '그녀는 미소 지으며 내게 인사했다.' },
  { word: '强调', pinyin: 'qiángdiào', meaning: '강조하다', example: '老师再次强调安全第一。', translation: '선생님은 안전이 먼저라고 다시 강조했다.' },
  { word: '承认', pinyin: 'chéngrèn', meaning: '인정하다', example: '他终于承认了自己的错误。', translation: '그는 마침내 자기 잘못을 인정했다.' },
  { word: '否认', pinyin: 'fǒurèn', meaning: '부인하다', example: '他否认自己说过这句话。', translation: '그는 이 말을 한 적이 없다고 부인했다.' },
  { word: '说服', pinyin: 'shuōfú', meaning: '설득하다', example: '我终于说服了爸爸。', translation: '나는 드디어 아빠를 설득했다.' },
  { word: '劝', pinyin: 'quàn', meaning: '권하다, 타이르다', example: '我劝他早点儿休息。', translation: '나는 그에게 일찍 쉬라고 권했다.' },
  { word: '骂', pinyin: 'mà', meaning: '욕하다, 꾸짖다', example: '他因为迟到被老板骂了。', translation: '그는 지각해서 사장에게 혼났다.' },
  { word: '形容', pinyin: 'xíngróng', meaning: '묘사하다, 표현하다', example: '这种美很难用语言形容。', translation: '이 아름다움은 말로 표현하기 어렵다.' },
  { word: '咨询', pinyin: 'zīxún', meaning: '문의하다, 상담하다', example: '你可以打电话咨询。', translation: '전화로 문의하시면 됩니다.' },

  // 20일째: 컴퓨터와 기술
  { word: '下载', pinyin: 'xiàzài', meaning: '내려받다', example: '这个软件可以免费下载。', translation: '이 소프트웨어는 무료로 내려받을 수 있다.' },
  { word: '软件', pinyin: 'ruǎnjiàn', meaning: '소프트웨어, 앱', example: '我的手机里软件太多了。', translation: '내 휴대폰에는 앱이 너무 많다.' },
  { word: '程序', pinyin: 'chéngxù', meaning: '프로그램, 절차', example: '他会写电脑程序。', translation: '그는 컴퓨터 프로그램을 짤 줄 안다.' },
  { word: '输入', pinyin: 'shūrù', meaning: '입력하다', example: '请输入您的密码。', translation: '비밀번호를 입력해 주세요.' },
  { word: '数据', pinyin: 'shùjù', meaning: '데이터', example: '这些数据非常重要。', translation: '이 데이터는 아주 중요하다.' },
  { word: '注册', pinyin: 'zhùcè', meaning: '가입하다, 등록하다', example: '注册以后才能使用。', translation: '가입해야 쓸 수 있다.' },
  { word: '登记', pinyin: 'dēngjì', meaning: '등록하다, 기재하다', example: '请先在这里登记。', translation: '먼저 여기에 등록해 주세요.' },
  { word: '系统', pinyin: 'xìtǒng', meaning: '시스템, 체계', example: '电脑系统出了问题。', translation: '컴퓨터 시스템에 문제가 생겼다.' },
  { word: '自动', pinyin: 'zìdòng', meaning: '자동의, 저절로', example: '门会自动打开。', translation: '문이 자동으로 열린다.' },
  { word: '设备', pinyin: 'shèbèi', meaning: '설비, 장비', example: '医院买了新的设备。', translation: '병원이 새 장비를 샀다.' },

  // 21일째: 연구와 발견
  { word: '发明', pinyin: 'fāmíng', meaning: '발명하다', example: '你知道是谁发明了电话吗？', translation: '누가 전화를 발명했는지 아니?' },
  { word: '观察', pinyin: 'guānchá', meaning: '관찰하다', example: '他喜欢观察小动物。', translation: '그는 작은 동물을 관찰하기를 좋아한다.' },
  { word: '记录', pinyin: 'jìlù', meaning: '기록하다', example: '请把会议内容记录下来。', translation: '회의 내용을 기록해 주세요.' },
  { word: '确认', pinyin: 'quèrèn', meaning: '확인하다', example: '请再确认一下时间。', translation: '시간을 한 번 더 확인해 주세요.' },
  { word: '证据', pinyin: 'zhèngjù', meaning: '증거', example: '警察还没有找到证据。', translation: '경찰은 아직 증거를 찾지 못했다.' },
  { word: '事实', pinyin: 'shìshí', meaning: '사실', example: '事实跟你想的不一样。', translation: '사실은 네 생각과 다르다.' },
  { word: '现象', pinyin: 'xiànxiàng', meaning: '현상', example: '这是一种自然现象。', translation: '이것은 자연 현상이다.' },
  { word: '规律', pinyin: 'guīlǜ', meaning: '규칙, 규칙적이다', example: '他的生活很有规律。', translation: '그의 생활은 규칙적이다.' },
  { word: '专家', pinyin: 'zhuānjiā', meaning: '전문가', example: '我们请专家来讲课。', translation: '우리는 전문가를 모셔 강의를 듣는다.' },
  { word: '理论', pinyin: 'lǐlùn', meaning: '이론', example: '理论和实际有时不同。', translation: '이론과 실제는 때로 다르다.' },

  // 22일째: 문화와 예술
  { word: '传统', pinyin: 'chuántǒng', meaning: '전통, 전통적이다', example: '春节是中国的传统节日。', translation: '춘절은 중국의 전통 명절이다.' },
  { word: '欣赏', pinyin: 'xīnshǎng', meaning: '감상하다', example: '我们一起欣赏了京剧。', translation: '우리는 함께 경극을 감상했다.' },
  { word: '诗', pinyin: 'shī', meaning: '시', example: '这首诗是李白写的。', translation: '이 시는 이백이 쓴 것이다.' },
  { word: '经典', pinyin: 'jīngdiǎn', meaning: '고전, 대표적이다', example: '这是一部经典电影。', translation: '이것은 고전 영화다.' },
  { word: '导演', pinyin: 'dǎoyǎn', meaning: '감독', example: '这部电影的导演很年轻。', translation: '이 영화의 감독은 젊다.' },
  { word: '角色', pinyin: 'juésè', meaning: '역할, 배역', example: '他演的角色很有意思。', translation: '그가 맡은 배역은 재미있다.' },
  { word: '建筑', pinyin: 'jiànzhù', meaning: '건축물, 건축하다', example: '这座建筑有三百年的历史。', translation: '이 건축물은 300년의 역사가 있다.' },
  { word: '风格', pinyin: 'fēnggé', meaning: '스타일, 풍격', example: '我喜欢简单的风格。', translation: '나는 단순한 스타일을 좋아한다.' },
  { word: '传说', pinyin: 'chuánshuō', meaning: '전설', example: '奶奶给我们讲了一个传说。', translation: '할머니가 우리에게 전설을 하나 들려주셨다.' },
  { word: '设计', pinyin: 'shèjì', meaning: '디자인하다, 설계하다', example: '这件衣服是她设计的。', translation: '이 옷은 그녀가 디자인했다.' },

  // 23일째: 경기와 시합
  { word: '冠军', pinyin: 'guànjūn', meaning: '우승자, 1위', example: '她得了世界冠军。', translation: '그녀는 세계 챔피언이 되었다.' },
  { word: '胜利', pinyin: 'shènglì', meaning: '승리하다', example: '坚持到最后就是胜利。', translation: '끝까지 버티는 것이 승리다.' },
  { word: '对手', pinyin: 'duìshǒu', meaning: '상대, 적수', example: '这次的对手很强。', translation: '이번 상대는 강하다.' },
  { word: '训练', pinyin: 'xùnliàn', meaning: '훈련하다', example: '运动员每天训练八个小时。', translation: '운동선수는 매일 8시간 훈련한다.' },
  { word: '决赛', pinyin: 'juésài', meaning: '결승전', example: '我们队进入了决赛。', translation: '우리 팀이 결승에 올랐다.' },
  { word: '力量', pinyin: 'lìliang', meaning: '힘', example: '大家一起做，力量更大。', translation: '다 같이 하면 힘이 더 커진다.' },
  { word: '优势', pinyin: 'yōushì', meaning: '우위, 강점', example: '这是我们最大的优势。', translation: '이것이 우리의 가장 큰 강점이다.' },
  { word: '纪录', pinyin: 'jìlù', meaning: '최고 기록', example: '他打破了世界纪录。', translation: '그는 세계 기록을 깼다.' },
  { word: '激烈', pinyin: 'jīliè', meaning: '치열하다, 격렬하다', example: '昨天的比赛非常激烈。', translation: '어제 시합은 무척 치열했다.' },
  { word: '奋斗', pinyin: 'fèndòu', meaning: '분투하다', example: '为了梦想，我们要努力奋斗。', translation: '꿈을 위해 우리는 온 힘을 다해야 한다.' },

  // 24일째: 목표와 성장
  { word: '追求', pinyin: 'zhuīqiú', meaning: '추구하다', example: '每个人都追求幸福。', translation: '누구나 행복을 추구한다.' },
  { word: '成长', pinyin: 'chéngzhǎng', meaning: '성장하다', example: '孩子在快乐中成长。', translation: '아이는 즐거움 속에서 자란다.' },
  { word: '实现', pinyin: 'shíxiàn', meaning: '이루다, 실현하다', example: '他终于实现了自己的梦想。', translation: '그는 마침내 자기 꿈을 이루었다.' },
  { word: '克服', pinyin: 'kèfú', meaning: '극복하다', example: '我们一定能克服困难。', translation: '우리는 반드시 어려움을 극복할 수 있다.' },
  { word: '决心', pinyin: 'juéxīn', meaning: '결심, 결심하다', example: '他下决心学好汉语。', translation: '그는 중국어를 잘 배우기로 결심했다.' },
  { word: '成就', pinyin: 'chéngjiù', meaning: '성취, 업적', example: '他在科学上取得了很大成就。', translation: '그는 과학에서 큰 업적을 이루었다.' },
  { word: '争取', pinyin: 'zhēngqǔ', meaning: '힘써 얻다, 쟁취하다', example: '我争取今年通过五级。', translation: '나는 올해 5급에 붙도록 힘쓰겠다.' },
  { word: '掌握', pinyin: 'zhǎngwò', meaning: '익히다, 파악하다', example: '掌握一门外语不容易。', translation: '외국어 하나를 익히기는 쉽지 않다.' },
  { word: '发挥', pinyin: 'fāhuī', meaning: '발휘하다', example: '考试时他发挥得很好。', translation: '시험에서 그는 실력을 잘 발휘했다.' },
  { word: '收获', pinyin: 'shōuhuò', meaning: '수확, 얻은 것', example: '这次旅行收获很大。', translation: '이번 여행에서 얻은 것이 많다.' },

  // 25일째: 사회
  { word: '政府', pinyin: 'zhèngfǔ', meaning: '정부', example: '政府决定修一条新路。', translation: '정부는 새 길을 내기로 했다.' },
  { word: '制度', pinyin: 'zhìdù', meaning: '제도', example: '公司有严格的管理制度。', translation: '회사에는 엄격한 관리 제도가 있다.' },
  { word: '义务', pinyin: 'yìwù', meaning: '의무', example: '保护环境是我们的义务。', translation: '환경 보호는 우리의 의무다.' },
  { word: '权利', pinyin: 'quánlì', meaning: '권리', example: '每个孩子都有上学的权利。', translation: '모든 아이는 학교에 다닐 권리가 있다.' },
  { word: '公平', pinyin: 'gōngpíng', meaning: '공평하다', example: '比赛的结果很公平。', translation: '시합 결과는 공평하다.' },
  { word: '人口', pinyin: 'rénkǒu', meaning: '인구', example: '这个城市的人口很多。', translation: '이 도시는 인구가 많다.' },
  { word: '农民', pinyin: 'nóngmín', meaning: '농민', example: '农民们正在地里干活儿。', translation: '농민들이 밭에서 일하고 있다.' },
  { word: '工业', pinyin: 'gōngyè', meaning: '공업', example: '这里的工业很发达。', translation: '이곳은 공업이 발달했다.' },
  { word: '地区', pinyin: 'dìqū', meaning: '지역', example: '北方地区冬天很冷。', translation: '북쪽 지역은 겨울에 춥다.' },
  { word: '措施', pinyin: 'cuòshī', meaning: '조치, 대책', example: '政府采取了新的措施。', translation: '정부는 새로운 조치를 취했다.' },

  // 26일째: 변화
  { word: '改善', pinyin: 'gǎishàn', meaning: '나아지다, 개선하다', example: '人们的生活改善了很多。', translation: '사람들의 생활이 많이 나아졌다.' },
  { word: '改进', pinyin: 'gǎijìn', meaning: '방법을 개선하다', example: '我们改进了学习方法。', translation: '우리는 학습 방법을 개선했다.' },
  { word: '改革', pinyin: 'gǎigé', meaning: '개혁하다', example: '这次改革影响很大。', translation: '이번 개혁은 영향이 크다.' },
  { word: '形成', pinyin: 'xíngchéng', meaning: '형성하다, 이루어지다', example: '好习惯需要慢慢形成。', translation: '좋은 습관은 천천히 만들어진다.' },
  { word: '消失', pinyin: 'xiāoshī', meaning: '사라지다', example: '他很快就消失在人群里。', translation: '그는 금세 사람들 속으로 사라졌다.' },
  { word: '导致', pinyin: 'dǎozhì', meaning: '초래하다', example: '睡得太少会导致头疼。', translation: '잠을 너무 적게 자면 두통이 생길 수 있다.' },
  { word: '造成', pinyin: 'zàochéng', meaning: '야기하다', example: '大雨造成了严重的损失。', translation: '큰비로 심각한 손해가 났다.' },
  { word: '破坏', pinyin: 'pòhuài', meaning: '파괴하다', example: '不要破坏自然环境。', translation: '자연환경을 파괴하지 마라.' },
  { word: '迅速', pinyin: 'xùnsù', meaning: '신속하다', example: '网络迅速改变了生活。', translation: '인터넷은 생활을 빠르게 바꾸었다.' },
  { word: '转变', pinyin: 'zhuǎnbiàn', meaning: '바뀌다, 전환하다', example: '他的态度转变了很多。', translation: '그의 태도가 많이 바뀌었다.' },

  // 27일째: 선택과 판단
  { word: '推荐', pinyin: 'tuījiàn', meaning: '추천하다', example: '你能推荐一家餐厅吗？', translation: '식당 한 곳 추천해 주실래요?' },
  { word: '避免', pinyin: 'bìmiǎn', meaning: '피하다', example: '这样可以避免误会。', translation: '이렇게 하면 오해를 피할 수 있다.' },
  { word: '阻止', pinyin: 'zǔzhǐ', meaning: '막다, 저지하다', example: '没有人能阻止他。', translation: '아무도 그를 막을 수 없다.' },
  { word: '采取', pinyin: 'cǎiqǔ', meaning: '방법을 쓰다, 취하다', example: '我们得采取别的办法。', translation: '우리는 다른 방법을 써야 한다.' },
  { word: '合理', pinyin: 'hélǐ', meaning: '합리적이다', example: '这个价格很合理。', translation: '이 가격은 합리적이다.' },
  { word: '必要', pinyin: 'bìyào', meaning: '필요, 필요하다', example: '你没有必要道歉。', translation: '너는 사과할 필요가 없다.' },
  { word: '原则', pinyin: 'yuánzé', meaning: '원칙', example: '做人要有原则。', translation: '사람은 원칙이 있어야 한다.' },
  { word: '评价', pinyin: 'píngjià', meaning: '평가, 평가하다', example: '大家对他的评价很高。', translation: '모두가 그를 높이 평가한다.' },
  { word: '风险', pinyin: 'fēngxiǎn', meaning: '위험, 리스크', example: '做生意有一定的风险。', translation: '장사에는 어느 정도 위험이 따른다.' },
  { word: '把握', pinyin: 'bǎwò', meaning: '자신, 확신', example: '我有把握通过考试。', translation: '나는 시험에 붙을 자신이 있다.' },

  // 28일째: 운과 뜻밖의 일
  { word: '命运', pinyin: 'mìngyùn', meaning: '운명', example: '自己的命运自己决定。', translation: '자기 운명은 자기가 정한다.' },
  { word: '运气', pinyin: 'yùnqi', meaning: '운', example: '今天我的运气真好。', translation: '오늘 나는 운이 정말 좋다.' },
  { word: '幸运', pinyin: 'xìngyùn', meaning: '운이 좋다', example: '能认识你，我很幸运。', translation: '너를 알게 되어 나는 운이 좋다.' },
  { word: '奇迹', pinyin: 'qíjì', meaning: '기적', example: '他能活下来是个奇迹。', translation: '그가 살아남은 것은 기적이다.' },
  { word: '意外', pinyin: 'yìwài', meaning: '뜻밖이다, 뜻밖의 사고', example: '他的回答让我很意外。', translation: '그의 대답은 뜻밖이었다.' },
  { word: '秘密', pinyin: 'mìmì', meaning: '비밀', example: '这是我们两个人的秘密。', translation: '이것은 우리 둘만의 비밀이다.' },
  { word: '神秘', pinyin: 'shénmì', meaning: '신비롭다', example: '大海里有很多神秘的动物。', translation: '바다에는 신비로운 동물이 많다.' },
  { word: '魅力', pinyin: 'mèilì', meaning: '매력', example: '这个城市很有魅力。', translation: '이 도시는 매력이 있다.' },
  { word: '愿望', pinyin: 'yuànwàng', meaning: '소망', example: '我的愿望是去中国留学。', translation: '내 소망은 중국으로 유학 가는 것이다.' },
  { word: '说不定', pinyin: 'shuōbudìng', meaning: '~일지도 모른다', example: '说不定他已经到家了。', translation: '그는 벌써 집에 도착했을지도 모른다.' },

  // 29일째: 사람을 부르는 말
  { word: '主人', pinyin: 'zhǔrén', meaning: '주인', example: '主人热情地招待了我们。', translation: '주인은 우리를 따뜻하게 대접했다.' },
  { word: '嘉宾', pinyin: 'jiābīn', meaning: '귀빈, 게스트', example: '今天的嘉宾是一位作家。', translation: '오늘의 게스트는 작가다.' },
  { word: '明星', pinyin: 'míngxīng', meaning: '스타', example: '她是很有名的电影明星。', translation: '그녀는 아주 유명한 영화 스타다.' },
  { word: '秘书', pinyin: 'mìshū', meaning: '비서', example: '请把文件交给我的秘书。', translation: '서류를 제 비서에게 주세요.' },
  { word: '伙伴', pinyin: 'huǒbàn', meaning: '동료, 짝', example: '他是我最好的合作伙伴。', translation: '그는 나의 가장 좋은 협력 동료다.' },
  { word: '妇女', pinyin: 'fùnǚ', meaning: '여성, 부녀자', example: '三月八日是妇女节。', translation: '3월 8일은 여성의 날이다.' },
  { word: '太太', pinyin: 'tàitai', meaning: '부인, 아내', example: '王先生的太太是医生。', translation: '왕 선생의 부인은 의사다.' },
  { word: '宝贝', pinyin: 'bǎobèi', meaning: '보물, 귀염둥이', example: '女儿是我们家的宝贝。', translation: '딸은 우리 집 보물이다.' },
  { word: '宠物', pinyin: 'chǒngwù', meaning: '반려동물', example: '这家饭馆可以带宠物。', translation: '이 식당은 반려동물을 데려와도 된다.' },
  { word: '身份', pinyin: 'shēnfèn', meaning: '신분', example: '请先说明你的身份。', translation: '먼저 당신의 신분을 밝혀 주세요.' },

  // 30일째: 나누고 이루기
  { word: '贡献', pinyin: 'gòngxiàn', meaning: '공헌, 공헌하다', example: '他为科学做出了很大贡献。', translation: '그는 과학에 크게 공헌했다.' },
  { word: '捐', pinyin: 'juān', meaning: '기부하다', example: '他把钱都捐给了学校。', translation: '그는 돈을 모두 학교에 기부했다.' },
  { word: '尊敬', pinyin: 'zūnjìng', meaning: '존경하다', example: '学生们都很尊敬他。', translation: '학생들은 모두 그를 존경한다.' },
  { word: '体会', pinyin: 'tǐhuì', meaning: '깨닫다, 몸소 느끼다', example: '我体会到了父母的辛苦。', translation: '나는 부모님의 수고를 깨달았다.' },
  { word: '纪念', pinyin: 'jìniàn', meaning: '기념, 기념하다', example: '这张照片很有纪念意义。', translation: '이 사진은 기념할 만한 의미가 있다.' },
  { word: '意义', pinyin: 'yìyì', meaning: '의미, 의의', example: '这件事对我很有意义。', translation: '이 일은 나에게 의미가 크다.' },
  { word: '享受', pinyin: 'xiǎngshòu', meaning: '누리다, 즐기다', example: '他很享受现在的生活。', translation: '그는 지금의 생활을 즐긴다.' },
  { word: '保持', pinyin: 'bǎochí', meaning: '유지하다', example: '请大家保持安静。', translation: '모두 조용히 해 주세요.' },
  { word: '迎接', pinyin: 'yíngjiē', meaning: '맞이하다', example: '我们准备迎接新的一年。', translation: '우리는 새해를 맞이할 준비를 한다.' },
  { word: '光明', pinyin: 'guāngmíng', meaning: '밝다, 희망차다', example: '你的前途一片光明。', translation: '너의 앞날은 아주 밝다.' },
  ...expanded,
]

export const scopeKey = 'hsk5-include-lower'
export const scopes = {
  basic: { label: '1~3급', items: foundation.filter(item => item.level <= 3) },
  fourth: { label: '4급', items: foundation.filter(item => item.level === 4) },
  fifth: { label: '5급', items: fifth },
  sixth: { label: '6급', items: sixth },
}

// 이전 혼합 설정은 해당 범위의 가장 높은 급수로 연다.
function scopeName(value) {
  if (value === 'all') return 'sixth'
  return Object.hasOwn(scopes, value) ? value : 'fifth'
}
export function readScope() {
  try { return scopeName(localStorage.getItem(scopeKey)) } catch { return 'fifth' }
}
export let scope = readScope()
export let words = scopes[scope].items
export function selectScope(value) {
  scope = scopeName(value)
  words = scopes[scope].items
  try { localStorage.setItem(scopeKey, scope) } catch { /* 현재 창에서만 적용 */ }
}
