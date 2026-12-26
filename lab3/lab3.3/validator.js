function randomscore() {
    for (let i = 1; i <= 8; i++) {
        let score = Math.floor(Math.random() * 61) + 40;
        document.getElementById("score0" + i).textContent = score;
        document.getElementById("grade0" + i).textContent = "-";
    }
}

function calculateGrades() {
    for (let i = 1; i <= 8; i++) {
        let score = Number(document.getElementById("score0" + i).textContent);
        let grade = "";

        if (score >= 80) {
            grade = "A";
        }else if (score >= 70) {
            grade = "B";
        }else if (score >= 60) {
            grade = "C";
        }else if (score >= 50) {
            grade = "D";
        }else {
            grade = "F";
        }

        document.getElementById("grade0" + i).textContent = grade;
    }
}