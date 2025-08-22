pragma circom 2.0.0;

// ============================================================================
// ARITHMETIC CONTROL FLOW APPROACH
// 
// This circuit implements conditional logic using arithmetic constraints:
// - Multiplication and addition to encode conditional paths
// - All paths computed simultaneously
// - Explicit constraint generation
// ============================================================================

template ArithmeticControlFlow() {
    signal input a;
    signal input b;
    signal input condition;
    signal output out;
    
    // Arithmetic approach: use multiplication to select paths
    signal temp1;
    signal temp2;
    
    // temp1 = condition * (a + b)     // if condition == 1
    // temp2 = (1 - condition) * (a - b) // if condition == 0
    temp1 <== condition * (a + b);
    temp2 <== (1 - condition) * (a - b);
    
    // Output is the sum of both paths
    out <== temp1 + temp2;
    
    // Explicit constraint verification
    out === temp1 + temp2;
}

// ============================================================================
// NESTED ARITHMETIC CONDITIONALS
// Demonstrates complex nested logic using arithmetic constraints
// ============================================================================

template NestedArithmeticConditionals() {
    signal input x;
    signal input y;
    signal input z;
    signal output out;
    
    // Nested conditional logic using arithmetic
    // if x > y then if z > 0 then out = x + z else out = x - z
    // else out = y
    
    signal x_gt_y;
    signal z_gt_0;
    signal temp1, temp2, temp3;
    
    // Boolean representation using arithmetic
    // x_gt_y = 1 if x != y, 0 otherwise
    x_gt_y <== (x - y) * (x - y);
    
    // z_gt_0 = 1 if z != 0, 0 otherwise  
    z_gt_0 <== z * z;
    
    // Conditional calculations
    temp1 <== x_gt_y * z_gt_0 * (x + z);     // if x > y and z > 0
    temp2 <== x_gt_y * (1 - z_gt_0) * (x - z); // if x > y and z <= 0
    temp3 <== (1 - x_gt_y) * y;               // if x <= y
    
    out <== temp1 + temp2 + temp3;
}

// ============================================================================
// ADVANCED ARITHMETIC CONDITIONALS
// Complex boolean logic with multiple conditions
// ============================================================================

template AdvancedArithmeticConditionals() {
    signal input a;
    signal input b;
    signal input c;
    signal input d;
    signal output out;
    
    // Complex conditional logic using arithmetic
    signal a_neq_b, c_neq_d, a_eq_b;
    signal temp1, temp2, temp3, temp4, temp5, temp6;
    
    // Boolean representations
    a_neq_b <== (a - b) * (a - b);  // 1 if a != b, 0 otherwise
    c_neq_d <== (c - d) * (c - d);  // 1 if c != d, 0 otherwise
    a_eq_b <== (a - b) * (a - b);   // 1 if a == b, 0 otherwise
    
    // Multiple conditional paths
    temp1 <== a_neq_b * c_neq_d * (a + c);    // if a != b and c != d
    temp2 <== a_neq_b * (1 - c_neq_d) * (a * c); // if a != b and c == d
    temp3 <== a_eq_b * c_neq_d * (b + c);     // if a == b and c != d
    temp4 <== a_eq_b * (1 - c_neq_d) * (b - d); // if a == b and c == d
    temp5 <== (1 - a_neq_b) * (1 - a_eq_b) * c_neq_d * (b + d); // if a < b and c != d
    temp6 <== (1 - a_neq_b) * (1 - a_eq_b) * (1 - c_neq_d) * (c + d); // if a < b and c == d
    
    out <== temp1 + temp2 + temp3 + temp4 + temp5 + temp6;
}

// ============================================================================
// ARRAY-BASED ARITHMETIC CONDITIONALS
// Conditional operations on arrays using arithmetic
// ============================================================================

template ArrayArithmeticConditionals() {
    signal input arr[4];
    signal input condition;
    signal output out[4];
    
    // Conditional array operations using arithmetic
    // if condition == 1: double all elements
    // if condition == 2: square all elements  
    // else: add 1 to all elements
    
    signal cond1, cond2, cond_else;
    cond1 <== condition * (1 - condition);  // 1 if condition == 1
    cond2 <== (condition - 1) * (condition - 2); // 1 if condition == 2
    cond_else <== (1 - condition) * (2 - condition); // 1 if condition != 1 and != 2
    
    for (var i = 0; i < 4; i++) {
        // Arithmetic-based conditional logic
        out[i] <== cond1 * (arr[i] * 2) + 
                   cond2 * (arr[i] * arr[i]) + 
                   cond_else * (arr[i] + 1);
    }
}

// ============================================================================
// MAIN COMPONENT FOR TESTING
// ============================================================================

component main { public [a, b, condition] } = ArithmeticControlFlow();
