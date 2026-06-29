const students =[
    {
        name : "john doe",
        age : 16,
        score: 85
    },

    {
        name : "mary james",
        age : 15,
        score: 42
    },

    {
        name : "peter wilson",
        age : 17,
        score: 65
    }

];
 function getGrade(score){
     if(score >= 70){
         return "A";
     }else if (score >= 60){
        return "B";
     }else if (score >= 50){
         return "C";
     }else{
         return "F";
     }
     }

    const formatName = (name) => { return name.toUpperCase();
    };

    let totalScore = 0;
    let myResult = " ";
    for (let student of students) {
    const grade = getGrade(student.score);
    const upperName = formatName(student.name);
    myResult +=`
                FULLNAME: ${upperName} <br>
                 AGE: ${student.age} <br>
                 SCORE: ${student.score} <br>
                  GRADE: ${grade} <br>
                
                ${student.age >= 16 
                ?"Eligible for Senior Exam"
                :"Not Eligible for Senior Exam" } <br>
                
                <hr>
            `;
    totalScore += student.score;
    }
    const averageScore = totalScore / students.length;
    myResult +=`
     TOTAL SCORE: ${totalScore} <br>
     AVERAGE SCORE: ${averageScore} <br>
    
`;

document.getElementById("outcome").innerHTML = myResult;