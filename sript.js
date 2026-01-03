function checkResult() {
    let score = 0;

    let answers = {
        q1: "Paris",
        q2: "HTML",
        q3: "Programming",
        q4: "script",
        q5: "Styling",
        q6: "a",
        q7: "//",
        q8: "src",
        q9: "color",
        q10: "Netscape"
    };

    for (let i = 1; i <= 10; i++) {
        let selected = document.querySelector(`input[name="q${i}"]:checked`);
        if (selected && selected.value === answers[`q${i}`]) {
            score++;
        }
    }

    document.getElementById("result").innerHTML =
        "🎉 Your Marks: " + score + " / 10";
}
