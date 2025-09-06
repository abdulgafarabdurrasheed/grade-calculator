let scores = [];

function calculateGrade() {
    scores = [];
    
    let math = document.getElementById('math').value;
    let english = document.getElementById('english').value;
    let science = document.getElementById('science').value;
    let history = document.getElementById('history').value;
    let art = document.getElementById('art').value;

    if (math === '' || english === '' || science === '' || history === '' || art === '') {
        console.log('Do not leave any score field empty');
        return;
    }

    let mathValue = Number(math);
    let englishValue = Number(english);
    let scienceValue = Number(science);
    let historyValue = Number(history);
    let artValue = Number(art);

    if (mathValue < 0 || mathValue > 100 || englishValue < 0 || englishValue > 100 || 
        scienceValue < 0 || scienceValue > 100 || historyValue < 0 || historyValue > 100 || 
        artValue < 0 || artValue > 100) {
        console.log('Please enter scores between 0 and 100!');
        return;
    }
    
    scores.push(mathValue);
    scores.push(englishValue);
    scores.push(scienceValue);
    scores.push(historyValue);
    scores.push(artValue);

    let total = scores[0] + scores[1] + scores[2] + scores[3] + scores[4];
    let average = total / scores.length;
    
    let letterGrade = '';
    if (average >= 70) {
        letterGrade = 'A';
    } else if (average >= 60) {
        letterGrade = 'B';
    } else if (average >= 50) {
        letterGrade = 'C';
    } else if (average >= 45) {
        letterGrade = 'D';
    } else {
        letterGrade = 'F';
    }


   alert("Grade Report: \n" + "Final Grade: " + letterGrade + "." + "\nCheck the console for detailed report.");
    console.log("Grade Report");
    console.log("Mathematics: " + scores[0]);
    console.log("English: " + scores[1]);
    console.log("Science: " + scores[2]);
    console.log("History: " + scores[3]);
    console.log("Art: " + scores[4]);
    console.log("Total Subjects: " + scores.length);
    console.log("Average Score: " + average.toFixed(1) + "%");
    console.log("Final Grade: " + letterGrade);
}

