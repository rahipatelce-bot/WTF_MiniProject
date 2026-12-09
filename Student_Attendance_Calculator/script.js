
function calculateAttendance() {

    var name = document.getElementById("studentName").value;
    var course = document.getElementById("course").value;

    var total = Number(document.getElementById("totalClasses").value);
    var attended = Number(document.getElementById("attendedClasses").value);

    var result = document.getElementById("result");

    if (name == "" || course == "" ||
        document.getElementById("totalClasses").value == "" ||
        document.getElementById("attendedClasses").value == "") {

        result.innerHTML = "Please fill all the fields!";
    }

    else if (total <= 0 || attended < 0 || attended > total) {

        result.innerHTML = "Please enter valid attendance details!";
    }

    else {

        var percentage = (attended / total) * 100;

        var status;

        if (percentage >= 75) {
            status = "Eligible for Examination";
        }
        else {
            status = "Not Eligible for Examination";
        }

        result.innerHTML =
            "<h3>Attendance Result</h3>" +
            "Student Name: " + name + "<br>" +
            "Course: " + course + "<br>" +
            "Total Classes: " + total + "<br>" +
            "Attended Classes: " + attended + "<br>" +
            "Attendance: " + percentage.toFixed(2) + "%<br>" +
            "<b>" + status + "</b>";
    }
}

function resetForm() {

    document.getElementById("studentName").value = "";
    document.getElementById("course").value = "";
    document.getElementById("totalClasses").value = "";
    document.getElementById("attendedClasses").value = "";
    document.getElementById("result").innerHTML = "";
}
