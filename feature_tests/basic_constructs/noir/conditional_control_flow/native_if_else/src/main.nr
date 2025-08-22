// ============================================================================
// NATIVE IF-ELSE CONDITIONAL CONTROL FLOW APPROACH
// 
// This circuit implements conditional logic using Noir's native if-else:
// - Direct if-else statements
// - Runtime conditional evaluation
// - Clean, readable syntax
// ============================================================================

fn native_if_else_conditional(a: Field, b: Field, condition: Field) -> Field {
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
    native_if_else_conditional(a, b, condition)
}
