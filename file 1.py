
print("================================")
print("       PYTHON QUIZ APP")
print("================================")

name = input("Enter your name: ")

print("\nWelcome,", name)
print("Let's test your general knowledge!\n")

questions = [
    {
        "question": "1. Which language are we learning?",
        "options": ["A. Java", "B. Python", "C. HTML", "D. C++"],
        "answer": "B"
    },
    {
        "question": "2. Which function displays output in Python?",
        "options": ["A. input()", "B. scan()", "C. print()", "D. show()"],
        "answer": "C"
    },
    {
        "question": "3. What is the correct file extension for Python?",
        "options": ["A. .java", "B. .html", "C. .txt", "D. .py"],
        "answer": "D"
    },
    {
        "question": "4. Which symbol is used for comments in Python?",
        "options": ["A. #", "B. //", "C. @", "D. $"],
        "answer": "A"
    },
    {
        "question": "5. Which data type stores True or False?",
        "options": ["A. int", "B. bool", "C. str", "D. float"],
        "answer": "B"
    }
]

score = 0

for q in questions:
    print("\n" + q["question"])

    for option in q["options"]:
        print(option)

    user_answer = input("Your answer (A/B/C/D): ").upper()

    if user_answer == q["answer"]:
        print("Correct!")
        score += 1
    else:
        print("Wrong! The correct answer is", q["answer"])

print("\n================================")
print("           QUIZ RESULT")
print("================================")
print("Player:", name)
print("Your score:", score, "/", len(questions))

if score == 5:
    print("Excellent work!")
elif score >= 3:
    print("Good job!")
else:
    print("Keep practising!")

print("Thanks for playing!")
