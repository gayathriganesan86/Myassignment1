function calculateGrade(mark) {
    switch (true) {
        case (mark >= 90 && mark <= 100):
            return "A+";
        case ( mark >= 80 && mark < 90):
            return "B";
        case (mark >= 70 && mark < 80):
            return "C";
        case (mark >= 60 && mark < 70):
            return "D";
        case (mark >= 0 && mark < 60):
            return "FAIL";
        case (mark===null || mark === undefined):
            return "absent";
        default:
            return "Invalid Mark";
    }
}
let Actual_mark = 92;
console.log("grade is: " + calculateGrade(Actual_mark));
