from pathlib import Path
import json

questions = [
    {
        "question": "Which language are we learning?",
        "options": ["A. Java", "B. Python", "C. HTML", "D. C++"],
        "answer": "B"
    },
    {
        "question": "Which function displays output in Python?",
        "options": ["A. input()", "B. scan()", "C. print()", "D. show()"],
        "answer": "C"
    },
    {
        "question": "What is the correct file extension for Python?",
        "options": ["A. .java", "B. .html", "C. .txt", "D. .py"],
        "answer": "D"
    },
    {
        "question": "Which symbol is used for comments in Python?",
        "options": ["A. #", "B. //", "C. @", "D. $"],
        "answer": "A"
    },
    {
        "question": "Which data type stores True or False?",
        "options": ["A. int", "B. bool", "C. str", "D. float"],
        "answer": "B"
    }
]

output_path = Path(__file__).resolve().parent.parent / "questions.json"

with open(output_path, "w") as file:
    json.dump(questions, file, indent=4)

print("Questions successfully exported!")
