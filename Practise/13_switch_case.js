/* 

Write a program to print the day of the week based on a number (1–7).

Write a program to display the month name based on a month number (1–12).

Create a simple calculator using switch-case (+, -, *, /).

Write a program to check whether a character is a vowel or consonant.

Write a program to display a message based on a traffic light color (Red, Yellow, Green).

Write a program to print a grade based on a character (A, B, C, D, F).

Write a program to display the number of days in a month.

Write a program to check whether a number is between 1 and 5 using switch-case.




*/


// WAP to print the week days based on the provided choice
// 1, 2, 3, 4, 5, 6, 7 , default

let choice = 8;

switch (choice) {
  case 1: {
    console.log("Monday");
    break;
  }

  case 2: {
    console.log("Tuesday");
    break;
  }

  case 3: {
    console.log("Wednesday");
    break;
  }

  case 4: {
    console.log("Thursday");
    break;
  }

  case 5: {
    console.log("Friday");
    break;
  }

  case 6: {
    console.log("Saturday");
    break;
  }

  case 7: {
    console.log("Sunday");
    break;
  }

  default: {
    console.log("Please select correct choice from 1 to 7");
  }
}