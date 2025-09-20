var engObtainedMarks = +prompt("Enter your Marks secured in English Subject");
var mathObtainedMarks = +prompt("Enter your Marks secured in Maths Subject");
var pstObtainedMarks = +prompt("Enter your Marks secured in Pakistan Studies Subject");

var totalMarks = 300;

var obtainedMarks = engObtainedMarks + mathObtainedMarks + pstObtainedMarks;

var percentage = (obtainedMarks/totalMarks) * 100;

if(percentage >= 80 && percentage < 100){

document.write("<br>Total marks " + totalMarks);
document.write("<br>Marks Obtained " + obtainedMarks);
document.write("<br>Percentage " + percentage + "%");
document.write("<br>Grade is A1");
document.write("<br>Remarks: Excellent")

}else if(percentage >=70){

document.write("<br>Total marks " + totalMarks);
document.write("<br>Marks Obtained " + obtainedMarks);
document.write("<br>Percentage " + percentage + "%");
document.write("<br>Grade: A");
document.write("<br>Remarks: Good")


}else if(percentage >=60){
document.write("<br>Total marks " + totalMarks);
document.write("<br>Marks Obtained " + obtainedMarks);
document.write("<br>Percentage " + percentage + "%");
document.write("<br>Grade: B");
document.write("<br>Remarks: You need to improve")

}else if(percentage < 60){
document.write("<br>Total marks " + totalMarks);
document.write("<br>Marks Obtained " + obtainedMarks);
document.write("<br>Percentage " + percentage + "%");
document.write("<br>You Are Fail");
document.write("<br>Remarks: Sorry! Try again next year");

}



