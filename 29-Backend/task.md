# Express.js Practical Activity – Student Registration & Login

## Objective
Create a simple Student Registration and Login system using **Node.js, Express.js, JavaScript Map and Bcrypt**.

## Question 1: Student Registration

Create a POST API `/registerStudent`.

### Requirements
1. Accept the following details through the request body:
   - StudentName
   - StudentId
   - Email
   - Password
2. Check whether the StudentId already exists.
3. If the StudentId exists, display:
   `"Student already registered"`
4. Otherwise:
   - Hash the password using `bcrypt`.
   - Store the student details in a JavaScript Map.
5. Display:
   `"Student registered successfully"`

## Question 2: Student Login

Create a POST API `/studentLogin`.

### Requirements
1. Accept the following details through the request body:
   - StudentId
   - Password
2. Check whether the StudentId exists.
3. If the StudentId does not exist, display an appropriate error message.
4. Compare the entered password with the stored hashed password using `bcrypt.compare()`.
5. If the password matches, display:
   `"Login successful"`
6. Otherwise, display an appropriate error message.

