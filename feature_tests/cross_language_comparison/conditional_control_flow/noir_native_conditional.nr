// ============================================================================
// NOIR NATIVE CONDITIONAL CONTROL FLOW
// 
// This is Noir's native if-else approach:
// - Uses native if-else statements
// - Runtime conditional evaluation
// - Clean, readable syntax
// ============================================================================

fn noir_native_conditional(a: Field, b: Field, condition: Field) -> Field {
    if condition == 1 {
        a + b
    } else {
        a - b
    }
}

// ============================================================================
// MAIN FUNCTION FOR TESTING
// ============================================================================

fn main(a: Field, b: Field, condition: Field) -> pub Field {
    noir_native_conditional(a, b, condition)
}
