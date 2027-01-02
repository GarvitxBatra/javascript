// if else else-if
//switch case
// early return pattern

// && => for both cases



//switch case
switch(variable){
    case 1:
        console.log();
        break;
    case 2:
        console.log();
        break;
    case 3:
        console.log();
        break;
        default;
}



// early return pattern
// curly barticates ke bina if else
function getVal(val){
    if(val<100) return "A";
    else if (val <50) return "B";
    else return "C";
}

getVal(89);





//question 1 

function getGrade(score){
    if (score<100 && score >=90){
        return "A"
    }
    else if (score < 90 && score >= 80){
        return "B"
    }
    else if (score <80 && score >= 70){
        return "C"
    }
    else {
        return "D"
    }
}




// question 2 
//Rock-paper-scisors logic


//inaficent method
function rps(user, computer){
    if(user === "rock" && computer === "scisor") return "rock";
    if(user === "scisor" && computer === "rock") return "scisor";
    //you can continew this game by adding this 
}



//efficent method
function rps(user, computer){
    if (user === computer) return "draw";
    if(user === "rock" && computer === "scisor") return "user";
    if(user === "scisor" && computer === "paper") return "user";
    if(user === "paper" && computer === "rock") return "user";

    return "computer"
}

