function calculateGrade(mark) {
    let grade;

    if (mark >= 90 && mark <= 100) {
        grade = "A+";
    } else if (mark >= 80) {
        grade = "B";
    } else if (mark >= 70) {
        grade = "C";
    } else if (mark >= 60) {
        grade = "D";
    } else if (mark >= 0) {
        grade = "FAIL";
    } else {
        grade = "Absent / Invalid";
    }

    return grade;
}

// Test cases
console.log("Grade is: " + calculateGrade(92)); // A+
console.log("Grade is: " + calculateGrade(85)); // B
console.log("Grade is: " + calculateGrade(74)); // C
console.log("Grade is: " + calculateGrade(61)); // D
console.log("Grade is: " + calculateGrade(45)); // FAIL
console.log("Grade is: " + calculateGrade(-5)); // Absent / Invalid
