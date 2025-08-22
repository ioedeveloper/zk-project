pragma circom 2.0.0;

// ============================================================================
// NATIVE IF-ELSE ATTEMPT IN CIRCOM
// 
// Note: Circom doesn't support native if-else for runtime conditional logic.
// This circuit demonstrates what happens when trying to use native constructs
// and shows the limitations of Circom for conditional control flow.
// ============================================================================

template NativeIfElseAttempt() {
    signal input a;
    signal input b;
    signal input condition;
    signal output out;
    
    // This approach attempts to use native if-else logic
    // However, Circom will either:
    // 1. Fail to compile (most likely)
    // 2. Generate unexpected constraints
    // 3. Not behave as intended
    
    signal temp;
    
    // Attempt to use native if-else (this will likely fail)
    // Note: This is NOT valid Circom syntax for runtime conditionals
    if (condition == 1) {
        temp <== a + b;
    } else {
        temp <== a - b;
    }
    
    out <== temp;
}

// ============================================================================
// COMPILE-TIME CONDITIONALS (WORKING APPROACH)
// These work in Circom but are limited to compile-time logic
// ============================================================================

template CompileTimeConditionals() {
    signal input a;
    signal input b;
    signal output out;
    
    // Compile-time conditionals work in Circom
    // These are evaluated during compilation, not at runtime
    
    component adder = Add();
    component subtractor = Sub();
    
    // Compile-time logic
    if (a > b) {
        adder.a <== a;
        adder.b <== b;
        out <== adder.out;
    } else {
        subtractor.a <== a;
        subtractor.b <== b;
        out <== subtractor.out;
    }
}

// ============================================================================
// COMPONENT-BASED CONDITIONALS
// Using different components for different paths
// ============================================================================

template ComponentBasedConditionals() {
    signal input a;
    signal input b;
    signal input condition;
    signal output out;
    
    // Use different components for different conditional paths
    // This is a valid approach in Circom but still requires arithmetic logic
    
    component adder = Add();
    component subtractor = Sub();
    component selector = Selector();
    
    // Connect inputs to both components
    adder.a <== a;
    adder.b <== b;
    subtractor.a <== a;
    subtractor.b <== b;
    
    // Use selector to choose output based on condition
    selector.in1 <== adder.out;
    selector.in2 <== subtractor.out;
    selector.sel <== condition;
    
    out <== selector.out;
}

// ============================================================================
// HELPER COMPONENTS
// ============================================================================

template Add() {
    signal input a;
    signal input b;
    signal output out;
    out <== a + b;
}

template Sub() {
    signal input a;
    signal input b;
    signal output out;
    out <== a - b;
}

template Selector() {
    signal input in1;
    signal input in2;
    signal input sel;
    signal output out;
    
    // Selection logic using quadratic constraints
    // Split the operation to maintain quadratic form
    signal temp1;
    signal temp2;
    
    temp1 <== sel * in2;
    temp2 <== (1 - sel) * in1;
    out <== temp1 + temp2;
}

// ============================================================================
// MAIN COMPONENT FOR TESTING
// ============================================================================

// Note: The NativeIfElseAttempt will likely fail to compile
// component main { public [a, b, condition] } = NativeIfElseAttempt();

// Use the working approaches instead
component main { public [a, b, condition] } = ComponentBasedConditionals();
