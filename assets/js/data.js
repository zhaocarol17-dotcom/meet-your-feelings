// Content for the four emotions. Every field has { en, zh } so the page can
// render both languages from one source. Placeholders {place} and {name} are
// filled at render time. Grounded in "My Mixed Emotions" (DK) and
// "The Color Monster" (Anna Llenas).
window.EMOTIONS = {
  sadness: {
    accent: 'blue',
    title: { en: 'Sadness', zh: '悲伤' },
    label: { en: 'A guided exploration', zh: '一次引导式探索' },
    intro: {
      en: 'Sadness can feel quiet, heavy, distant, or close. We do not need to decide what it means yet. We can begin by noticing.',
      zh: '悲伤可能安静、沉重，也可能忽远忽近。我们暂时不必判断它意味着什么，可以先从看见开始。'
    },
    pause: {
      en: 'Nothing here is a diagnosis. Take what feels useful, and leave the rest.',
      zh: '这里不会给你下诊断。留下对你有帮助的，其余的可以轻轻放下。'
    },
    feel: {
      question: { en: 'Where do you notice it?', zh: '你在哪里感觉到它？' },
      body: { en: 'Choose a place, or simply notice your own.', zh: '选一个位置，或只是感受自己的身体。' },
      places: [
        { key: 'head', label: { en: 'around my eyes', zh: '眼睛周围' } },
        { key: 'throat', label: { en: 'in my throat', zh: '喉咙里' } },
        { key: 'chest', label: { en: 'across my chest', zh: '胸口' } },
        { key: 'belly', label: { en: 'in my belly', zh: '腹部' } }
      ],
      response: {
        en: 'You chose “{place}” as the closest description. There is no wrong place to feel sadness — it often arrives after a loss or a letdown, and can signal that something mattered to you.',
        zh: '你选择了“{place}”作为最贴近的描述。身体没有错误的答案——悲伤常常在失去或落空之后到来，也可能在提醒你：这件事，对你很重要。'
      }
    },
    name: {
      question: { en: '"Sad" may only be the beginning.', zh: '“难过”也许只是起点。' },
      body: { en: 'Which word feels a little closer right now?', zh: '此刻，哪个词更贴近你的感受？' },
      words: [
        { name: { en: 'lonely', zh: '孤单' }, detail: { en: 'wanting connection', zh: '想要和谁产生连接' } },
        { name: { en: 'disappointed', zh: '失望' }, detail: { en: 'something hoped for did not happen', zh: '期待的事情没有发生' } },
        { name: { en: 'hurt', zh: '受伤' }, detail: { en: 'something mattered and left a mark', zh: '在意的事留下了痕迹' } },
        { name: { en: 'tired', zh: '疲惫' }, detail: { en: 'carrying too much for too long', zh: '已经背负太久、太多' } },
        { name: { en: 'gloomy', zh: '低落' }, detail: { en: 'a soft grey cloud has settled in', zh: '像被一小片乌云轻轻罩住' } },
        { name: { en: 'left out', zh: '被落下' }, detail: { en: 'like no one remembered to include me', zh: '好像没人记得把我算进去' } }
      ],
      response: {
        en: 'Maybe it is {name}. You can change the word whenever you need.',
        zh: '也许它更像“{name}”。需要的时候，你随时可以换一个词。'
      }
    },
    stay: {
      question: { en: 'You do not have to fix every feeling.', zh: '不是每一种感受，都需要立刻被修好。' },
      body: { en: 'Try one unhurried breath. Let the feeling take up only the space it needs.', zh: '试着不慌不忙地呼吸一次，只让情绪占据它需要的那一点空间。' },
      breathe: { en: 'Take one slow breath', zh: '慢慢呼吸一次' },
      breathing: { en: 'Breathing with it…', zh: '正在陪它呼吸……' },
      afterBreath: { en: 'Still here. Still you. The feeling can move in its own time.', zh: '你还在这里，仍然是你。情绪可以按自己的速度流动。' }
    },
    understand: {
      question: { en: 'What is it trying to tell me?', zh: '它想告诉我什么？' },
      body: { en: 'Sadness often arrives after a loss, a letdown, or a misunderstanding. It is also a signal: what I care about got hurt.', zh: '悲伤常常在失去、落空或被误解之后到来。它也是一种信号：我在乎的，受了伤。' },
      prompts: [
        { en: 'What just happened? Am I missing someone, regretting something, or worried about a person?', zh: '刚才发生了什么？我在想念、在遗憾，还是在为某个人担心？' },
        { en: 'Of everything here, which part do I most not want to lose?', zh: '这件事里，我最舍不得、最在意的是哪一部分？' },
        { en: 'If I could say one thing to myself back then, what would it be?', zh: '如果我可以给那时的自己一句话，会是什么？' }
      ]
    },
    respond: {
      question: { en: 'How can I be with it?', zh: '我可以怎样和它相处？' },
      body: { en: 'Sadness is not a guest to be thrown out. Sometimes the kindest response is simply staying with it a while.', zh: '悲伤不是要被赶走的客人。有时，最温柔的回应只是陪它待一会儿。' },
      options: [
        { title: { en: 'Be gentle with myself', zh: '给自己一点温柔' }, detail: { en: 'A warm drink, a blanket, or simply doing nothing.', zh: '喝杯温水、裹紧毯子，或允许自己什么都不做。' } },
        { title: { en: 'Reach out to someone', zh: '找人说说话' }, detail: { en: 'Sometimes sadness is a sign that support could help. Tell someone you trust that you are having a hard day.', zh: '有时，悲伤也在提醒我们需要支持。可以告诉一个信任的人：你今天有点难熬。' } },
        { title: { en: 'Hold off on big decisions', zh: '先不做大决定' }, detail: { en: 'When the feeling is heaviest, set big decisions aside for now.', zh: '在情绪最沉的时候，把重要的选择先放一放。' } }
      ]
    },
    reflect: {
      question: { en: 'What did I learn about myself today?', zh: '今天，我对自己有了什么新的发现？' },
      body: { en: 'The answer does not need to be complete. Even seeing a little is enough.', zh: '不需要答案完整。哪怕只看见一点点，也很好。' },
      closing: { en: 'What you just did is already part of taking good care of yourself.', zh: '你刚才做的，已经是好好照顾自己的一部分。' }
    }
  },

  happiness: {
    accent: 'yellow',
    title: { en: 'Happiness', zh: '快乐' },
    label: { en: 'A guided exploration', zh: '一次引导式探索' },
    intro: {
      en: 'Happiness is not only a big smile. It can be a small warm glow inside, or a whole-body relaxation. We will not try to grab it — first, let us see where it lives.',
      zh: '快乐不只是一个大大的笑容。它可能是心里一小团暖暖的光，也可能是一整个身体的放松。我们先不急着抓住它，先看看它在哪里。'
    },
    pause: {
      en: 'Happiness deserves attention too. Like sadness, it is a real part of your experience.',
      zh: '快乐也值得被认真看见。它和难过一样，都是你真实感受的一部分。'
    },
    feel: {
      question: { en: 'Where do you notice it?', zh: '你在哪里感觉到它？' },
      body: { en: 'Choose a place, or simply notice how your body changed.', zh: '选一个位置，或只是留意身体的变化。' },
      places: [
        { key: 'head', label: { en: 'my head feels bright', zh: '脑袋轻轻发亮' } },
        { key: 'throat', label: { en: 'a hum in my throat', zh: '想轻轻哼歌' } },
        { key: 'chest', label: { en: 'a warm glow in my chest', zh: '胸口暖暖的' } },
        { key: 'belly', label: { en: 'my belly softens', zh: '松了一口气' } }
      ],
      response: {
        en: 'You chose “{place}” as the closest description. Happiness may arrive as warmth, ease, energy, or an urge to connect. Your body can help you notice which kind is here.',
        zh: '你选择了“{place}”作为最贴近的描述。快乐可能表现为温暖、放松、充满活力，或想与人靠近。身体会帮助你分辨，此刻是哪一种。'
      }
    },
    name: {
      question: { en: '"Happy" may be only one of them.', zh: '“开心”也许只是其中一种。' },
      body: { en: 'Which word feels a little closer right now?', zh: '此刻，哪个词更贴近你的感受？' },
      words: [
        { name: { en: 'joyful', zh: '开心' }, detail: { en: 'the whole body feels light', zh: '整个人都轻了' } },
        { name: { en: 'content', zh: '满足' }, detail: { en: 'a quiet sense that this moment is enough', zh: '安安稳稳地觉得，此刻已经很好' } },
        { name: { en: 'proud', zh: '骄傲' }, detail: { en: 'quietly proud of something I did', zh: '为自己做的某件事悄悄鼓掌' } },
        { name: { en: 'grateful', zh: '感激' }, detail: { en: 'someone or something I want to thank', zh: '心里有想说“谢谢”的人或事' } }
      ],
      response: {
        en: 'Maybe it is {name}. Happiness has many shapes, and all of them are worth noting.',
        zh: '也许它更像“{name}”。快乐有很多种形状，都值得被记下。'
      }
    },
    stay: {
      question: { en: 'Happiness can be met slowly too.', zh: '快乐也可以被慢慢地接住。' },
      body: { en: 'No need to do anything. Breathe in, and let this moment settle gently into the body.', zh: '不用急着去做什么。吸气，把这一刻轻轻装进身体里。' },
      breathe: { en: 'Take one slow breath', zh: '慢慢呼吸一次' },
      breathing: { en: 'Feeling this lightness…', zh: '正在感受这份轻盈……' },
      afterBreath: { en: 'Still here. Still you. This little light can stay longer than you think.', zh: '你还在这里，带着这一点点光。它可以留得比你以为的更久。' }
    },
    understand: {
      question: { en: 'Where did it come from?', zh: '它从哪里来？' },
      body: { en: 'Happiness grows from many interacting processes in the brain, body, relationships, and surroundings. There is no single “happiness chemical.” Connection, movement, rest, meaning, and play can all matter.', zh: '快乐来自大脑、身体、人际关系与周围环境的共同作用，并不存在单一的“快乐化学物质”。连接、运动、休息、意义感与玩耍，都可能参与其中。' },
      prompts: [
        { en: 'Who was I with, or what did I enjoy doing just now?', zh: '是刚刚和谁在一起、做了什么喜欢的事？' },
        { en: 'When did I last laugh, or feel comforted by nature or a memory?', zh: '我上一次被逗笑，或被大自然、一段回忆安慰，是什么时候？' },
        { en: 'If I took a photo of today’s happiness, what would be in it?', zh: '如果给今天的快乐拍一张照片，画面会是什么？' }
      ]
    },
    respond: {
      question: { en: 'Can I let it stay a little longer?', zh: '我可以让它多留一会儿吗？' },
      body: { en: 'Happiness does not need to be held tight — but it can have a container.', zh: '快乐不需要被抓紧，但可以有个“容器”。' },
      options: [
        { title: { en: 'Write or draw it', zh: '把它写下来或画下来' }, detail: { en: 'Keep one small good moment so you can return to it later.', zh: '留住今天的一件小小好事，以后还可以回来看看。' } },
        { title: { en: 'Share it with someone', zh: '和一个人分享' }, detail: { en: 'Sharing a good moment can deepen connection.', zh: '分享一个好时刻，可能会让彼此更靠近。' } },
        { title: { en: 'Say thank you', zh: '对某人说声谢谢' }, detail: { en: 'A small thank-you can help you notice and remember what felt good.', zh: '一句小小的“谢谢”，能帮助你看见并记住这份美好。' } }
      ]
    },
    reflect: {
      question: { en: 'What did I learn about myself today?', zh: '今天，我对自己有了什么新的发现？' },
      body: { en: 'Maybe: I am actually easy to light up by small things.', zh: '也许是：我其实很容易被小事点亮。' },
      closing: { en: 'Keep this light in mind. Next time it darkens, it can keep you company.', zh: '记住这一刻的光，下次暗下来的时候，它可以陪你。' }
    }
  },

  anger: {
    accent: 'red',
    title: { en: 'Anger', zh: '愤怒' },
    label: { en: 'A guided exploration', zh: '一次引导式探索' },
    intro: {
      en: 'Anger is often called a "bad" emotion. But it also protects you — it says: this crossed a line, I need to stand up for myself. Before judging it, let us see how it moves in the body.',
      zh: '愤怒常被说成“坏情绪”。但它也在保护你——它在说：这件事越界了，我需要捍卫自己。我们先不评判它，先看看它在身体里怎么动。'
    },
    pause: {
      en: 'Anger is not wrong. Hurting someone is not a safe way to express it. We care for the body first, then decide what to do.',
      zh: '愤怒没有错，但伤害别人不是安全的表达方式。我们先照顾身体，再决定怎么做。'
    },
    feel: {
      question: { en: 'Where do you notice it?', zh: '你在哪里感觉到它？' },
      body: { en: 'Choose a place, or simply notice how the body tightens.', zh: '选一个位置，或只是留意身体怎么紧起来。' },
      places: [
        { key: 'head', label: { en: 'my temples tighten', zh: '太阳穴绷紧' } },
        { key: 'throat', label: { en: 'my throat clenches, wants to shout', zh: '喉咙发紧，想喊出来' } },
        { key: 'chest', label: { en: 'heat across my chest', zh: '胸口发烫' } },
        { key: 'belly', label: { en: 'my belly clenches', zh: '腹部收紧' } }
      ],
      response: {
        en: 'You chose “{place}” as the closest description. Anger can bring heat, a faster heartbeat, muscle tension, and an urge to act. Your body may be preparing to protect something that matters.',
        zh: '你选择了“{place}”作为最贴近的描述。愤怒可能带来发热、心跳加快、肌肉绷紧和行动冲动。身体也许正在准备保护某件重要的事。'
      }
    },
    name: {
      question: { en: '"Angry" may be only one of them.', zh: '“生气”也许只是其中一种。' },
      body: { en: 'Which word feels a little closer right now?', zh: '此刻，哪个词更贴近你的感受？' },
      words: [
        { name: { en: 'annoyed', zh: '烦躁' }, detail: { en: 'something keeps bothering me', zh: '有件事不断打扰我' } },
        { name: { en: 'frustrated', zh: '受挫' }, detail: { en: 'something I need keeps getting blocked', zh: '想做的事一直受阻' } },
        { name: { en: 'wronged', zh: '委屈' }, detail: { en: 'I feel I was treated unfairly', zh: '觉得自己受到了不公平的对待' } },
        { name: { en: 'furious', zh: '暴怒' }, detail: { en: 'I feel close to boiling over', zh: '感觉自己快要到沸点了' } }
      ],
      response: {
        en: 'Maybe it is {name}. An accurate word can make the heat easier to understand and handle.',
        zh: '也许它更像“{name}”。一个准确的词，能让这股火气更容易被理解和安放。'
      }
    },
    stay: {
      question: { en: 'No need to reply or solve it right away.', zh: '不需要立刻回嘴或解决它。' },
      body: { en: 'Let the body soften a little first. Breathe in slowly, breathe out slowly.', zh: '先让身体松一点。慢慢吸一口气，再慢慢呼出去。' },
      breathe: { en: 'Take one slow breath', zh: '慢慢呼吸一次' },
      breathing: { en: 'Letting the heat cool a little…', zh: '正在让火气降一点温……' },
      afterBreath: { en: 'Still here. Still you. Anger can be held, and then we think about what to do.', zh: '你还在这里，仍然是你。愤怒可以被接住，再慢慢想怎么办。' }
    },
    understand: {
      question: { en: 'Which boundary was crossed?', zh: '哪一条边界被碰到了？' },
      body: { en: 'Anger often comes from "this is unfair" or "I was looked down on". What it wants to protect is something you truly care about.', zh: '愤怒常常来自“这不公平”或“我被小看了”。它想保护的是你真正在意的东西。' },
      prompts: [
        { en: 'In that moment, how did I feel I was being treated?', zh: '刚才那一瞬间，我觉得自己被怎样对待了？' },
        { en: 'What do I really care about here — respect, fairness, or something else?', zh: '我真正在意的，是尊重、是公平，还是别的东西？' },
        { en: 'If the other person heard my real thought, what would I say?', zh: '如果对方听见我真实的想法，我会怎么说？' }
      ]
    },
    respond: {
      question: { en: 'How can I be with it?', zh: '我可以怎样和它相处？' },
      body: { en: 'Before acting, try turning the heat into a sentence.', zh: '行动之前，试着先把这股火气变成一句话。' },
      options: [
        { title: { en: 'Pause before reacting', zh: '先停下来，不立刻回嘴' }, detail: { en: 'A brief pause can give the body time to cool before you choose what to do.', zh: '短暂停一下，让身体先降温，再决定接下来怎么做。' } },
        { title: { en: 'Name it in words', zh: '把火气说清楚' }, detail: { en: '"I’m angry because…" works better than slamming doors.', zh: '“我很生气，因为……”比摔门更管用。' } },
        { title: { en: 'Move the energy', zh: '做件让身体松下来的事' }, detail: { en: 'Walk fast, shake it out, rip paper — give the energy a safe outlet.', zh: '快走、甩手、撕纸——给这股劲一个安全的出口。' } }
      ]
    },
    reflect: {
      question: { en: 'What did I learn about myself today?', zh: '今天，我对自己有了什么新的发现？' },
      body: { en: 'Maybe: I get angry because I care.', zh: '也许是：我生气，是因为我在乎。' },
      closing: { en: 'You listened to your boundary without letting anger choose for you. That matters.', zh: '你听见了自己的边界，也没有让愤怒替你做决定。这很重要。' }
    }
  },

  fear: {
    accent: 'purple',
    title: { en: 'Fear', zh: '恐惧' },
    label: { en: 'A guided exploration', zh: '一次引导式探索' },
    intro: {
      en: 'Fear is one of the body’s alarm systems. It says: something might not be safe; pay attention. Feeling fear does not make you fragile — it may be trying to protect you.',
      zh: '恐惧是身体的警报系统之一。它在提醒：这里也许不安全，需要留意。感到害怕不代表脆弱，它可能正在试着保护你。'
    },
    pause: {
      en: 'Being afraid is not weakness. Daring to admit fear takes more courage.',
      zh: '害怕不代表软弱。敢承认害怕，反而更需要勇气。'
    },
    feel: {
      question: { en: 'Where do you notice it?', zh: '你在哪里感觉到它？' },
      body: { en: 'Choose a place, or simply notice how the body goes "on alert".', zh: '选一个位置，或只是留意身体怎么“进入警报”。' },
      places: [
        { key: 'head', label: { en: 'my mind won’t stop spinning', zh: '脑子里转个不停' } },
        { key: 'throat', label: { en: 'my throat goes dry', zh: '喉咙发干' } },
        { key: 'chest', label: { en: 'my heart races', zh: '心跳得好快' } },
        { key: 'belly', label: { en: 'my belly tightens', zh: '肚子发紧' } }
      ],
      response: {
        en: 'You chose “{place}” as the closest description. Fear can speed up the heart, change breathing, and tense the muscles. The body may be preparing to move, freeze, or seek help.',
        zh: '你选择了“{place}”作为最贴近的描述。恐惧可能让心跳加快、呼吸改变、肌肉绷紧。身体也许正在准备移动、停住，或寻求帮助。'
      }
    },
    name: {
      question: { en: '"Afraid" may be only one of them.', zh: '“害怕”也许只是其中一种。' },
      body: { en: 'Which word feels a little closer right now?', zh: '此刻，哪个词更贴近你的感受？' },
      words: [
        { name: { en: 'nervous', zh: '紧张' }, detail: { en: 'edgy, jumpy, a little wound up', zh: '有点抖，有点绷' } },
        { name: { en: 'scared', zh: '害怕' }, detail: { en: 'really don’t want to face this', zh: '真的不想面对' } },
        { name: { en: 'anxious', zh: '焦虑' }, detail: { en: 'worried about something that has not happened yet', zh: '在担心一件还没发生的事' } },
        { name: { en: 'panicked', zh: '惊慌' }, detail: { en: 'feeling out of control', zh: '快要失控了' } }
      ],
      response: {
        en: 'Maybe it is {name}. Giving fear an accurate name stops it being one vague black cloud.',
        zh: '也许它更像“{name}”。给恐惧一个准确的名字，它就不再是一团模糊的黑。'
      }
    },
    stay: {
      question: { en: 'No need to be brave right away.', zh: '不需要马上勇敢。' },
      body: { en: 'First, look around. If you are safe enough in this moment, take one slow breath and let your body notice what is here.', zh: '先看看周围。如果此刻足够安全，就慢慢呼吸一次，让身体重新留意眼前真实存在的事物。' },
      breathe: { en: 'Take one slow breath', zh: '慢慢呼吸一次' },
      breathing: { en: 'Letting the alarm quiet down…', zh: '正在让警报慢慢平息……' },
      afterBreath: { en: 'Still here. Still you. The alarm can be turned down a little.', zh: '你还在这里，仍然是你。警报可以调小一点声。' }
    },
    understand: {
      question: { en: 'What am I afraid might happen?', zh: '我在担心什么可能发生？' },
      body: { en: 'Anxious thoughts can make a possibility feel immediate and certain. Let us slow down and look at what we know.', zh: '焦虑的想法，可能让一种“可能”显得像马上就会发生。我们慢下来，看看自己真正知道些什么。' },
      prompts: [
        { en: 'Of everything, which one thing am I most afraid of?', zh: '我最怕发生的，具体是哪一件事？' },
        { en: 'What suggests it might happen — and what suggests it might not?', zh: '有哪些迹象说明它可能发生？又有哪些迹象说明它未必会发生？' },
        { en: 'If the worst happened, who around me could help?', zh: '如果最坏的情况发生了，我身边的谁可以帮我？' }
      ]
    },
    respond: {
      question: { en: 'How can I be with it?', zh: '我可以怎样和它相处？' },
      body: { en: 'When fear is intense, soothing the body can make it easier to think about what is happening.', zh: '当恐惧很强烈时，先安抚身体，可能会让我们更容易看清正在发生什么。' },
      options: [
        { title: { en: 'Try star breathing', zh: '试试星星呼吸法' }, detail: { en: 'Trace a star with your finger: breathe in, pause, breathe out, and gently bring attention back.', zh: '用手指沿星星的边慢慢移动：吸气、停一停、呼气，把注意力轻轻带回来。' } },
        { title: { en: 'Write down the worst case', zh: '把“最坏情况”写下来' }, detail: { en: 'Writing it down can make it more specific and easier to examine.', zh: '写下来，可能会让它变得更具体，也更容易检查。' } },
        { title: { en: 'Check with someone you trust', zh: '找信任的人确认一下' }, detail: { en: 'Another perspective can help separate what is happening now from what fear predicts.', zh: '另一个人的视角，可能会帮助你分清：什么正在发生，什么只是恐惧的预想。' } }
      ]
    },
    reflect: {
      question: { en: 'What did I learn about myself today?', zh: '今天，我对自己有了什么新的发现？' },
      body: { en: 'Maybe: my body has been standing guard for me all along.', zh: '也许是：我的身体，一直在替我警戒。' },
      closing: { en: 'You heard the alarm and soothed it. That itself is a kind of bravery.', zh: '你听见了警报，也安抚了它。这本身就是一种勇敢。' }
    }
  }
};
