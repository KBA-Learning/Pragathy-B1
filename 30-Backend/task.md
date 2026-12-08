# Employee Management System

## Problem Statement

Develop an Employee Management System using Node.js and Express.js with role-based access control.

### 1. Employee Registration (Admin Only)

Create a POST API `/registerEmployee`.

**Requirements:**
- Accept EmployeeName, EmployeeId, Email, Password and UserRole.

### 2. Employee Login

Create a POST API `/employeeLogin`.

**Requirements:**
- Accept EmployeeId and Password.
- Check whether the EmployeeId exists.
- Compare the entered password with the stored hashed password using bcrypt.
- If the password is correct, generate a JWT token containing EmployeeId and UserRole.
- Store the token in an HTTP-only cookie.
- Otherwise, display an appropriate error message.


### 3. Search Employee by Name

Create a GET API `/getEmployeeByName/:name`.


### 4. Get All Employees

Create a GET API `/getAllEmployees`.


### 6. Admin Dashboard

Create a middleware called `checkAdmin`.

**Requirements:**
- Verify the JWT token from the cookie.
- Check whether the logged-in user's role is `admin`.
- If the role is admin, allow access using `next()`.
- Otherwise, display `"Access denied. Admin only"`.

Create a GET API `/adminDashboad` and use the `checkAdmin` middleware to protect it.



