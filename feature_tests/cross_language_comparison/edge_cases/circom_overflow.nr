// ============================================================================
// CIRCOM-STYLE OVERFLOW HANDLING IMPLEMENTATION
// 
// This is a Noir implementation that mimics Circom's overflow handling:
// - Component-based architecture
// - Template instantiation patterns
// - Signal propagation patterns
// - For cross-language comparison
// ============================================================================

fn circom_style_overflow(a: Field, b: Field, c: Field) -> [Field; 3] {
    // Simulate Circom's component-based approach
    let temp1 = a * b + c;
    
    // Simulate component array instantiation
    let mut results = [0; 3];
    for i in 0..3 {
        results[i] = temp1 * (i + 1) + 1;
    }
    
    // Simulate signal propagation depth
    let result1 = deep_signal_propagation(temp1, 0);
    let result2 = deep_signal_propagation(temp1 * 2, 0);
    let result3 = deep_signal_propagation(temp1 * 3, 0);
    
    [result1, result2, result3]
}

// ============================================================================
// DEEP SIGNAL PROPAGATION SIMULATION
// ============================================================================

fn deep_signal_propagation(input: Field, depth: u32) -> Field {
    if depth >= 8 {
        return input;
    }
    
    let next_input = input * 2 + 1;
    deep_signal_propagation(next_input, depth + 1)
}

// ============================================================================
// MAIN FUNCTION FOR TESTING
// ============================================================================

fn main(a: Field, b: Field, c: Field) -> pub [Field; 3] {
    circom_style_overflow(a, b, c)
}
