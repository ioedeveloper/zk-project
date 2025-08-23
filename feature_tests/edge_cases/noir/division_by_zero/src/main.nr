// ============================================================================
// DIVISION BY ZERO EDGE CASE TEST IN NOIR
// ============================================================================
use dep::std;

fn main(a: Field, b: Field) -> pub Field {
    // Attempt division by zero - this should fail compilation or runtime
    let division_result = a / b;
    
    // Also test with literal zero
    let zero_division = a / 0;
    
    // Test with field subtraction that could result in zero
    let potential_zero = a - a;
    let risky_division = a / potential_zero;
    
    // Return the results (this will fail if division by zero is not handled)
    division_result + zero_division + risky_division
}
