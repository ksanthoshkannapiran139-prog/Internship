/**
 * Java Mastery & Interactive Operators Portal - Main Application Logic
 * Implements: Theme toggler, Tab routing, JVM Compilation simulation,
 * Mock IDE simulator, Interactive MCQ challenges, Code Blank Puzzler,
 * XP/Score keeping, and Badge Celebrations.
 * Features: Dynamic Category dropdown in Mastery Arena to swap quizzes and exercises.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ================= GLOBAL STATE ================= */
    const state = {
        xp: parseInt(localStorage.getItem('java_mastery_xp')) || 0,
        theme: localStorage.getItem('java_mastery_theme') || 'dark',
        currentSection: 'intro-section',
        activeOpCategory: 'arithmetic',
        quizIndex: 0,
        quizScore: 0,
        puzzleIndex: 0,
        selectedPuzzleBlank: null,
        completedMCQ: false,
        completedPuzzles: false
    };

    // Operator Data for references and editor simulation in Tab 2
    const operatorCategories = {
        arithmetic: {
            title: "Arithmetic Operators",
            desc: "Arithmetic operators are used to perform mathematical operations such as addition, subtraction, multiplication, division, and modulo operations.",
            code: `<span class="keyword">public class</span> <span class="type">Main</span> {
    <span class="keyword">public static void</span> <span class="method">main</span>(<span class="type">String</span>[] args) {
        <span class="type">int</span> a = <span class="value">15</span>;
        <span class="type">int</span> b = <span class="value">4</span>;
        
        <span class="type">int</span> sum = a + b;       <span class="comment">// 15 + 4 = 19</span>
        <span class="type">int</span> diff = a - b;      <span class="comment">// 15 - 4 = 11</span>
        <span class="type">int</span> prod = a * b;      <span class="comment">// 15 * 4 = 60</span>
        <span class="type">int</span> quot = a / b;      <span class="comment">// 15 / 4 = 3 (Integer division)</span>
        <span class="type">int</span> rem = a % b;       <span class="comment">// 15 % 4 = 3 (Remainder)</span>
        
        <span class="type">System</span>.out.println(<span class="value">"Sum: "</span> + sum);
        <span class="type">System</span>.out.println(<span class="value">"Integer Division Quotient: "</span> + quot);
        <span class="type">System</span>.out.println(<span class="value">"Division Remainder: "</span> + rem);
    }
}`,
            console: [
                "Sum: 19",
                "Integer Division Quotient: 3",
                "Division Remainder: 3"
            ],
            table: [
                { symbol: "+", name: "Addition", example: "x + y", result: "Adds values on either side of the operator." },
                { symbol: "-", name: "Subtraction", example: "x - y", result: "Subtracts right-hand operand from left-hand operand." },
                { symbol: "*", name: "Multiplication", example: "x * y", result: "Multiplies values on either side of the operator." },
                { symbol: "/", name: "Division", example: "x / y", result: "Divides left-hand operand by right-hand operand." },
                { symbol: "%", name: "Modulus", example: "x % y", result: "Divides left-hand operand by right-hand operand and returns remainder." }
            ]
        },
        relational: {
            title: "Relational Operators",
            desc: "Relational operators (comparison operators) are used to compare two values. They always evaluate to a boolean result: either true or false.",
            code: `<span class="keyword">public class</span> <span class="type">Main</span> {
    <span class="keyword">public static void</span> <span class="method">main</span>(<span class="type">String</span>[] args) {
        <span class="type">int</span> priceA = <span class="value">250</span>;
        <span class="type">int</span> priceB = <span class="value">300</span>;
        
        <span class="type">boolean</span> isCheaper = priceA < priceB;        <span class="comment">// 250 < 300 = true</span>
        <span class="type">boolean</span> isEqual = priceA == priceB;        <span class="comment">// 250 == 300 = false</span>
        <span class="type">boolean</span> isDifferent = priceA != priceB;    <span class="comment">// 250 != 300 = true</span>
        
        <span class="type">System</span>.out.println(<span class="value">"Is A cheaper than B? "</span> + isCheaper);
        <span class="type">System</span>.out.println(<span class="value">"Are prices equal? "</span> + isEqual);
        <span class="type">System</span>.out.println(<span class="value">"Are prices different? "</span> + isDifferent);
    }
}`,
            console: [
                "Is A cheaper than B? true",
                "Are prices equal? false",
                "Are prices different? true"
            ],
            table: [
                { symbol: "==", name: "Equal to", example: "x == y", result: "Returns true if both operands are equal." },
                { symbol: "!=", name: "Not equal to", example: "x != y", result: "Returns true if operands are not equal." },
                { symbol: ">", name: "Greater than", example: "x > y", result: "Returns true if left operand is strictly larger than right." },
                { symbol: "<", name: "Less than", example: "x < y", result: "Returns true if left operand is strictly smaller than right." },
                { symbol: ">=", name: "Greater than or equal", example: "x >= y", result: "Returns true if left operand is larger than or equal to right." },
                { symbol: "<=", name: "Less than or equal", example: "x <= y", result: "Returns true if left operand is smaller than or equal to right." }
            ]
        },
        logical: {
            title: "Logical Operators",
            desc: "Logical operators combine multiple boolean expressions. Java implements 'short-circuit' evaluation: if the left operand determines the outcome, the right is not evaluated.",
            code: `<span class="keyword">public class</span> <span class="type">Main</span> {
    <span class="keyword">public static void</span> <span class="method">main</span>(<span class="type">String</span>[] args) {
        <span class="type">boolean</span> hasHighGPA = <span class="value">true</span>;
        <span class="type">boolean</span> hasGoodProjects = <span class="value">false</span>;
        
        <span class="comment">// Short-circuit AND (&&) requires BOTH to be true</span>
        <span class="type">boolean</span> getsJob = hasHighGPA && hasGoodProjects;
        
        <span class="comment">// Short-circuit OR (||) requires AT LEAST ONE to be true</span>
        <span class="type">boolean</span> getsInterview = hasHighGPA || hasGoodProjects;
        
        <span class="comment">// Logical NOT (!) reverses boolean state</span>
        <span class="type">boolean</span> needsTraining = !hasGoodProjects;
        
        <span class="type">System</span>.out.println(<span class="value">"Offered Job: "</span> + getsJob);
        <span class="type">System</span>.out.println(<span class="value">"Offered Interview: "</span> + getsInterview);
        <span class="type">System</span>.out.println(<span class="value">"Needs Project Training: "</span> + needsTraining);
    }
}`,
            console: [
                "Offered Job: false",
                "Offered Interview: true",
                "Needs Project Training: true"
            ],
            table: [
                { symbol: "&&", name: "Logical AND (Short-Circuit)", example: "x && y", result: "Returns true if both operands are true. If x is false, y is not evaluated." },
                { symbol: "||", name: "Logical OR (Short-Circuit)", example: "x || y", result: "Returns true if at least one operand is true. If x is true, y is not evaluated." },
                { symbol: "!", name: "Logical NOT", example: "!x", result: "Reverses the boolean state of the operand (true to false, false to true)." }
            ]
        },
        assignment: {
            title: "Assignment Operators",
            desc: "Assignment operators are used to assign values to variables. Compound assignments perform an operation on a variable and then assign the result back to that variable.",
            code: `<span class="keyword">public class</span> <span class="type">Main</span> {
    <span class="keyword">public static void</span> <span class="method">main</span>(<span class="type">String</span>[] args) {
        <span class="type">int</span> score = <span class="value">50</span>;      <span class="comment">// Simple assignment</span>
        
        score += <span class="value">10</span>;          <span class="comment">// Compound ADD: score = score + 10 = 60</span>
        score *= <span class="value">2</span>;           <span class="comment">// Compound MULTIPLY: score = score * 2 = 120</span>
        score %= <span class="value">7</span>;           <span class="comment">// Compound MODULO: score = score % 7 = 1</span>
        
        <span class="type">System</span>.out.println(<span class="value">"Final Score: "</span> + score);
    }
}`,
            console: [
                "Final Score: 1"
            ],
            table: [
                { symbol: "=", name: "Simple Assignment", example: "x = y", result: "Assigns value from right side to left variable." },
                { symbol: "+=", name: "Add Assignment", example: "x += y", result: "Equivalent to x = x + y." },
                { symbol: "-=", name: "Subtract Assignment", example: "x -= y", result: "Equivalent to x = x - y." },
                { symbol: "*=", name: "Multiply Assignment", example: "x *= y", result: "Equivalent to x = x * y." },
                { symbol: "/=", name: "Divide Assignment", example: "x /= y", result: "Equivalent to x = x / y." },
                { symbol: "%=", name: "Modulus Assignment", example: "x %= y", result: "Equivalent to x = x % y." }
            ]
        },
        unary: {
            title: "Unary Operators",
            desc: "Unary operators require only one operand. They are used to increment/decrement values, negate expressions, or perform bitwise complements.",
            code: `<span class="keyword">public class</span> <span class="type">Main</span> {
    <span class="keyword">public static void</span> <span class="method">main</span>(<span class="type">String</span>[] args) {
        <span class="type">int</span> counter = <span class="value">5</span>;
        
        <span class="comment">// Post-increment: returns initial value, THEN increments counter</span>
        <span class="type">int</span> resultPost = counter++;   
        
        <span class="comment">// Pre-increment: increments counter, THEN returns incremented value</span>
        <span class="type">int</span> resultPre = ++counter;    
        
        <span class="type">System</span>.out.println(<span class="value">"resultPost (counter++): "</span> + resultPost);
        <span class="type">System</span>.out.println("resultPre (++counter): " + resultPre);
        <span class="type">System</span>.out.println("Current counter value: " + counter);
    }
}`,
            console: [
                "resultPost (counter++): 5",
                "resultPre (++counter): 7",
                "Current counter value: 7"
            ],
            table: [
                { symbol: "++", name: "Increment (Pre/Post)", example: "++x or x++", result: "Increments value of operand by 1. Pre increments before evaluation, post after." },
                { symbol: "--", name: "Decrement (Pre/Post)", example: "--x or x--", result: "Decrements value of operand by 1. Pre decrements before evaluation, post after." },
                { symbol: "+", name: "Unary Plus", example: "+x", result: "Indicates positive value (default status for numbers)." },
                { symbol: "-", name: "Unary Minus", example: "-x", result: "Negates the operand numeric value." }
            ]
        },
        bitwise: {
            title: "Bitwise Operators",
            desc: "Bitwise operators manipulate the raw binary representations of integral numbers. They operate bit-by-bit.",
            code: `<span class="keyword">public class</span> <span class="type">Main</span> {
    <span class="keyword">public static void</span> <span class="method">main</span>(<span class="type">String</span>[] args) {
        <span class="type">int</span> a = <span class="value">5</span>;    <span class="comment">// Binary: 0101</span>
        <span class="type">int</span> b = <span class="value">3</span>;    <span class="comment">// Binary: 0011</span>
        
        <span class="type">int</span> andResult = a & b;    <span class="comment">// 0101 & 0011 = 0001 (1)</span>
        <span class="type">int</span> orResult  = a | b;    <span class="comment">// 0101 | 0011 = 0111 (7)</span>
        <span class="type">int</span> xorResult = a ^ b;    <span class="comment">// 0101 ^ 0011 = 0110 (6)</span>
        
        <span class="type">System</span>.out.println(<span class="value">"Bitwise AND (a & b): "</span> + andResult);
        <span class="type">System</span>.out.println(<span class="value">"Bitwise OR (a | b): "</span> + orResult);
        <span class="type">System</span>.out.println(<span class="value">"Bitwise XOR (a ^ b): "</span> + xorResult);
    }
}`,
            console: [
                "Bitwise AND (a & b): 1",
                "Bitwise OR (a | b): 7",
                "Bitwise XOR (a ^ b): 6"
            ],
            table: [
                { symbol: "&", name: "Bitwise AND", example: "x & y", result: "Returns 1 if both corresponding bits are 1, else 0." },
                { symbol: "|", name: "Bitwise OR", example: "x | y", result: "Returns 1 if at least one corresponding bit is 1." },
                { symbol: "^", name: "Bitwise XOR", example: "x ^ y", result: "Returns 1 if corresponding bits are opposite." },
                { symbol: "~", name: "Bitwise Complement", example: "~x", result: "Flips all bits (inverts 1s to 0s and vice-versa)." },
                { symbol: "<<", name: "Left Shift", example: "x << 2", result: "Shifts binary representation left by specified bits." },
                { symbol: ">>", name: "Right Shift", example: "x >> 2", result: "Shifts binary representation right (preserves sign bit)." }
            ]
        },
        ternary: {
            title: "Ternary Operator",
            desc: "The Ternary Operator is a shorthand placeholder for an if-then-else statement. It utilizes three operands in the format: condition ? value_if_true : value_if_false.",
            code: `<span class="keyword">public class</span> <span class="type">Main</span> {
    <span class="keyword">public static void</span> <span class="method">main</span>(<span class="type">String</span>[] args) {
        <span class="type">int</span> age = <span class="value">20</span>;
        
        <span class="type">String</span> status = (age >= <span class="value">18</span>) ? <span class="value">"Adult"</span> : <span class="value">"Minor"</span>;
        
        <span class="type">System</span>.out.println(<span class="value">"Person is an: "</span> + status);
        
        <span class="type">int</span> x = <span class="value">10</span>;
        <span class="type">int</span> y = <span class="value">20</span>;
        <span class="type">int</span> min = (x < y) ? x : y;   <span class="comment">// min = 10</span>
        <span class="type">System</span>.out.println(<span class="value">"Minimum value: "</span> + min);
    }
}`,
            console: [
                "Person is an: Adult",
                "Minimum value: 10"
            ],
            table: [
                { symbol: "? :", name: "Ternary Conditional", example: "cond ? exp1 : exp2", result: "Evaluates cond. If true, returns exp1. If false, returns exp2." }
            ]
        }
    };

    /* ================= DYNAMIC ARENA DATABASES ================= */
    const quizQuestionsDatabase = {
        arithmetic: [
            {
                num: "Question 1 of 3",
                text: "Evaluate standard arithmetic precedence. What will be printed by this expression?",
                code: `int result = 10 + 5 * 2 - 4 / 2;
System.out.println(result);`,
                options: ["18", "28", "8", "13"],
                correct: 0,
                explain: "Multiplication and division are evaluated first. So 10 + (5*2) - (4/2) => 10 + 10 - 2 = 18."
            },
            {
                num: "Question 2 of 3",
                text: "Determine standard integer division rules in Java.",
                code: `int val = 17 / 5 + 17 % 5;
System.out.println(val);`,
                options: ["5", "5.4", "3", "7"],
                correct: 0,
                explain: "17 / 5 evaluates to integer quotient 3. 17 % 5 is remainder 2. Thus, 3 + 2 = 5."
            },
            {
                num: "Question 3 of 3",
                text: "Calculate float type promotion operations.",
                code: `double output = 5 / 2.0;
System.out.println(output);`,
                options: ["2.5", "2", "2.0", "Will not compile"],
                correct: 0,
                explain: "Since 2.0 is a double literal, Java promotes the integer 5 to a double 5.0, resulting in standard double division 2.5."
            }
        ],
        relational: [
            {
                num: "Question 1 of 3",
                text: "Evaluate Boolean inequality assertions.",
                code: `boolean res = (15 >= 15) && (10 < 3);
System.out.println(res);`,
                options: ["false", "true", "Will compile with warning", "Will not compile"],
                correct: 0,
                explain: "(15 >= 15) is true, but (10 < 3) is false. True AND False always evaluates to false."
            },
            {
                num: "Question 2 of 3",
                text: "Review chaining equality relational checks.",
                code: `boolean res = (20 != 10) == true;
System.out.println(res);`,
                options: ["true", "false", "Will cause compilation mismatch", "Throws ClassCastException"],
                correct: 0,
                explain: "(20 != 10) is true. The expression evaluates to: true == true, which is true."
            },
            {
                num: "Question 3 of 3",
                text: "Character comparison checks. Java characters map internally to Unicode integer keys. Which statement is correct?",
                code: `boolean res = 'A' > 'B';
System.out.println(res);`,
                options: ["false", "true", "Will cause runtime error", "Will not compile"],
                correct: 0,
                explain: "'A' has Unicode key 65, and 'B' has key 66. Since 65 is not greater than 66, it resolves to false."
            }
        ],
        logical: [
            {
                num: "Question 1 of 3",
                text: "How does short-circuit evaluation work with logical OR (||)?",
                code: `boolean a = true;
boolean res = a || (5 / 0 == 0);
System.out.println(res);`,
                options: ["true (Short-circuited; division by zero is never executed)", "Throws ArithmeticException", "false", "Will not compile"],
                correct: 0,
                explain: "Because the left operand 'a' is true, the double OR operator short-circuits and immediately returns true. The right division-by-zero expression is completely skipped."
            },
            {
                num: "Question 2 of 3",
                text: "Evaluate a compound boolean expression with logical NOT (!).",
                code: `boolean x = true;
boolean y = false;
boolean z = !x && y || !y;
System.out.println(z);`,
                options: ["true", "false", "NullPointerException", "Will not compile"],
                correct: 0,
                explain: "1. !x AND y => !true && false => false && false = false. <br>2. !y => !false = true. <br>3. false OR true => true."
            },
            {
                num: "Question 3 of 3",
                text: "Short-circuit logical AND (&&) check.",
                code: `boolean res = false && (10 > 5);
System.out.println(res);`,
                options: ["false (Short-circuit skips right evaluation)", "true", "Will not compile", "ClassCastException"],
                correct: 0,
                explain: "Since the left-side is false, short-circuit AND (&&) halts evaluation immediately and returns false."
            }
        ],
        unary: [
            {
                num: "Question 1 of 3",
                text: "Evaluate standard post-increment updates.",
                code: `int a = 5;
int b = a++;
System.out.println("a:" + a + " b:" + b);`,
                options: ["a:6 b:5", "a:5 b:5", "a:6 b:6", "a:5 b:6"],
                correct: 0,
                explain: "Post-increment 'a++' returns original value 5 to 'b', and then increments 'a' to 6 in memory."
            },
            {
                num: "Question 2 of 3",
                text: "Examine prefix compound statements.",
                code: `int x = 3;
int y = ++x * 2;
System.out.println(y);`,
                options: ["8", "6", "7", "Will not compile"],
                correct: 0,
                explain: "Prefix '++x' increments x to 4 immediately, and then 4 * 2 is evaluated, giving 8."
            },
            {
                num: "Question 3 of 3",
                text: "Increment and decrement combo checks.",
                code: `int c = 10;
System.out.println(--c - c--);`,
                options: ["0", "1", "-1", "19"],
                correct: 0,
                explain: "1. '--c' decrements c to 9 and returns 9.<br>2. 'c--' returns the current value 9 (and schedules decrement to 8).<br>3. 9 - 9 = 0."
            }
        ],
        bitwise: [
            {
                num: "Question 1 of 3",
                text: "Calculate basic binary bit shift operations.",
                code: `int val = 4; // Binary: 0100
int result = val << 1;
System.out.println(result);`,
                options: ["8", "2", "16", "Will not compile"],
                correct: 0,
                explain: "Left shifting 4 (0100) by 1 bit yields 8 (1000). Conceptually, left-shifting by N multiplies the integer by 2^N."
            },
            {
                num: "Question 2 of 3",
                text: "Calculate bitwise AND operations.",
                code: `int a = 5; // 0101
int b = 3; // 0011
System.out.println(a & b);`,
                options: ["1", "7", "6", "0"],
                correct: 0,
                explain: "Bitwise AND comparison: 0101 & 0011. Only the last bit matches, yielding 0001 which represents integer 1."
            },
            {
                num: "Question 3 of 3",
                text: "Bitwise XOR identical matching outcome.",
                code: `int x = 45;
System.out.println(x ^ x);`,
                options: ["0", "45", "1", "-45"],
                correct: 0,
                explain: "XOR returns 1 if bits differ. Since a number XORed with itself has identical bit states, all result bits become 0."
            }
        ],
        ternary: [
            {
                num: "Question 1 of 3",
                text: "Ternary evaluation. What is the value of result?",
                code: `int result = (5 > 3) ? 10 : 20;
System.out.println(result);`,
                options: ["10", "20", "5", "Will not compile"],
                correct: 0,
                explain: "Condition (5 > 3) is true, therefore it returns the value before the colon, which is 10."
            },
            {
                num: "Question 2 of 3",
                text: "Evaluate nested ternary expressions.",
                code: `int score = 80;
String g = (score > 90) ? "A" : (score > 70) ? "B" : "C";
System.out.println(g);`,
                options: ["B", "A", "C", "Will not compile"],
                correct: 0,
                explain: "Score > 90 is false, so it moves to fallback expression: (score > 70) ? 'B' : 'C'. Since 80 > 70 is true, it yields 'B'."
            },
            {
                num: "Question 3 of 3",
                text: "Check ternary boolean conditional outcomes.",
                code: `boolean cond = false;
int value = cond ? 1 : 2;
System.out.println(value);`,
                options: ["2", "1", "0", "Will not compile"],
                correct: 0,
                explain: "Since condition is false, it outputs the fallback value after the colon, which is 2."
            }
        ],
        mixed: [
            {
                num: "Question 1 of 5",
                text: "Evaluate the precedence! What will be printed by the following expression?",
                code: `int result = 10 + 5 * 2 - 4 / 2;
System.out.println(result);`,
                options: ["18", "28", "8", "13"],
                correct: 0,
                explain: "Operator precedence prioritizes multiplication (*) and division (/) before addition (+) and subtraction (-). <br>Expression becomes: 10 + (5 * 2) - (4 / 2) => 10 + 10 - 2 => 20 - 2 = 18."
            },
            {
                num: "Question 2 of 5",
                text: "Examine Short-Circuiting. How many times will method evaluations execute in this logic?",
                code: `public static boolean check(String tag) {
    System.out.print(tag + " ");
    return false;
}
// Inside Main:
boolean res = check("A") && check("B");`,
                options: ["Prints 'A B' and res is false", "Prints 'A' and res is false", "Prints 'B' and res is false", "Will not compile"],
                correct: 1,
                explain: "The double AND operator (&&) implements short-circuiting. If the left-hand operand evaluates to false, Java skip-evaluates the right-hand side because the overall expression is guaranteed to be false. Thus, only check('A') executes."
            },
            {
                num: "Question 3 of 5",
                text: "Identify Unary Pre/Post behavior. What is printed by this counter snippet?",
                code: `int x = 5;
int y = x++ + ++x;
System.out.println("x:" + x + " y:" + y);`,
                options: ["x:7 y:12", "x:6 y:12", "x:7 y:11", "x:6 y:11"],
                correct: 0,
                explain: "1. 'x++' returns original value 5, but schedules x to become 6.<br>2. In the next part, '++x' increments the current value 6 to 7 immediately, returning 7.<br>3. 'y' gets evaluated as 5 + 7 = 12.<br>4. The final value of x is 7."
            },
            {
                num: "Question 4 of 5",
                text: "Evaluate standard relational checks. What is the value of result?",
                code: `int val = 15;
boolean result = (val != 15) || (val >= 10 && val % 2 != 0);`,
                options: ["true", "false", "Will cause arithmetic exception"],
                correct: 0,
                explain: "Let's breakdown:<br>1. (val != 15) is false.<br>2. On the right, (val >= 10) is true AND (val % 2 != 0) => (15 % 2 = 1 != 0) is true.<br>3. Right side resolves to true && true => true.<br>4. false || true => true."
            },
            {
                num: "Question 5 of 5",
                text: "Determine Ternary nested expression logic. What will print?",
                code: `int score = 75;
String grade = (score > 90) ? "A" : (score > 70) ? "B" : "C";
System.out.println(grade);`,
                options: ["A", "B", "C", "Will not compile due to syntax"],
                correct: 1,
                explain: "Java allows nesting ternary operators. Since score > 90 is false, it goes to the fallback expression: (score > 70) ? 'B' : 'C'. Since score is 75, (75 > 70) is true, resulting in grade 'B'."
            }
        ]
    };

    const puzzlesDatabase = {
        arithmetic: [
            {
                inst: "Determine division assignment to update value correctly.",
                goal: "value = 4",
                code: `int value = 20;
value [blank1] 5;`,
                blanks: {
                    blank1: { correct: "/=", value: null }
                },
                chips: ["/=", "*=", "+=", "%=", "="]
            },
            {
                inst: "Solve modulo operation parameters.",
                goal: "remainder = 3",
                code: `int remainder = 18 [blank1] 5;`,
                blanks: {
                    blank1: { correct: "%", value: null }
                },
                chips: ["%", "/", "*", "-", "+"]
            }
        ],
        relational: [
            {
                inst: "Check evaluation checks for adult voting ages.",
                goal: "canVote = true",
                code: `int age = 18;
boolean canVote = age [blank1] 18;`,
                blanks: {
                    blank1: { correct: ">=", value: null }
                },
                chips: [">=", ">", "<", "==", "!="]
            },
            {
                inst: "Assess perfect test score match constraints.",
                goal: "isPerfect = true",
                code: `int score = 100;
boolean isPerfect = score [blank1] 100;`,
                blanks: {
                    blank1: { correct: "==", value: null }
                },
                chips: ["==", "!=", ">=", "=", "<="]
            }
        ],
        logical: [
            {
                inst: "Verify both login session credentials synchronously.",
                goal: "allowed = true",
                code: `boolean hasUser = true;
boolean hasPass = true;
boolean allowed = hasUser [blank1] hasPass;`,
                blanks: {
                    blank1: { correct: "&&", value: null }
                },
                chips: ["&&", "||", "!", "&", "|"]
            },
            {
                inst: "Verify at least one pass status criteria.",
                goal: "hasAccess = true",
                code: `boolean isAdmin = false;
boolean isEditor = true;
boolean hasAccess = isAdmin [blank1] isEditor;`,
                blanks: {
                    blank1: { correct: "||", value: null }
                },
                chips: ["||", "&&", "!", "^", "=="]
            }
        ],
        unary: [
            {
                inst: "Apply pre-increment unary updates.",
                goal: "score = 11",
                code: `int score = 10;
[blank1]score;`,
                blanks: {
                    blank1: { correct: "++", value: null }
                },
                chips: ["++", "--", "+", "-", "!"]
            },
            {
                inst: "Evaluate post-decrement assignment values.",
                goal: "b = 10, a = 9",
                code: `int a = 10;
int b = a[blank1];`,
                blanks: {
                    blank1: { correct: "--", value: null }
                },
                chips: ["--", "++", "+", "-", "~"]
            }
        ],
        bitwise: [
            {
                inst: "Implement shifts to divide value by 4.",
                goal: "res = 2",
                code: `int val = 8;
int res = val [blank1] 2; // Shift right by 2`,
                blanks: {
                    blank1: { correct: ">>", value: null }
                },
                chips: [">>", "<<", "&", "|", "^"]
            },
            {
                inst: "Evaluate binary XOR opposite bit matching outputs.",
                goal: "res = 6",
                code: `int a = 5; // 0101
int b = 3; // 0011
int res = a [blank1] b;`,
                blanks: {
                    blank1: { correct: "^", value: null }
                },
                chips: ["^", "&", "|", "<<", ">>"]
            }
        ],
        ternary: [
            {
                inst: "Complete ternary condition statements.",
                goal: "status = \"Free\"",
                code: `int price = 0;
String status = (price == 0) [blank1] "Free" [blank2] "Premium";`,
                blanks: {
                    blank1: { correct: "?", value: null },
                    blank2: { correct: ":", value: null }
                },
                chips: ["?", ":", "&&", "||", "==", "!="]
            }
        ],
        mixed: [
            {
                inst: "Complete the condition expression to verify if the candidate is old enough to vote.",
                goal: "voterStatus = \"Eligible\"",
                code: `int age = 20;
String voterStatus = (age [blank1] 18) [blank2] "Eligible" : "Not Eligible";`,
                blanks: {
                    blank1: { correct: ">=", value: null },
                    blank2: { correct: "?", value: null }
                },
                chips: [">=", "?", "<", "==", ":", "&&"]
            },
            {
                inst: "Complete the compound expression to determine if a number is positive AND even.",
                goal: "isEvenPositive = true",
                code: `int num = 12;
boolean isEvenPositive = (num > 0) [blank1] (num % 2 [blank2] 0);`,
                blanks: {
                    blank1: { correct: "&&", value: null },
                    blank2: { correct: "==", value: null }
                },
                chips: ["&&", "==", "||", "%", "!=", "="]
            },
            {
                inst: "Set the variable values utilizing compound division and addition updates.",
                goal: "result = 10",
                code: `int value = 40;
value [blank1] 4;  // value becomes 10
value [blank2] 5;  // value becomes 15
value [blank3] 5;  // value becomes 10`,
                blanks: {
                    blank1: { correct: "/=", value: null },
                    blank2: { correct: "+=", value: null },
                    blank3: { correct: "-=", value: null }
                },
                chips: ["/=", "+=", "-=", "*=", "%=", "="]
            }
        ]
    };

    // Active arrays referenced by quiz/puzzle rendering logic
    let quizQuestions = quizQuestionsDatabase['arithmetic'];
    let puzzles = puzzlesDatabase['arithmetic'];


    /* ================= DOM CACHING & REBINDING ================= */
    let originalQuizCardHtml = '';
    let originalPuzzleCardHtml = '';

    // Active MCQ DOM Pointers
    let quizProgress, quizQNum, quizQText, quizQCode, quizOptions, quizFeedback, quizNextBtn;
    // Active Puzzle DOM Pointers
    let puzzleInst, puzzleGoal, puzzleCodeTemplate, puzzleChips, puzzleVerifyBtn, puzzleResetBtn;

    function rebindArenaElements() {
        quizProgress = document.getElementById('quiz-progress');
        quizQNum = document.getElementById('quiz-q-num');
        quizQText = document.getElementById('quiz-q-text');
        quizQCode = document.getElementById('quiz-q-code');
        quizOptions = document.getElementById('quiz-options');
        quizFeedback = document.getElementById('quiz-feedback');
        quizNextBtn = document.getElementById('quiz-next-btn');

        puzzleInst = document.getElementById('puzzle-inst');
        puzzleGoal = document.getElementById('puzzle-goal');
        puzzleCodeTemplate = document.getElementById('puzzle-code-template');
        puzzleChips = document.getElementById('puzzle-chips');
        puzzleVerifyBtn = document.getElementById('puzzle-verify-btn');
        puzzleResetBtn = document.getElementById('puzzle-reset-btn');
    }


    /* ================= INITIALIZATION ================= */
    function init() {
        setupTheme();
        updateXPDisplay(0); // loads from state
        setupRouting();
        setupWORASimulator();
        setupOperatorsReference();

        // Cache the original HTML formats to restore on category toggle
        originalQuizCardHtml = document.getElementById('quiz-card').innerHTML;
        originalPuzzleCardHtml = document.getElementById('puzzle-card').innerHTML;
        
        rebindArenaElements();

        // Setup drop-down category selector in Arena
        setupArenaDropdownSelector();

        // Default renders
        setupPracticeMCQ();
        setupPracticePuzzles();
    }


    /* ================= DYNAMIC ARENA DROPDOWN SELECTOR ================= */
    function setupArenaDropdownSelector() {
        const categorySelect = document.getElementById('arena-category-select');
        if (!categorySelect) return;

        categorySelect.addEventListener('change', (e) => {
            const selectedCategory = e.target.value;

            // Reset scores & completion state for the new practice category
            state.quizIndex = 0;
            state.quizScore = 0;
            state.puzzleIndex = 0;
            state.completedMCQ = false;
            state.completedPuzzles = false;

            // Restore the standard container layouts
            document.getElementById('quiz-card').innerHTML = originalQuizCardHtml;
            document.getElementById('puzzle-card').innerHTML = originalPuzzleCardHtml;

            // Re-cache pointers and update lists
            rebindArenaElements();
            quizQuestions = quizQuestionsDatabase[selectedCategory] || quizQuestionsDatabase['mixed'];
            puzzles = puzzlesDatabase[selectedCategory] || puzzlesDatabase['mixed'];

            // Re-trigger game systems
            setupPracticeMCQ();
            setupPracticePuzzles();
        });
    }


    /* ================= THEME CONTROLLER ================= */
    const themeBtn = document.getElementById('theme-btn');
    const themeIcon = document.getElementById('theme-icon');

    function setupTheme() {
        if (state.theme === 'light') {
            document.body.classList.add('light-theme');
            themeIcon.textContent = '☀️';
        } else {
            document.body.classList.remove('light-theme');
            themeIcon.textContent = '🌙';
        }

        themeBtn.addEventListener('click', () => {
            if (document.body.classList.contains('light-theme')) {
                document.body.classList.remove('light-theme');
                themeIcon.textContent = '🌙';
                state.theme = 'dark';
            } else {
                document.body.classList.add('light-theme');
                themeIcon.textContent = '☀️';
                state.theme = 'light';
            }
            localStorage.setItem('java_mastery_theme', state.theme);
        });
    }


    /* ================= SCORE & XP KEEPING ================= */
    const xpValueEl = document.getElementById('xp-value');

    function updateXPDisplay(gain = 0) {
        if (gain > 0) {
            state.xp += gain;
            localStorage.setItem('java_mastery_xp', state.xp);
            // Dynamic count up styling
            let current = state.xp - gain;
            const target = state.xp;
            const duration = 800; // ms
            const stepTime = Math.max(Math.floor(duration / gain), 15);
            
            const timer = setInterval(() => {
                current += 1;
                xpValueEl.textContent = current;
                if (current >= target) {
                    clearInterval(timer);
                    xpValueEl.textContent = target;
                }
            }, stepTime);
            
            triggerConfetti();
        } else {
            xpValueEl.textContent = state.xp;
        }
    }


    /* ================= SPA ROUTING & TABS ================= */
    const tabButtons = document.querySelectorAll('.nav-tab-btn');
    const sections = document.querySelectorAll('.content-section');

    function setupRouting() {
        tabButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const targetId = btn.getAttribute('data-target');
                switchSection(targetId);
            });
        });

        // Hero exploration links
        document.getElementById('hero-explore-btn').addEventListener('click', () => {
            switchSection('operators-section');
        });
        document.getElementById('hero-practice-btn').addEventListener('click', () => {
            switchSection('arena-section');
        });
        document.getElementById('logo-refresh').addEventListener('click', () => {
            switchSection('intro-section');
        });
    }

    function switchSection(targetId) {
        // Toggle tab button states
        tabButtons.forEach(btn => {
            if (btn.getAttribute('data-target') === targetId) {
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');
            } else {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            }
        });

        // Fade Out current, Fade In target
        const currentActive = document.querySelector('.content-section.active');
        if (currentActive) {
            currentActive.style.opacity = '0';
            currentActive.style.transform = 'translateY(15px)';
            
            setTimeout(() => {
                currentActive.classList.remove('active');
                
                const nextActive = document.getElementById(targetId);
                nextActive.classList.add('active');
                
                // Allow class reflow
                setTimeout(() => {
                    nextActive.style.opacity = '1';
                    nextActive.style.transform = 'translateY(0)';
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 30);
            }, 300);
        }
        state.currentSection = targetId;
    }


    /* ================= WORA COMPILATION PIPELINE SIMULATOR ================= */
    const simRunBtn = document.getElementById('sim-run-btn');
    const simResetBtn = document.getElementById('sim-reset-btn');
    const simOutputBox = document.getElementById('sim-output-box');
    const simOutputText = document.getElementById('sim-output-text');
    const simBadgeType = document.getElementById('sim-badge-type');
    const flowProgressLine = document.getElementById('flow-progress-line');
    
    const steps = {
        source: document.getElementById('step-source'),
        compile: document.getElementById('step-compile'),
        bytecode: document.getElementById('step-bytecode'),
        execute: document.getElementById('step-execute')
    };

    const platforms = {
        win: document.getElementById('platform-win'),
        mac: document.getElementById('platform-mac'),
        linux: document.getElementById('platform-linux')
    };

    let simTimer = null;

    function setupWORASimulator() {
        simRunBtn.addEventListener('click', () => {
            startSimulation();
        });

        simResetBtn.addEventListener('click', () => {
            resetSimulation();
        });
    }

    function resetSimulation() {
        clearTimeout(simTimer);
        simRunBtn.disabled = false;
        simRunBtn.textContent = '🚀 Start Compilation Pipeline';
        
        // Reset steps classes
        Object.values(steps).forEach(step => {
            step.classList.remove('active', 'completed');
        });
        
        // Reset platforms classes
        Object.values(platforms).forEach(p => {
            p.classList.remove('active');
        });

        flowProgressLine.style.width = '0%';
        simOutputBox.classList.remove('active');
        simOutputText.innerHTML = 'Select code to begin...';
        simBadgeType.textContent = 'source code';
    }

    function startSimulation() {
        resetSimulation();
        simRunBtn.disabled = true;
        simRunBtn.textContent = '⚡ Simulating...';
        simOutputBox.classList.add('active');

        // Step 1: Source Code
        steps.source.classList.add('active');
        simBadgeType.textContent = 'HelloWorld.java (Source Code)';
        simOutputText.innerHTML = `<span style="color: #f97316;">public class</span> <span style="color: #3b82f6;">HelloWorld</span> {
    <span style="color: #f97316;">public static void</span> <span style="color: #a855f7;">main</span>(String[] args) {
        System.out.println(<span style="color: #10b981;">"Hello, World!"</span>);
    }
}`;

        // Step 2: Compilation
        simTimer = setTimeout(() => {
            steps.source.classList.remove('active');
            steps.source.classList.add('completed');
            steps.compile.classList.add('active');
            flowProgressLine.style.width = '33%';

            simBadgeType.textContent = 'Terminal (javac execution)';
            simOutputText.innerHTML = `<span style="color: #a855f7;">c:\\Internsip&gt;</span> javac HelloWorld.java
<span style="color: #10b981;">Compiling...</span>
Parsing abstract syntax trees (AST)...
Performing strict static semantic audits...
Generating cross-platform VM intermediate bytecode formats...
Compilation successful. Zero errors detected.`;

            // Step 3: Bytecode
            simTimer = setTimeout(() => {
                steps.compile.classList.remove('active');
                steps.compile.classList.add('completed');
                steps.bytecode.classList.add('active');
                flowProgressLine.style.width = '66%';

                simBadgeType.textContent = 'HelloWorld.class (Bytecode Hex-View)';
                simOutputText.innerHTML = `CA FE BA BE 00 00 00 34 00 1D 0A 00 06 00 0F 09
00 10 00 11 08 00 12 0A 00 13 00 14 07 00 15 07
00 16 01 00 06 3C 69 6E 69 74 3E 01 00 03 28 29
<span style="color: var(--accent-cyan); font-weight: bold;">// Magical Header CAFEBABE guarantees execution safety!</span>`;

                // Step 4: JVM Platform Execution
                simTimer = setTimeout(() => {
                    steps.bytecode.classList.remove('active');
                    steps.bytecode.classList.add('completed');
                    steps.execute.classList.add('active');
                    flowProgressLine.style.width = '100%';

                    simBadgeType.textContent = 'JVM Runtimes';
                    simOutputText.innerHTML = `<span style="color: #a855f7;">c:\\Internsip&gt;</span> java HelloWorld
<span style="color: var(--success); font-weight: bold;">Hello, World!</span>`;

                    // Activate platform bubbles concurrently
                    platforms.win.classList.add('active');
                    platforms.mac.classList.add('active');
                    platforms.linux.classList.add('active');

                    // Complete!
                    simTimer = setTimeout(() => {
                        steps.execute.classList.remove('active');
                        steps.execute.classList.add('completed');
                        simRunBtn.disabled = false;
                        simRunBtn.textContent = '🚀 Simulation Complete! Run Again';
                        
                        // First-time XP boost for compiling
                        if (state.xp === 0) {
                            updateXPDisplay(10);
                        }
                    }, 1000);

                }, 1800);
            }, 1800);
        }, 1800);
    }


    /* ================= OPERATORS CATALOG & IDE PLAYGROUND ================= */
    const categoryButtons = document.querySelectorAll('.operator-menu-btn');
    const opCategoryTitle = document.getElementById('op-category-title');
    const opCategoryDesc = document.getElementById('op-category-desc');
    const opTableBody = document.getElementById('op-table-body');
    const ideEditorCode = document.getElementById('ide-editor-code');
    const runCodeBtn = document.getElementById('run-code-btn');
    const ideConsole = document.getElementById('ide-console');

    function setupOperatorsReference() {
        categoryButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                categoryButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const category = btn.getAttribute('data-category');
                loadOperatorCategory(category);
            });
        });

        runCodeBtn.addEventListener('click', () => {
            simulateCodeExecution();
        });

        // Initialize table with default Arithmetic category
        loadOperatorCategory('arithmetic');
    }

    function loadOperatorCategory(category) {
        state.activeOpCategory = category;
        const data = operatorCategories[category];

        opCategoryTitle.textContent = data.title;
        opCategoryDesc.textContent = data.desc;

        // Render Table
        opTableBody.innerHTML = '';
        data.table.forEach(op => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><span class="op-symbol-badge">${escapeHtml(op.symbol)}</span></td>
                <td><strong>${escapeHtml(op.name)}</strong></td>
                <td><span class="op-code-font">${escapeHtml(op.example)}</span></td>
                <td>${escapeHtml(op.result)}</td>
            `;
            opTableBody.appendChild(row);
        });

        // Load Code into IDE
        ideEditorCode.innerHTML = data.code;

        // Reset console display
        ideConsole.innerHTML = `<div class="console-line"><span class="console-prompt">&gt;</span> Ready. Press 'Run Code Simulation' to see standard output for ${data.title}.</div>`;
    }

    function simulateCodeExecution() {
        runCodeBtn.disabled = true;
        const categoryData = operatorCategories[state.activeOpCategory];
        
        ideConsole.innerHTML = `
            <div class="console-line"><span class="console-prompt">&gt;</span> javac Main.java <span class="console-loading">🔄</span></div>
            <div class="console-line"><span class="console-prompt">&gt;</span> java Main</div>
        `;

        setTimeout(() => {
            // Remove loading spinner
            ideConsole.innerHTML = `
                <div class="console-line"><span class="console-prompt">&gt;</span> javac Main.java</div>
                <div class="console-line"><span class="console-prompt">&gt;</span> java Main</div>
            `;

            // Print simulation output lines
            categoryData.console.forEach(line => {
                const lineDiv = document.createElement('div');
                lineDiv.className = 'console-line';
                // highlight output values
                const formatted = line.replace(/(true|false|\d+)/g, '<span class="console-output-value">$1</span>');
                lineDiv.innerHTML = formatted;
                ideConsole.appendChild(lineDiv);
            });

            // Scroll console to bottom
            ideConsole.scrollTop = ideConsole.scrollHeight;
            runCodeBtn.disabled = false;

            // XP award for exploring playground code
            if (state.xp < 50) {
                updateXPDisplay(10);
            }
        }, 1200);
    }


    /* ================= GAME 1: OPERATOR MCQ CHALLENGE ================= */
    function setupPracticeMCQ() {
        if (!quizNextBtn) return;
        
        quizNextBtn.addEventListener('click', () => {
            if (state.quizIndex < quizQuestions.length - 1) {
                state.quizIndex++;
                renderQuestion();
            } else {
                // MCQ Finished! Award major XP
                state.completedMCQ = true;
                updateXPDisplay(40);
                
                // Show completion summary
                document.getElementById('quiz-card').innerHTML = `
                    <div class="arena-card-header">
                        <div class="arena-card-badge">🏆</div>
                        <div class="arena-card-title">
                            <h3>Challenge Completed!</h3>
                            <p>You have mastered the selected operator theory.</p>
                        </div>
                    </div>
                    <div style="text-align: center; padding: 2rem 1rem;">
                        <h2 class="text-gradient-accent" style="font-size: 1.8rem; margin-bottom: 1rem;">Category Score Maximized!</h2>
                        <p style="color: var(--text-secondary); margin-bottom: 2.5rem;">You answered all questions correctly and unlocked +40 XP!</p>
                        <div class="xp-badge" style="display: inline-flex; font-size: 1.15rem; padding: 0.5rem 1.5rem; justify-content: center; width: auto; margin-bottom: 1.5rem;">⭐ +40 XP Awarded</div>
                        <p style="font-size: 0.85rem; color: var(--text-muted);">Swap the category dropdown above to practice other operators!</p>
                    </div>
                `;
                checkGlobalMastery();
            }
        });

        renderQuestion();
    }

    function renderQuestion() {
        if (quizQuestions.length === 0) return;
        const q = quizQuestions[state.quizIndex];
        
        // Progress & Headers
        const percent = ((state.quizIndex) / quizQuestions.length) * 100;
        if (quizProgress) quizProgress.style.width = `${percent}%`;
        if (quizQNum) quizQNum.textContent = q.num;
        if (quizQText) quizQText.textContent = q.text;
        if (quizQCode) quizQCode.textContent = q.code;

        // Reset inputs and button
        if (quizOptions) quizOptions.innerHTML = '';
        if (quizFeedback) quizFeedback.style.display = 'none';
        if (quizNextBtn) quizNextBtn.disabled = true;

        q.options.forEach((opt, idx) => {
            const li = document.createElement('li');
            const btn = document.createElement('button');
            btn.className = 'quiz-option-btn';
            btn.innerHTML = `<span>${escapeHtml(opt)}</span>`;
            btn.addEventListener('click', () => handleOptionSelection(idx));
            li.appendChild(btn);
            if (quizOptions) quizOptions.appendChild(li);
        });
    }

    function handleOptionSelection(selectedIdx) {
        const q = quizQuestions[state.quizIndex];
        const optionButtons = quizOptions.querySelectorAll('.quiz-option-btn');
        
        // Disable all options once clicked
        optionButtons.forEach(btn => btn.disabled = true);

        if (quizFeedback) quizFeedback.style.display = 'block';
        if (quizNextBtn) quizNextBtn.disabled = false;

        if (selectedIdx === q.correct) {
            optionButtons[selectedIdx].classList.add('correct');
            if (quizFeedback) {
                quizFeedback.className = 'quiz-feedback-box correct';
                quizFeedback.innerHTML = `<strong>✨ Correct Output!</strong>${q.explain}`;
            }
            updateXPDisplay(10);
        } else {
            optionButtons[selectedIdx].classList.add('incorrect');
            optionButtons[q.correct].classList.add('correct');
            if (quizFeedback) {
                quizFeedback.className = 'quiz-feedback-box incorrect';
                quizFeedback.innerHTML = `<strong>⚠️ Incorrect Selection</strong>${q.explain}`;
            }
        }
        
        // Scroll MCQ card down slightly to focus on feedback
        document.getElementById('quiz-card').scrollTop = document.getElementById('quiz-card').scrollHeight;
    }


    /* ================= GAME 2: CODE PUZZLER ================= */
    function setupPracticePuzzles() {
        if (!puzzleVerifyBtn) return;

        puzzleVerifyBtn.addEventListener('click', () => {
            verifyPuzzleAnswer();
        });

        if (puzzleResetBtn) {
            puzzleResetBtn.addEventListener('click', () => {
                resetActivePuzzle();
            });
        }

        renderPuzzle();
    }

    function renderPuzzle() {
        if (puzzles.length === 0) return;
        const p = puzzles[state.puzzleIndex];
        state.selectedPuzzleBlank = null;

        if (puzzleInst) puzzleInst.textContent = p.inst;
        if (puzzleGoal) puzzleGoal.textContent = p.goal;

        // Parse and render template with blank buttons
        let formattedCode = p.code;
        Object.keys(p.blanks).forEach(key => {
            const blankValue = p.blanks[key].value || '?';
            const extraClass = p.blanks[key].value ? 'filled' : '';
            formattedCode = formattedCode.replace(`[${key}]`, `<button class="puzzle-blank ${extraClass}" data-key="${key}">${blankValue}</button>`);
        });

        if (puzzleCodeTemplate) {
            puzzleCodeTemplate.innerHTML = `<pre><code>${formattedCode}</code></pre>`;
        }

        // Bind events to generated blanks
        const blanks = puzzleCodeTemplate.querySelectorAll('.puzzle-blank');
        blanks.forEach(blank => {
            blank.addEventListener('click', () => {
                const key = blank.getAttribute('data-key');
                state.selectedPuzzleBlank = key;
                blanks.forEach(b => b.style.outline = 'none');
                blank.style.outline = '2px solid var(--accent-purple)';
            });
        });

        // Select the first blank by default
        if (blanks.length > 0) {
            blanks[0].click();
        }

        // Render chips list
        if (puzzleChips) {
            puzzleChips.innerHTML = '';
            p.chips.forEach(chipSymbol => {
                const chip = document.createElement('div');
                chip.className = 'puzzle-chip';
                chip.textContent = chipSymbol;
                
                // Check if this chip is already used in a blank
                const isUsed = Object.values(p.blanks).some(b => b.value === chipSymbol);
                if (isUsed) {
                    chip.classList.add('used');
                }

                chip.addEventListener('click', () => {
                    if (chip.classList.contains('used')) return;
                    fillSelectedBlank(chipSymbol);
                });
                puzzleChips.appendChild(chip);
            });
        }
    }

    function fillSelectedBlank(symbol) {
        if (!state.selectedPuzzleBlank) return;
        const p = puzzles[state.puzzleIndex];
        
        p.blanks[state.selectedPuzzleBlank].value = symbol;
        renderPuzzle();
    }

    function resetActivePuzzle() {
        const p = puzzles[state.puzzleIndex];
        Object.keys(p.blanks).forEach(key => {
            p.blanks[key].value = null;
        });
        renderPuzzle();
    }

    function verifyPuzzleAnswer() {
        const p = puzzles[state.puzzleIndex];
        let allCorrect = true;

        const blanks = puzzleCodeTemplate.querySelectorAll('.puzzle-blank');

        blanks.forEach(blank => {
            const key = blank.getAttribute('data-key');
            const userVal = p.blanks[key].value;
            const correctVal = p.blanks[key].correct;

            if (userVal === correctVal) {
                blank.className = 'puzzle-blank correct filled';
            } else {
                blank.className = 'puzzle-blank incorrect filled';
                allCorrect = false;
            }
        });

        if (allCorrect) {
            updateXPDisplay(20);
            
            // Move to next puzzle or end
            setTimeout(() => {
                if (state.puzzleIndex < puzzles.length - 1) {
                    state.puzzleIndex++;
                    renderPuzzle();
                } else {
                    state.completedPuzzles = true;
                    // Puzzle Finished!
                    document.getElementById('puzzle-card').innerHTML = `
                        <div class="arena-card-header">
                            <div class="arena-card-badge">👑</div>
                            <div class="arena-card-title">
                                <h3>Puzzles Complete!</h3>
                                <p>You completed all category code blocks.</p>
                            </div>
                        </div>
                        <div style="text-align: center; padding: 2rem 1rem;">
                            <h2 class="text-gradient-accent" style="font-size: 1.8rem; margin-bottom: 1rem;">Puzzle Mastery Unlocked!</h2>
                            <p style="color: var(--text-secondary); margin-bottom: 2.5rem;">You matched all compiler operators successfully.</p>
                            <div class="xp-badge" style="display: inline-flex; font-size: 1.15rem; padding: 0.5rem 1.5rem; justify-content: center; width: auto; margin-bottom: 1.5rem;">⭐ +30 XP Earned</div>
                        </div>
                    `;
                    checkGlobalMastery();
                }
            }, 1200);
        } else {
            // Flash red shake effect
            triggerShake(puzzleCodeTemplate);
        }
    }


    /* ================= MAZE CONGRATULATION BADGES & EFFECTS ================= */
    const badgeModal = document.getElementById('badge-modal');
    const badgeCloseBtn = document.getElementById('badge-close-btn');

    function checkGlobalMastery() {
        if (state.completedMCQ && state.completedPuzzles) {
            setTimeout(() => {
                if (badgeModal) badgeModal.classList.add('active');
                triggerConfetti(60);
            }, 600);
        }
    }

    if (badgeCloseBtn) {
        badgeCloseBtn.addEventListener('click', () => {
            if (badgeModal) badgeModal.classList.remove('active');
        });
    }

    function triggerShake(element) {
        element.style.transform = 'translateX(-10px)';
        let shakes = 0;
        const interval = setInterval(() => {
            shakes++;
            if (shakes % 2 === 0) {
                element.style.transform = 'translateX(10px)';
            } else {
                element.style.transform = 'translateX(-10px)';
            }
            if (shakes > 5) {
                clearInterval(interval);
                element.style.transform = 'none';
            }
        }, 80);
    }

    function triggerConfetti(count = 30) {
        const container = document.getElementById('confetti-container');
        if (!container) return;
        const colors = ['#3b82f6', '#a855f7', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'confetti-particle';
            
            particle.style.left = `${Math.random() * 100}vw`;
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.width = `${Math.random() * 8 + 6}px`;
            particle.style.height = `${Math.random() * 8 + 6}px`;
            
            const dur = Math.random() * 1.5 + 1.5;
            particle.style.animationDuration = `${dur}s`;
            particle.style.animationDelay = `${Math.random() * 0.2}s`;
            
            container.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, dur * 1000);
        }
    }


    /* ================= UTILITY HELPERS ================= */
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Launch application!
    init();

});
