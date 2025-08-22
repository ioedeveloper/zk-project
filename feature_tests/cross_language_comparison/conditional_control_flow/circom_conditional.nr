// ============================================================================
// CIRCOM-STYLE CONDITIONAL CONTROL FLOW
// 
// This is a Noir implementation that mimics Circom's arithmetic approach:
// - Uses arithmetic constraints like Circom
// - No native if-else (like Circom limitations)
// - Same mathematical logic as Circom arithmetic approach
// ============================================================================

fn circom_style_conditional(a: Field, b: Field, condition: Field) -> Field {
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
    circom_style_conditional(a, b, condition)
}
