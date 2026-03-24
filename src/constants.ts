import { MappingRule } from "./types";

export const DEFAULT_MAPPING: MappingRule[] = [
  // Structural Rules (Block starts)
  {
    pattern: "^(\\s*)Function (\\w+)\\((.*)\\) As (\\w+)",
    replacement: "$1public $4 $2($3) {",
    isRegex: true
  },
  {
    pattern: "^(\\s*)Sub (\\w+)\\((.*)\\)",
    replacement: "$1public void $2($3) {",
    isRegex: true
  },
  {
    pattern: "^(\\s*)If (.*) Then",
    replacement: "$1if ($2) {",
    isRegex: true
  },
  {
    pattern: "^(\\s*)Else",
    replacement: "$1} else {",
    isRegex: true
  },
  {
    pattern: "^(\\s*)For (\\w+) = (\\d+) To (\\d+)",
    replacement: "$1for (int $2 = $3; $2 <= $4; $2++) {",
    isRegex: true
  },
  {
    pattern: "^(\\s*)While (.*)",
    replacement: "$1while ($2) {",
    isRegex: true
  },
  
  // Block Endings
  {
    pattern: "^(\\s*)End (If|Function|Sub|While)",
    replacement: "$1}",
    isRegex: true
  },
  {
    pattern: "^(\\s*)Next",
    replacement: "$1}",
    isRegex: true
  },

  // Declarations
  {
    pattern: "Dim (\\w+)\\((\\d+)\\) As (\\w+)",
    replacement: "$3[] $1 = new $3[$2 + 1];",
    isRegex: true
  },
  {
    pattern: "Dim (\\w+) As (\\w+)",
    replacement: "$2 $1;",
    isRegex: true
  },

  // Statements
  {
    pattern: "Console.WriteLine\\((.*)\\)",
    replacement: "System.out.println($1);",
    isRegex: true
  },
  {
    pattern: "Return (.*)",
    replacement: "return $1;",
    isRegex: true
  },
  {
    pattern: "^(\\s*)(\\w+) = (.*)$",
    replacement: "$1$2 = $3;",
    isRegex: true
  },

  // Inline Replacements (Operators & Keywords)
  // These are handled by a second pass in the logic
  { pattern: " = ", replacement: " == ", isRegex: false },
  { pattern: " <> ", replacement: " != ", isRegex: false },
  { pattern: " And ", replacement: " && ", isRegex: false },
  { pattern: " Or ", replacement: " || ", isRegex: false },
  { pattern: " Not ", replacement: " ! ", isRegex: false },
  { pattern: " & ", replacement: " + ", isRegex: false },
  { pattern: "True", replacement: "true", isRegex: false },
  { pattern: "False", replacement: "false", isRegex: false },

  // Type Mappings
  { pattern: "Integer", replacement: "int", isRegex: false },
  { pattern: "Long", replacement: "long", isRegex: false },
  { pattern: "Double", replacement: "double", isRegex: false },
  { pattern: "Single", replacement: "float", isRegex: false },
  { pattern: "Decimal", replacement: "double", isRegex: false },
  { pattern: "Boolean", replacement: "boolean", isRegex: false },
  { pattern: "String", replacement: "String", isRegex: false },
  { pattern: "Object", replacement: "Object", isRegex: false },
  { pattern: "Date", replacement: "LocalDate", isRegex: false }
];

export const INITIAL_VB_CODE = `Function CalculateSum(a As Integer, b As Integer) As Integer
    Dim result As Integer
    result = a + b
    
    If result > 100 And True Then
        Console.WriteLine("Large sum: " & result)
    Else
        Console.WriteLine("Small sum")
    End If
    
    Return result
End Function

Sub Main()
    Dim numbers(5) As Integer
    For i = 0 To 5
        numbers(i) = i * 2
    Next
End Sub`;
