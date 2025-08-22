pragma circom 2.0.0;

// ============================================================================
// ADVANCED SIGNAL ARRAYS IN CIRCOM
// 
// This circuit demonstrates advanced Circom signal array features:
// - Multi-dimensional signal arrays
// - Dynamic array indexing and slicing
// - Array transformations and aggregations
// - Complex array-based computations
// ============================================================================

template AdvancedSignalArrays() {
    signal input arr1[4];      // Input array 1
    signal input arr2[4];      // Input array 2
    signal input arr3[2][3];   // 2D input array
    signal input selector;     // Selection signal
    signal output result1;     // Array aggregation result
    signal output result2;     // 2D array result
    signal output result3;     // Conditional array result
    
    // Create intermediate arrays for processing
    signal temp_arr[4];
    signal processed_2d[2][3];
    signal conditional_arr[4];
    
    // Process 1D arrays with complex operations
    component array_processor = ArrayProcessor();
    array_processor.input_arr <== arr1;
    array_processor.selector <== selector;
    
    // Apply array transformations
    for (var i = 0; i < 4; i++) {
        temp_arr[i] <== arr1[i] * arr2[i] + selector;
    }
    
    // Process 2D array with nested operations
    for (var i = 0; i < 2; i++) {
        for (var j = 0; j < 3; j++) {
            processed_2d[i][j] <== arr3[i][j] * arr3[i][j] + arr1[i] + arr2[j];
        }
    }
    
    // Create conditional array based on selector
    for (var i = 0; i < 4; i++) {
        conditional_arr[i] <== selector * arr1[i] + (1 - selector) * arr2[i];
    }
    
    // Aggregate results using different strategies
    component aggregator = ArrayAggregator();
    aggregator.input_arr <== temp_arr;
    aggregator.selector <== selector;
    
    // Calculate final results
    result1 <== aggregator.sum;
    result2 <== processed_2d[0][0] + processed_2d[1][2];
    result3 <== conditional_arr[0] + conditional_arr[3];
}

// ============================================================================
// ARRAY PROCESSOR COMPONENT
// ============================================================================

template ArrayProcessor() {
    signal input input_arr[4];
    signal input selector;
    signal output processed_arr[4];
    
    // Apply different processing based on selector
    for (var i = 0; i < 4; i++) {
        signal temp1;
        signal temp2;
        
        temp1 <== input_arr[i] * 2;
        temp2 <== temp1 + selector;
        
        processed_arr[i] <== temp2 * temp2;
    }
}

// ============================================================================
// ARRAY AGGREGATOR COMPONENT
// ============================================================================

template ArrayAggregator() {
    signal input input_arr[4];
    signal input selector;
    signal output sum;
    
    // Calculate weighted sum based on selector
    signal weighted_sum;
    signal temp_sum;
    
    temp_sum <== input_arr[0] + input_arr[1] + input_arr[2] + input_arr[3];
    weighted_sum <== temp_sum * selector;
    
    sum <== weighted_sum + temp_sum;
}

// ============================================================================
// MAIN COMPONENT FOR TESTING
// ============================================================================

component main { public [arr1, arr2, arr3, selector] } = AdvancedSignalArrays();
