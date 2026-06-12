import random, json
from dotenv import load_dotenv

# Омега генератор новостей
# 3000

tags = ['nature', 'science', 'animals', 'videogames', 'sports', 'IT', 'politics', 'beauty']
contents = {"1": ["a thrilling story about {}",
                "you wont believe what {} brings to the table",
                "{} is getting out of hand",
                "{} is honestly pretty cool",
                "the {} situation is insane"],
            "2": ["{} and {} combo is insane",
                "{} has {} now?!",
                "{} with {}",
                "you wont believe what {} has to do with {}",
                "is {} the new meta in {}"]}
def generate_news(i : int):
    numberOfTags = random.randint(1,2)
    t = list(set(random.choices(tags, k=numberOfTags)))
    content = random.choice(contents.get(str(len(t)))).format(*t)
    return {"content": content,
            "tags": t,
            "creator": "placeholder",
            "id":i}
news = []
for i in range(250):
    news.append(generate_news(i))

with open("news.json", "w") as file:
    json.dump(news, file)
