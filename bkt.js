let studentList = "Quý, Nam, Lan, Hùng, Nam";

let students = studentList.split(",");
console.log(students);


let reverseList = students.reverse()//có thay đổi mảng gốc
console.log(reverseList);

let check = students.indexOf("Lan");
if(check == 1){
    console.log(`Tên ${students[2]} tồn tại trong mảng`);
}else{
    console.log(`Tên ${students[2]} không tồn tại trong mảng`);
}

let pos = students.includes("Nam");
console.log(students[0])

