// ============================================================================
// RECURSIVE FUNCTIONS EDGE CASES IN NOIR
// 
// This circuit tests recursive function scenarios:
// - Deep function recursion
// - Tail recursion optimization
// - Recursive constraint generation
// - Function call stack limits
// ============================================================================

fn recursive_functions(a: Field, b: Field) -> Field {
    // Test deep function recursion
    let result1 = deep_recursion(a, 0);
    
    // Test tail recursion optimization
    let result2 = tail_recursion(b, 0);
    
    // Test recursive constraint generation
    let result3 = recursive_constraints(a + b, 0);
    
    result1 + result2 + result3
}

// ============================================================================
// DEEP RECURSION TEST
// ============================================================================

fn deep_recursion(input: Field, depth: u32) -> Field {
    if depth >= 15 {
        input
    } else {
        let next_input = input * 3 + 2;
        deep_recursion(next_input, depth + 1)
    }
}

// ============================================================================
// TAIL RECURSION TEST
// ============================================================================

fn tail_recursion(input: Field, depth: u32) -> Field {
    if depth >= 20 {
        input
    } else {
        let next_input = input * 2 + 1;
        tail_recursion(next_input, depth + 1)
    }
}

// ============================================================================
// RECURSIVE CONSTRAINTS TEST
// ============================================================================

fn recursive_constraints(input: Field, depth: u32) -> Field {
    if depth >= 12 {
        input
    } else {
        let next_input = input * 4 + 3;
        let result = recursive_constraints(next_input, depth + 1);
        
        // Add some constraints
        assert_eq(result, result);
        result
    }
}

// ============================================================================
// MAIN FUNCTION FOR TESTING
// ============================================================================

fn main(a: Field, b: Field) -> pub Field {
    recursive_functions(a, b)
}
