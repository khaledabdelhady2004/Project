(function(){
    // ---------- 50 BOOKS DATABASE WITH EXTENDED DESCRIPTIONS ----------
 // ---------- 50 BOOKS DATABASE WITH EXTENDED DESCRIPTIONS ----------
    const books = [
        // Arabic Novels & Literature (existing, descriptions expanded)
        { id:1, titleEn:'You Thought You Escaped', titleAr:'تظن أنك نجوت', author:'Mohamed Sadek / محمد صادق', category:'arabic novel', price:95, coverImage:'image/42.jpeg', year:2020, isbn:'978-977-08-4100-7', descEn:'A gripping psychological thriller that keeps you on the edge of your seat. After a tragic accident, a young man starts receiving mysterious messages suggesting that someone knows his darkest secret. As the past catches up with him, he must uncover the truth before it destroys his life. A bestseller at the Cairo Book Fair.', descAr:'رواية إثارة نفسية مشوقة تبقيك على حافة مقعدك. بعد حادث مأساوي، يبدأ شاب في تلقي رسائل غامضة توحي بأن شخصاً ما يعرف سره المظلم. بينما يلاحقه الماضي، يجب عليه كشف الحقيقة قبل أن تدمر حياته. الأكثر مبيعاً في معرض الكتاب.' },
        { id:2, titleEn:'Your Psychological Complexes Are Your Eternal Prison', titleAr:'عقدك النفسية هي سجنك الأبدي', author:'Yousef Al-Hassan / يوسف الحسن', category:'psychology arabic', price:130, coverImage:'image/41.jpg', year:2022, isbn:'978-977-86-7100-3', descEn:'A profound exploration of how deep-seated psychological complexes shape our choices, relationships, and self-image. Al-Hassan draws on real case studies to reveal how childhood wounds create invisible prisons, and offers a path to liberation through self-awareness and cognitive restructuring. It is a practical guide to reclaiming one’s life.', descAr:'استكشاف عميق لكيفية تشكيل العقد النفسية العميقة لخياراتنا وعلاقاتنا وصورتنا الذاتية. يستند الحسن إلى دراسات حالة حقيقية ليكشف كيف تخلق جروح الطفولة سجوناً غير مرئية، ويقدم طريقاً إلى التحرر من خلال الوعي الذاتي وإعادة الهيكلة المعرفية. دليل عملي لاستعادة الحياة.' },
        { id:3, titleEn:'Palace Walk', titleAr:'بين القصرين', author:'Naguib Mahfouz / نجيب محفوظ', category:'arabic novel', price:130, coverImage:'image/3.jpeg', year:1956, isbn:'978-977-08-0650-1', descEn:'The first volume of the Nobel Prize-winning Cairo Trilogy introduces the Abd al-Jawad family living in colonial Cairo. Mahfouz brilliantly captures the tensions between tradition and modernity, patriarchal authority, and the awakening of political consciousness. The novel offers an intimate portrait of Egyptian society at the dawn of the 20th century.', descAr:'الجزء الأول من ثلاثية القاهرة الحائزة على نوبل يقدم عائلة عبد الجواد التي تعيش في القاهرة الاستعمارية. يلتقط محفوظ ببراعة التوترات بين التقاليد والحداثة والسلطة الأبوية وصحو الوعي السياسي. تقدم الرواية صورة حميمة للمجتمع المصري في مطلع القرن العشرين.' },
        { id:4, titleEn:'Season of Migration to the North', titleAr:'موسم الهجرة إلى الشمال', author:'Tayeb Salih / الطيب صالح', category:'arabic novel', price:80, coverImage:'image/4.jpg', year:1966, isbn:'978-0-14-118720-4', descEn:'A post-colonial masterpiece that explores the clash between East and West through the story of a Sudanese man returning from England. It delves into identity, sexuality, and the psychological aftermath of colonialism. Widely regarded as one of the most important Arabic novels of the 20th century.', descAr:'تحفة ما بعد الاستعمار تستكشف الصدام بين الشرق والغرب من خلال قصة رجل سوداني عائد من إنجلترا. تتعمق في الهوية والجنس والتداعيات النفسية للاستعمار. تعتبر على نطاق واسع واحدة من أهم الروايات العربية في القرن العشرين.' },

        { id:5, titleEn:'The Yacoubian Building', titleAr:'عمارة يعقوبيان', author:'Alaa Al Aswany / علاء الأسواني', category:'egyptian novel', price:110, coverImage:'image/5.jpeg', year:2002, isbn:'978-977-08-0730-3', descEn:'Set in a once-luxurious downtown Cairo apartment building, this bestseller paints a vivid fresco of modern Egyptian society. Through the interconnected lives of its diverse residents, Al Aswany exposes corruption, sexual repression, religious extremism, and the shattered dreams of ordinary Egyptians. It became a cultural phenomenon and was adapted into an acclaimed film.', descAr:'تدور أحداثها في عمارة وسط القاهرة كانت فاخرة فيما مضى، وترسم هذه الرواية الأكثر مبيعاً لوحة جدارية حية للمجتمع المصري الحديث. من خلال الحياة المتشابكة لسكانها المتنوعين، يكشف الأسواني عن الفساد والقمع الجنسي والتطرف الديني والأحلام المحطمة للمصريين العاديين. أصبحت ظاهرة ثقافية وتحولت إلى فيلم نال استحساناً.' },
       { id:6, titleEn:'The Young King and Other Stories', titleAr:'الملك الشاب وقصص أخرى', author:'Oscar Wilde / أوسكار وايلد', category:'english novel', price:105, coverImage:'image/43.jpg', year:1888, isbn:'978-0-14-132786-9', descEn:'A charming collection of Wilde’s fairy tales, including "The Young King," "The Happy Prince," and "The Nightingale and the Rose." Behind their whimsical surfaces lie profound reflections on beauty, sacrifice, and social justice. These stories delight both children and adults with their elegant prose and moral depth.', descAr:'مجموعة ساحرة من حكايات وايلد الخيالية، بما في ذلك "الملك الشاب" و"الأمير السعيد" و"العندليب والوردة". وراء أسطحها الخيالية تكمن تأملات عميقة في الجمال والتضحية والعدالة الاجتماعية. تبهج هذه القصص الأطفال والكبار بنثرها الأنيق وعمقها الأخلاقي.' },
        { id:7, titleEn:'The Harafish', titleAr:'الحرافيش', author:'Naguib Mahfouz / نجيب محفوظ', category:'arabic novel', price:140, coverImage:'image/7.jpeg', year:1977, isbn:'978-977-08-0651-2', descEn:'An epic family saga spanning several generations in a Cairo alley. Mahfouz chronicles the rise and fall of the al-Nagi family, blending elements of myth, realism, and philosophy. It explores themes of power, justice, and the cyclical nature of history, standing as one of the author’s most ambitious works.', descAr:'ملحمة عائلية تمتد عبر عدة أجيال في حارة قاهرية. يؤرخ نجيب محفوظ صعود وسقوط عائلة الناجي، مازجاً بين الأسطورة والواقعية والفلسفة. تستكشف موضوعات السلطة والعدالة والطبيعة الدورية للتاريخ، وتقف كأحد أكثر أعمال المؤلف طموحاً.' },
        { id:8, titleEn:'Return of the Spirit', titleAr:'عودة الروح', author:'Tawfiq al-Hakim / توفيق الحكيم', category:'egyptian novel', price:85, coverImage:'image/8.jpeg', year:1933, isbn:'978-977-08-1234-5', descEn:'Considered the first great Egyptian novel, it captures the spirit of the 1919 Revolution through a young man living with his uncles in a crowded household. The novel blends romantic idealism with nationalist fervor, and its title became synonymous with the revival of Egyptian identity. Al-Hakim’s groundbreaking work paved the way for modern Arabic theater.', descAr:'تُعتبر أول رواية مصرية عظيمة، وتجسد روح ثورة 1919 من خلال شاب يعيش مع أعمامه في منزل مزدحم. تمتزج الرواية بين المثالية الرومانسية والحماسة الوطنية، وأصبح عنوانها مرادفاً لإحياء الهوية المصرية. مهد عمل الحكيم الرائد الطريق للمسرح العربي الحديث.' },
        { id:9, titleEn:'Zaat', titleAr:'ذات', author:'Sonallah Ibrahim / صنع الله إبراهيم', category:'egyptian novel', price:95, coverImage:'image/9.jpeg', year:1992, isbn:'978-977-08-1357-1', descEn:'A satirical and poignant novel following the life of Zaat, an ordinary Egyptian woman, against the backdrop of Egypt’s political upheavals from the 1950s to the 1990s. Ibrahim uses newspaper clippings as a counterpoint to Zaat’s personal struggles, creating a biting critique of state propaganda and societal decay.', descAr:'رواية ساخرة ومؤثرة تتابع حياة ذات، امرأة مصرية عادية، على خلفية الاضطرابات السياسية في مصر من الخمسينات إلى التسعينات. يستخدم إبراهيم قصاصات الصحف كنقطة مقابلة لصراعات ذات الشخصية، ليخلق نقداً لاذعاً لدعاية الدولة والانحلال المجتمعي.' },
        { id:10, titleEn:'The Thief and the Dogs', titleAr:'اللص والكلاب', author:'Naguib Mahfouz / نجيب محفوظ', category:'arabic novel', price:75, coverImage:'image/10.jpg', year:1961, isbn:'978-0-385-26462-9', descEn:'A psychological thriller about Said Mahran, a thief released from prison seeking revenge on those who betrayed him. Mahfouz draws on existentialist themes, exploring alienation, justice, and the futility of vengeance. The stream-of-consciousness narrative makes it a landmark in modern Arabic fiction.', descAr:'رواية إثارة نفسية عن سعيد مهران، لص خرج من السجن يسعى للانتقام ممن خانوه. يستند محفوظ إلى موضوعات وجودية، مستكشفاً الاغتراب والعدالة وعبثية الانتقام. السرد بتيار الوعي يجعلها علامة بارزة في الخيال العربي الحديث.' },

        // English & International Novels
        { id:11, titleEn:'1984', titleAr:'1984', author:'George Orwell / جورج أورويل', category:'english novel', price:130, coverImage:'image/download (7).jpeg', year:1949, isbn:'978-0-452-28423-4', descEn:'Orwell’s terrifying vision of a totalitarian future where Big Brother watches everything has become one of the most influential dystopian novels ever written. It follows Winston Smith as he rebels against a regime that controls language, history, and even thought. The novel remains a chilling warning about surveillance, propaganda, and the erosion of truth.', descAr:'أصبحت رؤية أورويل المرعبة لمستقبل شمولي حيث يراقب الأخ الأكبر كل شيء واحدة من أكثر الروايات الديستوبية تأثيراً على الإطلاق. تتابع وينستون سميث وهو يتمرد على نظام يتحكم في اللغة والتاريخ وحتى الفكر. تظل الرواية تحذيراً مخيفاً من المراقبة والدعاية وتآكل الحقيقة.' },
        { id:12, titleEn:'To Kill a Mockingbird', titleAr:'أن تقتل طائراً محاكياً', author:'Harper Lee / هاربر لي', category:'english novel', price:120, coverImage:'image/12.jpeg', year:1960, isbn:'978-0-06-112008-4', descEn:'Set in the racially divided Alabama of the 1930s, this beloved American classic revolves around Scout Finch as her father, Atticus, defends a Black man unjustly accused of a crime. Through the innocence of childhood, Lee explores themes of prejudice, empathy, and moral integrity. It won the Pulitzer Prize and has touched generations of readers worldwide.', descAr:'تدور أحداثها في ألاباما المقسمة عرقياً في الثلاثينات، وتدور هذه الرواية الأمريكية المحبوبة حول سكاوت فينش حيث يدافع والدها أتيكوس عن رجل أسود متهم ظلماً. من خلال براءة الطفولة، تستكشف لي موضوعات التحيز والتعاطف والنزاهة الأخلاقية. فازت بجائزة بوليتزر ولمست أجيالاً من القراء حول العالم.' },
        { id:13, titleEn:'Pride and Prejudice', titleAr:'كبرياء وتحامل', author:'Jane Austen / جاين أوستن', category:'english novel', price:100, coverImage:'image/13.jpeg', year:1813, isbn:'978-0-14-143951-8', descEn:'Austen’s timeless romantic comedy follows the headstrong Elizabeth Bennet as she navigates issues of class, marriage, and morality in Regency England. Her verbal sparring with the aloof Mr. Darcy is one of the most celebrated love stories in literature. With its sharp social commentary and unforgettable characters, the novel remains endlessly popular.', descAr:'تتابع كوميديا أوستن الرومانسية الخالدة إليزابيث بينيت العنيدة وهي تتنقل في قضايا الطبقة والزواج والأخلاق في إنجلترا الوصاية. مشاداتها الكلامية مع السيد دارسي المنعزل هي واحدة من أكثر قصص الحب شهرة في الأدب. بتعليقها الاجتماعي الحاد وشخصياتها التي لا تُنسى، تظل الرواية شعبية بلا حدود.' },
        { id:14, titleEn:'The Great Gatsby', titleAr:'غاتسبي العظيم', author:'F. Scott Fitzgerald / فرنسيس سكوت فيتزجيرالد', category:'english novel', price:110, coverImage:'image/14.jpg', year:1925, isbn:'978-0-7432-7356-5', descEn:'Fitzgerald’s glittering novel of the Jazz Age captures the decadence and disillusionment of the American Dream. Through the enigmatic Jay Gatsby and his obsession with Daisy Buchanan, the story reveals the emptiness behind wealth and ambition. It is a lyrical masterpiece that continues to define an era.', descAr:'تلتقط رواية فيتزجيرالد البراقة لعصر الجاز الانحطاط وخيبة الأمل في الحلم الأمريكي. من خلال جاي غاتسبي الغامض وهوسه بديزي بوكانان، تكشف القصة الفراغ الكامن وراء الثروة والطموح. إنها تحفة غنائية لا تزال تحدد حقبة كاملة.' },
        { id:15, titleEn:'One Hundred Years of Solitude', titleAr:'مئة عام من العزلة', author:'Gabriel García Márquez / غابرييل غارسيا ماركيز', category:'english novel', price:150, coverImage:'image/15.jpg', year:1967, isbn:'978-0-06-088328-7', descEn:'The seminal work of magical realism, this multi-generational epic tells the story of the Buendía family in the mythical town of Macondo. Márquez blends the miraculous with the mundane, weaving a rich tapestry of love, war, and destiny. It won the Nobel Prize and transformed world literature.', descAr:'العمل المؤسس للواقعية السحرية، تروي هذه الملحمة متعددة الأجيال قصة عائلة بوينديا في بلدة ماكوندو الأسطورية. يمزج ماركيز بين المعجزات والمألوف، ناسجاً نسيجاً غنياً من الحب والحرب والقدر. فازت بجائزة نوبل وحولت الأدب العالمي.' },

        // Psychology & Self-Help (descriptions expanded)
        { id:16, titleEn:'Thinking, Fast and Slow', titleAr:'التفكير، السريع والبطيء', author:'Daniel Kahneman / دانيال كانيمان', category:'psychology english', price:180, coverImage:'image/download (3).jpeg', year:2011, isbn:'978-0-374-53355-7', descEn:'Nobel laureate Kahneman reveals the two systems that drive our thinking: the fast, intuitive System 1 and the slow, deliberate System 2. He explains how cognitive biases and heuristics shape our decisions, from everyday choices to high-stakes judgments. This groundbreaking book will change the way you understand your mind and behavior.', descAr:'يكشف كانيمان الحائز على نوبل عن النظامين اللذين يحركان تفكيرنا: النظام الأول السريع والحدسي، والنظام الثاني البطيء والمتعمد. يشرح كيف تشكل التحيزات المعرفية والاستدلالات قراراتنا، من الخيارات اليومية إلى الأحكام المصيرية. سيغير هذا الكتاب الرائد طريقتك في فهم عقلك وسلوكك.' },
        { id:17, titleEn:'Exit from the Text', titleAr:'الخروج عن النص', author:'Dr. Mohamed Taha / د. محمد طه', category:'psychology arabic', price:110, coverImage:'image/download (4).jpeg', year:2018, isbn:'978-977-65-4321-0', descEn:'In this bestselling Arabic psychology book, Dr. Mohamed Taha helps readers break free from the limiting narratives imposed by family, society, and past experiences. Through real-life examples and practical therapeutic exercises, he guides you toward rewriting your life script and achieving true psychological freedom.', descAr:'في كتاب علم النفس العربي الأكثر مبيعاً، يساعد د. محمد طه القراء على التحرر من الروايات المقيدة التي تفرضها الأسرة والمجتمع والتجارب السابقة. من خلال أمثلة واقعية وتمارين علاجية عملية، يرشدك نحو إعادة كتابة نص حياتك وتحقيق الحرية النفسية الحقيقية.' },
        { id:18, titleEn:'The Subtle Art of Not Giving a F*ck', titleAr:'فن اللامبالاة', author:'Mark Manson / مارك مانسون', category:'psychology english', price:150, coverImage:'image/18.jpeg', year:2016, isbn:'978-0-06-245771-4', descEn:'Manson delivers a blunt and humorous antidote to the self-help industry, arguing that true happiness comes from embracing our limitations and accepting that life is full of problems. He encourages readers to care deeply about only what truly matters. This counterintuitive approach has resonated with millions worldwide.', descAr:'يقدم مانسون ترياقاً صريحاً وروح الدعابة لصناعة المساعدة الذاتية، مجادلاً بأن السعادة الحقيقية تأتي من تقبل حدودنا وقبول أن الحياة مليئة بالمشاكل. يشجع القراء على الاهتمام العميق فقط بما يهم حقاً. لاقى هذا النهج غير البديهي صدى لدى الملايين حول العالم.' },
        { id:19, titleEn:'Atomic Habits', titleAr:'العادات الذرية', author:'James Clear / جيمس كلير', category:'psychology english', price:170, coverImage:'image/19.jpeg', year:2018, isbn:'978-0-7352-1129-2', descEn:'James Clear presents a proven framework for building good habits and breaking bad ones based on four simple laws. He emphasizes the power of tiny, incremental changes that compound into remarkable results over time. Packed with practical strategies and inspiring stories, it is a must-read for anyone seeking personal growth.', descAr:'يقدم جيمس كلير إطاراً مثبتاً لبناء عادات جيدة وكسر العادات السيئة بناءً على أربعة قوانين بسيطة. يؤكد على قوة التغييرات الصغيرة التدريجية التي تتراكم إلى نتائج مذهلة مع مرور الوقت. مليء بالاستراتيجيات العملية والقصص الملهمة، إنه كتاب لا غنى عنه لكل من يسعى للنمو الشخصي.' },
        { id:20, titleEn:'Letting Go', titleAr:'السماح بالرحيل', author:'Dr. Yasser Abdel Aziz / د. ياسر عبد العزيز', category:'psychology arabic', price:95, coverImage:'image/download.jpeg', year:2020, isbn:'978-977-86-7001-3', descEn:'Dr. Yasser Abdel Aziz offers a compassionate guide to releasing emotional pain, fear, and anxiety. Drawing on cognitive behavioral therapy and spiritual insights, the book provides practical steps to cultivate resilience, self-compassion, and inner calm. It encourages readers to let go of what no longer serves them.', descAr:'يقدم د. ياسر عبد العزيز دليلاً رحيماً للتخلص من الألم العاطفي والخوف والقلق. بالاستناد إلى العلاج السلوكي المعرفي والرؤى الروحية، يقدم الكتاب خطوات عملية لتنمية المرونة والتعاطف مع الذات والهدوء الداخلي. يشجع القراء على التخلي عما لم يعد يخدمهم.' },
        { id:21, titleEn:'The Power of Now', titleAr:'قوة الآن', author:'Eckhart Tolle / إيكهارت تول', category:'psychology english', price:140, coverImage:'image/21.jpeg', year:1997, isbn:'978-1-57731-480-6', descEn:'Tolle’s spiritual classic teaches the importance of living fully in the present moment as a path to enlightenment and freedom from suffering. He explains how identification with the mind creates anxiety and pain, and offers simple practices to access the stillness within. It has transformed the spiritual lives of millions.', descAr:'يعلمنا كتاب تول الكلاسيكي الروحي أهمية العيش الكامل في اللحظة الحالية كطريق إلى التنوير والتحرر من المعاناة. يشرح كيف أن التماهي مع العقل يخلق القلق والألم، ويقدم ممارسات بسيطة للوصول إلى السكون الداخلي. لقد غير الحياة الروحية للملايين.' },

        // Science & History
        { id:22, titleEn:'A Brief History of Time', titleAr:'تاريخ موجز للزمن', author:'Stephen Hawking / ستيفن هوكينج', category:'science english', price:200, coverImage:'image/download (5).jpeg', year:1988, isbn:'978-0-553-38016-3', descEn:'Hawking’s groundbreaking bestseller takes readers from the Big Bang to black holes, exploring the nature of time, space, and the universe in language accessible to the general public. He demystifies complex concepts like quantum mechanics and relativity, sparking a lifelong curiosity about the cosmos in millions of readers.', descAr:'يأخذ كتاب هوكينج الرائد الأكثر مبيعاً القراء من الانفجار العظيم إلى الثقوب السوداء، مستكشفاً طبيعة الزمان والمكان والكون بلغة في متناول العامة. يزيل الغموض عن المفاهيم المعقدة مثل ميكانيكا الكم والنسبية، مما أشعل فضولاً دائماً حول الكون لدى ملايين القراء.' },
        { id:23, titleEn:'Sapiens', titleAr:'العاقل', author:'Yuval Noah Harari / يوفال نوح هراري', category:'science english', price:210, coverImage:'image/download (9).jpeg', year:2014, isbn:'978-0-06-231611-0', descEn:'Harari surveys the entire history of Homo sapiens from the Stone Age to the 21st century, examining how we became the dominant species on Earth. He explores the roles of language, money, empires, and religion in shaping human societies. A thought-provoking and sweeping narrative that challenges our fundamental assumptions.', descAr:'يستعرض هراري تاريخ الإنسان العاقل بأكمله من العصر الحجري إلى القرن الحادي والعشرين، مفحصاً كيف أصبحنا النوع المهيمن على الأرض. يستكشف أدوار اللغة والمال والإمبراطوريات والدين في تشكيل المجتمعات البشرية. سرد شامل ومثير للتفكير يتحدى افتراضاتنا الأساسية.' },
        { id:24, titleEn:'Muqaddimah Ibn Khaldun', titleAr:'مقدمة ابن خلدون', author:'Ibn Khaldun / ابن خلدون', category:'arabic science', price:150, coverImage:'image/download (8).jpeg', year:1377, isbn:'978-0-691-16628-5', descEn:'Written in the 14th century, this monumental work is considered the first serious attempt at a philosophy of history and sociology. Ibn Khaldun laid the foundations of modern economics and social sciences, analyzing the rise and fall of civilizations with remarkable insight. It remains a cornerstone of intellectual history.', descAr:'كُتبت في القرن الرابع عشر، تعتبر هذه الموسوعة أول محاولة جادة لفلسفة التاريخ وعلم الاجتماع. وضع ابن خلدون أسس الاقتصاد الحديث والعلوم الاجتماعية، محللاً صعود وسقوط الحضارات برؤية ثاقبة. لا تزال حجر الزاوية في التاريخ الفكري.' },
        { id:25, titleEn:'The Selfish Gene', titleAr:'الجين الأناني', author:'Richard Dawkins / ريتشارد دوكينز', category:'science english', price:160, coverImage:'image/25.jpeg', year:1976, isbn:'978-0-19-929115-1', descEn:'Dawkins revolutionized biology by proposing that genes, not organisms, are the fundamental units of natural selection. He explains complex evolutionary concepts in an engaging, accessible manner, and introduces the influential idea of memes. This classic remains essential reading for understanding evolution.', descAr:'أحدث دوكينز ثورة في علم الأحياء باقتراحه أن الجينات، وليس الكائنات الحية، هي الوحدات الأساسية للانتخاب الطبيعي. يشرح مفاهيم التطور المعقدة بطريقة جذابة وسهلة، ويقدم فكرة الميمات المؤثرة. لا يزال هذا الكتاب الكلاسيكي ضرورياً لفهم التطور.' },
        { id:26, titleEn:'The Origin of Species', titleAr:'أصل الأنواع', author:'Charles Darwin / تشارلز داروين', category:'science english', price:120, coverImage:'image/26.jpeg', year:1859, isbn:'978-0-451-52906-2', descEn:'Darwin’s landmark work introduced the scientific theory of evolution by natural selection, forever changing our understanding of the natural world. Despite its age, the book remains remarkably readable and persuasive, laying out evidence from geology, biology, and his own observations. A true cornerstone of modern science.', descAr:'قدم عمل داروين البارز النظرية العلمية للتطور بالانتخاب الطبيعي، مغيّراً إلى الأبد فهمنا للعالم الطبيعي. على الرغم من قدمه، يظل الكتاب مقروءاً ومقنعاً بشكل ملحوظ، عارضاً أدلة من الجيولوجيا والبيولوجيا وملاحظاته الشخصية. حجر زاوية حقيقي للعلم الحديث.' },
        { id:27, titleEn:'Egypt’s Road to Jerusalem', titleAr:'طريق مصر إلى القدس', author:'Dr. Saad Eddin Ibrahim / د. سعد الدين إبراهيم', category:'arabic science', price:100, coverImage:'image/27.jpeg', year:1995, isbn:'978-977-227-112-4', descEn:'A detailed historical analysis of Egypt’s diplomatic and political journey regarding the Palestinian cause. Dr. Ibrahim examines pivotal events from the 1948 war to the Oslo Accords, shedding light on Egypt’s strategic calculations and its role in shaping Middle Eastern politics.', descAr:'تحليل تاريخي مفصل لرحلة مصر الدبلوماسية والسياسية تجاه القضية الفلسطينية. يفحص د. إبراهيم الأحداث المحورية من حرب 1948 إلى اتفاقيات أوسلو، مسلطاً الضوء على حسابات مصر الاستراتيجية ودورها في تشكيل سياسات الشرق الأوسط.' },
        { id:28, titleEn:'Behave', titleAr:'تصرف', author:'Robert Sapolsky / روبرت سابولسكي', category:'science english', price:190, coverImage:'image/28.jpg', year:2017, isbn:'978-0-09-957506-5', descEn:'Sapolsky examines the biological underpinnings of human behavior, from neurons and hormones to evolution and culture. He asks why we do the things we do, exploring everything from violence to altruism with wit and clarity. It is a monumental and fascinating tour of the science of being human.', descAr:'يفحص سابولسكي الأسس البيولوجية للسلوك البشري، من الخلايا العصبية والهرمونات إلى التطور والثقافة. يسأل لماذا نفعل ما نفعله، مستكشفاً كل شيء من العنف إلى الإيثار بذكاء ووضوح. إنها جولة ضخمة ورائعة في علم أن تكون إنساناً.' },

        // More Arabic Literature
        { id:29, titleEn:'Quiet Talks', titleAr:'حديث هادئ', author:'Mustafa Lutfi al-Manfaluti / مصطفى لطفي المنفلوطي', category:'arabic novel', price:65, coverImage:'image/29.jpeg', year:1912, isbn:'978-977-14-1235-1', descEn:'A collection of sentimental short stories and philosophical meditations that exemplify the romantic school in early 20th-century Arabic literature. Al-Manfaluti’s elegant prose touches on love, loss, and social injustice, leaving a profound emotional impact on generations of Arab readers.', descAr:'مجموعة قصص قصيرة عاطفية وتأملات فلسفية تجسد المدرسة الرومانسية في الأدب العربي في أوائل القرن العشرين. نثر المنفلوطي الأنيق يتناول الحب والفقد والظلم الاجتماعي، تاركاً أثراً عاطفياً عميقاً لدى أجيال من القراء العرب.' },
        { id:30, titleEn:'The Days', titleAr:'الأيام', author:'Taha Hussein / طه حسين', category:'arabic novel', price:110, coverImage:'image/30.jpeg', year:1929, isbn:'978-977-08-0652-3', descEn:'The autobiography of the blind Egyptian intellectual Taha Hussein, chronicling his childhood in a poor village and his relentless pursuit of education against all odds. It is both a personal testimony and a portrait of rural Egypt, celebrated for its lyrical style and humanism.', descAr:'السيرة الذاتية للمفكر المصري الكفيف طه حسين، تؤرخ طفولته في قرية فقيرة وسعيه الدؤوب نحو التعليم رغم كل الصعاب. إنها شهادة شخصية وصورة للريف المصري، يُحتفى بها لأسلوبها الغنائي وإنسانيتها.' },
        { id:31, titleEn:'The Bleeding of the Stone', titleAr:'نزيف الحجر', author:'Ibrahim al-Koni / إبراهيم الكوني', category:'arabic novel', price:88, coverImage:'image/31.jpeg', year:1990, isbn:'978-0-292-70482-7', descEn:'A mystical novel set in the vast Libyan desert, where a shepherd and his goats confront the encroachment of modernity and the desecration of ancient rock paintings. Al-Koni explores the tension between tradition and modernization, and the spiritual cost of losing connection with nature.', descAr:'رواية صوفية تدور في الصحراء الليبية الشاسعة، حيث يواجه راعٍ وقطيعه زحف الحداثة وتدنيس اللوحات الصخرية القديمة. يستكشف الكوني التوتر بين التقاليد والتحديث، والتكلفة الروحية لفقدان الصلة بالطبيعة.' },
        { id:32, titleEn:'The Secret Life of Saeed the Pessoptimist', titleAr:'المتشائل', author:'Emile Habibi / إميل حبيبي', category:'arabic novel', price:78, coverImage:'image/32.jpg', year:1974, isbn:'978-0-940367-22-0', descEn:'A satirical masterpiece about Saeed, a Palestinian who remains in his homeland after 1948 and becomes an unwitting collaborator. Habibi uses black humor and irony to critique the absurdities of occupation and the complexities of Palestinian identity.', descAr:'تحفة ساخرة عن سعيد، فلسطيني يبقى في وطنه بعد عام 1948 ويصبح متعاوناً دون قصد. يستخدم حبيبي الفكاهة السوداء والسخرية لنقد عبثية الاحتلال وتعقيدات الهوية الفلسطينية.' },
        { id:33, titleEn:'Girls of Riyadh', titleAr:'بنات الرياض', author:'Rajaa Alsanea / رجاء الصانع', category:'arabic novel', price:90, coverImage:'image/33.jpg', year:2005, isbn:'978-0-14-311229-3', descEn:'A modern Saudi novel told through emails, revealing the secret lives of four young women navigating love, friendship, and societal expectations in Riyadh. It caused a sensation for its frank portrayal of women’s desires and struggles in a conservative society.', descAr:'رواية سعودية حديثة تُروى عبر رسائل البريد الإلكتروني، تكشف الحياة السرية لأربع شابات يخضن تجارب الحب والصداقة والتوقعات الاجتماعية في الرياض. أثارت ضجة لتصويرها الصريح لرغبات النساء ونضالهن في مجتمع محافظ.' },
        { id:34, titleEn:'The Bamboo Stalk', titleAr:'ساق البامبو', author:'Saud Alsanousi / سعود السنعوسي', category:'arabic novel', price:85, coverImage:'image/34.jpg', year:2012, isbn:'978-977-14-4810-0', descEn:'Winner of the International Prize for Arabic Fiction, this novel follows José, the son of a Kuwaiti father and a Filipino mother, as he searches for identity and belonging in Kuwait. It confronts prejudice, class, and the meaning of home, highlighting the struggles of migrant workers.', descAr:'الفائزة بالجائزة العالمية للرواية العربية، تتابع خوسيه، ابن أب كويتي وأم فلبينية، في بحثه عن الهوية والانتماء في الكويت. تواجه التحيز والطبقة ومعنى الوطن، مسلطة الضوء على نضالات العمال المهاجرين.' },
        { id:35, titleEn:'Leaves of Narcissus', titleAr:'أوراق النرجس', author:'Somaya Ramadan / سمية رمضان', category:'arabic novel', price:72, coverImage:'image/35.jpg', year:2001, isbn:'978-977-01-7892-0', descEn:'A daring experimental novel that delves into mental illness and female identity through the fragmented narrative of an Egyptian woman. Ramadan’s poetic and unconventional style blurs the boundaries between dream and reality, earning her the Naguib Mahfouz Medal for Literature.', descAr:'رواية تجريبية جريئة تغوص في المرض النفسي والهوية الأنثوية من خلال السرد المتشظي لامرأة مصرية. أسلوب رمضان الشعري وغير التقليدي يطمس الحدود بين الحلم والواقع، مما أكسبها جائزة نجيب محفوظ للأدب.' },

        // More English / Translated Novels
        { id:36, titleEn:'The Kite Runner', titleAr:'عداء الطائرة الورقية', author:'Khaled Hosseini / خالد حسيني', category:'english novel', price:140, coverImage:'image/36.png', year:2003, isbn:'978-1-59448-000-3', descEn:'A heart-wrenching tale of friendship and betrayal set against the backdrop of Afghanistan’s turbulent history. Amir and Hassan’s childhood bond is shattered by a horrific event, and the novel traces Amir’s path to redemption decades later. It became an international bestseller and a beloved modern classic.', descAr:'حكاية مفجعة عن الصداقة والخيانة على خلفية تاريخ أفغانستان المضطرب. تتحطم رابطة الطفولة بين أمير وحسن بسبب حدث مروع، وتتتبع الرواية طريق أمير إلى الخلاص بعد عقود. أصبحت من أكثر الكتب مبيعاً عالمياً وكلاسيكية حديثة محبوبة.' },
        { id:37, titleEn:'Norwegian Wood', titleAr:'الخشب النرويجي', author:'Haruki Murakami / هاروكي موراكامي', category:'english novel', price:125, coverImage:'image/37.jpg', year:1987, isbn:'978-0-375-70402-4', descEn:'A nostalgic story of love and loss set in 1960s Tokyo, following Toru Watanabe as he navigates relationships with two very different women. Murakami captures the melancholy of youth, mental illness, and the longing for human connection with his signature surreal touch.', descAr:'قصة حب وفقد تثير الحنين في طوكيو الستينات، تتابع تورو واتانابي وهو يتنقل في علاقاته مع امرأتين مختلفتين تماماً. يلتقط موراكامي كآبة الشباب والمرض النفسي والتوق للاتصال البشري بلمسته السريالية المميزة.' },
        { id:38, titleEn:'The Alchemist', titleAr:'الخيميائي', author:'Paulo Coelho / باولو كويلو', category:'english novel', price:95, coverImage:'image/38.jpg', year:1988, isbn:'978-0-06-250217-9', descEn:'A philosophical fable about Santiago, a shepherd boy who travels from Spain to Egypt in search of a treasure he dreamed of. Along the way, he learns profound lessons about following one’s heart, listening to the omens, and understanding that the journey is the real reward.', descAr:'خرافة فلسفية عن سانتياغو، راعي غنم يسافر من إسبانيا إلى مصر بحثاً عن كنز رآه في حلمه. في الطريق، يتعلم دروساً عميقة عن اتباع القلب، والاستماع إلى البشائر، وفهم أن الرحلة هي المكافأة الحقيقية.' },
        { id:39, titleEn:'The Forty Rules of Love', titleAr:'قواعد العشق الأربعون', author:'Elif Shafak / أليف شافاك', category:'english novel', price:130, coverImage:'image/39.jpg', year:2009, isbn:'978-0-14-311852-3', descEn:'Shafak intertwines the spiritual journey of Rumi and his companion Shams of Tabriz with the story of a modern American housewife. Through the forty rules of love, the novel explores the transformative power of Sufism, mysticism, and the search for divine love.', descAr:'تنسج أليف شافاك الرحلة الروحية لجلال الدين الرومي ورفيقه شمس التبريزي مع قصة ربة منزل أمريكية معاصرة. من خلال قواعد العشق الأربعين، تستكشف الرواية القوة التحويلية للتصوف والبحث عن الحب الإلهي.' },
        { id:40, titleEn:'Blindness', titleAr:'العمى', author:'José Saramago / جوزيه ساراماغو', category:'english novel', price:115, coverImage:'image/40.jpg', year:1995, isbn:'978-0-15-600775-8', descEn:'An epidemic of sudden blindness sweeps through an unnamed city, leading to the collapse of social order. Only one woman retains her sight, and she guides a small group through the ensuing chaos. Saramago’s allegorical masterpiece examines the fragility of civilization and human decency.', descAr:'يجتاح وباء من العمى المفاجئ مدينة غير مسماة، مما يؤدي إلى انهيار النظام الاجتماعي. تحتفظ امرأة واحدة فقط ببصرها، وتقود مجموعة صغيرة خلال الفوضى التي تلت ذلك. تحفة ساراماغو الرمزية تفحص هشاشة الحضارة والكرامة الإنسانية.' },

        // ========== NEW 10 BOOKS (bestsellers from Cairo Book Fair & requested titles) ==========
         { id:41, titleEn:'The Good Earth', titleAr:'الأرض الطيبة', author:'Abd al-Rahman al-Sharqawi / عبد الرحمن الشرقاوي', category:'egyptian novel', price:90, coverImage:'image/download (2).jpeg', year:1954, isbn:'978-977-08-1306-5', descEn:'A powerful social realist novel set in the Egyptian countryside, following a peasant family’s struggle against poverty, feudalism, and injustice. Al-Sharqawi masterfully depicts the deep bond between the fellahin and their land, while critiquing societal structures. The novel became a landmark of modern Arabic literature for its raw portrayal of rural life.', descAr:'رواية واقعية اجتماعية قوية تدور في الريف المصري، تتابع كفاح أسرة فلاحية ضد الفقر والإقطاع والظلم. يصور الشرقاوي ببراعة الرابطة العميقة بين الفلاحين وأرضهم، منتقداً البنى الاجتماعية. أصبحت الرواية علامة بارزة في الأدب العربي الحديث لتصويرها الخام للحياة الريفية.' },
         { id:42, titleEn:'One Thousand and One Nights', titleAr:'ألف ليلة وليلة', author:'Traditional / تراث', category:'arabic novel', price:120, coverImage:'image/download (1).jpeg', year:800, isbn:'978-0-14-044289-0', descEn:'Also known as "Arabian Nights", this legendary collection of Middle Eastern and South Asian folk tales has enchanted readers for centuries. It weaves together the stories of Aladdin, Sinbad, Ali Baba, and countless others within the frame tale of Scheherazade. Through themes of adventure, romance, and morality, it offers a captivating glimpse into the golden age of Islamic civilization.', descAr:'تُعرف أيضاً باسم "الليالي العربية"، هذه المجموعة الأسطورية من الحكايات الشعبية الشرق أوسطية وجنوب الآسيوية أسرت القراء لقرون. تنسج معاً قصص علاء الدين وسندباد وعلي بابا وغيرهم داخل الإطار القصصي لشهرزاد. من خلال موضوعات المغامرة والرومانسية والأخلاق، تقدم لمحة آسرة عن العصر الذهبي للحضارة الإسلامية.' },
        { id:43, titleEn:'Season of Migration to the North', titleAr:'موسم الهجرة إلى الشمال', author:'Tayeb Salih / الطيب صالح', category:'arabic novel', price:80, coverImage:'image/4.jpg', year:1966, isbn:'978-0-14-118720-4', descEn:'A post-colonial masterpiece that explores the clash between East and West through the story of a Sudanese man returning from England. It delves into identity, sexuality, and the psychological aftermath of colonialism. Widely regarded as one of the most important Arabic novels of the 20th century.', descAr:'تحفة ما بعد الاستعمار تستكشف الصدام بين الشرق والغرب من خلال قصة رجل سوداني عائد من إنجلترا. تتعمق في الهوية والجنس والتداعيات النفسية للاستعمار. تعتبر على نطاق واسع واحدة من أهم الروايات العربية في القرن العشرين.' },
        { id:44, titleEn:'Psychological Fragility', titleAr:'الهشاشة النفسية', author:'Dr. Ismail Arafa / د. إسماعيل عرفة', category:'psychology arabic', price:120, coverImage:'image/44.jpg', year:2023, isbn:'978-977-86-7200-0', descEn:'Dr. Arafa tackles the modern epidemic of emotional vulnerability, explaining why even minor setbacks can feel catastrophic. He identifies thought patterns that lead to fragility and provides evidence-based strategies to build mental toughness. The book is a timely resource for anyone seeking greater resilience in an increasingly stressful world.', descAr:'يعالج د. عرفة وباء الهشاشة العاطفية الحديث، موضحاً لماذا يمكن أن تشعر الانتكاسات الصغيرة بأنها كارثية. يحدد أنماط التفكير التي تؤدي إلى الهشاشة ويقدم استراتيجيات قائمة على الأدلة لبناء الصلابة النفسية. الكتاب مورد في الوقت المناسب لكل من يسعى إلى مرونة أكبر في عالم يزداد توتراً.' },
        { id:45, titleEn:'The Blue Elephant', titleAr:'الفيل الأزرق', author:'Ahmed Mourad / أحمد مراد', category:'egyptian novel', price:110, coverImage:'image/45.jpg', year:2012, isbn:'978-977-14-4798-2', descEn:'A chilling psychological thriller set in a psychiatric hospital. Dr. Yehia returns after years of isolation to investigate a mysterious murder, only to confront his own dark past and the secrets of a drug that opens the gates of perception. Mourad’s page-turner became a huge bestseller and was adapted into a blockbuster film.', descAr:'رواية إثارة نفسية تقشعر لها الأبدان تدور في مستشفى للأمراض النفسية. يعود د. يحيى بعد سنوات من العزلة للتحقيق في جريمة قتل غامضة، ليواجه ماضيه المظلم وأسرار عقار يفتح أبواب الإدراك. رواية مراد التي لا تُترك من اليد أصبحت من أكثر الكتب مبيعاً وحُولت إلى فيلم ناجح.' },
        { id:46, titleEn:'Diamond Dust', titleAr:'تراب الماس', author:'Ahmed Mourad / أحمد مراد', category:'egyptian novel', price:105, coverImage:'image/46.jpg', year:2010, isbn:'978-977-14-4681-7', descEn:'A fast-paced noir thriller set in Cairo’s underworld. Taha, a pharmaceutical salesman, finds his life turned upside down after the murder of his father. As he digs deeper, he uncovers a web of corruption, betrayal, and crime. Mourad’s gripping narrative and detailed depiction of Cairo’s dark alleys made it a bestseller.', descAr:'رواية إثارة سوداء سريعة الوتيرة في عالم القاهرة السفلي. يجد طه، مندوب مبيعات الأدوية، حياته تنقلب رأساً على عقب بعد مقتل والده. وكلما تعمق، يكشف شبكة من الفساد والخيانة والجريمة. سرد مراد المشوق وتصويره المفصل لأزقة القاهرة المظلمة جعلاها الأكثر مبيعاً.' },
        { id:47, titleEn:'Land of God', titleAr:'أرض الإله', author:'Ahmed Mourad / أحمد مراد', category:'egyptian novel', price:100, coverImage:'image/47.jpg', year:2015, isbn:'978-977-14-5123-1', descEn:'A historical thriller that rewinds to 1942 Cairo, where a young Egyptian officer gets entangled in a deadly conspiracy involving the British, the monarchy, and secret societies. Mourad masterfully blends fact and fiction, delivering a suspenseful tale of espionage and patriotism.', descAr:'رواية إثارة تاريخية تعود إلى القاهرة عام 1942، حيث يتورط ضابط مصري شاب في مؤامرة مميتة تشمل البريطانيين والنظام الملكي وجمعيات سرية. يمزج مراد بمهارة بين الحقيقة والخيال، مقدماً حكاية مشوقة عن الجاسوسية والوطنية.' },
        { id:48, titleEn:'Fear', titleAr:'الخوف', author:'Osama Al-Muslim / أسامة المسلم', category:'arabic novel', price:90, coverImage:'image/48.jpg', year:2017, isbn:'978-977-14-5124-8', descEn:'A collection of chilling short stories that delve into the supernatural and the darkest corners of the human psyche. Al-Muslim’s tales of jinn, curses, and unexplained phenomena have become massively popular in the Arab world, reviving the genre of horror literature for a new generation.', descAr:'مجموعة قصص قصيرة تقشعر لها الأبدان تغوص في ما وراء الطبيعة وأحلك زوايا النفس البشرية. أصبحت حكايات المسلم عن الجن واللعنات والظواهر غير المفسرة ذات شعبية هائلة في العالم العربي، مما أحيا أدب الرعب لجيل جديد.' },
        { id:49, titleEn:'Murder on the Orient Express', titleAr:'جريمة في قطار الشرق', author:'Agatha Christie / أجاثا كريستي', category:'english novel', price:115, coverImage:'image/49.jpeg', year:1934, isbn:'978-0-06-269366-2', descEn:'One of Christie’s most ingenious whodunits, featuring the iconic Hercule Poirot. When an American tycoon is stabbed to death on a snowbound train, Poirot must identify the killer among the passengers before they strike again. The novel’s shocking resolution is a hallmark of Golden Age detective fiction.', descAr:'أحد أكثر ألغاز كريستي ذكاءً، ويضم المحقق الشهير هيركيول بوارو. حين يُطعن قطب أمريكي حتى الموت في قطار محاصر بالثلوج، يجب على بوارو تحديد القاتل بين الركاب قبل أن يضرب مرة أخرى. الحل الصادم للرواية هو علامة مميزة لأدب التحري في العصر الذهبي.' },
        { id:50, titleEn:'Rich Dad Poor Dad', titleAr:'الأب الغني والأب الفقير', author:'Robert Kiyosaki / روبرت كيوساكي', category:'psychology english', price:135, coverImage:'image/50.jpg', year:1997, isbn:'978-1-61112-012-6', descEn:'Kiyosaki’s personal finance classic contrasts the financial philosophies of his two “dads” – one highly-educated but poor, the other an entrepreneur who built wealth. He challenges conventional wisdom about money, investing, and work, encouraging readers to achieve financial independence through assets and financial literacy.', descAr:'يقارن كتاب كيوساكي الكلاسيكي في التمويل الشخصي بين الفلسفات المالية لـ "أبيه" – أحدهما عالي التعليم لكنه فقير، والآخر رجل أعمال بنى ثروة. يتحدى الحكمة التقليدية حول المال والاستثمار والعمل، ويشجع القراء على تحقيق الاستقلال المالي من خلال الأصول والثقافة المالية.' }
    ];
    // ---------- CENTRAL STATE ----------
    let user = null;
    let cart = [];
    let borrowCart = [];
    let currentFilter = 'all';
    let lang = 'en';
    let currentBookId = null;
    let previousView = null;

    // ---------- TRANSLATIONS ----------
    const texts = {
        en: {
            authTitleLogin:'Login to Fahres+', authTitleRegister:'Create Account',
            loginIdLabel:'Email or Membership Number', loginPassLabel:'Password',
            regNameLabel:'Full Name', regEmailLabel:'Email', regPassLabel:'Password', regMemLabel:'Membership Number (optional)',
            loginBtn:'Login', registerBtn:'Create Account',
            toggleToRegister:"Don't have an account? Register", toggleToLogin:'Already have an account? Login',
            all:'All', arabic:'Arabic', egyptian:'Egyptian', english:'English',
            psychology:'Psychology', science:'Science', novel:'Novels',
            borrow:'Borrow', addCart:'Cart', back:'Back to Store',
            author:'Author', year:'Year', isbn:'ISBN', description:'Description', price:'Price',
            cartTitle:'Your Cart', cartBuyTitle:'Books to Buy', borrowCheckoutTitle:'Borrow Checkout',
            emptyCart:'Your cart is empty.', emptyBorrowCheckout:'No books to borrow.',
            checkout:'Proceed to Checkout', completeBorrowBtn:'Complete Borrowing',
            viewAllBorrowed:'View All Borrowed',
            returnBtn:'Return', addressBtn:'Manage Address',
            logout:'Logout', booksCount:'Books', profile:'My Profile',
            saveProfile:'Save Changes', changePhoto:'Change Photo',
            addressTitle:'Delivery Address', street:'Street', city:'City', phone:'Phone',
            saveAddress:'Save Address', addressSaved:'Address saved.',
            borrowedBooksTitle:'My Borrowed Books',
            profileNameLabel:'Name', profileEmailLabel:'Email', profilePasswordLabel:'New Password (leave blank to keep)', profileMembershipLabel:'Membership No.',
            manageAddressText:'Manage Address', backToStoreText:'Back to Store', backText:'Back',
            teamTitle:'Project Team', logoutText:'Logout',
            changePhotoText:'Change Photo',
            validationRequired: 'All fields are required.',
            validationNameShort: 'Name must be at least 7 characters.',
            validationEmailInvalid: 'Please enter a valid email address.',
            validationPasswordShort: 'Password must be at least 6 characters.',
            validationLoginEmpty: 'Please fill in all fields.',
            validationLoginFailed: 'Invalid credentials.',
            validationEmailExists: 'Email already registered.'
        },
        ar: {
            authTitleLogin:'تسجيل الدخول إلى فهرس+', authTitleRegister:'إنشاء حساب',
            loginIdLabel:'البريد الإلكتروني أو رقم العضوية', loginPassLabel:'كلمة المرور',
            regNameLabel:'الاسم الكامل', regEmailLabel:'البريد الإلكتروني', regPassLabel:'كلمة المرور', regMemLabel:'رقم العضوية (اختياري)',
            loginBtn:'دخول', registerBtn:'إنشاء حساب',
            toggleToRegister:'ليس لديك حساب؟ سجل الآن', toggleToLogin:'لديك حساب بالفعل؟ الدخول',
            all:'الكل', arabic:'عربي', egyptian:'مصري', english:'إنجليزي',
            psychology:'علم نفس', science:'علوم', novel:'روايات',
            borrow:'استعارة', addCart:'السلة', back:'العودة للمتجر',
            author:'المؤلف', year:'سنة الإصدار', isbn:'ردمك', description:'الوصف', price:'السعر',
            cartTitle:'سلة التسوق', cartBuyTitle:'كتب للشراء', borrowCheckoutTitle:'إتمام الاستعارة',
            emptyCart:'السلة فارغة.', emptyBorrowCheckout:'لا توجد كتب للاستعارة.',
            checkout:'إتمام الشراء', completeBorrowBtn:'إتمام الاستعارة',
            viewAllBorrowed:'عرض كل المستعار',
            returnBtn:'إرجاع', addressBtn:'إدارة العنوان',
            logout:'تسجيل الخروج', booksCount:'كتب', profile:'ملفي الشخصي',
            saveProfile:'حفظ التغييرات', changePhoto:'تغيير الصورة',
            addressTitle:'عنوان التوصيل', street:'الشارع', city:'المدينة', phone:'رقم الهاتف',
            saveAddress:'حفظ العنوان', addressSaved:'تم حفظ العنوان.',
            borrowedBooksTitle:'الكتب المستعارة',
            profileNameLabel:'الاسم', profileEmailLabel:'البريد الإلكتروني', profilePasswordLabel:'كلمة مرور جديدة (اترك فارغاً للاحتفاظ)', profileMembershipLabel:'رقم العضوية',
            manageAddressText:'إدارة العنوان', backToStoreText:'العودة للمتجر', backText:'رجوع',
            teamTitle:'فريق العمل', logoutText:'تسجيل الخروج',
            changePhotoText:'تغيير الصورة',
            validationRequired: 'جميع الحقول مطلوبة.',
            validationNameShort: 'الاسم يجب أن يكون 7 أحرف على الأقل.',
            validationEmailInvalid: 'الرجاء إدخال بريد إلكتروني صحيح.',
            validationPasswordShort: 'كلمة المرور 6 خانات على الأقل.',
            validationLoginEmpty: 'الرجاء ملء جميع الحقول.',
            validationLoginFailed: 'بيانات الدخول غير صحيحة.',
            validationEmailExists: 'البريد الإلكتروني مسجل مسبقاً.'
        }
    };
    function t(key) { return texts[lang][key] || key; }

    function loadData() {
        const saved = localStorage.getItem('fahres_user');
        if (saved) user = JSON.parse(saved);
        const savedCart = localStorage.getItem('fahres_cart');
        if (savedCart) cart = JSON.parse(savedCart);
        const savedBorrowCart = localStorage.getItem('fahres_borrowCart');
        if (savedBorrowCart) borrowCart = JSON.parse(savedBorrowCart);
    }
    function saveUser() { localStorage.setItem('fahres_user', JSON.stringify(user)); }
    function saveCart() { localStorage.setItem('fahres_cart', JSON.stringify(cart)); }
    function saveBorrowCart() { localStorage.setItem('fahres_borrowCart', JSON.stringify(borrowCart)); }

    function showView(view) {
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        view.classList.add('active');
    }
    function updateCartBadge() { document.getElementById('cartBadge').textContent = cart.length + borrowCart.length; }
    function updateBooksCount() {
        const total = (user?.bought || 0) + (user?.borrowedBooks?.length || 0);
        document.getElementById('booksCountDisplay').textContent = `📚 ${total} ${t('booksCount')}`;
    }
    function updateAvatarUI() {
        const avatarEl = document.getElementById('avatarDisplay');
        if (!user || !user.avatar) { avatarEl.innerHTML = ''; return; }
        if (user.avatar.startsWith('data:image')) {
            avatarEl.innerHTML = `<img src="${user.avatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
        } else {
            avatarEl.innerHTML = user.avatar;
        }
    }

    function updateDarkModeIcon() {
        const darkIcon = document.querySelector('#darkToggle i');
        if (document.body.classList.contains('dark')) {
            darkIcon.className = 'fas fa-sun';
        } else {
            darkIcon.className = 'fas fa-moon';
        }
    }

    function applyLanguage() {
        document.body.classList.toggle('rtl', lang==='ar');
        document.body.dir = lang==='ar' ? 'rtl' : 'ltr';
        document.querySelector('#langToggle i').className = 'fas fa-globe';

        document.querySelectorAll('.filter-btn').forEach(btn => {
            const filter = btn.dataset.filter;
            btn.textContent = t(filter) || filter;
        });

        document.getElementById('authTitle').textContent = document.getElementById('registerForm').style.display==='none' ? t('authTitleLogin') : t('authTitleRegister');
        document.getElementById('loginIdLabel').textContent = t('loginIdLabel');
        document.getElementById('loginPassLabel').textContent = t('loginPassLabel');
        document.getElementById('regNameLabel').textContent = t('regNameLabel');
        document.getElementById('regEmailLabel').textContent = t('regEmailLabel');
        document.getElementById('regPassLabel').textContent = t('regPassLabel');
        document.getElementById('regMemLabel').textContent = t('regMemLabel');
        document.getElementById('loginBtn').textContent = t('loginBtn');
        document.getElementById('registerBtn').textContent = t('registerBtn');
        document.getElementById('toggleAuth').textContent = document.getElementById('registerForm').style.display==='none' ? t('toggleToRegister') : t('toggleToLogin');

        document.getElementById('backToStoreBtn').innerHTML = `<i class="fas fa-arrow-left"></i> ${t('back')}`;
        document.getElementById('backToStoreFromCart').innerHTML = `<i class="fas fa-arrow-left"></i> ${t('back')}`;
        document.getElementById('backToStoreFromBorrowed').innerHTML = `<i class="fas fa-arrow-left"></i> ${t('back')}`;
        document.getElementById('backFromAddressBtn').innerHTML = `<i class="fas fa-arrow-left"></i> ${t('backText')}`;

        document.getElementById('checkoutBtn').textContent = t('checkout');
        document.getElementById('completeBorrowBtn').textContent = t('completeBorrowBtn');
        document.getElementById('cartBuyTitle').textContent = t('cartBuyTitle');
        document.getElementById('borrowCheckoutTitle').textContent = t('borrowCheckoutTitle');
        document.getElementById('viewAllBorrowedBtn').innerHTML = `<i class="fas fa-list"></i> ${t('viewAllBorrowed')}`;
        document.getElementById('borrowedBooksView').querySelector('h2').innerHTML = t('borrowedBooksTitle');

        document.getElementById('profileTitle').textContent = t('profile');
        document.getElementById('profileNameLabel').textContent = t('profileNameLabel');
        document.getElementById('profileEmailLabel').textContent = t('profileEmailLabel');
        document.getElementById('profilePasswordLabel').textContent = t('profilePasswordLabel');
        document.getElementById('profileMembershipLabel').textContent = t('profileMembershipLabel');
        document.getElementById('saveProfileBtn').textContent = t('saveProfile');
        document.getElementById('changePhotoText').textContent = t('changePhoto');
        document.getElementById('manageAddressText').textContent = t('manageAddressText');
        document.getElementById('backToStoreText').textContent = t('backToStoreText');
        document.getElementById('logoutText').textContent = t('logoutText');

        document.getElementById('addressTitle').textContent = t('addressTitle');
        document.getElementById('streetLabel').textContent = t('street');
        document.getElementById('cityLabel').textContent = t('city');
        document.getElementById('phoneLabel').textContent = t('phone');
        document.getElementById('saveAddressBtn').textContent = t('saveAddress');
        document.getElementById('backText').textContent = t('backText');
        document.getElementById('teamTitle').textContent = t('teamTitle');

        updateBooksCount();
        if (document.getElementById('bookDetailView').classList.contains('active') && currentBookId) {
            renderBookDetail(currentBookId);
        }
    }

    function completeBorrowProcess() {
        if (!user) return;
        if (borrowCart.length === 0) return showToast(t('emptyBorrowCheckout'));
        if (!user.borrowedBooks) user.borrowedBooks = [];
        borrowCart.forEach(bookId => {
            const dueDate = new Date();
            dueDate.setDate(dueDate.getDate() + 14);
            user.borrowedBooks.push({ bookId, dueDate: dueDate.toISOString() });
        });
        borrowCart = [];
        saveUser();
        saveBorrowCart();
        updateBooksCount();
        updateCartBadge();
        renderCart();
        showToast(lang==='ar' ? 'تمت الاستعارة بنجاح!' : 'Books borrowed successfully!');
    }

    function returnBorrowedBook(index) {
        if (!user) return;
        user.borrowedBooks.splice(index, 1);
        saveUser();
        updateBooksCount();
        renderMyBorrowedBooks();
    }

    function getRemainingTime(dueDateStr) {
        const now = new Date();
        const due = new Date(dueDateStr);
        const diff = due - now;
        if (diff <= 0) return lang==='ar' ? 'متأخر!' : 'Overdue!';
        const days = Math.floor(diff / (1000*60*60*24));
        const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
        return `${days}d ${hours}h`;
    }

    function renderBooks(filter='all') {
        currentFilter = filter;
        const filtered = filter==='all' ? books : books.filter(b=>b.category.includes(filter));
        const container = document.getElementById('booksContainer');
        container.innerHTML = filtered.map(b=>{
            const title = lang==='ar' ? b.titleAr : b.titleEn;
            const author = b.author.includes('/') ? (lang==='ar' ? b.author.split('/')[1].trim() : b.author.split('/')[0].trim()) : b.author;
            const coverIsEmoji = b.coverImage.length <= 2;
            const coverStyle = coverIsEmoji ?
                `display:flex; align-items:center; justify-content:center; font-size:44px; background: linear-gradient(145deg, #667eea, #764ba2);` :
                `background-image: url('${b.coverImage}'); background-size: cover; background-position: center;`;
            return `
            <div class="book-card" data-bookid="${b.id}">
                <div class="book-cover" style="${coverStyle}">${coverIsEmoji ? b.coverImage : ''}</div>
                <div class="book-title">${title}</div>
                <div class="book-author">${author}</div>
                <div class="book-price">${b.price} EGP</div>
                <div class="card-actions">
                    <button class="btn btn-borrow" onclick="window.app.borrowBook(${b.id})"><i class="fas fa-book"></i> ${t('borrow')}</button>
                    <button class="btn btn-cart" onclick="window.app.addToCart(${b.id})"><i class="fas fa-cart-plus"></i> ${t('addCart')}</button>
                </div>
            </div>`;
        }).join('');
    }

    function renderBookDetail(id) {
        currentBookId = id;
        const book = books.find(b=>b.id===id);
        if (!book) return;
        const title = lang==='ar' ? book.titleAr : book.titleEn;
        const author = book.author.includes('/') ? (lang==='ar' ? book.author.split('/')[1].trim() : book.author.split('/')[0].trim()) : book.author;
        const desc = lang==='ar' ? book.descAr : book.descEn;
        const coverIsEmoji = book.coverImage.length <= 2;
        const coverStyle = coverIsEmoji ?
            `display:flex; align-items:center; justify-content:center; font-size:80px; background: linear-gradient(145deg, #667eea, #764ba2);` :
            `background-image: url('${book.coverImage}'); background-size: cover; background-position: center;`;
        document.getElementById('bookDetailContent').innerHTML = `
        <div class="book-detail-enhanced">
            <div class="detail-cover-wrapper">
                <div class="detail-cover-large" style="${coverStyle}">${coverIsEmoji ? book.coverImage : ''}</div>
                <div class="detail-tags">
                    <span class="tag">${book.category}</span>
                </div>
            </div>
            <div class="detail-info-enhanced">
                <h2 class="detail-title">${title}</h2>
                <div class="detail-meta-grid">
                    <div class="meta-item"><i class="fas fa-user-edit"></i> <span><strong>${t('author')}:</strong> ${author}</span></div>
                    <div class="meta-item"><i class="fas fa-calendar-alt"></i> <span><strong>${t('year')}:</strong> ${book.year}</span></div>
                    <div class="meta-item"><i class="fas fa-barcode"></i> <span><strong>${t('isbn')}:</strong> ${book.isbn}</span></div>
                    <div class="meta-item"><i class="fas fa-tag"></i> <span><strong>${t('price')}:</strong> ${book.price} EGP</span></div>
                </div>
                <div class="detail-description">
                    <h3><i class="fas fa-align-left"></i> ${t('description')}</h3>
                    <p>${desc}</p>
                </div>
                <div class="detail-actions-enhanced">
                    <button class="btn btn-borrow" onclick="window.app.borrowBook(${book.id})"><i class="fas fa-book"></i> ${t('borrow')}</button>
                    <button class="btn btn-cart" onclick="window.app.addToCart(${book.id})"><i class="fas fa-cart-plus"></i> ${t('addCart')}</button>
                </div>
            </div>
        </div>`;
    }

    function renderCart() {
        const cartContainer = document.getElementById('cartItemsContainer');
        if (cart.length === 0) {
            cartContainer.innerHTML = `<div class="empty-cart">${t('emptyCart')}</div>`;
            document.getElementById('checkoutBtn').style.display = 'none';
        } else {
            document.getElementById('checkoutBtn').style.display = 'block';
            let total = 0;
            cartContainer.innerHTML = cart.map((id, idx) => {
                const book = books.find(b=>b.id===id);
                if (!book) return '';
                const title = lang==='ar' ? book.titleAr : book.titleEn;
                total += book.price;
                return `<div class="cart-item"><span>${title} (${book.price} EGP)</span> <span class="remove-btn" onclick="window.app.removeFromCart(${idx})"><i class="fas fa-trash"></i></span></div>`;
            }).join('') + `<p style="text-align:right; font-weight:bold;">Total: ${total} EGP</p>`;
        }

        const borrowContainer = document.getElementById('borrowCheckoutContainer');
        if (borrowCart.length === 0) {
            borrowContainer.innerHTML = `<div class="empty-cart">${t('emptyBorrowCheckout')}</div>`;
            document.getElementById('completeBorrowBtn').style.display = 'none';
        } else {
            document.getElementById('completeBorrowBtn').style.display = 'block';
            borrowContainer.innerHTML = borrowCart.map((id, idx) => {
                const book = books.find(b=>b.id===id);
                const title = lang==='ar' ? book.titleAr : book.titleEn;
                return `<div class="cart-item"><span>${title}</span> <span class="remove-btn" onclick="window.app.removeFromBorrowCart(${idx})"><i class="fas fa-trash"></i></span></div>`;
            }).join('');
        }
    }

    function renderMyBorrowedBooks() {
        const container = document.getElementById('myBorrowedItemsContainer');
        if (!user || !user.borrowedBooks || user.borrowedBooks.length === 0) {
            container.innerHTML = `<div class="empty-cart">${lang==='ar' ? 'لا توجد كتب مستعارة.' : 'No borrowed books.'}</div>`;
            if (window.borrowedTimer) window.borrowedTimer.stop();
            return;
        }
        container.innerHTML = user.borrowedBooks.map((b, idx) => {
            const book = books.find(bk=>bk.id===b.bookId);
            if (!book) return '';
            const title = lang==='ar' ? book.titleAr : book.titleEn;
            return `<div class="borrowed-item">
                <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
                    <span style="font-weight:600;">${title}</span>
                    <span class="borrowed-countdown" data-due="${b.dueDate}">--</span>
                </div>
                <button class="small-btn return" onclick="window.app.returnBorrowedBook(${idx})">
                    <i class="fas fa-undo-alt"></i> ${t('returnBtn')}
                </button>
            </div>`;
        }).join('');
        if (window.borrowedTimer) window.borrowedTimer.start();
    }

    function borrowBook(bookId) {
        if (!user) return showToast(lang==='ar' ? 'يرجى تسجيل الدخول' : 'Please login');
        if (borrowCart.includes(bookId)) return showToast(lang==='ar' ? 'موجود بالفعل' : 'Already in borrow cart.');
        borrowCart.push(bookId);
        saveBorrowCart();
        updateCartBadge();
        const book = books.find(b=>b.id===bookId);
        showToast(`"${lang==='ar' ? book.titleAr : book.titleEn}" ${lang==='ar' ? 'أُضيف إلى سلة الإستعارة' : 'added to borrow cart.'}`);
    }
    function addToCart(bookId) {
        if (!user) return showToast(lang==='ar' ? 'يرجى تسجيل الدخول' : 'Please login');
        cart.push(bookId);
        saveCart();
        updateCartBadge();
        const book = books.find(b=>b.id===bookId);
        showToast(`"${lang==='ar' ? book.titleAr : book.titleEn}" ${lang==='ar' ? 'أُضيف إلى السلة' : 'added to cart.'}`);
    }
    function removeFromCart(index) { cart.splice(index, 1); saveCart(); updateCartBadge(); renderCart(); }
    function removeFromBorrowCart(index) { borrowCart.splice(index, 1); saveBorrowCart(); updateCartBadge(); renderCart(); }

    document.getElementById('booksContainer').addEventListener('click', (e) => {
        const card = e.target.closest('.book-card');
        if (!card) return;
        if (e.target.closest('button')) return;
        const bookId = card.dataset.bookid;
        if (bookId) {
            currentBookId = parseInt(bookId);
            showView(document.getElementById('bookDetailView'));
            renderBookDetail(currentBookId);
        }
    });

    document.getElementById('checkoutBtn').addEventListener('click', ()=>{
        if (cart.length === 0) return;
        user.bought = (user.bought || 0) + cart.length;
        cart = [];
        saveUser(); saveCart();
        updateCartBadge(); updateBooksCount();
        renderCart();
        showToast(t('checkout'));
    });
    document.getElementById('completeBorrowBtn').addEventListener('click', completeBorrowProcess);
    document.getElementById('viewAllBorrowedBtn').addEventListener('click', ()=>{
        if (!user) return;
        showView(document.getElementById('borrowedBooksView'));
        renderMyBorrowedBooks();
    });
    document.getElementById('backToStoreFromBorrowed').addEventListener('click', ()=> {
        if (window.borrowedTimer) window.borrowedTimer.stop();
        showView(document.getElementById('storeView'));
        renderBooks(currentFilter);
    });

    function openAddressPage(sourceView) {
        previousView = sourceView;
        if (user && user.address) {
            document.getElementById('addressStreet').value = user.address.street || '';
            document.getElementById('addressCity').value = user.address.city || '';
            document.getElementById('addressPhone').value = user.address.phone || '';
        }
        showView(document.getElementById('addressView'));
    }
    document.getElementById('addressFromCartBtn').addEventListener('click', ()=> openAddressPage('cart'));
    document.getElementById('addressFromProfileBtn').addEventListener('click', ()=> openAddressPage('profile'));
    document.getElementById('saveAddressBtn').addEventListener('click', ()=>{
        if (!user) return;
        user.address = {
            street: document.getElementById('addressStreet').value,
            city: document.getElementById('addressCity').value,
            phone: document.getElementById('addressPhone').value
        };
        saveUser();
        showToast(t('addressSaved'));
    });
    document.getElementById('backFromAddressBtn').addEventListener('click', ()=>{
        if (previousView === 'cart') {
            showView(document.getElementById('cartView')); renderCart();
        } else {
            showView(document.getElementById('profileView'));
            fillProfileFields();
        }
    });

    function fillProfileFields() {
        document.getElementById('profileName').value = user?.name || '';
        document.getElementById('profileEmail').value = user?.email || '';
        document.getElementById('profilePassword').value = '';
        document.getElementById('profileMembership').value = user?.membership || '';
        const preview = document.getElementById('profileAvatarPreview');
        if (user?.avatar?.startsWith('data:image')) {
            preview.innerHTML = `<img src="${user.avatar}" style="width:100%;height:100%;border-radius:50%;">`;
        } else {
            preview.innerHTML = user?.avatar || '';
        }
    }
    function openProfile() {
        if (!user) return;
        showView(document.getElementById('profileView'));
        fillProfileFields();
        bindFileUpload();
    }
    document.getElementById('saveProfileBtn').addEventListener('click', ()=>{
        if (!user) return;
        user.name = document.getElementById('profileName').value.trim();
        user.email = document.getElementById('profileEmail').value.trim();
        const newPass = document.getElementById('profilePassword').value.trim();
        if (newPass) user.password = newPass;
        saveUser();
        const users = JSON.parse(localStorage.getItem('fahres_users') || '[]');
        const idx = users.findIndex(u => u.email === user.email || u.membership === user.membership);
        if (idx !== -1) {
            users[idx] = { ...users[idx], ...user };
            localStorage.setItem('fahres_users', JSON.stringify(users));
        }
        updateAvatarUI();
        showToast(t('saveProfile'));
    });

    function bindFileUpload() {
        const fileInput = document.getElementById('avatarFileInput');
        if (!fileInput) return;
        fileInput.onchange = function(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(ev) {
                user.avatar = ev.target.result;
                saveUser();
                document.getElementById('profileAvatarPreview').innerHTML = `<img src="${ev.target.result}" style="width:100%;height:100%;border-radius:50%;">`;
                updateAvatarUI();
                showToast('Avatar updated!');
            };
            reader.readAsDataURL(file);
        };
    }
document.getElementById('langToggle').addEventListener('click', ()=>{
    lang = lang==='en' ? 'ar' : 'en';
    applyLanguage();
    if (storeView.classList.contains('active')) renderBooks(currentFilter);        
    if (cartView.classList.contains('active')) renderCart();                        
    if (document.getElementById('borrowedBooksView').classList.contains('active')) renderMyBorrowedBooks();
    if (document.getElementById('bookDetailView').classList.contains('active') && currentBookId) renderBookDetail(currentBookId);
    bindFileUpload();
});

    document.getElementById('darkToggle').addEventListener('click', ()=>{
        document.body.classList.toggle('dark');
        updateDarkModeIcon();
    });

    document.getElementById('logoHome').addEventListener('click', ()=> { if(user) { showView(document.getElementById('storeView')); renderBooks(currentFilter); } });
    document.getElementById('cartIcon').addEventListener('click', ()=> { if(user) { showView(document.getElementById('cartView')); renderCart(); } });
    document.getElementById('avatarWrapper').addEventListener('click', openProfile);
    document.getElementById('backToStoreBtn').addEventListener('click', ()=> { showView(document.getElementById('storeView')); renderBooks(currentFilter); });
    document.getElementById('backToStoreFromCart').addEventListener('click', ()=> { showView(document.getElementById('storeView')); renderBooks(currentFilter); });
    document.getElementById('backToStoreFromProfile').addEventListener('click', ()=> { showView(document.getElementById('storeView')); renderBooks(currentFilter); });

    // لا نضبط مستمع للـ login/register هنا بل نعتمد على timer.js لمعالجة submit

    document.getElementById('toggleAuth').addEventListener('click', ()=>{
        const regForm = document.getElementById('registerForm');
        const loginForm = document.getElementById('loginForm');
        const errEl = document.getElementById('authError');
        if (errEl) errEl.style.display = 'none';
        if (regForm.style.display === 'none') {
            regForm.style.display = 'block'; loginForm.style.display = 'none';
        } else {
            regForm.style.display = 'none'; loginForm.style.display = 'block';
        }
        applyLanguage();
    });

    document.getElementById('logoutBtn').addEventListener('click', ()=>{
        if (window.borrowedTimer) window.borrowedTimer.stop();
        user = null;
        saveUser();
        showView(document.getElementById('loginView'));
        applyLanguage();
        showToast('Logged out.');
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', ()=>{
            document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
            btn.classList.add('active');
            renderBooks(btn.dataset.filter);
        });
    });

    function showToast(msg) {
        const toast = document.createElement('div'); toast.className='toast'; toast.textContent=msg;
        document.body.appendChild(toast);
        setTimeout(()=>toast.remove(), 3000);
    }
    window.app = { borrowBook, addToCart, removeFromCart, removeFromBorrowCart, returnBorrowedBook };

    // دوال تسجيل الدخول / التسجيل العامة
    window.processLogin = function(emailOrMembership, password) {
        const users = JSON.parse(localStorage.getItem('fahres_users') || '[]');
        const found = users.find(u => (u.email === emailOrMembership || u.membership === emailOrMembership) && u.password === password);
        if (found) {
            user = found;
            saveUser();
            document.getElementById('loginId').value = '';
            document.getElementById('loginPassword').value = '';
            showView(document.getElementById('storeView'));
            renderBooks(currentFilter);
            updateCartBadge();
            updateAvatarUI();
            applyLanguage();
            showToast('Login successful!');
        } else {
            const err = document.getElementById('authError');
            if (err) {
                err.innerHTML = t('validationLoginFailed');
                err.style.display = 'block';
            }
        }
    };

    window.processRegister = function(name, email, pass) {
        const users = JSON.parse(localStorage.getItem('fahres_users') || '[]');
        if (users.find(u => u.email === email)) {
            const err = document.getElementById('authError');
            if (err) {
                err.innerHTML = t('validationEmailExists');
                err.style.display = 'block';
            }
            return;
        }
        const mem = document.getElementById('regMembership').value.trim() || `MEM${Math.floor(Math.random()*10000)}`;
        const newUser = { name, email, password: pass, membership: mem, bought:0, borrowedBooks:[] };
        users.push(newUser);
        localStorage.setItem('fahres_users', JSON.stringify(users));
        user = newUser;
        saveUser();
        ['regName','regEmail','regPassword','regMembership'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });
        showView(document.getElementById('storeView'));
        renderBooks(currentFilter);
        updateCartBadge();
        updateAvatarUI();
        applyLanguage();
        showToast('Account created!');
    };

    loadData();
    updateCartBadge();
    if (user) {
        showView(document.getElementById('storeView'));
        renderBooks(currentFilter);
        updateAvatarUI();
        applyLanguage();
    } else {
        showView(document.getElementById('loginView'));
        applyLanguage();
    }
    bindFileUpload();
    updateDarkModeIcon();
})();