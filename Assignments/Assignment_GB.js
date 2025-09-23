function calculateGrade(mark) {
    let grade; 

    switch (true) {
        case (mark >= 90 && mark <= 100):
            grade = "A+";
            break;
        case (mark >= 80 && mark < 90):
            grade = "B";
            break;
        case (mark >= 70 && mark < 80):
            grade = "C";
            break;
        case (mark >= 60 && mark < 70):
            grade = "D";
            break;
        case (mark >= 0 && mark < 60):
            grade = "FAIL";
            break;
        default:
            grade = "Absent";
            break;
    }

    return grade; 
}

let Actual_mark = -1;
console.log("Grade is: " + calculateGrade(Actual_mark));
