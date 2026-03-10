import csv
import os

# 小学四级常用单词列表（100+个）
word_list = [
    # 学习用品
    ("pen", "/pen/", "钢笔", "I write with a blue pen."),
    ("pencil", "/ˈpensl/", "铅笔", "She sharpens her pencil before drawing."),
    ("book", "/bʊk/", "书", "I read an interesting book yesterday."),
    ("ruler", "/ˈruːlə(r)/", "尺子", "Use a ruler to draw straight lines."),
    ("eraser", "/ɪˈreɪzə(r)/", "橡皮", "He erased the mistake with an eraser."),
    ("schoolbag", "/ˈskuːlˌbæɡ/", "书包", "My schoolbag is heavy with textbooks."),
    ("notebook", "/ˈnəʊtbʊk/", "笔记本", "I take notes in my English notebook."),
    ("crayon", "/ˈkreɪən/", "蜡笔", "The children colored with bright crayons."),
    ("glue", "/ɡluː/", "胶水", "We used glue to stick the paper together."),
    ("scissors", "/ˈsɪzəz/", "剪刀", "Be careful with the scissors."),
    
    # 家庭成员
    ("father", "/ˈfɑːðə(r)/", "父亲", "My father drives me to school."),
    ("mother", "/ˈmʌðə(r)/", "母亲", "My mother cooks delicious meals."),
    ("brother", "/ˈbrʌðə(r)/", "兄弟", "My younger brother plays football."),
    ("sister", "/ˈsɪstə(r)/", "姐妹", "My sister helps me with homework."),
    ("grandmother", "/ˈɡrænmʌðə(r)/", "祖母", "My grandmother tells wonderful stories."),
    ("grandfather", "/ˈɡrænfɑːðə(r)/", "祖父", "My grandfather grows vegetables in the garden."),
    ("family", "/ˈfæməli/", "家庭", "We have a happy family of four."),
    ("parents", "/ˈpeərənts/", "父母", "My parents work in the city."),
    ("uncle", "/ˈʌŋkl/", "叔叔", "My uncle gave me a birthday present."),
    ("aunt", "/ɑːnt/", "阿姨", "My aunt is a teacher."),
    
    # 学校生活
    ("school", "/skuːl/", "学校", "Our school has a big playground."),
    ("classroom", "/ˈklɑːsruːm/", "教室", "Our classroom is clean and bright."),
    ("teacher", "/ˈtiːtʃə(r)/", "老师", "The English teacher speaks clearly."),
    ("student", "/ˈstjuːdənt/", "学生", "Every student must wear a uniform."),
    ("desk", "/desk/", "书桌", "My desk is near the window."),
    ("chair", "/tʃeə(r)/", "椅子", "Please sit on your chair."),
    ("blackboard", "/ˈblækbɔːd/", "黑板", "The teacher writes on the blackboard."),
    ("lesson", "/ˈlesn/", "课", "We have five lessons every day."),
    ("homework", "/ˈhəʊmwɜːk/", "作业", "I finish my homework before dinner."),
    ("exam", "/ɪɡˈzæm/", "考试", "We have an English exam next week."),
    
    # 颜色
    ("red", "/red/", "红色", "The apple is red."),
    ("blue", "/bluː/", "蓝色", "The sky is blue on a sunny day."),
    ("yellow", "/ˈjeləʊ/", "黄色", "Bananas are yellow."),
    ("green", "/ɡriːn/", "绿色", "Leaves are green in spring."),
    ("white", "/waɪt/", "白色", "Snow is white."),
    ("black", "/blæk/", "黑色", "The cat has black fur."),
    ("pink", "/pɪŋk/", "粉色", "She likes pink dresses."),
    ("orange", "/ˈɒrɪndʒ/", "橙色", "Oranges are orange."),
    ("brown", "/braʊn/", "棕色", "The bear has brown fur."),
    ("purple", "/ˈpɜːpl/", "紫色", "Grapes can be purple."),
    
    # 数字 1-20
    ("one", "/wʌn/", "一", "I have one sister."),
    ("two", "/tuː/", "二", "Two plus two equals four."),
    ("three", "/θriː/", "三", "There are three primary colors."),
    ("four", "/fɔː(r)/", "四", "A square has four sides."),
    ("five", "/faɪv/", "五", "I can count to five in English."),
    ("six", "/sɪks/", "六", "A bee has six legs."),
    ("seven", "/ˈsevn/", "七", "There are seven days in a week."),
    ("eight", "/eɪt/", "八", "An octopus has eight arms."),
    ("nine", "/naɪn/", "九", "A cat has nine lives."),
    ("ten", "/ten/", "十", "I have ten fingers."),
    ("eleven", "/ɪˈlevn/", "十一", "She is eleven years old."),
    ("twelve", "/twelv/", "十二", "There are twelve months in a year."),
    ("thirteen", "/ˌθɜːˈtiːn/", "十三", "Thirteen is considered unlucky."),
    ("fourteen", "/ˌfɔːˈtiːn/", "十四", "Fourteen plus one is fifteen."),
    ("fifteen", "/ˌfɪfˈtiːn/", "十五", "Fifteen minutes is a quarter hour."),
    ("sixteen", "/ˌsɪksˈtiːn/", "十六", "She got her driver's license at sixteen."),
    ("seventeen", "/ˌsevnˈtiːn/", "十七", "Seventeen is a prime number."),
    ("eighteen", "/ˌeɪˈtiːn/", "十八", "You can vote when you're eighteen."),
    ("nineteen", "/ˌnaɪnˈtiːn/", "十九", "Nineteen plus one is twenty."),
    ("twenty", "/ˈtwenti/", "二十", "There are twenty students in our class."),
    
    # 动物
    ("dog", "/dɒɡ/", "狗", "The dog barks at strangers."),
    ("cat", "/kæt/", "猫", "The cat sleeps on the sofa."),
    ("bird", "/bɜːd/", "鸟", "A bird builds a nest in the tree."),
    ("fish", "/fɪʃ/", "鱼", "The fish swims in the pond."),
    ("rabbit", "/ˈræbɪt/", "兔子", "The rabbit has long ears."),
    ("tiger", "/ˈtaɪɡə(r)/", "老虎", "The tiger is a big cat."),
    ("panda", "/ˈpændə/", "熊猫", "Pandas eat bamboo."),
    ("monkey", "/ˈmʌŋki/", "猴子", "Monkeys like to climb trees."),
    ("elephant", "/ˈelɪfənt/", "大象", "Elephants have long trunks."),
    ("lion", "/ˈlaɪən/", "狮子", "The lion is the king of the jungle."),
    
    # 食物与饮料
    ("apple", "/ˈæpl/", "苹果", "An apple a day keeps the doctor away."),
    ("banana", "/bəˈnɑːnə/", "香蕉", "Bananas are rich in potassium."),
    ("orange", "/ˈɒrɪndʒ/", "橙子", "Orange juice is good for health."),
    ("bread", "/bred/", "面包", "We eat bread for breakfast."),
    ("rice", "/raɪs/", "米饭", "Rice is a staple food in Asia."),
    ("cake", "/keɪk/", "蛋糕", "We have cake on birthdays."),
    ("milk", "/mɪlk/", "牛奶", "Drink milk for strong bones."),
    ("water", "/ˈwɔːtə(r)/", "水", "Water is essential for life."),
    ("juice", "/dʒuːs/", "果汁", "I like apple juice."),
    ("egg", "/eɡ/", "鸡蛋", "Eggs are a good source of protein."),
    
    # 天气与季节
    ("sunny", "/ˈsʌni/", "晴朗的", "It's sunny today, let's go out."),
    ("rainy", "/ˈreɪni/", "下雨的", "Take an umbrella on a rainy day."),
    ("windy", "/ˈwɪndi/", "有风的", "It's too windy to fly a kite."),
    ("cloudy", "/ˈklaʊdi/", "多云的", "The sky is cloudy today."),
    ("hot", "/hɒt/", "热的", "Summer is hot and sunny."),
    ("cold", "/kəʊld/", "冷的", "Winter is cold and snowy."),
    ("warm", "/wɔːm/", "温暖的", "Spring is warm and pleasant."),
    ("cool", "/kuːl/", "凉爽的", "Autumn is cool and dry."),
    ("spring", "/sprɪŋ/", "春天", "Flowers bloom in spring."),
    ("summer", "/ˈsʌmə(r)/", "夏天", "We go swimming in summer."),
    ("autumn", "/ˈɔːtəm/", "秋天", "Leaves fall in autumn."),
    ("winter", "/ˈwɪntə(r)/", "冬天", "It snows in winter."),
    
    # 身体部位
    ("head", "/hed/", "头", "I have a headache."),
    ("face", "/feɪs/", "脸", "Wash your face every morning."),
    ("eye", "/aɪ/", "眼睛", "She has beautiful blue eyes."),
    ("ear", "/ɪə(r)/", "耳朵", "Rabbits have long ears."),
    ("nose", "/nəʊz/", "鼻子", "My nose is running."),
    ("mouth", "/maʊθ/", "嘴", "Close your mouth when chewing."),
    ("hand", "/hænd/", "手", "Raise your hand to ask a question."),
    ("foot", "/fʊt/", "脚", "I hurt my foot playing football."),
    ("arm", "/ɑːm/", "胳膊", "He broke his arm in an accident."),
    ("leg", "/leɡ/", "腿", "The table has four legs."),
    
    # 动词（基础）
    ("run", "/rʌn/", "跑", "I run fast in the race."),
    ("jump", "/dʒʌmp/", "跳", "The kangaroo can jump high."),
    ("swim", "/swɪm/", "游泳", "Fish swim in the water."),
    ("eat", "/iːt/", "吃", "We eat three meals a day."),
    ("drink", "/drɪŋk/", "喝", "Drink water when you're thirsty."),
    ("read", "/riːd/", "读", "I read a book every night."),
    ("write", "/raɪt/", "写", "Write your name on the paper."),
    ("play", "/pleɪ/", "玩", "Children play in the park."),
    ("sing", "/sɪŋ/", "唱", "Birds sing in the morning."),
    ("dance", "/dɑːns/", "跳舞", "She loves to dance to music."),
    
    # 形容词
    ("big", "/bɪɡ/", "大的", "The elephant is big."),
    ("small", "/smɔːl/", "小的", "The mouse is small."),
    ("tall", "/tɔːl/", "高的", "Basketball players are tall."),
    ("short", "/ʃɔːt/", "矮的", "I am shorter than my brother."),
    ("happy", "/ˈhæpi/", "快乐的", "I feel happy when I play."),
    ("sad", "/sæd/", "悲伤的", "He is sad because he lost his toy."),
    ("good", "/ɡʊd/", "好的", "She is a good student."),
    ("bad", "/bæd/", "坏的", "Eating too much candy is bad for teeth."),
    ("fast", "/fɑːst/", "快的", "The cheetah is the fastest animal."),
    ("slow", "/sləʊ/", "慢的", "The turtle is very slow."),
]

# 确保目录存在
os.makedirs("data/单词本", exist_ok=True)

# 写入CSV文件
csv_file = "data/单词本/基础词库.csv"
with open(csv_file, "w", newline="", encoding="utf-8-sig") as f:
    writer = csv.writer(f)
    # 写入标题行
    writer.writerow(["word", "phonetic", "meaning", "example"])
    # 写入单词数据
    for word, phonetic, meaning, example in word_list:
        writer.writerow([word, phonetic, meaning, example])

print(f"已生成单词库CSV文件: {csv_file}")
print(f"单词数量: {len(word_list)}")