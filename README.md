# Ex.06 Design of a Standard Calculator
## Date:01.12.2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calc.html

<html>
    <head>
        <title>Simple Calculator</title>
        <link rel="stylesheet" href="styles.css">
        <script src="myscript.js"></script>
    </head>
    <body>
        <h1>U Rishinder (26008317)</h1>
        <div class="container">   
            <input type="text" id="display" disabled>
            <br><br>
            <div class="parent">
                <div class="child">
                    <button onclick="Append('1')">1</button>
                </div>
                <div class="child">
                    <button onclick="Append('2')">2</button>
                </div>
                <div class="child">
                    <button onclick="Append('3')">3</button>
                </div>
                <div class="child">
                    <button onclick="Append('+')">+</button>
                </div>
            </div>
            <br>
            <div class="parent">
                <div class="child">
                    <button onclick="Append('4')">4</button>
                </div>
                <div class="child">
                    <button onclick="Append('5')">5</button>
                </div>
                <div class="child">
                    <button onclick="Append('6')">6</button>
                </div>
                <div class="child">
                    <button onclick="Append('-')">-</button>
                </div>
            </div>
            <br>
            <div class="parent">
                <div class="child">
                    <button onclick="Append('7')">7</button>
                </div>
                <div class="child">
                    <button onclick="Append('8')">8</button>
                </div>
                <div class="child">
                    <button onclick="Append('9')">9</button>
                </div>
                <div class="child">
                    <button onclick="Append('*')">*</button>
                </div>
            </div>
            <br>
            <div class="parent">
                <div class="child">
                    <button onclick="Append('0')">0</button>
                </div>
                <div class="child">
                    <button onclick="Answer()">=</button>
                </div>  
                <div class="child">
                    <button onclick="Clear()">AC</button>
                </div>
                <div class="child">
                    <button onclick="Append('/')">/</button>
                </div>
            </div>
        </div>
    </body>
</html>

styles.css

.container
{
    border: 2px solid black;
    width: 20%;
    padding: 10px;
    background: gray;
    border-radius: 10px;
}
button
{
    border-radius: 50%;
    border: 2px solid lightblue;
    box-shadow: 1px 3px black;
}
.parent
{
    display: flex;
    justify-content: space-evenly;
}

myscript.js

function Append(x)
{
    document.getElementById('display').value+=x;
}
function Clear()
{
    document.getElementById('display').value="";
}
function Answer()
{
    var expr=document.getElementById('display').value;
    document.getElementById('display').value=eval(expr);
}

```

## OUTPUT:
![alt text](image.png)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
