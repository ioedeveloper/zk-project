// ============================================================================
// ARITHMETIC CONSTRAINTS CONDITIONAL CONTROL FLOW APPROACH
// 
// This circuit implements conditional logic using explicit arithmetic constraints:
// - Manual constraint generation
// - Explicit arithmetic operations
// - More control over constraint generation
// ============================================================================

fn arithmetic_constraints_conditional(a: Field, b: Field, condition: Field) -> Field {
    // Arithmetic approach: use multiplication to select paths
    let temp1 = condition * (a + b);     // if condition == 1
    let temp2 = (1 - condition) * (a - b); // if condition == 0
    
    // Output is the sum of both paths
    temp1 + temp2
}

// ============================================================================
// MAIN FUNCTION FOR TESTING
// ============================================================================

fn main(a: Field, b: Field, condition: Field) -> pub Field {
    arithmetic_constraints_conditional(a, b, condition)
}
